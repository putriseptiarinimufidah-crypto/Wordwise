import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  AgeGroup,
  DifficultyTier,
  DialogueTurn,
  EnglishAccent,
  LearnerTrack,
  SpellingTask,
  WordTheme,
} from '../types';
import { WORD_THEME_OPTIONS } from '../constants/wordThemes';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import {
  playSound,
  speakWordWithAccent,
  speakSentenceWithAccent,
  speakDialogueWithHumanVoice,
  speakWordSequenceWithSpeechSynthesis,
  speakFeedbackSound,
  stopSpeech,
  getGlobalAccent,
  setGlobalAccent,
  getWordAudioEngineMode,
  setWordAudioEngineMode,
  WordAudioEngineMode,
  getAvailableHumanVoices,
  getActiveHumanVoiceName,
  getPreferredVoiceName,
  setPreferredVoiceName,
} from '../utils/audio';
import { estimateSyllables, shuffleLetters } from '../utils/spellingHelpers';
import {
  Volume2,
  HelpCircle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  Globe2,
  Layers,
  BookOpen,
  Repeat,
  Play,
  Square,
  Search,
  MessageCircle,
  PenTool,
  Brain,
  AlertCircle,
  Plus,
} from 'lucide-react';

interface SpellingLabModuleProps {
  tasks: SpellingTask[];
  studentTrack?: LearnerTrack;
  studentName?: string;
  difficultyTier?: DifficultyTier;
  ageGroup?: AgeGroup;
  focusTags?: string[];
  onScoreSuccess: (points: number) => void;
  onRecordError: (word: string, studentAttempt: string, rule: string) => void;
  onAddNewWordCustom?: (word: string, customTheme?: string) => Promise<void>;
  isLoadingAI?: boolean;
}

type SpellingMode =
  | 'word-retrieval'
  | 'missing-letters'
  | 'unscramble'
  | 'listen-spell'
  | 'look-cover'
  | 'review-cards';

export const SpellingLabModule: React.FC<SpellingLabModuleProps> = ({
  tasks,
  studentTrack = 'retrieval-writer',
  studentName = 'Learner',
  difficultyTier,
  ageGroup,
  focusTags = [],
  onScoreSuccess,
  onRecordError,
  onAddNewWordCustom,
  isLoadingAI = false,
}) => {
  const effectiveTier: DifficultyTier =
    difficultyTier ||
    (studentTrack === 'phonics-starter' ? 'elementary' : 'intermediate');

  const recommendedStartMode: SpellingMode = useMemo(() => {
    const prefersRetrieval =
      effectiveTier === 'intermediate' ||
      effectiveTier === 'advanced' ||
      focusTags.some((t) => /retriev|recall|ielts|academic|writ/i.test(t));
    if (effectiveTier === 'early' || (studentTrack === 'phonics-starter' && !prefersRetrieval)) {
      return 'missing-letters';
    }
    return prefersRetrieval || studentTrack === 'retrieval-writer'
      ? 'word-retrieval'
      : 'missing-letters';
  }, [effectiveTier, studentTrack, focusTags]);

  const [activeMode, setActiveMode] = useState<SpellingMode>(recommendedStartMode);

  // Adapt default drill automatically when switching learner or focus profile
  useEffect(() => {
    setActiveMode(recommendedStartMode);
    setSelectedTheme('All');
    setCurrentIndex(0);
  }, [recommendedStartMode, studentName]);

  const [selectedTheme, setSelectedTheme] = useState<'All' | WordTheme>('All');
  const [grammarSubFilter, setGrammarSubFilter] = useState<
    'All' | 'Verbs' | 'Adjectives' | 'Adverbs' | 'Connectors'
  >('All');
  const [reviewOnly, setReviewOnly] = useState(false);
  const [reviewSearch, setReviewSearch] = useState('');
  const [wordJumpQuery, setWordJumpQuery] = useState('');
  const [newWordInput, setNewWordInput] = useState('');
  const pendingCustomWordRef = useRef<string | null>(null);
  const [activeAccent, setActiveAccentState] = useState<EnglishAccent>(getGlobalAccent());
  const [wordEngine, setWordEngine] = useState<WordAudioEngineMode>(getWordAudioEngineMode());
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>(
    getPreferredVoiceName(getGlobalAccent()) || 'auto'
  );
  const [playingTarget, setPlayingTarget] = useState<string | null>(null);
  const [activeDialogueLine, setActiveDialogueLine] = useState<{
    targetKey: string;
    index: number;
  } | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [lastVoiceStatus, setLastVoiceStatus] = useState<string | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [hintShown, setHintShown] = useState(false);
  const [hintTier, setHintTier] = useState<0 | 1 | 2 | 3>(0);
  const [trapWarning, setTrapWarning] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Tile Unscramble state
  const [scrambledTiles, setScrambledTiles] = useState<string[]>([]);
  const [assembledWord, setAssembledWord] = useState<string>('');

  // Look-Cover-Write state
  const [isCovered, setIsCovered] = useState(false);

  useEffect(() => {
    const refreshVoices = () => {
      setAvailableVoices(getAvailableHumanVoices(activeAccent));
    };
    refreshVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
    }
    return () => {
      stopSpeech();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.removeEventListener?.('voiceschanged', refreshVoices);
      }
    };
  }, [activeAccent]);

  const doesTaskMatchTheme = (task: SpellingTask, themeVal: 'All' | WordTheme): boolean => {
    if (themeVal === 'All') return true;
    if (task.theme === themeVal || task.legacyTheme === themeVal) return true;
    const meta = WORD_THEME_OPTIONS.find((t) => t.value === themeVal);
    if (meta?.sessionTag && task.sessions?.includes(meta.sessionTag)) {
      return true;
    }
    return false;
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesTheme = doesTaskMatchTheme(t, selectedTheme);
      const matchesGrammar =
        selectedTheme !== 'Grammar Power Words' ||
        grammarSubFilter === 'All' ||
        t.grammarCategory === grammarSubFilter;
      return matchesTheme && matchesGrammar;
    });
  }, [tasks, selectedTheme, grammarSubFilter]);

  const quickPickTasks = useMemo(() => {
    const q = wordJumpQuery.trim().toLowerCase();
    if (!q) return filteredTasks;
    return filteredTasks.filter(
      (t) =>
        t.word.toLowerCase().includes(q) ||
        (t.focusPattern || '').toLowerCase().includes(q) ||
        (t.meaning || '').toLowerCase().includes(q)
    );
  }, [filteredTasks, wordJumpQuery]);

  // Auto-jump straight to a newly added custom word once it lands in tasks
  useEffect(() => {
    const target = pendingCustomWordRef.current;
    if (!target) return;
    const idxInFiltered = filteredTasks.findIndex(
      (t) => t.word.toLowerCase() === target.toLowerCase()
    );
    if (idxInFiltered !== -1) {
      setCurrentIndex(idxInFiltered);
      pendingCustomWordRef.current = null;
      return;
    }
    const idxInAll = tasks.findIndex((t) => t.word.toLowerCase() === target.toLowerCase());
    if (idxInAll !== -1) {
      setSelectedTheme('All');
      setGrammarSubFilter('All');
      setCurrentIndex(idxInAll);
      pendingCustomWordRef.current = null;
    }
  }, [tasks, filteredTasks]);

  const reviewCardsTasks = useMemo(() => {
    return filteredTasks.filter((t) => {
      const isRev = Boolean(t.isReviewWord || (t.sessions && t.sessions.length > 1));
      if (reviewOnly && !isRev) return false;
      if (reviewSearch.trim()) {
        const q = reviewSearch.toLowerCase();
        return (
          t.word.toLowerCase().includes(q) ||
          (t.meaning && t.meaning.toLowerCase().includes(q)) ||
          t.phonicsRule.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [filteredTasks, reviewOnly, reviewSearch]);

  const safeIndex = currentIndex < filteredTasks.length ? currentIndex : 0;
  const currentTask = filteredTasks[safeIndex] || tasks[0];

  // Reset states upon task or filter change — using real Fisher-Yates shuffle if scramble looks unshuffled/reversed
  useEffect(() => {
    if (currentTask) {
      const letters = currentTask.word.replace(/\s+/g, '').split('');
      const reversed = [...letters].reverse().join('');
      const needsShuffle =
        currentTask.scramble.length === 0 ||
        currentTask.scramble.join('') === letters.join('') ||
        (letters.length > 3 && currentTask.scramble.join('') === reversed);
      setScrambledTiles(needsShuffle ? shuffleLetters(letters) : [...currentTask.scramble]);
      setAssembledWord('');
      setUserInput('');
      setStatus('idle');
      setHintShown(false);
      setHintTier(0);
      setTrapWarning(null);
      setIsCovered(false);
    }
  }, [safeIndex, activeMode, selectedTheme, grammarSubFilter, currentTask]);

  const handleAccentChange = (accent: EnglishAccent) => {
    playSound('click');
    setActiveAccentState(accent);
    setGlobalAccent(accent);
    setSelectedVoiceName(getPreferredVoiceName(accent) || 'auto');
  };

  const handleEngineChange = (mode: WordAudioEngineMode) => {
    playSound('click');
    setWordEngine(mode);
    setWordAudioEngineMode(mode);
  };

  const handleVoiceChange = (voiceName: string) => {
    setSelectedVoiceName(voiceName);
    setPreferredVoiceName(activeAccent, voiceName === 'auto' ? null : voiceName);
  };

  const triggerWordAudio = (
    targetKey: string,
    word: string,
    accent: EnglishAccent,
    slow: boolean = false
  ) => {
    setIsPlayingAll(false);
    setActiveDialogueLine(null);
    setPlayingTarget(targetKey);
    speakWordWithAccent(
      word.toLowerCase(),
      accent,
      slow,
      () => setPlayingTarget((prev) => (prev === targetKey ? null : prev)),
      (engine) => {
        if (engine !== 'browser') {
          setLastVoiceStatus(
            `${word.toLowerCase()} (${accent}) · ${
              engine === 'api' ? 'Studio Human Voice' : 'Cached Studio Voice'
            }`
          );
        }
      },
      (voiceName) =>
        setLastVoiceStatus(`${word.toLowerCase()} (${accent}) · SpeechSynthesis (${voiceName})`)
    );
  };

  const triggerSentenceAudio = (
    targetKey: string,
    sentence: string,
    label: string,
    accent: EnglishAccent
  ) => {
    setIsPlayingAll(false);
    setActiveDialogueLine(null);
    setPlayingTarget(targetKey);
    speakSentenceWithAccent(
      sentence,
      accent,
      () => setPlayingTarget((prev) => (prev === targetKey ? null : prev)),
      (engine) => {
        if (engine !== 'browser') {
          setLastVoiceStatus(`${label} · Studio Human Voice`);
        }
      },
      (voiceName) => setLastVoiceStatus(`${label} · SpeechSynthesis (${voiceName})`)
    );
  };

  const triggerDialogueAudio = (
    targetKey: string,
    lines: DialogueTurn[],
    label: string,
    accent: EnglishAccent
  ) => {
    setIsPlayingAll(false);
    setPlayingTarget(targetKey);
    setActiveDialogueLine({ targetKey, index: 0 });
    void speakDialogueWithHumanVoice(
      lines,
      accent,
      (lineIdx) => setActiveDialogueLine({ targetKey, index: lineIdx }),
      () => {
        setPlayingTarget((prev) => (prev === targetKey ? null : prev));
        setActiveDialogueLine((prev) => (prev?.targetKey === targetKey ? null : prev));
      },
      (engine) => {
        if (engine !== 'browser') {
          setLastVoiceStatus(`${label} (${accent}) · 2-Voice Dialogue`);
        }
      },
      (voiceName) =>
        setLastVoiceStatus(`${label} (${accent}) · 2-Voice Dialogue (${voiceName})`)
    );
  };

  const handlePlayAllReviewCards = () => {
    if (isPlayingAll) {
      stopSpeech();
      setIsPlayingAll(false);
      setPlayingTarget(null);
      setActiveDialogueLine(null);
      return;
    }
    if (reviewCardsTasks.length === 0) return;

    setActiveDialogueLine(null);
    setIsPlayingAll(true);
    speakWordSequenceWithSpeechSynthesis(
      reviewCardsTasks.map((t) => ({ key: `card:${t.id}:quick`, word: t.word.toLowerCase() })),
      activeAccent,
      (key, word) => {
        setPlayingTarget(key);
        setLastVoiceStatus(
          `${word} (${activeAccent}) · SpeechSynthesis (${getActiveHumanVoiceName(activeAccent)})`
        );
      },
      () => {
        setIsPlayingAll(false);
        setPlayingTarget(null);
      }
    );
  };

  const verifyAnswer = (answerToCheck?: string) => {
    if (!currentTask) return;
    const rawCandidate = (answerToCheck !== undefined ? answerToCheck : userInput)
      .trim()
      .toUpperCase()
      .replace(/\s+/g, ' ');
    const expected = currentTask.word.toUpperCase().replace(/\s+/g, ' ').trim();
    const isMatch =
      activeMode === 'unscramble'
        ? rawCandidate.replace(/\s+/g, '') === expected.replace(/\s+/g, '')
        : rawCandidate === expected;

    if (isMatch) {
      setStatus('correct');
      setTrapWarning(null);
      playSound('correct');
      speakFeedbackSound(true);
      onScoreSuccess(activeMode === 'word-retrieval' ? 35 : 30);
    } else {
      setStatus('wrong');
      playSound('wrong');
      speakFeedbackSound(false);
      if (
        currentTask.commonMistake &&
        rawCandidate.toLowerCase() === currentTask.commonMistake.toLowerCase()
      ) {
        setTrapWarning(
          `Classic spelling trap! "${currentTask.commonMistake}" sounds right, but remember: ${currentTask.phonicsRule}`
        );
      } else {
        setTrapWarning(null);
      }
      onRecordError(
        currentTask.word.toLowerCase(),
        rawCandidate.toLowerCase(),
        currentTask.phonicsRule
      );
    }
  };

  const handleNextWord = () => {
    playSound('click');
    if (safeIndex < filteredTasks.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrevWord = () => {
    playSound('click');
    if (safeIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex(Math.max(0, filteredTasks.length - 1));
    }
  };

  if (!currentTask) return null;

  const fullSentenceSpoken = currentTask.sentence.replace('_____', currentTask.word.toLowerCase());
  const blankLen = currentTask.blankLength || currentTask.missingLetter.length || 1;
  const blankToken = '_'.repeat(blankLen);
  const syllableNum = currentTask.syllableCount || estimateSyllables(currentTask.word);

  const modeTabs: { id: SpellingMode; label: string; badge?: string }[] =
    studentTrack === 'retrieval-writer'
      ? [
          { id: 'word-retrieval', label: 'Word Retrieval', badge: 'Writer Track' },
          { id: 'listen-spell', label: 'Listen & Spell' },
          { id: 'unscramble', label: 'Letter Tiles' },
          { id: 'missing-letters', label: 'Pattern Blanks' },
          { id: 'look-cover', label: 'Look-Cover-Write' },
          { id: 'review-cards', label: 'Review Cards' },
        ]
      : [
          { id: 'missing-letters', label: 'Phonics Blanks', badge: 'Starter' },
          { id: 'unscramble', label: 'Letter Tiles' },
          { id: 'listen-spell', label: 'Listen & Spell' },
          { id: 'look-cover', label: 'Look-Cover-Write' },
          { id: 'word-retrieval', label: 'Full Recall' },
          { id: 'review-cards', label: 'Word Cards' },
        ];

  return (
    <div className="space-y-4">
      {/* Compact Header & Track-Adaptive Mode Switcher */}
      <div className="bg-[#FFFDF8] rounded-2xl p-4 sm:p-5 border border-[#E2EAD6] shadow-xs flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5D6D5B]">
            <span>
              {effectiveTier === 'early' || studentTrack === 'phonics-starter'
                ? 'Phonics & Pattern Spelling'
                : effectiveTier === 'advanced'
                ? 'Precision Retrieval & Spelling Clinic'
                : 'Word Retrieval & Spelling Lab'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{studentName}</span>
            {ageGroup && (
              <>
                <span aria-hidden="true">·</span>
                <span>{formatAgeGroupLabel(ageGroup)} ({effectiveTier})</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="font-mono font-bold text-[#3B9B54]">
              Word {safeIndex + 1} / {filteredTasks.length}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#243028] font-display mt-0.5">
            {effectiveTier === 'early' || studentTrack === 'phonics-starter'
              ? 'Phonics Blanks, Tiles & Audio Practice'
              : 'Word Retrieval & Accurate Spelling Clinic'}
          </h1>
        </div>

        <div className="flex flex-col items-start xl:items-end gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* US vs UK Accent */}
            <div className="flex items-center gap-1 bg-[#F2F6EC] border border-[#DFE8D4] p-1 rounded-xl">
              <Globe2 className="w-3.5 h-3.5 text-[#3B9B54] ml-1.5" />
              {(['US', 'UK'] as EnglishAccent[]).map((acc) => (
                <button
                  key={acc}
                  onClick={() => handleAccentChange(acc)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    activeAccent === acc
                      ? 'bg-white text-[#243028] shadow-xs'
                      : 'text-[#5D6D5B] hover:text-[#243028]'
                  }`}
                >
                  {acc === 'US' ? '🇺🇸 US' : '🇬🇧 UK'}
                </button>
              ))}
            </div>

            {/* Drill Mode Selector */}
            <div className="flex items-center gap-1 bg-[#F2F6EC] border border-[#DFE8D4] p-1 rounded-xl overflow-x-auto max-w-full">
              {modeTabs.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => {
                    playSound('click');
                    setActiveMode(mode.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    activeMode === mode.id
                      ? 'bg-[#3B9B54] text-white shadow-xs'
                      : 'text-[#5D6D5B] hover:text-[#243028] hover:bg-white/60'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* Human Voice Engine Bar */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] bg-[#FAFDF6] border border-[#E2EAD6] px-3 py-1.5 rounded-xl">
            <span className="font-bold text-[#5D6D5B]">Voice:</span>
            {(
              [
                { id: 'hybrid', label: 'Studio + Speech' },
                { id: 'speech', label: 'SpeechSynthesis' },
                { id: 'api', label: 'Studio AI' },
              ] as const
            ).map((eng) => (
              <button
                key={eng.id}
                onClick={() => handleEngineChange(eng.id)}
                className={`px-2 py-0.5 rounded-md font-bold cursor-pointer ${
                  wordEngine === eng.id
                    ? 'bg-[#243028] text-white'
                    : 'bg-white border border-[#DFE8D4] text-[#5D6D5B]'
                }`}
              >
                {eng.label}
              </button>
            ))}

            {wordEngine !== 'api' && availableVoices.length > 0 && (
              <select
                value={selectedVoiceName}
                onChange={(e) => handleVoiceChange(e.target.value)}
                className="bg-white text-[#243028] font-semibold px-2 py-0.5 rounded-md border border-[#DFE8D4] focus:outline-none max-w-[180px]"
              >
                <option value="auto">Auto ({getActiveHumanVoiceName(activeAccent)})</option>
                {availableVoices.map((v) => (
                  <option key={`${v.name}_${v.lang}`} value={v.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            )}

            {(playingTarget || isPlayingAll) && (
              <button
                onClick={() => {
                  stopSpeech();
                  setIsPlayingAll(false);
                  setPlayingTarget(null);
                  setActiveDialogueLine(null);
                }}
                className="px-2 py-0.5 rounded-md bg-rose-600 text-white font-bold flex items-center gap-1 cursor-pointer"
              >
                <Square className="w-2.5 h-2.5 fill-current" />
                <span>Stop</span>
              </button>
            )}

            {lastVoiceStatus && (
              <span className="text-[#6B7A69] hidden xl:inline">· {lastVoiceStatus}</span>
            )}
          </div>
        </div>
      </div>

      {/* Free Theme Filter, Word Card Picker & Custom Word Add */}
      <div className="bg-[#FFFDF8] rounded-2xl p-3.5 sm:p-4 border border-[#E2EAD6] shadow-xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#455447]">
            <Layers className="w-3.5 h-3.5 text-[#3B9B54]" />
            <span>Choose Any Theme or Card ({filteredTasks.length} words)</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search & Jump Filter */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#7A8877]" />
              <input
                type="text"
                value={wordJumpQuery}
                onChange={(e) => setWordJumpQuery(e.target.value)}
                placeholder="Find or jump to card..."
                aria-label="Find or jump to spelling card"
                className="pl-8 pr-2.5 py-1.5 rounded-xl border border-[#DCE6D0] bg-[#FAFDF6] text-xs font-semibold text-[#243028] w-44 sm:w-48 focus:outline-none focus:border-[#3B9B54]"
              />
            </div>

            {/* Direct Card Selector Dropdown */}
            {filteredTasks.length > 0 && (
              <select
                value={currentTask.id}
                onChange={(e) => {
                  const chosenIdx = filteredTasks.findIndex((t) => t.id === e.target.value);
                  if (chosenIdx !== -1) {
                    playSound('click');
                    setCurrentIndex(chosenIdx);
                  }
                }}
                aria-label="Pick any spelling word card directly"
                className="px-2.5 py-1.5 rounded-xl border border-[#DCE6D0] bg-white text-xs font-bold text-[#243028] max-w-[200px] focus:outline-none focus:border-[#3B9B54]"
              >
                {filteredTasks.map((t, idx) => (
                  <option key={t.id} value={t.id}>
                    #{idx + 1} · {t.word.toLowerCase()} ({t.theme})
                  </option>
                ))}
              </select>
            )}

            {/* Inline Custom Word Add */}
            {onAddNewWordCustom && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const clean = newWordInput.trim();
                  if (!clean) return;
                  pendingCustomWordRef.current = clean.toLowerCase();
                  setNewWordInput('');
                  await onAddNewWordCustom(
                    clean,
                    selectedTheme === 'All' ? undefined : selectedTheme
                  );
                }}
                className="flex items-center gap-1.5"
              >
                <input
                  type="text"
                  value={newWordInput}
                  onChange={(e) => setNewWordInput(e.target.value)}
                  placeholder="+ Add custom word..."
                  aria-label="Add custom spelling word"
                  className="px-2.5 py-1.5 rounded-xl border border-[#DCE6D0] bg-white text-xs font-semibold text-[#243028] w-36 sm:w-40 focus:outline-none focus:border-[#3B9B54]"
                />
                <button
                  type="submit"
                  disabled={!newWordInput.trim() || isLoadingAI}
                  className="px-2.5 py-1.5 rounded-xl bg-[#243028] hover:bg-[#19231C] text-white text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isLoadingAI ? 'Adding...' : 'Add Word'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scroll">
          {WORD_THEME_OPTIONS.map((tab) => {
            const count = tasks.filter((t) => doesTaskMatchTheme(t, tab.value)).length;
            if (tab.value !== 'All' && count === 0) return null;
            const isSelected = selectedTheme === tab.value;

            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  playSound('click');
                  setSelectedTheme(tab.value);
                  setGrammarSubFilter('All');
                  setCurrentIndex(0);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#3B9B54] text-white'
                    : 'bg-[#F2F6EC] text-[#455447] hover:bg-[#E5EEDB]'
                }`}
              >
                <span>{tab.shortLabel}</span>
                <span
                  className={`px-1.5 rounded text-[10px] font-mono tabular-nums ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-white text-[#5D6D5B]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clickable Word Card Chips Strip — Jump Freely to Any Card in Drill Mode */}
        {activeMode !== 'review-cards' && (
          <div className="pt-2 border-t border-[#EDF3E4] flex items-center gap-1.5 overflow-x-auto pb-1 custom-scroll">
            <span className="text-[11px] font-bold text-[#6B7A69] shrink-0 mr-1">
              Cards:
            </span>
            {quickPickTasks.length === 0 ? (
              <span className="text-xs text-[#6B7A69]">
                No cards match "{wordJumpQuery}".
              </span>
            ) : (
              quickPickTasks.map((task) => {
                const idx = filteredTasks.findIndex((ft) => ft.id === task.id);
                const isActive = task.id === currentTask.id;
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      if (idx !== -1) setCurrentIndex(idx);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border transition-colors flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#DCF5D4] border-[#3B9B54] text-[#205E2C] shadow-xs'
                        : 'bg-[#FAFDF6] border-[#E2EAD6] text-[#354437] hover:bg-[#F2F6EC]'
                    }`}
                  >
                    <span className="capitalize">{task.word.toLowerCase()}</span>
                    {task.focusPattern && (
                      <span className="text-[10px] font-medium text-[#5D6D5B]">
                        ({task.focusPattern})
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* WORD REVIEW CARDS MODE */}
      {activeMode === 'review-cards' ? (
        <div className="space-y-4">
          <div className="bg-[#FFFDF8] rounded-2xl p-4 border border-[#E2EAD6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={handlePlayAllReviewCards}
                disabled={reviewCardsTasks.length === 0}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-40 ${
                  isPlayingAll
                    ? 'bg-rose-600 text-white'
                    : 'bg-[#3B9B54] hover:bg-[#318547] text-white'
                }`}
              >
                {isPlayingAll ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop Pronouncing</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Pronounce All ({reviewCardsTasks.length})</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  playSound('click');
                  setReviewOnly((prev) => !prev);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                  reviewOnly
                    ? 'bg-amber-500 border-amber-600 text-white'
                    : 'bg-[#F2F6EC] border-[#DFE8D4] text-[#455447]'
                }`}
              >
                <Repeat className="w-3.5 h-3.5" />
                <span>{reviewOnly ? 'Review Words Only ✓' : 'Highlight Review Words'}</span>
              </button>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#7A8877]" />
              <input
                type="text"
                value={reviewSearch}
                onChange={(e) => setReviewSearch(e.target.value)}
                placeholder="Search review cards..."
                className="pl-9 pr-3 py-1.5 rounded-xl border border-[#DFE8D4] bg-white text-xs w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
              />
            </div>
          </div>

          {reviewCardsTasks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reviewCardsTasks.map((task) => {
                const lowerWord = task.word.toLowerCase();
                const fullSentence = task.sentence.replace('_____', lowerWord);
                const isCardPlaying = playingTarget?.startsWith(`card:${task.id}:`) || false;

                return (
                  <div
                    key={task.id}
                    className={`bg-[#FFFDF8] rounded-3xl p-5 border transition-all flex flex-col justify-between ${
                      isCardPlaying
                        ? 'border-[#3B9B54] ring-2 ring-[#DCF5D4] shadow-sm'
                        : 'border-[#E2EAD6]'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#F2F6EC] text-[#455447]">
                          {task.theme}
                        </span>
                        {task.focusPattern && (
                          <span className="text-[10px] font-semibold text-[#3B9B54]">
                            {task.focusPattern}
                          </span>
                        )}
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-2xl font-bold text-[#243028] font-display capitalize">
                            {lowerWord}
                          </h3>
                          <button
                            onClick={() =>
                              triggerWordAudio(`card:${task.id}:quick`, lowerWord, activeAccent)
                            }
                            className="p-2 rounded-xl bg-[#DCF5D4] text-[#205E2C] hover:bg-[#CBECC1] cursor-pointer"
                            title={`Pronounce "${lowerWord}"`}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>

                        {(task.ipaUS || task.ipaUK) && (
                          <div className="text-right font-mono text-[11px] text-[#5D6D5B]">
                            {task.ipaUS && <div>🇺🇸 {task.ipaUS}</div>}
                            {task.ipaUK && <div>🇬🇧 {task.ipaUK}</div>}
                          </div>
                        )}
                      </div>

                      {task.meaning && (
                        <div className="p-3 bg-[#FAFDF6] rounded-2xl border border-[#E8EFE0] text-xs text-[#2D382F]">
                          <strong>Meaning:</strong> {task.meaning}
                        </div>
                      )}

                      <div className="p-3 bg-amber-50/70 rounded-2xl border border-amber-100 text-xs text-amber-950">
                        <strong>Spelling Note:</strong> {task.phonicsRule}
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs text-[#455447] italic">"{fullSentence}"</p>
                        <button
                          onClick={() =>
                            triggerSentenceAudio(
                              `card:${task.id}:sentence`,
                              fullSentence,
                              `Sentence: ${lowerWord}`,
                              activeAccent
                            )
                          }
                          className="p-1.5 rounded-lg bg-[#F2F6EC] text-[#3B9B54] shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {task.writingTip && (
                        <div className="p-2.5 bg-[#F2F6EC] rounded-xl text-[11px] text-[#2D382F] flex items-start gap-1.5">
                          <PenTool className="w-3.5 h-3.5 text-[#3B9B54] shrink-0 mt-0.5" />
                          <span>{task.writingTip}</span>
                        </div>
                      )}

                      {task.dialogue && task.dialogue.length > 0 && (
                        <div className="p-2.5 rounded-xl bg-[#FAFDF6] border border-[#E8EFE0] space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-[#455447] flex items-center gap-1">
                              <MessageCircle className="w-3 h-3" />
                              <span>Mini Dialogue</span>
                            </span>
                            <button
                              onClick={() =>
                                triggerDialogueAudio(
                                  `card:${task.id}:dialogue`,
                                  task.dialogue!,
                                  `Dialogue: ${lowerWord}`,
                                  activeAccent
                                )
                              }
                              className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-[#DFE8D4] text-[#243028] cursor-pointer"
                            >
                              Hear Dialogue
                            </button>
                          </div>
                          {task.dialogue.map((turn, tIdx) => {
                            const activeLine =
                              playingTarget === `card:${task.id}:dialogue` &&
                              activeDialogueLine?.index === tIdx;
                            return (
                              <p
                                key={tIdx}
                                className={`text-[11px] px-2 py-1 rounded-lg ${
                                  activeLine ? 'bg-[#3B9B54] text-white' : 'bg-white text-[#455447]'
                                }`}
                              >
                                <strong>{turn.speaker}:</strong> "{turn.text}"
                              </p>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E8EFE0] flex items-center justify-between gap-2">
                      <button
                        onClick={() =>
                          triggerWordAudio(`card:${task.id}:slow`, lowerWord, activeAccent, true)
                        }
                        className="text-xs font-semibold text-[#5D6D5B] hover:text-[#243028] cursor-pointer"
                      >
                        Slow ({activeAccent})
                      </button>
                      <button
                        onClick={() => {
                          const idx = filteredTasks.findIndex((ft) => ft.id === task.id);
                          if (idx !== -1) setCurrentIndex(idx);
                          setActiveMode(
                            studentTrack === 'retrieval-writer' ? 'word-retrieval' : 'missing-letters'
                          );
                        }}
                        className="text-xs font-bold text-[#3B9B54] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>Practice Spelling</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-[#FFFDF8] rounded-3xl p-10 text-center border border-[#E2EAD6] text-xs text-[#5D6D5B]">
              No review cards match your filter.
            </div>
          )}
        </div>
      ) : (
        /* MAIN INTERACTIVE DRILL WORKSHOP */
        <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E2EAD6] shadow-xs text-center space-y-6">
          {/* Card Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E8EFE0] text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded-lg bg-[#F2F6EC] text-[#243028] font-bold">
                #{safeIndex + 1} · {currentTask.theme}
              </span>
              {currentTask.focusPattern && (
                <span className="px-2.5 py-1 rounded-lg bg-[#DCF5D4] text-[#205E2C] font-bold">
                  Pattern: {currentTask.focusPattern}
                </span>
              )}
              {studentTrack === 'retrieval-writer' && (
                <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 font-semibold">
                  {syllableNum} syllable{syllableNum > 1 ? 's' : ''}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() =>
                  triggerWordAudio(`drill:${currentTask.id}:word`, currentTask.word, activeAccent)
                }
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#DCF5D4] hover:bg-[#CBECC1] text-[#205E2C] font-bold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Hear Word ({activeAccent})</span>
              </button>

              <button
                onClick={() =>
                  triggerWordAudio(
                    `drill:${currentTask.id}:slow`,
                    currentTask.word,
                    activeAccent,
                    true
                  )
                }
                className="px-3 py-1.5 rounded-xl bg-[#F2F6EC] hover:bg-[#E5EEDB] text-[#243028] font-bold cursor-pointer"
              >
                0.7x Slow
              </button>

              <button
                onClick={() =>
                  triggerSentenceAudio(
                    `drill:${currentTask.id}:sentence`,
                    fullSentenceSpoken,
                    `Sentence: ${currentTask.word.toLowerCase()}`,
                    activeAccent
                  )
                }
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F2F6EC] hover:bg-[#E5EEDB] text-[#243028] font-bold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#3B9B54]" />
                <span>Hear Sentence</span>
              </button>
            </div>
          </div>

          {/* Meaning + Sentence Context Clue */}
          <div className="max-w-xl mx-auto space-y-2.5">
            {currentTask.meaning && (
              <div className="p-3.5 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] text-xs text-[#2D382F] flex items-start justify-center gap-2">
                <BookOpen className="w-4 h-4 text-[#3B9B54] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#243028]">Meaning Clue:</strong> {currentTask.meaning}
                </span>
              </div>
            )}

            <p className="text-sm sm:text-base font-medium text-[#455447] italic">
              "{currentTask.sentence}"
            </p>
          </div>

          {/* 0. WORD RETRIEVAL MODE (Nayyira / Retrieval-Writer Flagship) */}
          {activeMode === 'word-retrieval' && (
            <div className="space-y-5 max-w-lg mx-auto">
              <div className="p-4 rounded-2xl bg-[#F2F6EC] border border-[#DFE8D4] space-y-2">
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#205E2C]">
                  <Brain className="w-4 h-4 text-[#3B9B54]" />
                  <span>Full-Word Retrieval Challenge</span>
                </div>
                <p className="text-xs text-[#455447]">
                  Read the meaning clue and blanked sentence above, then recall and spell the entire English word!
                </p>

                {currentTask.collocations && currentTask.collocations.length > 0 && (
                  <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                    <span className="text-[11px] font-bold text-[#3C6E47]">Collocations:</span>
                    {currentTask.collocations.map((col, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-white border border-[#DCE6CE] text-[11px] font-semibold text-[#243028]"
                      >
                        {col}
                      </span>
                    ))}
                  </div>
                )}

                {/* Progressive Hints */}
                <div className="flex items-center justify-center gap-2 pt-1 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      playSound('hint');
                      setHintTier((prev) => (prev < 1 ? 1 : prev));
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                      hintTier >= 1
                        ? 'bg-[#DCF5D4] border-[#B4DFAA] text-[#205E2C]'
                        : 'bg-white border-[#DFE8D4] text-[#455447]'
                    }`}
                  >
                    1. Syllable Count
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound('hint');
                      setHintTier((prev) => (prev < 2 ? 2 : prev));
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                      hintTier >= 2
                        ? 'bg-[#DCF5D4] border-[#B4DFAA] text-[#205E2C]'
                        : 'bg-white border-[#DFE8D4] text-[#455447]'
                    }`}
                  >
                    2. First Letter
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound('hint');
                      setHintTier(3);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                      hintTier >= 3
                        ? 'bg-[#DCF5D4] border-[#B4DFAA] text-[#205E2C]'
                        : 'bg-white border-[#DFE8D4] text-[#455447]'
                    }`}
                  >
                    3. Spelling Rule
                  </button>
                </div>

                {hintTier > 0 && (
                  <div className="mt-2 p-3 rounded-xl bg-white border border-[#DFE8D4] text-xs text-[#243028] space-y-1 text-left">
                    {hintTier >= 1 && (
                      <p>
                        <strong>Syllables:</strong> {syllableNum} syllable{syllableNum > 1 ? 's' : ''} ({currentTask.word.length} characters)
                      </p>
                    )}
                    {hintTier >= 2 && (
                      <p>
                        <strong>Starts with:</strong> "{currentTask.word[0]}" · Pattern: {currentTask.focusPattern || 'Core spelling'}
                      </p>
                    )}
                    {hintTier >= 3 && (
                      <p>
                        <strong>Rule:</strong> {currentTask.phonicsRule}
                        {currentTask.commonMistake
                          ? ` (Avoid writing "${currentTask.commonMistake}")`
                          : ''}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  verifyAnswer(userInput);
                }}
              >
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Type the complete word..."
                  className="w-full text-center text-2xl font-bold py-3.5 px-4 border-2 border-[#CFE0C5] bg-white rounded-2xl focus:border-[#3B9B54] focus:outline-none uppercase font-display"
                />
              </form>
            </div>
          )}

          {/* 1. PHONICS / PATTERN BLANKS MODE (Multi-letter digraph/vowel-team aware!) */}
          {activeMode === 'missing-letters' && (
            <div className="space-y-5">
              <p className="text-xs font-bold text-[#5D6D5B] uppercase tracking-wider">
                Fill in the missing {blankLen > 1 ? `${blankLen}-letter sound team (${currentTask.focusPattern})` : 'letter'}:
              </p>

              <div className="text-3xl sm:text-5xl font-black tracking-widest text-[#243028] font-display flex items-center justify-center flex-wrap gap-1.5 sm:gap-2 my-4">
                {currentTask.word.split('').map((char, i) => {
                  if (char === ' ') {
                    return <span key={i} className="w-4 sm:w-6 h-14 sm:h-16" aria-hidden="true" />;
                  }
                  const inBlankRange =
                    i >= currentTask.missingIndex && i < currentTask.missingIndex + blankLen;
                  if (inBlankRange) {
                    const offset = i - currentTask.missingIndex;
                    const typedChar = userInput.toUpperCase()[offset];
                    return (
                      <span
                        key={i}
                        className="w-10 h-14 sm:w-12 sm:h-16 border-b-4 border-[#3B9B54] bg-[#DCF5D4] text-[#205E2C] rounded-xl flex items-center justify-center font-display"
                      >
                        {typedChar || '_'}
                      </span>
                    );
                  }
                  return (
                    <span
                      key={i}
                      className="w-8 h-14 sm:w-10 sm:h-16 flex items-center justify-center"
                    >
                      {char}
                    </span>
                  );
                })}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  verifyAnswer(currentTask.displayWord.replace(blankToken, userInput));
                }}
                className="max-w-xs mx-auto"
              >
                <input
                  type="text"
                  maxLength={blankLen}
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value.toUpperCase())}
                  placeholder={blankLen > 1 ? `Type ${blankLen} letters` : 'Type missing letter'}
                  className="w-full text-center text-2xl font-bold uppercase py-3 border-2 border-[#CFE0C5] bg-white rounded-2xl focus:border-[#3B9B54] focus:outline-none"
                />
              </form>
            </div>
          )}

          {/* 2. LETTER TILES UNSCRAMBLE MODE */}
          {activeMode === 'unscramble' && (
            <div className="space-y-5">
              <p className="text-xs font-bold text-[#5D6D5B] uppercase tracking-wider">
                Tap the shuffled letter tiles in order:
              </p>

              <div className="min-h-[72px] border-2 border-dashed border-[#CFE0C5] rounded-2xl p-3 flex items-center justify-center flex-wrap gap-2 bg-[#FAFDF6] max-w-lg mx-auto">
                {assembledWord.length === 0 ? (
                  <span className="text-xs text-[#7A8877] font-medium">
                    Tap tiles below to build the word...
                  </span>
                ) : (
                  assembledWord.split('').map((letter, idx) => (
                    <span
                      key={idx}
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#3B9B54] text-white font-extrabold flex items-center justify-center text-lg sm:text-xl font-display shadow-xs"
                    >
                      {letter}
                    </span>
                  ))
                )}
              </div>

              <div className="flex items-center justify-center flex-wrap gap-2 max-w-md mx-auto">
                {scrambledTiles.map((tile, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      playSound('pop');
                      setAssembledWord((prev) => prev + tile);
                      setScrambledTiles((prev) => {
                        const copy = [...prev];
                        copy.splice(idx, 1);
                        return copy;
                      });
                    }}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#FFF1BF] hover:bg-[#FFE699] text-[#5E4300] border border-[#F0D57C] font-extrabold text-lg sm:text-xl font-display active:scale-95 transition-transform cursor-pointer"
                  >
                    {tile}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  playSound('click');
                  setScrambledTiles(shuffleLetters(currentTask.word.replace(/\s+/g, '').split('')));
                  setAssembledWord('');
                }}
                className="text-xs font-bold text-[#5D6D5B] hover:text-[#243028] cursor-pointer"
              >
                Shuffle & Reset Tiles
              </button>
            </div>
          )}

          {/* 3. LISTEN & SPELL */}
          {activeMode === 'listen-spell' && (
            <div className="space-y-5">
              <button
                onClick={() =>
                  triggerWordAudio(
                    `drill:${currentTask.id}:listen`,
                    currentTask.word,
                    activeAccent
                  )
                }
                className="px-6 py-5 rounded-3xl inline-flex flex-col items-center justify-center bg-[#DCF5D4] hover:bg-[#CBECC1] border border-[#B4DFAA] text-[#205E2C] cursor-pointer"
              >
                <Volume2 className="w-9 h-9 mb-1.5" />
                <span className="text-xs font-bold">
                  Tap to Hear Word ({activeAccent})
                </span>
              </button>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  verifyAnswer(userInput);
                }}
                className="max-w-xs mx-auto"
              >
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Spell what you hear..."
                  className="w-full text-center text-xl font-bold py-3.5 border-2 border-[#CFE0C5] bg-white rounded-2xl focus:border-[#3B9B54] focus:outline-none uppercase font-display"
                />
              </form>
            </div>
          )}

          {/* 4. LOOK, COVER, WRITE */}
          {activeMode === 'look-cover' && (
            <div className="space-y-5">
              {!isCovered ? (
                <div className="p-6 bg-[#FFF9EC] border border-amber-200 rounded-3xl max-w-md mx-auto">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Step 1: Study the Word
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-[#243028] font-display my-3 tracking-widest">
                    {currentTask.word}
                  </h2>
                  <p className="text-xs text-[#455447] mb-4">{currentTask.phonicsRule}</p>
                  <button
                    onClick={() => {
                      playSound('click');
                      setIsCovered(true);
                    }}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs mx-auto cursor-pointer"
                  >
                    <EyeOff className="w-4 h-4" />
                    <span>Hide & Spell</span>
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    verifyAnswer(userInput);
                  }}
                  className="space-y-4 max-w-sm mx-auto"
                >
                  <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#5D6D5B]">
                    <Eye className="w-4 h-4" />
                    <span>Step 2: Type from memory</span>
                  </div>
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Type memorized word..."
                    className="w-full text-center text-xl font-bold py-3.5 border-2 border-[#CFE0C5] bg-white rounded-2xl focus:border-[#3B9B54] focus:outline-none uppercase font-display"
                  />
                </form>
              )}
            </div>
          )}

          {/* Feedback Alert Banners */}
          {status === 'correct' && (
            <div className="p-4 rounded-2xl bg-[#DCF5D4] border border-[#B4DFAA] text-[#205E2C] font-bold text-xs sm:text-sm flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>
                Spot on! {currentTask.phonicsRule} (+{activeMode === 'word-retrieval' ? 35 : 30} XP)
              </span>
            </div>
          )}

          {status === 'wrong' && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-medium space-y-2 max-w-lg mx-auto">
              {trapWarning ? (
                <div className="flex items-start gap-2 text-left font-semibold text-amber-900 bg-amber-50 p-3 rounded-xl border border-amber-200">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                  <span>{trapWarning}</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <span>Not quite yet! Try again or reveal a clue:</span>
                  {!hintShown && (
                    <button
                      onClick={() => {
                        playSound('hint');
                        setHintShown(true);
                      }}
                      className="underline font-bold cursor-pointer"
                    >
                      Show Hint
                    </button>
                  )}
                </div>
              )}

              {hintShown && (
                <div className="text-[#243028] bg-white p-3 rounded-xl border border-rose-100 text-left">
                  <strong>Helpful Rule:</strong> {currentTask.phonicsRule}
                  {currentTask.hint && (
                    <span className="block text-[#5D6D5B] mt-1">{currentTask.hint}</span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Bottom Controls */}
          <div className="pt-4 border-t border-[#E8EFE0] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrevWord}
                className="flex items-center gap-1 px-3 py-2 rounded-xl border border-[#DFE8D4] bg-white text-xs font-bold text-[#455447] hover:bg-[#F2F6EC] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              <button
                onClick={() => {
                  playSound('hint');
                  setHintShown(true);
                }}
                className="flex items-center gap-1.5 text-xs font-bold text-[#3B9B54] hover:underline cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Show Clue</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {status !== 'correct' && (
                <button
                  onClick={() => {
                    if (activeMode === 'unscramble') {
                      verifyAnswer(assembledWord);
                    } else if (activeMode === 'missing-letters') {
                      verifyAnswer(currentTask.displayWord.replace(blankToken, userInput));
                    } else {
                      verifyAnswer(userInput);
                    }
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white font-bold text-xs cursor-pointer"
                >
                  Check Answer
                </button>
              )}

              <button
                onClick={handleNextWord}
                className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-xs cursor-pointer ${
                  status === 'correct'
                    ? 'bg-[#243028] text-white'
                    : 'bg-[#F2F6EC] hover:bg-[#E5EEDB] text-[#243028]'
                }`}
              >
                <span>Next Word</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
