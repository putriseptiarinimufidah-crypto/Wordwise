export type EnglishAccent = 'US' | 'UK';

export type LearnerTrack = 'retrieval-writer' | 'phonics-starter';

export type AgeGroup = '3-7' | '7-11' | '11-13' | '14-17' | '18+';

export type LearningStylePreference =
  | 'balanced'
  | 'visual'
  | 'auditory'
  | 'interactive';

export type DifficultyTier =
  | 'early'
  | 'elementary'
  | 'intermediate'
  | 'advanced';

export type CefrBand = 'A1-A2' | 'B1-B2' | 'C1-C2';

export type GrammarCategory =
  | 'Verb Tenses'
  | 'Nouns & Modifiers'
  | 'Modals & Questions'
  | 'Connectors & Clauses';

export interface CaptionCue {
  id: string;
  startSec: number;
  endSec: number;
  text: string;
}

export interface StoryComprehensionQuestion {
  id: string;
  prompt: string;
  type: 'choice' | 'short-answer';
  options?: string[];
  correctAnswer: string;
  keywords?: string[];
  hint: string;
  explanation?: string;
}

export interface CuratedStoryChannel {
  id: string;
  name: string;
  cefrBand: CefrBand;
  levelLabel: string;
  url: string;
  youtubeChannelId?: string;
  handle?: string;
  focus: string;
  sampleTopics: string[];
}

export type ModuleId =
  | 'listen-read'
  | 'reading-hub'
  | 'podcast-dictation'
  | 'dialogues'
  | 'word-explorer'
  | 'flashcards'
  | 'grammar-hub'
  | 'diagraph-blending'
  | 'spelling-lab'
  | 'subway-game'
  | 'writing-studio';

export interface LearningFocusProfile {
  detectedFocusTags: string[];
  primaryFocus: string;
  sharedPatternSummary: string;
  recommendedModuleOrder: ModuleId[];
  difficultyTier: DifficultyTier;
  analyzedBy?: 'ai' | 'rules';
  updatedAt?: string;
}

export interface SyncedWord {
  id: number;
  text: string;
  time: number;
  end: number;
  ipa?: string;
  ipaUS?: string;
  ipaUK?: string;
  pos?: string;
  meaning?: string;
  meaningId?: string;
  shortMeaning?: string;
  imageUrl?: string;
  example?: string;
  commonMistake?: string;
  usVsUkNote?: string;
  theme?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correct: number;
  hint: string;
}

export interface ContinuationAudioStep {
  stepNumber: number;
  type: 'single-word' | 'two-words' | 'continuation-sentence';
  title: string;
  instruction: string;
  givenPrefix: string; // The prefix already displayed to the student
  targetAudioText: string; // The full audio to play
  expectedInput: string; // What the student must type to complete it
  explanation: string;
}

export interface DigraphBlendingChallenge {
  id: string;
  type: 'digraph' | 'blending';
  targetSound: string; // e.g. "sh", "ch", "th", "wh", "bl", "st", "gr", "cl"
  soundCategory: string; // e.g. "Consonant Digraph", "Beginning Blend", "Ending Blend"
  targetWord: string; // e.g. "ship", "chin", "thumb", "black", "star"
  phonemes: string[]; // e.g. ["sh", "i", "p"] or ["b", "l", "e", "n", "d"]
  phonicsInstruction: string; // e.g. "Listen to the blended sounds: /sh/ - /ɪ/ - /p/. Write the word!"
  sentenceContext: string; // e.g. "The large _____ sailed across the ocean."
  hint: string;
}

export interface StorybookPage {
  pageNumber: number;
  sceneTitle: string;
  caption: string;
  imageUrl?: string;
  sceneGradient?: string;
  syncedWords: SyncedWord[];
  duration: number;
}

export interface Lesson {
  id: string;
  title: string;
  level: string;
  targetWords: string[];
  theme: string;
  targetTrack?: LearnerTrack | 'all';
  ageGroups?: AgeGroup[];
  cefrBand?: CefrBand;
  coverImage?: string;
  sourceLabel?: string;
  externalStoryUrl?: string;
  description: string;
  syncedWords: SyncedWord[];
  duration: number;
  pages?: StorybookPage[];
  quiz: QuizQuestion[];
  comprehensionQuestions?: StoryComprehensionQuestion[];
  audioSpellingFlow: ContinuationAudioStep[];
  digraphChallenges?: DigraphBlendingChallenge[];
}

export interface PodcastEpisode {
  id: string;
  title: string;
  host: string;
  durationSec: number;
  durationLabel: string;
  theme: string;
  targetTrack: LearnerTrack | 'all';
  ageGroups?: AgeGroup[];
  sourceName?: string;
  sourceUrl?: string;
  mediaType?: 'studio' | 'youtube' | 'web-dictation';
  coverImage?: string;
  description: string;
  transcript: string;
  targetWords: string[];
  spotterPrompt: string;
  dictationPrompt?: string;
  dictationTargetText?: string;
}

export interface DialogueScenario {
  id: string;
  title: string;
  category: string;
  setting: string;
  ageGroups: AgeGroup[];
  targetTrack: LearnerTrack | 'all';
  goalTip: string;
  lines: {
    speaker: string;
    text: string;
    phrasingNote?: string;
  }[];
  targetWords: string[];
  replyCheck: {
    prompt: string;
    givenStart: string;
    expectedAnswer: string;
    hint: string;
  };
}

export interface GrammarPracticeQuestion {
  id: string;
  type: 'choice' | 'fill';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  acceptableAnswers?: string[];
  explanation: string;
}

export interface GrammarFormulaItem {
  label: string;
  pattern: string;
  example?: string;
}

export interface GrammarTopic {
  id: string;
  title: string;
  shortLabel: string;
  badge: string;
  category?: GrammarCategory;
  level: string;
  ageGroups: AgeGroup[];
  isFlagship?: boolean;
  howToUseBullets: string[]; // Strictly 2–3 concise quick-review lines
  spokenSummary: string; // Played by unified human synthetic voice
  formula: string;
  formulas?: GrammarFormulaItem[];
  teacherNote?: string;
  examples: {
    sentence: string;
    highlight: string;
    note: string;
  }[];
  commonMistake: {
    wrong: string;
    right: string;
    why: string;
  };
  practice: GrammarPracticeQuestion[];
}

export interface VideoVocabCard {
  word: string;
  meaning: string;
  ipaUS?: string;
  ipaUK?: string;
  pos?: string;
  example: string;
}

export interface VideoLesson {
  id: string;
  title: string;
  videoUrl: string;
  posterImage?: string;
  durationLabel: string;
  theme: string;
  cefrBand?: CefrBand;
  channelName?: string;
  channelId?: string;
  channelUrl?: string;
  publishedAt?: string;
  isCustomAdded?: boolean;
  targetTrack: LearnerTrack | 'all';
  ageGroups?: AgeGroup[];
  description: string;
  keyVocab: VideoVocabCard[];
  syncedCaptions?: CaptionCue[];
  comprehensionQuestions?: StoryComprehensionQuestion[];
  focusPrompts: {
    timeLabel: string;
    prompt: string;
  }[];
  pauseAndSpell: {
    word: string;
    hint: string;
    sentence: string;
  };
}

export interface ExternalBookItem {
  id: string;
  title: string;
  sourceName?: string;
  isStoryberries?: boolean;
  author?: string;
  readingTime?: string;
  url: string;
  coverImage?: string;
  targetTrack: 'all' | LearnerTrack;
  ageGroups?: AgeGroup[];
  targetWords: string[];
  companionStoryPages?: {
    chapterTitle: string;
    text: string;
  }[];
  postReadingPrompt: string;
  description?: string;
}

export type WordTheme =
  | 'People & Relationships'
  | 'Daily Routines'
  | 'Home & Household'
  | 'Food & Drinks'
  | 'School & Learning'
  | 'Feelings & Emotions'
  | 'Places & Transportation'
  | 'Weather & Nature'
  | 'Hobbies & Activities'
  | 'Health & Body'
  | 'Action Verbs'
  | 'Sports'
  | 'Present Continuous'
  | 'Daily Expressions'
  | 'Grammar Power Words'
  | 'Places'
  | 'Animals'
  | 'Nature'
  | 'Emotions & Actions'
  | 'Family & Friends'
  | 'Food & Daily Life';

export interface StudentModuleUnit {
  id: string;
  unitNumber: number;
  title: string;
  grammarPattern?: string;
  phonicsFocus?: string[];
  theme?: WordTheme;
  lessonId?: string;
  dialogueId?: string;
  status: 'active' | 'coming-soon';
  summary: string;
}

export interface StudentModuleBook {
  id: string;
  seriesName: string;
  bookTitle: string;
  publisher: string;
  ageGroup: AgeGroup;
  ageRangeLabel: string;
  accentColor: string;
  description: string;
  units: StudentModuleUnit[];
}

export interface DialogueTurn {
  speaker: string;
  text: string;
}

export interface CurriculumDialogue {
  id: string;
  title: string;
  setting: string;
  lines: DialogueTurn[];
  writingStarter: string;
}

export interface CurriculumSession {
  id: string;
  sessionNumber: number | null;
  title: string;
  theme: WordTheme;
  focus: string;
  writingTarget: string;
  exampleSentence: string;
  words: string[];
  reviewWords?: string[];
  dialogues?: CurriculumDialogue[];
}

export interface WordBankEntry {
  id: string;
  word: string;
  ipa: string;
  ipaUS?: string;
  ipaUK?: string;
  pos: string;
  meaning: string;
  meaningId?: string;
  shortMeaning?: string;
  imageUrl?: string;
  example: string;
  theme: WordTheme;
  legacyTheme?: 'Places' | 'Animals' | 'Nature' | 'Emotions & Actions' | 'Family & Friends' | 'Food & Daily Life';
  sessions?: string[];
  moduleBookId?: string;
  moduleUnit?: string;
  grammarCategory?: 'Verbs' | 'Adjectives' | 'Adverbs' | 'Connectors' | 'Expressions' | 'Core Vocabulary';
  isReviewWord?: boolean;
  status: 'New Words' | 'Learning' | 'Practiced' | 'Mastered';
  encounters: number;
  accuracy: string;
  errorNote?: string;
  usVsUkNote?: string;
  writingTip?: string;
  collocations?: string[];
  nuanceNote?: string;
  ageGroups?: AgeGroup[];
  dialogue?: DialogueTurn[];
  dateAdded: string;
}

export interface SpellingTask {
  id: string;
  word: string;
  displayWord: string;
  missingIndex: number;
  missingLetter: string;
  blankLength?: number;
  focusPattern?: string;
  syllableCount?: number;
  commonMistake?: string;
  targetTrack?: LearnerTrack | 'all';
  difficultyTier?: DifficultyTier;
  phonicsRule: string;
  scramble: string[];
  sentence: string;
  hint: string;
  theme: WordTheme;
  legacyTheme?: 'Places' | 'Animals' | 'Nature' | 'Emotions & Actions' | 'Family & Friends' | 'Food & Daily Life';
  sessions?: string[];
  grammarCategory?: 'Verbs' | 'Adjectives' | 'Adverbs' | 'Connectors' | 'Expressions' | 'Core Vocabulary';
  isReviewWord?: boolean;
  meaning?: string;
  ipaUS?: string;
  ipaUK?: string;
  writingTip?: string;
  collocations?: string[];
  dialogue?: DialogueTurn[];
}

export interface WritingIssue {
  id: string;
  type: 'spelling' | 'grammar' | 'punctuation' | 'capitalization' | 'verb' | 'syntax';
  token: string;
  startIndex: number;
  endIndex: number;
  category?: string;
  title: string;
  studentHint: string;
  teacherAnalysis: string;
  suggestedCorrection: string;
  rule: string;
}

export interface WritingAnalysisResult {
  isLiveAI: boolean;
  overallSummary: string;
  strengths: string[];
  pedagogicalRecommendation: string;
  issues: WritingIssue[];
}

export interface StudentProfile {
  id: string;
  name: string;
  age: number;
  ageGroup: AgeGroup;
  grade: string;
  avatar: string;
  track: LearnerTrack;
  customGoalNote: string;
  learningStyle: LearningStylePreference;
  focusProfile: LearningFocusProfile;
  xp: number;
  streakDays: number;
  level: string;
  learningLevel: string;
  bestSkill: string;
  improvementArea: string;
  goal: string;
  strengths: string[];
  challenges: string[];
  stats: {
    listeningComp: number;
    readingFluency: number;
    spellingAccuracy: number;
    grammarMastery: number;
    writingFluency: number;
    independenceRate: number;
  };
  frequentSpellingErrors: {
    word: string;
    studentWrote: string;
    rule: string;
    occurrences: number;
  }[];
}

export interface WritingSubmission {
  id: string;
  studentId: string;
  studentName: string;
  title: string;
  submittedAt: string;
  text: string;
  wordCount: number;
  status: 'Pending' | 'Reviewed';
  teacherGrade?: string;
  teacherNote?: string;
  detectedIssues: WritingIssue[];
}

export interface DailyMissionTheme {
  id: string;
  title: string;
  themeName: 'Animals' | 'Places' | 'Nature' | 'Emotions & Actions' | 'Family & Friends' | 'Food & Daily Life';
  icon: string;
  color: string;
  missionStory: string;
  listeningLessonId: string;
  targetVocab: string[];
  grammarFocus: string;
}

export interface ReadingHubVocabItem {
  word: string;
  ipa?: string;
  pos?: string;
  meaning: string;
  meaningId?: string;
  example?: string;
}

export interface ReadingHubPassagePart {
  id: string;
  partNumber: number;
  title: string;
  sceneCaption: string;
  imageUrl?: string;
  sceneGradient?: string;
  text: string;
  keyVocabulary: ReadingHubVocabItem[];
}

export interface ReadingHubPassage {
  id: string;
  title: string;
  sourceName: string;
  sourceType: 'unite-literacy' | 'storyberries' | 'youtube-story' | 'bbc-english';
  externalUrl: string;
  youtubeUrl?: string;
  author?: string;
  cefrBand: CefrBand;
  ageGroups: AgeGroup[];
  targetTrack: LearnerTrack | 'all';
  readingTime: string;
  theme: WordTheme;
  coverImage?: string;
  description: string;
  parts: ReadingHubPassagePart[];
}

export interface ReadingSourceDirectoryItem {
  id: string;
  name: string;
  tagline: string;
  url: string;
  sourceType: ReadingHubPassage['sourceType'];
  cefrLabel: string;
  embedNote: string;
}

export type ReadingWordStatus = 'accurate' | 'missed' | 'pronunciation';

export interface ReadingWordAnalysis {
  word: string;
  normalized: string;
  status: ReadingWordStatus;
  spokenAs?: string;
  tip?: string;
}

export interface ReadingPronunciationIssue {
  word: string;
  spokenAs?: string;
  tip: string;
}

export interface ReadingPronunciationFeedback {
  isLiveAI: boolean;
  overallScore: number;
  readingAccuracy: number;
  pronunciationAccuracy: number;
  ratingBadge: 'Great Job' | 'Good' | 'Needs Practice';
  transcript: string;
  wordAnalysis: ReadingWordAnalysis[];
  missedWords: string[];
  pronunciationIssues: ReadingPronunciationIssue[];
  teacherFeedbackText: string;
  teacherFeedbackSpokenScript: string;
  naturalConversationTip: string;
}

