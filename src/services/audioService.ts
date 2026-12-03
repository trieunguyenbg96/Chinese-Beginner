export interface AudioSystemStatus {
  supported: boolean;
  mandarinVoiceAvailable: boolean;
  voiceName: string | null;
  voiceLang: string | null;
  isSpeaking: boolean;
  errorVi: string | null;
}

type StatusListener = (status: AudioSystemStatus) => void;

class MandarinAudioService {
  private synth: SpeechSynthesis | null = null;
  private mandarinVoice: SpeechSynthesisVoice | null = null;
  private isSpeaking = false;
  private errorVi: string | null = null;
  private listeners: Set<StatusListener> = new Set();

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.detectMandarinVoice();
      if (typeof this.synth.onvoiceschanged !== 'undefined') {
        this.synth.onvoiceschanged = () => {
          this.detectMandarinVoice();
        };
      }
    } else {
      this.errorVi = 'Trình duyệt của bạn không hỗ trợ Web SpeechSynthesis.';
    }
  }

  private detectMandarinVoice(): void {
    if (!this.synth) return;
    const voices = this.synth.getVoices();
    if (!voices || voices.length === 0) {
      return;
    }

    // Strict check for Mandarin Chinese voices (zh-CN, cmn-Hans-CN, zh_CN, or zh)
    // Never substitute an English or Vietnamese voice!
    const exactZhCn = voices.find(
      (v) =>
        v.lang.toLowerCase() === 'zh-cn' ||
        v.lang.toLowerCase() === 'zh_cn' ||
        v.lang.toLowerCase() === 'cmn-hans-cn'
    );
    const fallbackZh = voices.find((v) => v.lang.toLowerCase().startsWith('zh'));

    this.mandarinVoice = exactZhCn || fallbackZh || null;
    if (!this.mandarinVoice) {
      this.errorVi =
        'Thiết bị không có giọng đọc tiếng Trung (zh-CN). Hệ thống không tự ý thay bằng giọng tiếng Việt/Anh để tránh sai phát âm.';
    } else {
      this.errorVi = null;
    }
    this.notify();
  }

  public getStatus(): AudioSystemStatus {
    return {
      supported: Boolean(this.synth),
      mandarinVoiceAvailable: Boolean(this.mandarinVoice),
      voiceName: this.mandarinVoice?.name || null,
      voiceLang: this.mandarinVoice?.lang || null,
      isSpeaking: this.isSpeaking,
      errorVi: this.errorVi,
    };
  }

  public subscribe(listener: StatusListener): () => void {
    this.listeners.add(listener);
    listener(this.getStatus());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    const current = this.getStatus();
    this.listeners.forEach((fn) => fn(current));
  }

  public stop(): void {
    if (!this.synth) return;
    this.synth.cancel();
    this.isSpeaking = false;
    this.notify();
  }

  public speak(
    text: string,
    speed: 'normal' | 'slow' = 'normal',
    onEnd?: () => void
  ): boolean {
    if (!this.synth) {
      this.errorVi = 'Trình duyệt không hỗ trợ phát âm thanh.';
      this.notify();
      return false;
    }

    // Re-check voices in case they loaded asynchronously
    if (!this.mandarinVoice) {
      this.detectMandarinVoice();
    }

    if (!this.mandarinVoice) {
      this.errorVi =
        'Không tìm thấy giọng đọc tiếng Trung (zh-CN) trên thiết bị này.';
      this.notify();
      return false;
    }

    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = this.mandarinVoice;
    utterance.lang = this.mandarinVoice.lang || 'zh-CN';
    utterance.rate = speed === 'slow' ? 0.65 : 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.errorVi = null;
      this.notify();
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.notify();
      if (onEnd) onEnd();
    };

    utterance.onerror = (event) => {
      this.isSpeaking = false;
      if (event.error !== 'canceled' && event.error !== 'interrupted') {
        this.errorVi = `Không thể phát âm thanh (${event.error}).`;
      }
      this.notify();
    };

    this.synth.speak(utterance);
    return true;
  }

  /**
   * Sequentially speaks an array of Mandarin strings (used in Conversations).
   */
  public speakSequence(
    texts: string[],
    speed: 'normal' | 'slow' = 'normal',
    onTurnChange?: (index: number | null) => void
  ): void {
    if (!this.mandarinVoice) {
      this.detectMandarinVoice();
    }
    if (!this.mandarinVoice || texts.length === 0) {
      if (onTurnChange) onTurnChange(null);
      return;
    }

    let currentIndex = 0;

    const playNext = () => {
      if (currentIndex >= texts.length) {
        if (onTurnChange) onTurnChange(null);
        return;
      }
      if (onTurnChange) onTurnChange(currentIndex);
      const text = texts[currentIndex];
      currentIndex += 1;
      this.speak(text, speed, () => {
        setTimeout(playNext, 350);
      });
    };

    playNext();
  }
}

export const audioService = new MandarinAudioService();
