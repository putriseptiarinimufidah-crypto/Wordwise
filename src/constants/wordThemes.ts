import { WordBankEntry, WordTheme } from '../types';

export interface WordThemeOption {
  value: 'All' | WordTheme;
  shortLabel: string;
  sessionTag?: string;
  group: 'curriculum' | 'classic';
}

export const WORD_THEME_OPTIONS: WordThemeOption[] = [
  { value: 'All', shortLabel: 'All Words (Open Library)', group: 'curriculum' },
  { value: 'Action Verbs', shortLabel: '🏃 Action Verbs', sessionTag: 'Action Verbs', group: 'curriculum' },
  { value: 'Sports', shortLabel: '⚽ Sports (Dasher Unit 5)', sessionTag: 'Dasher 5 · Unit 5: Sports', group: 'curriculum' },
  { value: 'Present Continuous', shortLabel: '⏳ Present Continuous (-ing)', sessionTag: 'Present Continuous', group: 'curriculum' },
  { value: 'Daily Expressions', shortLabel: '💬 Daily Expressions', sessionTag: 'Daily Expressions', group: 'curriculum' },
  { value: 'Grammar Power Words', shortLabel: '⚡ Grammar Power Words', sessionTag: 'Grammar Power Words', group: 'curriculum' },
  { value: 'People & Relationships', shortLabel: 'S1 · People & Relationships', sessionTag: 'Session 1', group: 'curriculum' },
  { value: 'Daily Routines', shortLabel: 'S2 · Daily Routines', sessionTag: 'Session 2', group: 'curriculum' },
  { value: 'Home & Household', shortLabel: 'S3 · Home & Household', sessionTag: 'Session 3', group: 'curriculum' },
  { value: 'Food & Drinks', shortLabel: 'S4 · Food & Drinks', sessionTag: 'Session 4', group: 'curriculum' },
  { value: 'School & Learning', shortLabel: 'S5 · School & Learning', sessionTag: 'Session 5', group: 'curriculum' },
  { value: 'Feelings & Emotions', shortLabel: 'S6 · Feelings & Emotions', sessionTag: 'Session 6', group: 'curriculum' },
  { value: 'Places & Transportation', shortLabel: 'S7 · Places & Travel', sessionTag: 'Session 7', group: 'curriculum' },
  { value: 'Weather & Nature', shortLabel: 'S8 · Weather & Nature', sessionTag: 'Session 8', group: 'curriculum' },
  { value: 'Hobbies & Activities', shortLabel: 'S9 · Hobbies & Activities', sessionTag: 'Session 9', group: 'curriculum' },
  { value: 'Health & Body', shortLabel: 'S10 · Health & Body', sessionTag: 'Session 10', group: 'curriculum' },
  { value: 'Places', shortLabel: '🏞️ Places', group: 'classic' },
  { value: 'Animals', shortLabel: '🐬 Animals', group: 'classic' },
  { value: 'Nature', shortLabel: '🌿 Nature', group: 'classic' },
  { value: 'Emotions & Actions', shortLabel: '😄 Emotions & Actions', group: 'classic' },
  { value: 'Family & Friends', shortLabel: '👨‍👩‍👧 Family & Friends', group: 'classic' },
  { value: 'Food & Daily Life', shortLabel: '🍎 Food & Daily Life', group: 'classic' },
];

export function doesWordMatchTheme(w: WordBankEntry, themeVal: 'All' | WordTheme): boolean {
  if (themeVal === 'All') return true;
  if (w.theme === themeVal || w.legacyTheme === themeVal) return true;
  const meta = WORD_THEME_OPTIONS.find((t) => t.value === themeVal);
  if (meta?.sessionTag && w.sessions?.includes(meta.sessionTag)) {
    return true;
  }
  return false;
}
