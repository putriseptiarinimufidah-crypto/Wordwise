import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  AgeGroup,
  DifficultyTier,
  EnglishAccent,
  WordBankEntry,
  WordTheme,
} from '../types';
import { WORD_THEME_OPTIONS, doesWordMatchTheme } from '../constants/wordThemes';
import { FlashcardVisual } from './FlashcardVisual';
import {
  getGlobalAccent,
  playSound,
  setGlobalAccent,
  speakSentenceWithAccent,
  speakWordWithAccent,
  stopSpeech,
} from '../utils/audio';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Grid2X2,
  HelpCircle,
  ImagePlus,
  Layers,
  Lightbulb,
  Plus,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';

type FlashcardStudioMode = 'flip' | 'match' | 'wordle';
type MatchFormat = 'image-word' | 'image-meaning';
type LetterEval = 'correct' | 'present' | 'absent' | 'empty';

interface FlashcardsModuleProps {
  wordBank: WordBankEntry[];
  initialTheme?: 'All' | WordTheme;
  presetKey?: number;
  ageGroup?: AgeGroup;
  difficultyTier?: DifficultyTier;
  studentName?: string;
  onScoreReward: (pts: number) => void;
  onUpdateWordStatus?: (wordId: string, nextStatus: WordBankEntry['status']) => void;
  onUpdateWordEntry?: (wordId: string, patch: Partial<WordBankEntry>) => void;
  onAddNewWordCustom?: (wordStr: string, theme?: string) => Promise<void>;
  isLoadingAI?: boolean;
  onJumpToWordCards: (theme: 'All' | WordTheme) => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function evaluateWordleGuess(guess: string, target: string): LetterEval[] {
  const g = guess.toUpperCase().split('');
  const t = target.toUpperCase().split('');
  const result: LetterEval[] = new Array(t.length).fill('absent');
  const remaining: Record<string, number> = {};

  for (let i = 0; i < t.length; i++) {
    if (g[i] === t[i]) {
      result[i] = 'correct';
    } else {
      remaining[t[i]] = (remaining[t[i]] || 0) + 1;
    }
  }

  for (let i = 0; i < t.length; i++) {
    if (result[i] === 'correct') continue;
    const ch = g[i];
    if (remaining[ch] && remaining[ch] > 0) {
      result[i] = 'present';
      remaining[ch] -= 1;
    }
  }

  return result;
}

const EVAL_PRIORITY: Record<LetterEval, number> = {
  empty: 0,
  absent: 1,
  present: 2,
  correct: 3,
};

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

export const FlashcardsModule: React.FC<FlashcardsModuleProps> = ({
  wordBank,
  initialTheme,
  presetKey,
  ageGroup = '11-13',
  difficultyTier = 'intermediate',
  studentName,
  onScoreReward,
  onUpdateWordStatus,
  onUpdateWordEntry,
  onAddNewWordCustom,
  isLoadingAI = false,
  onJumpToWordCards,
}) => {
  const [studioMode, setStudioMode] = useState<FlashcardStudioMode>('flip');
  const [selectedTheme, setSelectedTheme] = useState<'All' | WordTheme>(
    initialTheme || 'Action Verbs'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAccent, setActiveAccent] = useState<EnglishAccent>(getGlobalAccent());
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [quickAddInput, setQuickAddInput] = useState('');

  // --- Flip Cards State ---
  const [deckOrderIds, setDeckOrderIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [visualFirstMode, setVisualFirstMode] = useState(
    () => initialTheme === 'Sports'
  );
  const [autoSpeakOnNext, setAutoSpeakOnNext] = useState(false);
  const [flippedRewardedIds, setFlippedRewardedIds] = useState<Record<string, boolean>>({});
  const [showImageEditor, setShowImageEditor] = useState(false);
  const [imageUrlDraft, setImageUrlDraft] = useState('');

  // --- Match Mode State ---
  const [matchFormat, setMatchFormat] = useState<MatchFormat>('image-word');
  const [pairCount, setPairCount] = useState<4 | 6 | 8>(6);
  const [matchRoundSeed, setMatchRoundSeed] = useState(0);
  const [selectedVisualId, setSelectedVisualId] = useState<string | null>(null);
  const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mismatchPair, setMismatchPair] = useState<{ v: string; t: string } | null>(null);
  const [matchAttempts, setMatchAttempts] = useState(0);
  const [matchStreak, setMatchStreak] = useState(0);
  const [matchRoundRewarded, setMatchRoundRewarded] = useState(false);

  // --- Wordle Guess State ---
  const [wordleLengthFilter, setWordleLengthFilter] = useState<'all' | 'short' | 'long'>('all');
  const [wordleIndex, setWordleIndex] = useState(0);
  const [wordleSeed, setWordleSeed] = useState(0);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [wordleStatus, setWordleStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [wordleNotice, setWordleNotice] = useState<string | null>(null);
  const [showPictureClue, setShowPictureClue] = useState(true);
  const [showMeaningClue, setShowMeaningClue] = useState(false);
  const [revealedHintPos, setRevealedHintPos] = useState<number[]>([]);

  useEffect(() => {
    if (initialTheme) {
      setSelectedTheme(initialTheme);
    }
  }, [initialTheme, presetKey]);

  useEffect(() => {
    if (selectedTheme === 'Sports') {
      setVisualFirstMode(true);
    }
  }, [selectedTheme]);

  useEffect(() => {
    setShowImageEditor(false);
  }, [currentIndex, selectedTheme]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matches = wordBank.filter((w) => {
      const themeMatch = doesWordMatchTheme(w, selectedTheme);
      if (!themeMatch) return false;
      if (!q) return true;
      return (
        w.word.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        (w.meaningId && w.meaningId.toLowerCase().includes(q))
      );
    });
    if (selectedTheme === 'Sports') {
      return [...matches].sort(
        (a, b) => Number(Boolean(b.imageUrl)) - Number(Boolean(a.imageUrl))
      );
    }
    return matches;
  }, [wordBank, selectedTheme, searchQuery]);

  // Keep Flip deck ordered or shuffled cleanly
  useEffect(() => {
    setDeckOrderIds(filteredCards.map((c) => c.id));
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [filteredCards]);

  const orderedDeck = useMemo(() => {
    const byId = new Map(filteredCards.map((c) => [c.id, c]));
    const resolved = deckOrderIds
      .map((id) => byId.get(id))
      .filter((x): x is WordBankEntry => Boolean(x));
    return resolved.length > 0 ? resolved : filteredCards;
  }, [filteredCards, deckOrderIds]);

  const currentCard = orderedDeck[currentIndex] || orderedDeck[0] || null;

  const handleAccentSwitch = (accent: EnglishAccent) => {
    playSound('click');
    setActiveAccent(accent);
    setGlobalAccent(accent);
  };

  const handleShuffleDeck = () => {
    playSound('pop');
    setDeckOrderIds(shuffleArray(orderedDeck.map((c) => c.id)));
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const goToCard = useCallback(
    (nextIdx: number) => {
      if (orderedDeck.length === 0) return;
      const bounded = ((nextIdx % orderedDeck.length) + orderedDeck.length) % orderedDeck.length;
      setCurrentIndex(bounded);
      setIsFlipped(false);
      playSound('click');
      if (autoSpeakOnNext && orderedDeck[bounded]) {
        speakWordWithAccent(orderedDeck[bounded].word, activeAccent);
      }
    },
    [orderedDeck, autoSpeakOnNext, activeAccent]
  );

  // Keyboard shortcuts in Flip mode
  useEffect(() => {
    if (studioMode !== 'flip') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        playSound('click');
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        goToCard(currentIndex + 1);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        goToCard(currentIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [studioMode, currentIndex, goToCard]);

  // --- Match Mode Deck Construction ---
  const effectivePairCount = Math.min(pairCount, Math.max(0, filteredCards.length));

  const matchRoundItems = useMemo(() => {
    if (filteredCards.length === 0) return [];
    const pool = shuffleArray(filteredCards).slice(0, Math.max(2, effectivePairCount));
    return pool;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredCards, effectivePairCount, matchRoundSeed]);

  const visualColumn = useMemo(() => shuffleArray(matchRoundItems), [matchRoundItems]);
  const textColumn = useMemo(() => shuffleArray(matchRoundItems), [matchRoundItems]);

  const startNewMatchRound = () => {
    playSound('pop');
    setMatchRoundSeed((s) => s + 1);
    setSelectedVisualId(null);
    setSelectedTextId(null);
    setMatchedIds([]);
    setMismatchPair(null);
    setMatchAttempts(0);
    setMatchStreak(0);
    setMatchRoundRewarded(false);
  };

  useEffect(() => {
    setSelectedVisualId(null);
    setSelectedTextId(null);
    setMatchedIds([]);
    setMismatchPair(null);
    setMatchAttempts(0);
    setMatchStreak(0);
    setMatchRoundRewarded(false);
  }, [selectedTheme, pairCount, matchFormat]);

  const evaluateMatchSelection = (visualId: string | null, textId: string | null) => {
    if (!visualId || !textId) return;
    setMatchAttempts((a) => a + 1);
    if (visualId === textId) {
      playSound('success');
      const nextMatched = [...matchedIds, visualId];
      setMatchedIds(nextMatched);
      setMatchStreak((s) => s + 1);
      setSelectedVisualId(null);
      setSelectedTextId(null);

      const matchedEntry = matchRoundItems.find((m) => m.id === visualId);
      if (matchedEntry) {
        speakWordWithAccent(matchedEntry.word, activeAccent);
      }

      if (nextMatched.length === matchRoundItems.length && !matchRoundRewarded) {
        setMatchRoundRewarded(true);
        onScoreReward(30);
      }
    } else {
      playSound('wrong');
      setMatchStreak(0);
      setMismatchPair({ v: visualId, t: textId });
      window.setTimeout(() => {
        setMismatchPair(null);
        setSelectedVisualId(null);
        setSelectedTextId(null);
      }, 650);
    }
  };

  // --- Wordle Deck & Evaluation ---
  const wordlePool = useMemo(() => {
    const base = filteredCards.filter((w) => /^[a-zA-Z]{3,9}$/.test(w.word.trim()));
    const lengthFiltered = base.filter((w) => {
      const len = w.word.trim().length;
      if (wordleLengthFilter === 'short') return len >= 3 && len <= 5;
      if (wordleLengthFilter === 'long') return len >= 6 && len <= 9;
      return true;
    });
    return lengthFiltered.length > 0 ? lengthFiltered : base;
  }, [filteredCards, wordleLengthFilter]);

  const orderedWordlePool = useMemo(() => {
    return shuffleArray(wordlePool);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordlePool, wordleSeed]);

  const wordleEntry =
    orderedWordlePool[wordleIndex % Math.max(1, orderedWordlePool.length)] || null;
  const targetWordUpper = wordleEntry ? wordleEntry.word.trim().toUpperCase() : '';
  const wordLen = targetWordUpper.length || 5;

  const resetWordleForNext = (advance: boolean = true) => {
    playSound('click');
    if (advance) {
      setWordleIndex((i) => i + 1);
    } else {
      setWordleSeed((s) => s + 1);
      setWordleIndex(0);
    }
    setGuesses([]);
    setCurrentGuess('');
    setWordleStatus('playing');
    setWordleNotice(null);
    setShowMeaningClue(false);
    setRevealedHintPos([]);
  };

  useEffect(() => {
    setGuesses([]);
    setCurrentGuess('');
    setWordleStatus('playing');
    setWordleNotice(null);
    setShowMeaningClue(false);
    setRevealedHintPos([]);
  }, [selectedTheme, wordleLengthFilter]);

  const submitWordleGuess = useCallback(() => {
    if (wordleStatus !== 'playing' || !targetWordUpper) return;
    if (currentGuess.length !== targetWordUpper.length) {
      playSound('wrong');
      setWordleNotice(`Enter all ${targetWordUpper.length} letters before checking.`);
      return;
    }

    const nextGuesses = [...guesses, currentGuess];
    setGuesses(nextGuesses);
    setCurrentGuess('');
    setWordleNotice(null);

    if (currentGuess === targetWordUpper) {
      setWordleStatus('won');
      playSound('success');
      speakWordWithAccent(targetWordUpper.toLowerCase(), activeAccent);
      onScoreReward(35);
    } else if (nextGuesses.length >= 6) {
      setWordleStatus('lost');
      playSound('wrong');
      speakWordWithAccent(targetWordUpper.toLowerCase(), activeAccent);
    } else {
      playSound('pop');
    }
  }, [wordleStatus, targetWordUpper, currentGuess, guesses, activeAccent, onScoreReward]);

  const handleWordleKey = useCallback(
    (key: string) => {
      if (wordleStatus !== 'playing' || !targetWordUpper) return;
      if (key === 'ENTER') {
        submitWordleGuess();
        return;
      }
      if (key === 'BACK') {
        playSound('click');
        setCurrentGuess((prev) => prev.slice(0, -1));
        setWordleNotice(null);
        return;
      }
      if (/^[A-Z]$/.test(key) && currentGuess.length < targetWordUpper.length) {
        playSound('click');
        setCurrentGuess((prev) => prev + key);
        setWordleNotice(null);
      }
    },
    [wordleStatus, targetWordUpper, currentGuess.length, submitWordleGuess]
  );

  // Physical keyboard support for Wordle mode
  useEffect(() => {
    if (studioMode !== 'wordle') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Enter') {
        e.preventDefault();
        handleWordleKey('ENTER');
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleWordleKey('BACK');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleWordleKey(e.key.toUpperCase());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [studioMode, handleWordleKey]);

  const keyboardState = useMemo(() => {
    const map: Record<string, LetterEval> = {};
    if (!targetWordUpper) return map;
    for (const g of guesses) {
      const evals = evaluateWordleGuess(g, targetWordUpper);
      for (let i = 0; i < g.length; i++) {
        const ch = g[i];
        const prev = map[ch] || 'empty';
        if (EVAL_PRIORITY[evals[i]] > EVAL_PRIORITY[prev]) {
          map[ch] = evals[i];
        }
      }
    }
    return map;
  }, [guesses, targetWordUpper]);

  const handleRevealOneLetterHint = () => {
    if (!targetWordUpper || wordleStatus !== 'playing') return;
    const unrevealed = targetWordUpper
      .split('')
      .map((_, idx) => idx)
      .filter((idx) => !revealedHintPos.includes(idx));
    if (unrevealed.length === 0) return;
    const pick = unrevealed[Math.floor(Math.random() * unrevealed.length)];
    playSound('pop');
    setRevealedHintPos((prev) => [...prev, pick]);
  };

  const handleQuickAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onAddNewWordCustom || !quickAddInput.trim()) return;
    await onAddNewWordCustom(
      quickAddInput.trim(),
      selectedTheme === 'All' ? undefined : selectedTheme
    );
    setQuickAddInput('');
    setShowQuickAdd(false);
  };

  const maskedWordleMeaning = useMemo(() => {
    if (!wordleEntry) return '';
    const escaped = wordleEntry.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return wordleEntry.meaning.replace(new RegExp(`\\b${escaped}\\b`, 'gi'), '_____');
  }, [wordleEntry]);

  return (
    <div className="space-y-4">
      {/* HEADER BAR */}
      <div className="bg-[#FFFDF8] rounded-2xl p-4 sm:p-5 border border-[#E2EAD6] shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5D6D5B]">
              <span>Visual Flashcards & Play</span>
              <span aria-hidden="true">·</span>
              <span>{filteredCards.length} cards in deck</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#2E6F3E]">
                {formatAgeGroupLabel(ageGroup)} ({difficultyTier})
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#243028] font-display mt-0.5">
              Flashcards, Match & Wordle
            </h1>
            <p className="text-xs text-[#60705E] mt-0.5">
              Study with picture + word + human audio flip cards, then challenge your memory in Match Mode or Wordle
              {studentName ? ` (${studentName.split(' ')[0]})` : ''}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* US / UK Accent Switcher */}
            <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
              {(['US', 'UK'] as const).map((acc) => (
                <button
                  key={acc}
                  type="button"
                  onClick={() => handleAccentSwitch(acc)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeAccent === acc
                      ? 'bg-[#3B9B54] text-white shadow-xs'
                      : 'text-[#526051] hover:text-[#243028]'
                  }`}
                >
                  {acc} Accent
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                playSound('click');
                onJumpToWordCards(selectedTheme);
              }}
              className="px-3.5 py-2 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] border border-[#D4E0C5] text-xs font-bold text-[#243028] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5 text-[#3B9B54]" />
              <span>Word Cards (IPA)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Mode Switcher + Theme Filter Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-[#EAEFE2]">
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4] self-start">
            {(
              [
                { id: 'flip', label: 'Flip Cards', icon: Layers },
                { id: 'match', label: 'Match Mode', icon: Grid2X2 },
                { id: 'wordle', label: 'Wordle Guess', icon: Sparkles },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = studioMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setStudioMode(tab.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#243028] shadow-xs'
                      : 'text-[#5A6859] hover:text-[#243028]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#3B9B54]' : ''}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedTheme}
              onChange={(e) => {
                playSound('click');
                setSelectedTheme(e.target.value as 'All' | WordTheme);
              }}
              aria-label="Filter flashcards by theme"
              className="bg-[#F2F6EC] text-[#243028] text-xs font-bold px-3 py-2 rounded-xl border border-[#DFE8D4] focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
            >
              {WORD_THEME_OPTIONS.map((opt) => {
                const count = wordBank.filter((w) => doesWordMatchTheme(w, opt.value)).length;
                return (
                  <option key={opt.value} value={opt.value}>
                    {opt.shortLabel} ({count})
                  </option>
                );
              })}
            </select>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#7A8879]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter deck..."
                className="pl-8 pr-3 py-1.5 rounded-xl border border-[#DCE6D0] bg-white text-xs w-40 sm:w-48 focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
              />
            </div>

            {onAddNewWordCustom && (
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setShowQuickAdd((p) => !p);
                }}
                className="px-3 py-1.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Word</span>
              </button>
            )}
          </div>
        </div>

        {/* Popular Open Theme Quick Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              'All',
              'Sports',
              'Action Verbs',
              'Present Continuous',
              'Food & Drinks',
              'Animals',
              'Weather & Nature',
              'Places',
            ] as const
          ).map((themeVal) => {
            const active = selectedTheme === themeVal;
            const count = wordBank.filter((w) => doesWordMatchTheme(w, themeVal)).length;
            return (
              <button
                key={themeVal}
                type="button"
                onClick={() => {
                  playSound('click');
                  setSelectedTheme(themeVal);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#243028] text-white'
                    : 'bg-[#F5F8F0] text-[#4C5C4E] hover:bg-[#EAF1E4] border border-[#E2EAD6]'
                }`}
              >
                {themeVal === 'All' ? 'All Themes' : themeVal} ({count})
              </button>
            );
          })}
        </div>

        {showQuickAdd && onAddNewWordCustom && (
          <form
            onSubmit={handleQuickAddSubmit}
            className="pt-3 border-t border-[#EAEFE2] flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          >
            <input
              type="text"
              value={quickAddInput}
              onChange={(e) => setQuickAddInput(e.target.value)}
              placeholder={`Add a new word into ${selectedTheme === 'All' ? 'your library' : selectedTheme}...`}
              className="flex-1 px-3.5 py-2 rounded-xl border border-[#D4E0C5] bg-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
            />
            <button
              type="submit"
              disabled={isLoadingAI || !quickAddInput.trim()}
              className="px-4 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isLoadingAI ? 'Adding...' : 'Save to Deck'}
            </button>
          </form>
        )}
      </div>

      {/* EMPTY STATE */}
      {filteredCards.length === 0 ? (
        <div className="bg-[#FFFDF8] rounded-3xl p-10 text-center border border-[#E2EAD6]">
          <h2 className="text-base font-bold text-[#243028] font-display">
            No flashcards match your filter
          </h2>
          <p className="text-xs text-[#60705E] mt-1">
            Clear your search or pick "All Themes" to browse the full vocabulary library.
          </p>
        </div>
      ) : null}

      {/* =================================================================== */}
      {/* MODE 1: INTERACTIVE FLIP CARDS                                      */}
      {/* =================================================================== */}
      {studioMode === 'flip' && currentCard && (
        <div className="space-y-4">
          {/* Flip Controls Bar */}
          <div className="bg-[#FFFDF8] rounded-2xl px-4 py-3 border border-[#E2EAD6] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setVisualFirstMode((v) => !v);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  visualFirstMode
                    ? 'bg-[#243028] text-white border-[#243028]'
                    : 'bg-[#F2F6EC] text-[#243028] border-[#DFE8D4]'
                }`}
              >
                {visualFirstMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{visualFirstMode ? 'Visual-First Recall (Word Hidden)' : 'Picture + Word on Front'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setAutoSpeakOnNext((a) => !a);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  autoSpeakOnNext
                    ? 'bg-[#EAF6E5] text-[#225E2E] border-[#3B9B54]'
                    : 'bg-white text-[#5A6859] border-[#DFE8D4]'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Auto-Speak: {autoSpeakOnNext ? 'On' : 'Off'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#5A6859]">
              <span className="font-mono tabular-nums text-[#243028] font-bold">
                Card {currentIndex + 1} of {orderedDeck.length}
              </span>
              <button
                type="button"
                onClick={handleShuffleDeck}
                className="px-3 py-1.5 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] border border-[#DFE8D4] text-xs font-bold text-[#243028] flex items-center gap-1.5 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5 text-[#3B9B54]" />
                <span>Shuffle</span>
              </button>
            </div>
          </div>

          {/* 3D Flip Card Stage */}
          <div className="max-w-2xl mx-auto">
            <div
              role="button"
              tabIndex={0}
              aria-label={`Flashcard for ${currentCard.word}. Click or press Space to flip.`}
              onClick={() => {
                playSound('click');
                setIsFlipped((prev) => !prev);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  playSound('click');
                  setIsFlipped((prev) => !prev);
                }
              }}
              className="relative w-full min-h-[460px] sm:min-h-[500px] cursor-pointer [perspective:1200px] focus:outline-none"
            >
              <div
                className={`relative w-full min-h-[460px] sm:min-h-[500px] transition-transform duration-500 [transform-style:preserve-3d] ${
                  isFlipped ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                {/* FRONT FACE */}
                <div className="absolute inset-0 bg-[#FFFDF8] rounded-[28px] border-2 border-[#DCE6CE] shadow-[0_10px_28px_rgba(68,92,58,0.08)] p-5 sm:p-7 flex flex-col justify-between [backface-visibility:hidden]">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 font-semibold text-[#5A6859]">
                      <span className="text-[#2E6F3E] font-bold">{currentCard.theme}</span>
                      <span aria-hidden="true">·</span>
                      <span className="italic">{currentCard.pos || 'vocabulary'}</span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                        currentCard.status === 'Mastered'
                          ? 'text-[#2E6F3E]'
                          : 'text-[#8A5A00]'
                      }`}
                    >
                      {currentCard.status === 'Mastered' && <CheckCircle2 className="w-3.5 h-3.5" />}
                      <span>{currentCard.status}</span>
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-4 my-2">
                    <div
                      className={
                        currentCard.imageUrl
                          ? 'w-72 h-52 sm:w-88 sm:h-64 rounded-2xl bg-white shadow-xs border border-[#DCE6CE] overflow-hidden'
                          : 'w-44 h-44 sm:w-48 sm:h-48 rounded-3xl shadow-xs border border-black/5 overflow-hidden'
                      }
                    >
                      <FlashcardVisual
                        word={currentCard.word}
                        theme={currentCard.theme}
                        pos={currentCard.pos}
                        imageUrl={currentCard.imageUrl}
                      />
                    </div>

                    {visualFirstMode ? (
                      <div className="text-center space-y-1">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#2E6F3E]">
                          Look at the action — flip for BIG BOLD WORD!
                        </p>
                        <p className="text-xs text-[#6B7A69]">
                          {currentCard.word.length} letters · Tap card or Hear Word to practice
                        </p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <h2 className="text-3xl sm:text-4xl font-black text-[#243028] font-display capitalize tracking-tight">
                          {currentCard.word}
                        </h2>
                        <p className="text-xs font-mono text-[#4B6350] mt-1">
                          {activeAccent === 'UK'
                            ? currentCard.ipaUK || currentCard.ipaUS || currentCard.ipa
                            : currentCard.ipaUS || currentCard.ipa}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#EAEFE2]">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWordWithAccent(currentCard.word, activeAccent);
                        }}
                        className="px-4 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Hear Word ({activeAccent})</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWordWithAccent(currentCard.word, activeAccent, true);
                        }}
                        className="px-3 py-2 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] text-[#243028] border border-[#DFE8D4] text-xs font-bold cursor-pointer"
                      >
                        Slow
                      </button>
                    </div>

                    <span className="text-[11px] font-semibold text-[#6B7A69]">
                      Click card or Space to flip →
                    </span>
                  </div>
                </div>

                {/* BACK FACE — BIG BOLD WORD + ACTION + INDONESIAN MEANING */}
                <div className="absolute inset-0 bg-[#FFFDF8] rounded-[28px] border-2 border-[#3B9B54] shadow-[0_10px_28px_rgba(59,155,84,0.12)] p-5 sm:p-6 flex flex-col justify-between [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-[#5A6859]">
                      <span className="font-bold text-[#2E6F3E]">{currentCard.theme}</span>
                      <span aria-hidden="true">·</span>
                      <span className="italic">{currentCard.pos || 'vocabulary'}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {onUpdateWordEntry && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setImageUrlDraft(currentCard.imageUrl || '');
                            setShowImageEditor((prev) => !prev);
                          }}
                          className="text-[11px] font-bold text-[#2E6F3E] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <ImagePlus className="w-3.5 h-3.5" />
                          <span>{currentCard.imageUrl ? 'Edit Photo' : 'Photo URL'}</span>
                        </button>
                      )}
                      <div
                        className={
                          currentCard.imageUrl
                            ? 'w-12 h-9 rounded-lg overflow-hidden bg-white border border-[#DCE6CE]'
                            : 'w-9 h-9 rounded-xl overflow-hidden border border-black/5'
                        }
                      >
                        <FlashcardVisual
                          word={currentCard.word}
                          theme={currentCard.theme}
                          pos={currentCard.pos}
                          imageUrl={currentCard.imageUrl}
                        />
                      </div>
                    </div>
                  </div>

                  {/* BIG BOLD WORD CENTERPIECE (Matches printed Back Flashcard) */}
                  <div className="bg-white rounded-2xl border border-[#E4ECD8] px-4 py-4 sm:py-5 text-center shadow-xs">
                    <h2 className="text-4xl sm:text-5xl md:text-[52px] font-black tracking-tight text-[#243028] font-display capitalize leading-none">
                      {currentCard.word}
                    </h2>
                    <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-[#4B6350] mt-2">
                      <span>US {currentCard.ipaUS || currentCard.ipa}</span>
                      {currentCard.ipaUK && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>UK {currentCard.ipaUK}</span>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWordWithAccent(currentCard.word, activeAccent);
                        }}
                        className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EAF6E5] hover:bg-[#D8EED1] text-[#1F5E30] font-sans font-bold text-[11px] cursor-pointer"
                        title="Hear pronunciation"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Hear</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 my-1.5 overflow-y-auto pr-0.5">
                    {showImageEditor && onUpdateWordEntry && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="p-2.5 rounded-2xl bg-[#F2F6EC] border border-[#DCE6CE] flex flex-wrap items-center gap-1.5"
                      >
                        <input
                          type="url"
                          value={imageUrlDraft}
                          onChange={(e) => setImageUrlDraft(e.target.value)}
                          placeholder="Paste image URL (https://...)"
                          className="flex-1 min-w-[160px] px-2.5 py-1.5 rounded-xl bg-white border border-[#D4E0C5] text-xs text-[#243028] focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            playSound('click');
                            onUpdateWordEntry(currentCard.id, {
                              imageUrl: imageUrlDraft.trim() || undefined,
                            });
                            setShowImageEditor(false);
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-[#3B9B54] text-white text-[11px] font-bold cursor-pointer"
                        >
                          Apply
                        </button>
                        {currentCard.imageUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              playSound('click');
                              setImageUrlDraft('');
                              onUpdateWordEntry(currentCard.id, { imageUrl: undefined });
                              setShowImageEditor(false);
                            }}
                            className="px-2 py-1.5 rounded-xl bg-white border border-[#D4E0C5] text-[11px] font-bold text-[#5A6859] cursor-pointer"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                    )}

                    {/* Action / English Definition + Indonesian Meaning */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                      {currentCard.meaningId && (
                        <div className="sm:col-span-5 p-3 rounded-2xl bg-[#EAF6E5] border border-[#BFE2C6] flex flex-col justify-center">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#2E6F3E]">
                            Arti (Indonesia)
                          </span>
                          <span className="text-base sm:text-lg font-black text-[#1B4A27] capitalize mt-0.5 leading-tight">
                            {currentCard.meaningId}
                          </span>
                        </div>
                      )}
                      <div
                        className={`${
                          currentCard.meaningId ? 'sm:col-span-7' : 'sm:col-span-12'
                        } p-3 rounded-2xl bg-[#F4F8EE] border border-[#DCE6CE] flex flex-col justify-center`}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#49634C] block mb-0.5">
                          Action & English Meaning
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-[#243028] leading-snug">
                          {currentCard.shortMeaning || currentCard.meaning}
                        </p>
                      </div>
                    </div>

                    {currentCard.example && (
                      <div className="p-2.5 sm:p-3 rounded-2xl bg-[#F2F7FD] border border-[#D4E4F7] flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#2C5282] block mb-0.5">
                            Example Sentence
                          </span>
                          <p className="text-xs sm:text-sm italic text-[#1E3A5F] font-medium leading-snug">
                            "{currentCard.example}"
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakSentenceWithAccent(currentCard.example, activeAccent);
                          }}
                          className="p-2 rounded-xl bg-white hover:bg-[#E1EFFD] border border-[#C6DDF7] text-[#1D4ED8] shrink-0 cursor-pointer"
                          title="Hear example sentence"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {(currentCard.errorNote || currentCard.writingTip) && (
                      <p className="text-[11px] text-[#6B4E16] bg-[#FFF8E1] border border-[#F3DF9E] px-3 py-1.5 rounded-xl">
                        <strong>Tip:</strong> {currentCard.errorNote || currentCard.writingTip}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#EAEFE2]">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playSound('click');
                          onUpdateWordStatus?.(currentCard.id, 'Learning');
                          goToCard(currentIndex + 1);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-[#FFF6DF] hover:bg-[#FCEBBF] border border-[#EED285] text-[#7A5400] text-xs font-bold cursor-pointer"
                      >
                        Practice Again
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playSound('success');
                          onUpdateWordStatus?.(currentCard.id, 'Mastered');
                          if (!flippedRewardedIds[currentCard.id]) {
                            setFlippedRewardedIds((p) => ({ ...p, [currentCard.id]: true }));
                            onScoreReward(10);
                          }
                          goToCard(currentIndex + 1);
                        }}
                        className="px-4 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Know It ✓</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWordWithAccent(currentCard.word, activeAccent);
                      }}
                      className="px-3 py-2 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] text-[#243028] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[#3B9B54]" />
                      <span>Pronounce</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Prev / Next Navigation Controls */}
            <div className="flex items-center justify-between gap-3 mt-4">
              <button
                type="button"
                onClick={() => goToCard(currentIndex - 1)}
                className="px-4 py-2.5 rounded-xl bg-[#FFFDF8] hover:bg-[#F2F6EC] border border-[#DCE6CE] text-xs font-bold text-[#243028] flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs text-[#60705E] hidden sm:inline">
                Shortcuts: Space to flip · Left / Right arrows to move
              </span>

              <button
                type="button"
                onClick={() => goToCard(currentIndex + 1)}
                className="px-4 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next Card</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Clickable Deck Strip */}
          <div className="bg-[#FFFDF8] rounded-2xl p-3.5 border border-[#E2EAD6]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#3D4E3F]">
                Deck Preview ({orderedDeck.length} cards)
              </span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {orderedDeck.map((card, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => goToCard(idx)}
                    className={`shrink-0 flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#EAF6E5] border-[#3B9B54] text-[#243028] shadow-xs'
                        : 'bg-white border-[#E4ECD8] text-[#5A6859] hover:border-[#C2D4B3]'
                    }`}
                  >
                    <div
                      className={
                        card.imageUrl
                          ? 'w-11 h-8 rounded-lg overflow-hidden bg-white border border-[#E4ECD8] shrink-0'
                          : 'w-8 h-8 rounded-lg overflow-hidden shrink-0'
                      }
                    >
                      <FlashcardVisual
                        word={card.word}
                        theme={card.theme}
                        pos={card.pos}
                        imageUrl={card.imageUrl}
                      />
                    </div>
                    <div className="pr-1">
                      <div className="text-xs font-bold capitalize leading-tight">
                        {visualFirstMode && !active ? `Card #${idx + 1}` : card.word}
                      </div>
                      <div className="text-[10px] text-[#6B7A69]">{card.status}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODE 2: MATCH MODE (VISUAL <-> WORD / MEANING)                      */}
      {/* =================================================================== */}
      {studioMode === 'match' && filteredCards.length >= 2 && (
        <div className="space-y-4">
          {/* Match Toolbar */}
          <div className="bg-[#FFFDF8] rounded-2xl p-4 border border-[#E2EAD6] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
                {(
                  [
                    { id: 'image-word', label: 'Image ↔ Word' },
                    { id: 'image-meaning', label: 'Image ↔ Meaning' },
                  ] as const
                ).map((fmt) => (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setMatchFormat(fmt.id);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      matchFormat === fmt.id
                        ? 'bg-white text-[#243028] shadow-xs'
                        : 'text-[#5A6859]'
                    }`}
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
                {([4, 6, 8] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    disabled={filteredCards.length < cnt && cnt !== 4}
                    onClick={() => {
                      playSound('click');
                      setPairCount(cnt);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer disabled:opacity-40 ${
                      pairCount === cnt
                        ? 'bg-[#3B9B54] text-white'
                        : 'text-[#5A6859]'
                    }`}
                  >
                    {cnt} Pairs
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold text-[#243028]">
              <span>
                Matched: {matchedIds.length}/{matchRoundItems.length}
              </span>
              <span aria-hidden="true" className="text-[#B7C6B1]">·</span>
              <span>Attempts: {matchAttempts}</span>
              <span aria-hidden="true" className="text-[#B7C6B1]">·</span>
              <span className="text-[#2E6F3E]">Streak: {matchStreak}</span>
              <button
                type="button"
                onClick={startNewMatchRound}
                className="px-3.5 py-1.5 rounded-xl bg-[#243028] hover:bg-[#324237] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>New Round</span>
              </button>
            </div>
          </div>

          {matchedIds.length === matchRoundItems.length && matchRoundItems.length > 0 ? (
            <div className="bg-[#FFFDF8] rounded-[28px] p-8 border-2 border-[#3B9B54] text-center space-y-3 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#EAF6E5] text-[#2E6F3E] flex items-center justify-center mx-auto">
                <Trophy className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-extrabold text-[#243028] font-display">
                Round Complete! +30 XP
              </h2>
              <p className="text-xs text-[#5A6859]">
                You matched all {matchRoundItems.length} pairs in {matchAttempts} attempts (
                {Math.round((matchRoundItems.length / Math.max(1, matchAttempts)) * 100)}% accuracy).
              </p>
              <button
                type="button"
                onClick={startNewMatchRound}
                className="px-5 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold cursor-pointer"
              >
                Play Another Round
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Left Column: Visual Illustrations */}
              <div className="bg-[#FFFDF8] rounded-3xl p-4 sm:p-5 border border-[#E2EAD6] space-y-3">
                <div className="text-xs font-bold text-[#3D4E3F] flex items-center justify-between">
                  <span>1. Pick a Picture Card</span>
                  <span className="text-[11px] font-medium text-[#6B7A69]">Tap speaker for audio hint</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {visualColumn.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isSelected = selectedVisualId === item.id;
                    const isMismatch = mismatchPair?.v === item.id;
                    return (
                      <div
                        key={item.id}
                        role="button"
                        tabIndex={isMatched ? -1 : 0}
                        onClick={() => {
                          if (isMatched || mismatchPair) return;
                          playSound('click');
                          const nextV = isSelected ? null : item.id;
                          setSelectedVisualId(nextV);
                          if (nextV && selectedTextId) {
                            evaluateMatchSelection(nextV, selectedTextId);
                          }
                        }}
                        onKeyDown={(e) => {
                          if ((e.key === 'Enter' || e.key === ' ') && !isMatched && !mismatchPair) {
                            e.preventDefault();
                            const nextV = isSelected ? null : item.id;
                            setSelectedVisualId(nextV);
                            if (nextV && selectedTextId) {
                              evaluateMatchSelection(nextV, selectedTextId);
                            }
                          }
                        }}
                        className={`relative rounded-2xl p-2.5 border-2 transition-all flex flex-col items-center justify-between gap-1.5 ${
                          isMatched
                            ? 'bg-[#EAF6E5] border-[#3B9B54] opacity-65 cursor-default'
                            : isMismatch
                            ? 'bg-rose-50 border-rose-500 scale-[0.98]'
                            : isSelected
                            ? 'bg-[#EEF6FF] border-[#2563EB] ring-2 ring-[#93C5FD] cursor-pointer'
                            : 'bg-white border-[#E2EAD6] hover:border-[#A8C69F] cursor-pointer'
                        }`}
                      >
                        <div
                          className={
                            item.imageUrl
                              ? 'w-32 h-24 rounded-xl bg-white border border-[#EEF2E6] overflow-hidden'
                              : 'w-24 h-24 rounded-xl overflow-hidden'
                          }
                        >
                          <FlashcardVisual
                            word={item.word}
                            theme={item.theme}
                            pos={item.pos}
                            imageUrl={item.imageUrl}
                          />
                        </div>

                        <div className="w-full flex items-center justify-between gap-1">
                          <span className="text-[10px] font-bold text-[#4C5C4E]">
                            {isMatched ? (
                              <span className="inline-flex items-center gap-0.5 text-[#2E6F3E]">
                                <CheckCircle2 className="w-3 h-3" /> Matched
                              </span>
                            ) : isMismatch ? (
                              <span className="inline-flex items-center gap-0.5 text-rose-700">
                                <XCircle className="w-3 h-3" /> Retry
                              </span>
                            ) : isSelected ? (
                              'Selected'
                            ) : (
                              item.pos || 'word'
                            )}
                          </span>

                          {!isMatched && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                speakWordWithAccent(item.word, activeAccent);
                              }}
                              aria-label="Hear audio clue"
                              className="p-1.5 rounded-lg bg-[#F2F6EC] hover:bg-[#DFF0D8] text-[#2E6F3E] cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Matching Words or Meanings */}
              <div className="bg-[#FFFDF8] rounded-3xl p-4 sm:p-5 border border-[#E2EAD6] space-y-3">
                <div className="text-xs font-bold text-[#3D4E3F]">
                  2. Match the {matchFormat === 'image-word' ? 'English Word' : 'Meaning'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {textColumn.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isSelected = selectedTextId === item.id;
                    const isMismatch = mismatchPair?.t === item.id;
                    return (
                      <div
                        key={item.id}
                        role="button"
                        tabIndex={isMatched ? -1 : 0}
                        onClick={() => {
                          if (isMatched || mismatchPair) return;
                          playSound('click');
                          const nextT = isSelected ? null : item.id;
                          setSelectedTextId(nextT);
                          if (selectedVisualId && nextT) {
                            evaluateMatchSelection(selectedVisualId, nextT);
                          }
                        }}
                        onKeyDown={(e) => {
                          if ((e.key === 'Enter' || e.key === ' ') && !isMatched && !mismatchPair) {
                            e.preventDefault();
                            const nextT = isSelected ? null : item.id;
                            setSelectedTextId(nextT);
                            if (selectedVisualId && nextT) {
                              evaluateMatchSelection(selectedVisualId, nextT);
                            }
                          }
                        }}
                        className={`rounded-2xl p-3.5 border-2 transition-all flex items-center justify-between gap-2 min-h-[76px] ${
                          isMatched
                            ? 'bg-[#EAF6E5] border-[#3B9B54] opacity-70 cursor-default'
                            : isMismatch
                            ? 'bg-rose-50 border-rose-500'
                            : isSelected
                            ? 'bg-[#EEF6FF] border-[#2563EB] ring-2 ring-[#93C5FD] cursor-pointer'
                            : 'bg-white border-[#E2EAD6] hover:border-[#A8C69F] cursor-pointer'
                        }`}
                      >
                        <div className="min-w-0">
                          {matchFormat === 'image-word' ? (
                            <>
                              <div className="text-base font-extrabold text-[#243028] font-display capitalize">
                                {item.word}
                              </div>
                              <div className="text-[11px] font-mono text-[#6B7A69]">
                                {activeAccent === 'UK'
                                  ? item.ipaUK || item.ipaUS || item.ipa
                                  : item.ipaUS || item.ipa}
                              </div>
                            </>
                          ) : (
                            <p className="text-xs font-semibold text-[#243028] leading-snug line-clamp-3">
                              {item.meaning}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {isMatched ? (
                            <CheckCircle2 className="w-5 h-5 text-[#3B9B54]" />
                          ) : matchFormat === 'image-word' ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                speakWordWithAccent(item.word, activeAccent);
                              }}
                              aria-label={`Pronounce ${item.word}`}
                              className="p-2 rounded-xl bg-[#F2F6EC] hover:bg-[#DFF0D8] text-[#2E6F3E] cursor-pointer"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* MODE 3: WORDLE / WORD-GUESS MINI-GAME                               */}
      {/* =================================================================== */}
      {studioMode === 'wordle' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Wordle Tile Grid & Keyboard */}
          <div className="lg:col-span-7 bg-[#FFFDF8] rounded-[28px] p-4 sm:p-6 border border-[#E2EAD6] shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-[#243028] font-display">
                  Guess the {wordLen}-Letter Word ({guesses.length}/6 attempts)
                </h2>
                <p className="text-[11px] text-[#60705E]">
                  Green = right spot · Amber = in the word, wrong spot · Gray = not in word
                </p>
              </div>

              <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
                {(
                  [
                    { id: 'all', label: '3–9' },
                    { id: 'short', label: '3–5' },
                    { id: 'long', label: '6–9' },
                  ] as const
                ).map((lenOpt) => (
                  <button
                    key={lenOpt.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setWordleLengthFilter(lenOpt.id);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                      wordleLengthFilter === lenOpt.id
                        ? 'bg-white text-[#243028] shadow-xs'
                        : 'text-[#5A6859]'
                    }`}
                  >
                    {lenOpt.label}
                  </button>
                ))}
              </div>
            </div>

            {!wordleEntry ? (
              <div className="p-8 text-center text-xs text-[#60705E] bg-[#F5F8F0] rounded-2xl">
                No single-word puzzles (3–9 letters) in this filter. Switch to "All Themes" or "3–9" letters!
              </div>
            ) : (
              <>
                {/* 6-Row Dynamic Grid */}
                <div className="flex flex-col items-center gap-2 py-1">
                  {Array.from({ length: 6 }).map((_, rowIdx) => {
                    const isSubmitted = rowIdx < guesses.length;
                    const isActiveRow = rowIdx === guesses.length && wordleStatus === 'playing';
                    const rowStr = isSubmitted
                      ? guesses[rowIdx]
                      : isActiveRow
                      ? currentGuess
                      : '';
                    const evals = isSubmitted
                      ? evaluateWordleGuess(rowStr, targetWordUpper)
                      : null;

                    return (
                      <div key={rowIdx} className="flex items-center gap-1.5 sm:gap-2">
                        {Array.from({ length: wordLen }).map((__, colIdx) => {
                          const typedChar = rowStr[colIdx] || '';
                          const hintChar =
                            isActiveRow && !typedChar && revealedHintPos.includes(colIdx)
                              ? targetWordUpper[colIdx]
                              : '';
                          const evalState = evals ? evals[colIdx] : 'empty';

                          const tileCls =
                            evalState === 'correct'
                              ? 'bg-[#3B9B54] border-[#2E7D42] text-white'
                              : evalState === 'present'
                              ? 'bg-[#E59A1A] border-[#C9810D] text-white'
                              : evalState === 'absent'
                              ? 'bg-[#64748B] border-[#475569] text-white'
                              : typedChar
                              ? 'bg-white border-[#243028] text-[#243028]'
                              : hintChar
                              ? 'bg-[#EAF6E5] border-[#8CC99C] text-[#2E6F3E]'
                              : 'bg-white border-[#D6E1C8] text-[#243028]';

                          const tileSizeCls =
                            wordLen >= 8
                              ? 'w-9 h-10 text-base'
                              : wordLen >= 6
                              ? 'w-10 h-11 sm:w-11 sm:h-12 text-lg'
                              : 'w-11 h-12 sm:w-12 sm:h-13 text-xl';

                          return (
                            <div
                              key={colIdx}
                              className={`${tileSizeCls} rounded-xl border-2 font-extrabold font-display flex items-center justify-center uppercase select-none transition-colors ${tileCls}`}
                            >
                              {typedChar || hintChar}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

                {wordleNotice && (
                  <p className="text-center text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 py-1.5 px-3 rounded-xl">
                    {wordleNotice}
                  </p>
                )}

                {/* Win / Loss Banner */}
                {wordleStatus !== 'playing' && (
                  <div
                    className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      wordleStatus === 'won'
                        ? 'bg-[#EAF6E5] border-[#3B9B54]'
                        : 'bg-rose-50 border-rose-200'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-extrabold text-[#243028] flex items-center gap-1.5">
                        {wordleStatus === 'won' ? (
                          <>
                            <Trophy className="w-4 h-4 text-[#3B9B54]" />
                            <span>Solved "{wordleEntry.word}" in {guesses.length}/6! (+35 XP)</span>
                          </>
                        ) : (
                          <span>Answer: "{wordleEntry.word.toUpperCase()}"</span>
                        )}
                      </div>
                      <p className="text-xs text-[#4C5C4E] mt-0.5">{wordleEntry.meaning}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => resetWordleForNext(true)}
                      className="px-4 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Next Word →
                    </button>
                  </div>
                )}

                {/* On-Screen Color-Coded QWERTY Keyboard */}
                <div className="space-y-1.5 pt-1">
                  {KEYBOARD_ROWS.map((row, rIdx) => (
                    <div key={rIdx} className="flex items-center justify-center gap-1 sm:gap-1.5">
                      {row.map((key) => {
                        const isSpecial = key === 'ENTER' || key === 'BACK';
                        const st = !isSpecial ? keyboardState[key] || 'empty' : 'empty';
                        const keyCls =
                          st === 'correct'
                            ? 'bg-[#3B9B54] text-white border-[#2E7D42]'
                            : st === 'present'
                            ? 'bg-[#E59A1A] text-white border-[#C9810D]'
                            : st === 'absent'
                            ? 'bg-[#64748B] text-white border-[#475569]'
                            : isSpecial
                            ? 'bg-[#243028] text-white border-[#243028]'
                            : 'bg-[#F2F6EC] hover:bg-[#E4EFE0] text-[#243028] border-[#D6E1C8]';

                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleWordleKey(key)}
                            className={`h-10 ${
                              isSpecial ? 'px-2.5 sm:px-3.5 text-[11px]' : 'w-8 sm:w-9 text-xs'
                            } rounded-xl border font-bold transition-colors cursor-pointer select-none`}
                          >
                            {key === 'BACK' ? '⌫' : key}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right: Visual & Audio Clue Companion */}
          {wordleEntry && (
            <div className="lg:col-span-5 bg-[#FFFDF8] rounded-[28px] p-5 border border-[#E2EAD6] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#2E6F3E]">
                  Study Clues · {wordleEntry.theme}
                </span>
                <button
                  type="button"
                  onClick={() => resetWordleForNext(true)}
                  className="text-xs font-bold text-[#5A6859] hover:text-[#243028] flex items-center gap-1 cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Skip Word</span>
                </button>
              </div>

              {/* Picture Clue Toggle & Frame */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#243028]">Picture Clue</span>
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setShowPictureClue((p) => !p);
                    }}
                    className="text-[11px] font-bold text-[#3B9B54] hover:underline cursor-pointer"
                  >
                    {showPictureClue ? 'Hide Picture' : 'Show Picture'}
                  </button>
                </div>

                {showPictureClue && (
                  <div
                    className={
                      wordleEntry.imageUrl
                        ? 'w-56 h-40 mx-auto rounded-2xl overflow-hidden bg-white border border-[#DCE6CE] shadow-xs'
                        : 'w-40 h-40 mx-auto rounded-2xl overflow-hidden border border-black/5 shadow-xs'
                    }
                  >
                    <FlashcardVisual
                      word={wordleEntry.word}
                      theme={wordleEntry.theme}
                      pos={wordleEntry.pos}
                      imageUrl={wordleEntry.imageUrl}
                    />
                  </div>
                )}
              </div>

              {/* Audio & Helper Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => speakWordWithAccent(wordleEntry.word, activeAccent)}
                  className="px-3 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Hear Word</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setShowMeaningClue((m) => !m);
                  }}
                  className="px-3 py-2.5 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] border border-[#DFE8D4] text-[#243028] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4 text-[#3B9B54]" />
                  <span>{showMeaningClue ? 'Hide Meaning' : 'Meaning Clue'}</span>
                </button>
              </div>

              <button
                type="button"
                disabled={wordleStatus !== 'playing'}
                onClick={handleRevealOneLetterHint}
                className="w-full px-3 py-2 rounded-xl bg-[#FFF6DF] hover:bg-[#FCEBBF] border border-[#EED285] text-[#7A5400] text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4" />
                <span>Reveal 1 Letter Hint ({revealedHintPos.length} used)</span>
              </button>

              {showMeaningClue && (
                <div className="p-3.5 rounded-2xl bg-[#F4F8EE] border border-[#DCE6CE] text-xs text-[#243028] space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#49634C] block">
                    Clue ({wordleEntry.pos || 'word'})
                  </span>
                  <p className="font-medium leading-relaxed">{maskedWordleMeaning}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
