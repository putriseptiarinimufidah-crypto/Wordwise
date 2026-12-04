import {
  AgeGroup,
  DifficultyTier,
  LearnerTrack,
  LearningFocusProfile,
  LearningStylePreference,
  ModuleId,
} from '../types';

export interface AgeGroupOption {
  id: AgeGroup;
  label: string;
  shortLabel: string;
  subtitle: string;
  defaultAge: number;
  defaultGrade: string;
  quickExamples: string[];
}

export const AGE_GROUP_OPTIONS: AgeGroupOption[] = [
  {
    id: '3-7',
    label: '3–7 years',
    shortLabel: 'Ages 3–7 · Dasher',
    subtitle: 'Dasher · Early Learners & Junior Starters',
    defaultAge: 6,
    defaultGrade: 'Dasher 5 (Ages 3–7)',
    quickExamples: [
      '6-year-old Dasher student learning sports, action verbs, and "Can you...?" sentences',
      '5-year-old beginner learning basic phonics and everyday picture vocabulary',
      '7-year-old practicing blends, bilingual word cards, and short stories',
    ],
  },
  {
    id: '7-11',
    label: '7–11 years',
    shortLabel: 'Ages 7–11 · Runner',
    subtitle: 'Runner · Elementary Builders',
    defaultAge: 9,
    defaultGrade: 'Runner · Elementary',
    quickExamples: [
      '8-year-old building everyday vocabulary, consonant blends, and confident spelling',
      '9-year-old strengthening reading fluency and irregular past verbs in short stories',
      '10-year-old moving from phonics tiles into independent sentence writing',
    ],
  },
  {
    id: '11-13',
    label: '11–13 years',
    shortLabel: 'Ages 11–13',
    subtitle: 'Middle School / Tweens',
    defaultAge: 11,
    defaultGrade: 'Grade 6',
    quickExamples: [
      'Speaks fluently and has strong oral comprehension, but struggles with word retrieval and spelling when writing',
      '12-year-old expanding descriptive vocabulary, connectors, and multi-paragraph fluency',
      'Strong listener who needs active recall drills for silent-letter words and grammar precision',
    ],
  },
  {
    id: '14-17',
    label: '14–17 years',
    shortLabel: 'Ages 14–17',
    subtitle: 'High School / Teens',
    defaultAge: 15,
    defaultGrade: 'Grade 10',
    quickExamples: [
      'High school learner improving academic vocabulary, precise collocations, and essay spelling',
      'Teen fluent in casual conversation who wants stronger formal writing and listening recall',
      'Preparing for school exams with focus on nuanced verbs, connectors, and proofreading',
    ],
  },
  {
    id: '18+',
    label: '18+ / Adult Learners',
    shortLabel: '18+ Adult',
    subtitle: 'College, General Fluency, IELTS / TOEFL / Work',
    defaultAge: 24,
    defaultGrade: 'Adult Learner',
    quickExamples: [
      'Adult preparing for IELTS writing and vocabulary precision',
      'College or TOEFL learner sharpening academic word retrieval, collocations, and listening accuracy',
      'Working professional polishing everyday fluency, email writing, and pronunciation clarity',
    ],
  },
];

export const LEARNING_STYLE_OPTIONS: {
  id: LearningStylePreference;
  label: string;
  description: string;
}[] = [
  {
    id: 'balanced',
    label: 'Skip / Let System Balance',
    description: 'Automatically blends visual cards, audio stories, spelling recall, and writing practice.',
  },
  {
    id: 'visual',
    label: 'Visual (Pictures, Cards & Text)',
    description: 'Prioritizes illustrated scenes, highlighted patterns, and flashcards first.',
  },
  {
    id: 'auditory',
    label: 'Auditory (Audio, Stories & Podcasts)',
    description: 'Leads with spoken dialogues, US/UK pronunciation, and listening spotters.',
  },
  {
    id: 'interactive',
    label: 'Interactive / Game-Based',
    description: 'Boosts Word Dash, tile assembly, and rapid active-recall challenges.',
  },
];

export const ALL_MODULE_IDS: ModuleId[] = [
  'listen-read',
  'reading-hub',
  'podcast-dictation',
  'dialogues',
  'word-explorer',
  'flashcards',
  'grammar-hub',
  'diagraph-blending',
  'spelling-lab',
  'subway-game',
  'writing-studio',
];

export const MODULE_DISPLAY_META: Record<
  ModuleId,
  { title: string; subtitle: string; cta: string; bgColor: string }
> = {
  'listen-read': {
    title: 'Storybooks',
    subtitle: 'Storyberries & Video Studio',
    cta: 'Read Storybooks',
    bgColor: '#DCF5D4',
  },
  'reading-hub': {
    title: 'Reading Hub',
    subtitle: 'Read aloud & Speak Now AI',
    cta: 'Open Reading Hub',
    bgColor: '#E1F5E8',
  },
  'podcast-dictation': {
    title: 'Podcast & Dictation',
    subtitle: 'Listen, speed & type checks',
    cta: 'Open Podcasts',
    bgColor: '#E1F5EE',
  },
  dialogues: {
    title: 'Dialogues',
    subtitle: '2-voice roleplay & replies',
    cta: 'Practice Dialogues',
    bgColor: '#FFE4F0',
  },
  'word-explorer': {
    title: 'Word Cards',
    subtitle: 'Audio, IPA & usage study',
    cta: 'Open Word Cards',
    bgColor: '#FFF1BF',
  },
  flashcards: {
    title: 'Flashcards',
    subtitle: 'Visual flip, Match & Wordle',
    cta: 'Open Flashcards',
    bgColor: '#DCF5D4',
  },
  'grammar-hub': {
    title: 'Grammar Hub',
    subtitle: 'Present -ing & 13 core rules',
    cta: 'Open Grammar Hub',
    bgColor: '#E9E4FF',
  },
  'diagraph-blending': {
    title: 'Phonics Blends',
    subtitle: '26 blends & digraphs',
    cta: 'Train Blends',
    bgColor: '#FFF4CE',
  },
  'spelling-lab': {
    title: 'Spelling Lab',
    subtitle: 'Adaptive recall & tile drills',
    cta: 'Practice Spelling',
    bgColor: '#FFEAD2',
  },
  'subway-game': {
    title: 'Word Dash',
    subtitle: 'Fast track letter runner',
    cta: 'Play Word Dash',
    bgColor: '#DCF1FF',
  },
  'writing-studio': {
    title: 'Writing Studio',
    subtitle: 'Drafting & smart checks',
    cta: 'Open Writing Studio',
    bgColor: '#ECE8FF',
  },
};

export function formatAgeGroupLabel(ageGroup: AgeGroup): string {
  return AGE_GROUP_OPTIONS.find((a) => a.id === ageGroup)?.label || ageGroup;
}

export function normalizeAgeGroup(
  raw?: string | null,
  exactAge?: number,
  studentId?: string
): AgeGroup {
  if (studentId === 'std_dasher') return '3-7';
  if (raw === '3-6' || raw === '3-7') return '3-7';
  if (raw === '7-10' || raw === '7-11') {
    if (typeof exactAge === 'number' && exactAge <= 7) return '3-7';
    return '7-11';
  }
  if (raw === '11-13' || raw === '14-17' || raw === '18+') return raw;
  if (typeof exactAge === 'number') {
    if (exactAge <= 7) return '3-7';
    if (exactAge <= 11) return '7-11';
    if (exactAge <= 13) return '11-13';
    if (exactAge <= 17) return '14-17';
    return '18+';
  }
  return '7-11';
}

function applyLearningStyleBoost(
  order: ModuleId[],
  learningStyle: LearningStylePreference = 'balanced'
): ModuleId[] {
  const unique: ModuleId[] = [];
  for (const id of order) {
    if (ALL_MODULE_IDS.includes(id) && !unique.includes(id)) {
      unique.push(id);
    }
  }
  for (const fallbackId of ALL_MODULE_IDS) {
    if (!unique.includes(fallbackId)) {
      unique.push(fallbackId);
    }
  }

  if (learningStyle === 'balanced') return unique;

  const boostTarget: ModuleId =
    learningStyle === 'auditory'
      ? 'podcast-dictation'
      : learningStyle === 'visual'
      ? 'flashcards'
      : 'subway-game';

  const idx = unique.indexOf(boostTarget);
  if (idx <= 0) return unique;
  const copy = [...unique];
  copy.splice(idx, 1);
  // Keep top slot if already deeply aligned, or place boosted module in #1/#2
  const insertPos = learningStyle === 'interactive' ? 1 : 0;
  copy.splice(insertPos, 0, boostTarget);
  return copy;
}

export function analyzeGoalDeterministic(
  ageGroup: AgeGroup,
  customGoalNote: string,
  learningStyle: LearningStylePreference = 'balanced'
): LearningFocusProfile {
  const text = (customGoalNote || '').toLowerCase();

  const wantsRetrieval =
    /retriev|recall|remember|forget|find the right word|tip of|word-finding|speaking.*writ|oral.*writ/.test(
      text
    );
  const wantsSpelling =
    /spell|orthograph|silent letter|double|suffix|letter|phonetic trap|typo/.test(
      text
    );
  const wantsPhonics =
    /phonic|blend|digraph|sound out|decode|letter sound|alphabet|pre-reader|cvc/.test(
      text
    );
  const wantsWriting =
    /writ|essay|paragraph|story|recount|grammar|verb|sentence|draft|cohesion/.test(
      text
    );
  const wantsListening =
    /listen|audio|podcast|pronounc|accent|hear|comprehension|speak|fluen/.test(
      text
    );
  const wantsAcademicExam =
    /ielts|toefl|academic|college|university|work|business|professional|precision|collocation|formal/.test(
      text
    );
  const wantsPictureVocab =
    /picture|animal|color|everyday|beginner|basic|starter/.test(text);

  // Determine difficulty tier from ageGroup + cues
  let difficultyTier: DifficultyTier = 'elementary';
  if (ageGroup === '3-7') {
    difficultyTier = 'early';
  } else if (ageGroup === '7-11') {
    difficultyTier = wantsPhonics && !wantsRetrieval ? 'elementary' : 'elementary';
  } else if (ageGroup === '11-13') {
    difficultyTier = wantsAcademicExam ? 'advanced' : 'intermediate';
  } else if (ageGroup === '14-17' || ageGroup === '18+') {
    difficultyTier = wantsPhonics || wantsPictureVocab ? 'intermediate' : 'advanced';
  }

  const tags: string[] = [];
  let primaryFocus = 'Balanced Literacy & Vocabulary';
  let sharedPatternSummary = '';
  let moduleOrder: ModuleId[] = [
    'word-explorer',
    'listen-read',
    'grammar-hub',
    'spelling-lab',
    'podcast-dictation',
    'dialogues',
    'writing-studio',
    'subway-game',
    'diagraph-blending',
  ];

  // Priority pattern matching
  if (wantsAcademicExam || ageGroup === '18+' || (ageGroup === '14-17' && !wantsPhonics)) {
    if (wantsAcademicExam || ageGroup === '18+') {
      tags.push('Academic & IELTS Vocabulary');
    } else {
      tags.push('Precision Vocabulary');
    }
    if (wantsWriting || wantsAcademicExam) tags.push('Structured Writing');
    if (wantsRetrieval || wantsSpelling) tags.push('Active Word Retrieval');
    if (wantsListening) tags.push('Listening & Pronunciation');
    if (tags.length < 3) tags.push('Collocations & Nuance');

    primaryFocus =
      wantsRetrieval && wantsSpelling
        ? 'Academic Retrieval & Spelling Precision'
        : wantsAcademicExam
        ? 'Academic / IELTS Vocabulary & Writing'
        : 'Fluency, Collocations & Writing Precision';

    sharedPatternSummary =
      'Adapts Word Cards with collocations, register nuance, and spelling traps; prioritizes full-word active recall, Podcast & Dictation, Grammar Hub, and structured writing feedback.';

    moduleOrder = [
      'word-explorer',
      'writing-studio',
      'podcast-dictation',
      'grammar-hub',
      'spelling-lab',
      'dialogues',
      'listen-read',
      'subway-game',
      'diagraph-blending',
    ];
  } else if (wantsRetrieval || (wantsSpelling && wantsWriting)) {
    tags.push('Word Retrieval');
    tags.push('Spelling Accuracy');
    if (wantsWriting) tags.push('Writing Fluency');
    if (wantsListening) tags.push('Oral-to-Written Bridge');
    if (tags.length < 3) tags.push('Pattern Memory');

    primaryFocus = 'Word Retrieval & Spelling';
    sharedPatternSummary =
      'Bridges strong spoken language to written accuracy using meaning-to-word retrieval drills, Grammar Hub clarity, Podcast dictation, and guided sentence polishing.';

    moduleOrder = [
      'spelling-lab',
      'writing-studio',
      'word-explorer',
      'grammar-hub',
      'podcast-dictation',
      'listen-read',
      'dialogues',
      'subway-game',
      'diagraph-blending',
    ];
  } else if (ageGroup === '3-7' || (wantsPhonics && wantsPictureVocab)) {
    tags.push('Phonics & Letter Sounds');
    tags.push('Picture Vocabulary');
    tags.push('Listening Readiness');
    if (wantsSpelling) tags.push('Letter Tiles');

    primaryFocus = 'Phonics & Picture Vocabulary';
    sharedPatternSummary =
      'Emphasizes large visual/audio word cards, gentle digraph & blend sound training, illustrated Storyberries books, Dialogues, and playful letter-tile assembly.';

    moduleOrder = [
      'diagraph-blending',
      'word-explorer',
      'listen-read',
      'dialogues',
      'spelling-lab',
      'subway-game',
      'grammar-hub',
      'podcast-dictation',
      'writing-studio',
    ];
  } else {
    // 7-10 or general vocabulary / spelling / fluency
    if (wantsPhonics) tags.push('Phonics & Word Patterns');
    tags.push('Everyday Vocabulary');
    if (wantsSpelling || !wantsPhonics) tags.push('Guided Spelling');
    if (wantsWriting) tags.push('Sentence Writing');
    if (wantsListening) tags.push('Listening & Fluency');

    primaryFocus = wantsSpelling
      ? 'Everyday Vocabulary & Spelling Patterns'
      : 'Core Vocabulary & Reading Fluency';

    sharedPatternSummary =
      'Combines theme-based flashcards and illustrated Storyberries books with Grammar Hub, Dialogues, shuffled letter tiles, and Word Dash practice.';

    moduleOrder = [
      'word-explorer',
      'spelling-lab',
      'listen-read',
      'grammar-hub',
      'dialogues',
      'podcast-dictation',
      'diagraph-blending',
      'subway-game',
      'writing-studio',
    ];
  }

  return {
    detectedFocusTags: Array.from(new Set(tags)).slice(0, 4),
    primaryFocus,
    sharedPatternSummary,
    recommendedModuleOrder: applyLearningStyleBoost(moduleOrder, learningStyle),
    difficultyTier,
    analyzedBy: 'rules',
    updatedAt: new Date().toISOString(),
  };
}

export function deriveTrackFromFocusProfile(
  ageGroup: AgeGroup,
  focusProfile: LearningFocusProfile
): LearnerTrack {
  const joined = `${focusProfile.primaryFocus} ${focusProfile.detectedFocusTags.join(' ')}`.toLowerCase();
  if (
    focusProfile.difficultyTier === 'early' ||
    ((ageGroup === '3-7' || ageGroup === '7-11') &&
      (joined.includes('phonic') || joined.includes('picture') || joined.includes('dasher')) &&
      !joined.includes('retrieval'))
  ) {
    return 'phonics-starter';
  }
  return 'retrieval-writer';
}

export function normalizeFocusProfileFromPayload(
  raw: any,
  ageGroup: AgeGroup,
  customGoalNote: string,
  learningStyle: LearningStylePreference = 'balanced'
): LearningFocusProfile {
  const fallback = analyzeGoalDeterministic(ageGroup, customGoalNote, learningStyle);
  if (!raw || typeof raw !== 'object') return fallback;

  const validTiers: DifficultyTier[] = [
    'early',
    'elementary',
    'intermediate',
    'advanced',
  ];
  const tier: DifficultyTier = validTiers.includes(raw.difficultyTier)
    ? raw.difficultyTier
    : fallback.difficultyTier;

  const tags = Array.isArray(raw.detectedFocusTags)
    ? raw.detectedFocusTags
        .map((t: unknown) => String(t).trim())
        .filter(Boolean)
        .slice(0, 4)
    : fallback.detectedFocusTags;

  const rawModules = Array.isArray(raw.recommendedModuleOrder)
    ? (raw.recommendedModuleOrder.filter((m: unknown) =>
        ALL_MODULE_IDS.includes(m as ModuleId)
      ) as ModuleId[])
    : fallback.recommendedModuleOrder;

  return {
    detectedFocusTags: tags.length > 0 ? tags : fallback.detectedFocusTags,
    primaryFocus:
      typeof raw.primaryFocus === 'string' && raw.primaryFocus.trim()
        ? raw.primaryFocus.trim()
        : fallback.primaryFocus,
    sharedPatternSummary:
      typeof raw.sharedPatternSummary === 'string' &&
      raw.sharedPatternSummary.trim()
        ? raw.sharedPatternSummary.trim()
        : fallback.sharedPatternSummary,
    recommendedModuleOrder: applyLearningStyleBoost(
      rawModules.length > 0 ? rawModules : fallback.recommendedModuleOrder,
      learningStyle
    ),
    difficultyTier: tier,
    analyzedBy: raw.analyzedBy === 'ai' ? 'ai' : 'rules',
    updatedAt: new Date().toISOString(),
  };
}
