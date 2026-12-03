export type LevelId = 'pinyin-0' | 'hsk-1' | 'hsk-2' | 'hsk-3';

export type NavigationTab =
  | 'dashboard'
  | 'curriculum'
  | 'pinyin'
  | 'vocabulary'
  | 'review'
  | 'sentences'
  | 'conversations'
  | 'hanzi'
  | 'settings';

export interface Level {
  id: LevelId;
  code: string;
  titleVi: string;
  subtitleVi: string;
  targetWordsCumulative: number;
  status: 'starter' | 'in_development';
  descriptionVi: string;
  outlineTopicsVi: string[];
}

export interface LessonExample {
  hanzi: string;
  pinyin: string;
  contextualPinyin?: string;
  meaningVi: string;
  noteVi?: string;
}

export interface LessonSection {
  headingVi: string;
  bodyVi: string;
  examples?: LessonExample[];
}

export interface Lesson {
  id: string;
  levelId: LevelId;
  order: number;
  titleVi: string;
  subtitleVi: string;
  status: 'available' | 'in_development';
  objectivesVi: string[];
  sections: LessonSection[];
  vocabIds: string[];
  exerciseIds: string[];
}

export interface VocabExample {
  hanzi: string;
  pinyin: string;
  meaningVi: string;
}

export interface WordFormationPart {
  morpheme: string;
  pinyin: string;
  meaningVi: string;
}

export interface WordFormationNote {
  components: WordFormationPart[];
  explanationVi: string;
  isLiteral: boolean;
}

export interface VocabularyItem {
  id: string;
  level: LevelId;
  topic: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  partOfSpeech: string;
  examples: VocabExample[];
  wordFormation?: WordFormationNote;
  audioAsset?: string;
}

export interface PinyinItem {
  id: string;
  symbol: string;
  category: 'initial' | 'final' | 'syllable' | 'tone' | 'sandhi' | 'spelling_rule';
  groupVi: string;
  ipa: string;
  exampleHanzi: string;
  examplePinyin: string;
  lexicalPinyin?: string;
  contextualPinyin?: string;
  meaningVi: string;
  articulationVi: string;
  cautionVi: string;
  audioText: string;
}

export interface SyllableCombo {
  initial: string;
  final: string;
  pinyinTone1: string;
  hanzi: string;
  meaningVi: string;
  spellingNoteVi?: string;
}

export interface DialogueTurn {
  id: string;
  speakerVi: string;
  speakerRole: 'A' | 'B';
  hanzi: string;
  pinyin: string;
  contextualPinyin?: string;
  meaningVi: string;
  grammarNoteVi?: string;
}

export interface ComprehensionQuestion {
  id: string;
  questionVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface RolePlayPrompt {
  id: string;
  scenarioVi: string;
  targetVi: string;
  suggestedHanzi: string;
  suggestedPinyin: string;
}

export interface Dialogue {
  id: string;
  level: LevelId;
  titleVi: string;
  situationVi: string;
  turns: DialogueTurn[];
  questions: ComprehensionQuestion[];
  rolePlayPrompts: RolePlayPrompt[];
}

export type ExerciseType =
  | 'sentence_order'
  | 'meaning_match'
  | 'pinyin_recognition'
  | 'listening_meaning'
  | 'tone_sandhi';

export interface Exercise {
  id: string;
  level: LevelId;
  lessonId?: string;
  type: ExerciseType;
  promptVi: string;
  hanziContext?: string;
  pinyinContext?: string;
  audioText?: string;
  requiresVerifiedAudio?: boolean;
  tokens?: string[];
  options?: string[];
  acceptedAnswers: string[];
  explanationVi: string;
  grammarPatternVi?: string;
}

export interface HanziComponentItem {
  id: string;
  character: string;
  strokes: number;
  pinyin: string;
  meaningVi: string;
  roleType: 'dictionary_radical' | 'semantic_component' | 'phonetic_component' | 'both_radical_and_semantic';
  explanationVi: string;
  exampleCharacters: {
    hanzi: string;
    pinyin: string;
    meaningVi: string;
    breakdownVi: string;
  }[];
}

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export interface ReviewState {
  itemId: string;
  itemType: 'vocab' | 'exercise';
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  dueDateIso: string; // YYYY-MM-DD in local calendar date
  lastReviewedIso: string;
  lastRating?: ReviewRating;
}

export interface UserPreferences {
  audioSpeed: 'normal' | 'slow';
  dailyGoalXp: number;
  showPinyinDefault: boolean;
  showTranslationDefault: boolean;
  hanziSize: 'normal' | 'large';
  theme: 'light' | 'dark';
}

export interface UserProgress {
  version: number;
  completedLessonIds: string[];
  completedActivityIds: string[]; // Ensures idempotent XP award
  favoriteVocabIds: string[];
  reviewStates: Record<string, ReviewState>;
  xpByDate: Record<string, number>; // YYYY-MM-DD -> earned XP
  totalXp: number;
  lastActiveLessonId: string;
  preferences: UserPreferences;
}
