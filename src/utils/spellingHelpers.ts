import { LearnerTrack, SpellingTask, WordBankEntry } from '../types';

const PHONICS_PATTERNS: { pattern: string; label: string }[] = [
  { pattern: 'AUGH', label: 'AUGH (-gh- /f/ team)' },
  { pattern: 'OUGH', label: 'OUGH spelling pattern' },
  { pattern: 'IGH', label: 'IGH long /i/ team' },
  { pattern: 'TION', label: '-TION suffix' },
  { pattern: 'SH', label: 'SH digraph' },
  { pattern: 'CH', label: 'CH digraph' },
  { pattern: 'TH', label: 'TH digraph' },
  { pattern: 'WH', label: 'WH digraph' },
  { pattern: 'PH', label: 'PH (/f/) digraph' },
  { pattern: 'CK', label: 'CK ending' },
  { pattern: 'NG', label: 'NG nasal blend' },
  { pattern: 'NK', label: 'NK nasal blend' },
  { pattern: 'EE', label: 'EE vowel team' },
  { pattern: 'EA', label: 'EA vowel team' },
  { pattern: 'OO', label: 'OO vowel team' },
  { pattern: 'AI', label: 'AI vowel team' },
  { pattern: 'AY', label: 'AY vowel team' },
  { pattern: 'OA', label: 'OA vowel team' },
  { pattern: 'OW', label: 'OW vowel team' },
  { pattern: 'OU', label: 'OU vowel team' },
  { pattern: 'AR', label: 'AR r-controlled' },
  { pattern: 'ER', label: 'ER r-controlled' },
  { pattern: 'IR', label: 'IR r-controlled' },
  { pattern: 'OR', label: 'OR r-controlled' },
  { pattern: 'UR', label: 'UR r-controlled' },
  { pattern: 'BL', label: 'BL blend' },
  { pattern: 'CL', label: 'CL blend' },
  { pattern: 'FL', label: 'FL blend' },
  { pattern: 'GL', label: 'GL blend' },
  { pattern: 'PL', label: 'PL blend' },
  { pattern: 'BR', label: 'BR blend' },
  { pattern: 'CR', label: 'CR blend' },
  { pattern: 'DR', label: 'DR blend' },
  { pattern: 'FR', label: 'FR blend' },
  { pattern: 'GR', label: 'GR blend' },
  { pattern: 'TR', label: 'TR blend' },
  { pattern: 'ST', label: 'ST blend' },
  { pattern: 'SP', label: 'SP blend' },
  { pattern: 'SW', label: 'SW blend' },
  { pattern: 'SL', label: 'SL blend' },
];

/**
 * Deterministic-seeded or random Fisher-Yates shuffle that avoids returning
 * the original unshuffled order or trivial reverse order when distinct letters exist.
 */
export function shuffleLetters(letters: string[]): string[] {
  if (letters.length <= 1) return [...letters];
  const uniqueCount = new Set(letters).size;
  if (uniqueCount <= 1) return [...letters];

  const original = letters.join('');
  const reversed = [...letters].reverse().join('');

  for (let attempt = 0; attempt < 12; attempt++) {
    const arr = [...letters];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const candidate = arr.join('');
    if (candidate !== original && (letters.length <= 3 || candidate !== reversed)) {
      return arr;
    }
  }

  // Fallback rotation guaranteed different from original
  return [...letters.slice(1), letters[0]];
}

export function estimateSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return 1;
  if (clean.length <= 3) return 1;
  const trimmed = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  const matches = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, matches ? matches.length : 1);
}

export function findPhonicsPatternBlank(upperWord: string): {
  missingIndex: number;
  missingPattern: string;
  blankLength: number;
  displayWord: string;
  focusPattern: string;
} {
  for (const item of PHONICS_PATTERNS) {
    const idx = upperWord.indexOf(item.pattern);
    if (idx !== -1) {
      const blanks = '_'.repeat(item.pattern.length);
      return {
        missingIndex: idx,
        missingPattern: item.pattern,
        blankLength: item.pattern.length,
        displayWord:
          upperWord.slice(0, idx) + blanks + upperWord.slice(idx + item.pattern.length),
        focusPattern: item.label,
      };
    }
  }

  // Fallback: pick an interior vowel if present, otherwise middle consonant
  const chars = upperWord.split('');
  const vowelIdx = chars.findIndex((ch, i) => i > 0 && i < chars.length - 1 && 'AEIOU'.includes(ch));
  let missingIdx = vowelIdx;
  if (missingIdx === -1) {
    missingIdx = Math.min(Math.max(1, Math.floor(upperWord.length / 2)), upperWord.length - 1);
    if (upperWord[missingIdx] === ' ') {
      const nextAlpha = chars.findIndex((ch, idx) => idx > missingIdx && ch !== ' ');
      missingIdx = nextAlpha !== -1 ? nextAlpha : 0;
    }
  }

  return {
    missingIndex: missingIdx,
    missingPattern: upperWord[missingIdx] || '',
    blankLength: 1,
    displayWord: upperWord.slice(0, missingIdx) + '_' + upperWord.slice(missingIdx + 1),
    focusPattern: 'Core Vowel & Letter Slot',
  };
}

const COMMON_TRAP_MAP: Record<string, string> = {
  BEAUTIFUL: 'beautifull',
  LAUGHED: 'laft',
  FRIEND: 'freind',
  USUALLY: 'usuallly',
  DOLPHIN: 'dolfin',
  CHEETAH: 'cheeta',
  SQUIRREL: 'squirel',
  WENT: 'goed',
  WATERFALL: 'waterfal',
  COURAGEOUS: 'couragous',
  CLAPPING: 'claping',
  RUNNING: 'runing',
  WRITING: 'writting',
  TOMORROW: 'tomorow',
  BECAUSE: 'becuase',
  INTERESTING: 'intresting',
  COMFORTABLE: 'comftable',
  DELICIOUS: 'delicius',
};

export function buildSpellingTaskFromWordEntry(
  entry: WordBankEntry,
  track: LearnerTrack,
  difficultyTier?: 'early' | 'elementary' | 'intermediate' | 'advanced'
): SpellingTask {
  const upper = entry.word
    .toUpperCase()
    .replace(/[^A-Z\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  const letterList = upper.replace(/\s+/g, '').split('');
  const scramble = shuffleLetters(letterList);
  const blank = findPhonicsPatternBlank(upper);
  const syllableCount = estimateSyllables(upper);

  const escapedWord = entry.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regexWord = new RegExp(`\\b${escapedWord}\\b`, 'i');
  const sentenceBlank =
    entry.example && regexWord.test(entry.example)
      ? entry.example.replace(regexWord, '_____')
      : `I practiced using and spelling "_____" in class today.`;

  const commonMistake = COMMON_TRAP_MAP[upper] || undefined;

  return {
    id: `spell_${entry.id}_${track}`,
    word: upper,
    displayWord: blank.displayWord,
    missingIndex: blank.missingIndex,
    missingLetter: blank.missingPattern,
    blankLength: blank.blankLength,
    focusPattern: blank.focusPattern,
    syllableCount,
    commonMistake,
    targetTrack: track,
    difficultyTier:
      difficultyTier || (track === 'phonics-starter' ? 'elementary' : 'intermediate'),
    phonicsRule:
      entry.errorNote ||
      (track === 'phonics-starter'
        ? `Listen for the ${blank.focusPattern} in "${entry.word}".`
        : `Break "${entry.word}" into ${syllableCount} syllable(s) and check tricky letter teams.`),
    scramble,
    sentence: sentenceBlank,
    hint:
      entry.errorNote ||
      `${syllableCount} syllable(s) · Starts with "${upper[0]}" · Pattern: ${blank.focusPattern}`,
    theme: entry.theme,
    legacyTheme: entry.legacyTheme,
    sessions: entry.sessions,
    grammarCategory: entry.grammarCategory || 'Core Vocabulary',
    isReviewWord: entry.isReviewWord,
    meaning: entry.meaning,
    ipaUS: entry.ipaUS || entry.ipa,
    ipaUK: entry.ipaUK,
    writingTip: entry.writingTip,
    collocations: entry.collocations,
    dialogue: entry.dialogue,
  };
}

export function upgradeLegacySpellingTask(
  task: SpellingTask,
  track: LearnerTrack,
  difficultyTier?: 'early' | 'elementary' | 'intermediate' | 'advanced'
): SpellingTask {
  const upper = task.word
    .toUpperCase()
    .replace(/[^A-Z\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const letters = upper.replace(/\s+/g, '').split('');
  const blank = findPhonicsPatternBlank(upper);
  const syllableCount = task.syllableCount || estimateSyllables(upper);

  return {
    ...task,
    word: upper,
    displayWord: blank.displayWord,
    missingIndex: blank.missingIndex,
    missingLetter: blank.missingPattern,
    blankLength: blank.blankLength,
    focusPattern: task.focusPattern || blank.focusPattern,
    syllableCount,
    commonMistake: task.commonMistake || COMMON_TRAP_MAP[upper],
    targetTrack: task.targetTrack || track,
    difficultyTier:
      task.difficultyTier ||
      difficultyTier ||
      (track === 'phonics-starter' ? 'elementary' : 'intermediate'),
    scramble: shuffleLetters(letters),
  };
}
