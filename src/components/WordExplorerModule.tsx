import React, { useState, useEffect, useRef } from 'react';
import {
  AgeGroup,
  DifficultyTier,
  DialogueTurn,
  EnglishAccent,
  LearningFocusProfile,
  WordBankEntry,
  WordTheme,
} from '../types';
import { CURRICULUM_SESSIONS } from '../curriculumVocab';
import { WORD_THEME_OPTIONS, doesWordMatchTheme } from '../constants/wordThemes';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import {
  speakWordWithAccent,
  speakSentenceWithAccent,
  speakDialogueWithHumanVoice,
  speakWordSequenceWithSpeechSynthesis,
  stopSpeech,
  playSound,
  setGlobalAccent,
  getGlobalAccent,
  setWordAudioEngineMode,
  getWordAudioEngineMode,
  WordAudioEngineMode,
  getAvailableHumanVoices,
  getActiveHumanVoiceName,
  hasNeuralBrowserVoice,
  setPreferredVoiceName,
  getPreferredVoiceName
} from '../utils/audio';
import {
  Search,
  Volume2,
  Plus,
  AlertCircle,
  Layers,
  Sparkles,
  Compass,
  ArrowRight,
  PenTool,
  Repeat,
  Square,
  Play,
  MessageCircle,
  Eye,
  EyeOff
} from 'lucide-react';

interface WordExplorerModuleProps {
  wordBank: WordBankEntry[];
  onOpenWordModal: (word: WordBankEntry) => void;
  onAddNewWordCustom: (wordStr: string, theme?: string) => Promise<void>;
  onOpenFlashcards?: (theme: 'All' | WordTheme) => void;
  isLoadingAI?: boolean;
  initialTheme?: 'All' | WordTheme;
  autoFocusSearch?: boolean;
  presetKey?: number;
  ageGroup?: AgeGroup;
  difficultyTier?: DifficultyTier;
  focusProfile?: LearningFocusProfile;
  studentName?: string;
}

const THEME_OPTIONS = WORD_THEME_OPTIONS;

export const WordExplorerModule: React.FC<WordExplorerModuleProps> = ({
  wordBank,
  onOpenWordModal,
  onAddNewWordCustom,
  onOpenFlashcards,
  isLoadingAI = false,
  initialTheme,
  autoFocusSearch,
  presetKey,
  ageGroup = '11-13',
  difficultyTier = 'intermediate',
  focusProfile,
  studentName,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<'All' | WordTheme>(initialTheme || 'All');
  const [grammarSubFilter, setGrammarSubFilter] = useState<
    'All' | 'Verbs' | 'Adjectives' | 'Adverbs' | 'Connectors'
  >('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const [newWordInput, setNewWordInput] = useState('');
  const [newWordTheme, setNewWordTheme] = useState<string>('Auto');
  const [activeAccent, setActiveAccentState] = useState<EnglishAccent>(getGlobalAccent());
  const [wordEngine, setWordEngine] = useState<WordAudioEngineMode>(getWordAudioEngineMode());
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>(getPreferredVoiceName(getGlobalAccent()) || 'auto');
  const [playingTarget, setPlayingTarget] = useState<string | null>(null);
  const [activeDialogueLine, setActiveDialogueLine] = useState<{ targetKey: string; index: number } | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [lastAudioStatus, setLastAudioStatus] = useState<{ label: string; detail: string } | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [recallMode, setRecallMode] = useState<'off' | 'hide-word' | 'hide-meaning'>('off');
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});

  const isYoungLearner = ageGroup === '3-7' || ageGroup === '7-11';
  const isAdvancedOrRetrieval =
    difficultyTier === 'advanced' ||
    difficultyTier === 'intermediate' ||
    Boolean(
      focusProfile?.detectedFocusTags?.some((t) =>
        /retriev|recall|ielts|academic|precision/i.test(t)
      )
    );

  useEffect(() => {
    if (initialTheme) {
      setSelectedTheme(initialTheme);
      setGrammarSubFilter('All');
    }
    if (autoFocusSearch) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
    }
  }, [initialTheme, autoFocusSearch, presetKey]);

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

  const suggestedWords: { word: string; theme: WordTheme; icon: string }[] = [
    { word: 'neighbor', theme: 'People & Relationships', icon: '🏡' },
    { word: 'morning', theme: 'Daily Routines', icon: '🌅' },
    { word: 'refrigerator', theme: 'Home & Household', icon: '🧊' },
    { word: 'tomato', theme: 'Food & Drinks', icon: '🍅' },
    { word: 'astronaut', theme: 'School & Learning', icon: '🚀' },
    { word: 'cheerful', theme: 'Feelings & Emotions', icon: '😊' },
    { word: 'castle', theme: 'Places & Transportation', icon: '🏰' },
    { word: 'waterfall', theme: 'Weather & Nature', icon: '🌊' },
    { word: 'painting', theme: 'Hobbies & Activities', icon: '🎨' },
    { word: 'vitamin', theme: 'Health & Body', icon: '🍊' },
    { word: 'take a shower', theme: 'Action Verbs', icon: '🚿' },
    { word: 'clapping', theme: 'Present Continuous', icon: '👏' },
    { word: 'good evening', theme: 'Daily Expressions', icon: '💬' }
  ];

  const activeThemeMeta = THEME_OPTIONS.find((t) => t.value === selectedTheme);
  const activeSession =
    selectedTheme !== 'All'
      ? CURRICULUM_SESSIONS.find((s) => s.theme === selectedTheme) || null
      : null;

  const filteredWords = wordBank.filter((w) => {
    const matchesTheme = doesWordMatchTheme(w, selectedTheme);
    const matchesGrammarSub =
      selectedTheme !== 'Grammar Power Words' ||
      grammarSubFilter === 'All' ||
      w.grammarCategory === grammarSubFilter;
    const matchesStatus = statusFilter === 'All' || w.status === statusFilter;
    const matchesSearch =
      w.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (w.example && w.example.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTheme && matchesGrammarSub && matchesStatus && matchesSearch;
  });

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

  const triggerWordAudio = (targetKey: string, word: string, accent: EnglishAccent, slow: boolean = false) => {
    setIsPlayingAll(false);
    setActiveDialogueLine(null);
    setPlayingTarget(targetKey);
    speakWordWithAccent(
      word,
      accent,
      slow,
      () => setPlayingTarget((prev) => (prev === targetKey ? null : prev)),
      (engine) => {
        if (engine !== 'browser') {
          setLastAudioStatus({
            label: `${word} (${accent})`,
            detail: engine === 'api' ? 'Studio Human Voice (Live)' : 'Studio Human Voice (Cached)'
          });
        }
      },
      (voiceName) => {
        setLastAudioStatus({
          label: `${word} (${accent})`,
          detail: `Natural SpeechSynthesis · ${voiceName}`
        });
      }
    );
  };

  const triggerSentenceAudio = (targetKey: string, sentence: string, label: string, accent: EnglishAccent) => {
    setIsPlayingAll(false);
    setActiveDialogueLine(null);
    setPlayingTarget(targetKey);
    speakSentenceWithAccent(
      sentence,
      accent,
      () => setPlayingTarget((prev) => (prev === targetKey ? null : prev)),
      (engine) => {
        if (engine !== 'browser') {
          setLastAudioStatus({
            label,
            detail: engine === 'api' ? 'Studio Human Voice (Live)' : 'Studio Human Voice (Cached)'
          });
        }
      },
      (voiceName) => {
        setLastAudioStatus({
          label,
          detail: `Natural SpeechSynthesis · ${voiceName}`
        });
      }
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
          setLastAudioStatus({
            label: `${label} (${accent})`,
            detail: engine === 'api' ? 'Studio 2-Voice Dialogue (Live)' : 'Studio 2-Voice Dialogue (Cached)'
          });
        }
      },
      (voiceName) => {
        setLastAudioStatus({
          label: `${label} (${accent})`,
          detail: `Natural 2-Voice Dialogue · ${voiceName}`
        });
      }
    );
  };

  const handlePlayAllFiltered = () => {
    if (isPlayingAll) {
      stopSpeech();
      setIsPlayingAll(false);
      setPlayingTarget(null);
      setActiveDialogueLine(null);
      return;
    }
    if (filteredWords.length === 0) return;

    setActiveDialogueLine(null);
    setIsPlayingAll(true);
    speakWordSequenceWithSpeechSynthesis(
      filteredWords.map((w) => ({ key: `${w.id}:quick`, word: w.word })),
      activeAccent,
      (key, word) => {
        setPlayingTarget(key);
        setLastAudioStatus({
          label: `${word} (${activeAccent})`,
          detail: `SpeechSynthesis · ${getActiveHumanVoiceName(activeAccent)}`
        });
      },
      () => {
        setIsPlayingAll(false);
        setPlayingTarget(null);
      },
      (voiceName) => {
        setLastAudioStatus((prev) =>
          prev ? { ...prev, detail: `SpeechSynthesis · ${voiceName}` } : prev
        );
      }
    );
  };

  const handleAddNewWord = async (e?: React.FormEvent, customStr?: string) => {
    if (e) e.preventDefault();
    const wordToAdd = customStr || newWordInput.trim();
    if (!wordToAdd) return;
    playSound('pop');
    await onAddNewWordCustom(wordToAdd, newWordTheme === 'Auto' ? undefined : newWordTheme);
    setNewWordInput('');
    setShowAddModal(false);
  };

  const themeBadges: Record<WordTheme, string> = {
    'People & Relationships': 'bg-pink-50 text-pink-800 border-pink-200',
    'Daily Routines': 'bg-sky-50 text-sky-800 border-sky-200',
    'Home & Household': 'bg-amber-50 text-amber-900 border-amber-200',
    'Food & Drinks': 'bg-orange-50 text-orange-800 border-orange-200',
    'School & Learning': 'bg-indigo-50 text-indigo-800 border-indigo-200',
    'Feelings & Emotions': 'bg-purple-50 text-purple-800 border-purple-200',
    'Places & Transportation': 'bg-blue-50 text-blue-800 border-blue-200',
    'Weather & Nature': 'bg-emerald-50 text-emerald-800 border-emerald-200',
    'Hobbies & Activities': 'bg-teal-50 text-teal-800 border-teal-200',
    'Health & Body': 'bg-rose-50 text-rose-800 border-rose-200',
    'Action Verbs': 'bg-cyan-50 text-cyan-900 border-cyan-200',
    'Sports': 'bg-emerald-50 text-emerald-900 border-emerald-300',
    'Present Continuous': 'bg-emerald-50 text-emerald-900 border-emerald-300',
    'Daily Expressions': 'bg-amber-50 text-amber-900 border-amber-300',
    'Grammar Power Words': 'bg-violet-50 text-violet-900 border-violet-200',
    'Places': 'bg-cyan-50 text-cyan-800 border-cyan-200',
    'Animals': 'bg-lime-50 text-lime-800 border-lime-200',
    'Nature': 'bg-green-50 text-green-800 border-green-200',
    'Emotions & Actions': 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
    'Family & Friends': 'bg-pink-50 text-pink-800 border-pink-200',
    'Food & Daily Life': 'bg-orange-50 text-orange-800 border-orange-200'
  };

  return (
    <div className="space-y-4">
      {/* Compact Warm-Ivory Header with Accent Comparison Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#FFFDF8] rounded-2xl p-4 sm:p-5 border border-[#E2EAD6] shadow-xs">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5D6D5B]">
            <span>Vocabulary & Accent Studio</span>
            <span aria-hidden="true">·</span>
            <span>{wordBank.length} words</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#2E6F3E]">
              {formatAgeGroupLabel(ageGroup)} ({difficultyTier})
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#243028] font-display mt-0.5">
            Word Cards & Pronunciations
          </h1>
          <p className="text-xs text-[#60705E] mt-0.5 leading-relaxed">
            {isYoungLearner
              ? `Listen clearly, tap to hear US or UK speech, and explore everyday picture-friendly examples${studentName ? ` for ${studentName.split(' ')[0]}` : ''}.`
              : 'Practice active recall, explore natural collocations & register nuance, and compare US/UK pronunciation.'}
          </p>

          {/* Adaptive Active Recall Mode Switcher */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-[#495B4A] mr-1">
              Active Recall Mode:
            </span>
            {(
              [
                { id: 'off', label: 'Show All' },
                { id: 'hide-word', label: 'Hide Word (Meaning → Word)' },
                { id: 'hide-meaning', label: 'Hide Meaning' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  playSound('click');
                  setRecallMode(opt.id);
                  setRevealedCards({});
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1 ${
                  recallMode === opt.id
                    ? 'bg-[#3B9B54] text-white'
                    : 'bg-[#F2F6EC] text-[#4C5C4E] hover:text-[#243028] border border-[#DFE8D4]'
                }`}
              >
                {opt.id === 'off' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Global Accent & Voice Engine Toggle Strip */}
        <div className="flex flex-col items-stretch sm:items-end gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            {onOpenFlashcards && (
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  onOpenFlashcards(selectedTheme);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-[#EAF6E5] hover:bg-[#DCF0D4] border border-[#B9DFAD] text-[#225E2E] text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Visual Flashcards & Games</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
              <button
                onClick={() => handleAccentChange('US')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                  activeAccent === 'US'
                    ? 'bg-[#3B9B54] text-white shadow-xs'
                    : 'text-[#526051] hover:text-[#243028]'
                }`}
              >
                <span>US Accent</span>
              </button>

              <button
                onClick={() => handleAccentChange('UK')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                  activeAccent === 'UK'
                    ? 'bg-[#3B9B54] text-white shadow-xs'
                    : 'text-[#526051] hover:text-[#243028]'
                }`}
              >
                <span>UK Accent</span>
              </button>
            </div>

            {(playingTarget || isPlayingAll) && (
              <button
                onClick={() => {
                  stopSpeech();
                  setIsPlayingAll(false);
                  setPlayingTarget(null);
                  setActiveDialogueLine(null);
                }}
                className="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                title="Stop audio playback"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>Stop</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4] text-[11px]">
            {(
              [
                { id: 'hybrid', label: 'Studio + Speech' },
                { id: 'speech', label: 'SpeechSynthesis' },
                { id: 'api', label: 'Studio Voice' }
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleEngineChange(opt.id)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                  wordEngine === opt.id
                    ? 'bg-white text-[#243028] shadow-xs'
                    : 'text-[#5D6D5B] hover:text-[#243028]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {wordEngine !== 'api' && availableVoices.length > 0 && (
            <div className="flex items-center gap-2 bg-[#F2F6EC] px-2.5 py-1 rounded-xl border border-[#DFE8D4] text-[11px]">
              <span className="text-[#4B5B4A] font-semibold">
                {hasNeuralBrowserVoice(activeAccent) ? 'Neural Voice:' : 'Voice:'}
              </span>
              <select
                value={selectedVoiceName}
                onChange={(e) => handleVoiceChange(e.target.value)}
                className="bg-white text-[#243028] text-[11px] font-semibold px-2 py-0.5 rounded-lg border border-[#D4E0C8] focus:outline-none max-w-[230px]"
              >
                <option value="auto">Auto Best ({getActiveHumanVoiceName(activeAccent)})</option>
                {availableVoices.map((v) => (
                  <option key={`${v.name}_${v.lang}`} value={v.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>
          )}

          {lastAudioStatus && (
            <div className="text-[11px] text-[#5D6D5B] font-medium px-1">
              Last played: <strong className="text-[#243028]">{lastAudioStatus.label}</strong>
              <span className="mx-1">·</span>
              <span className="font-semibold text-[#3B9B54]">{lastAudioStatus.detail}</span>
            </div>
          )}
        </div>
      </div>

      {/* QUICK WORD DISCOVERY & AUTO-DEFINER BAR */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 font-display flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Add Custom Word (Auto Definition, Example & Audio Generator)</span>
            </h2>
            <p className="text-xs text-slate-500">
              Type any English word below. WordWise AI automatically creates a clear English definition, example sentence, theme classification, and dual US/UK pronunciation!
            </p>
          </div>

          <button
            onClick={() => {
              playSound('click');
              setShowAddModal(!showAddModal);
            }}
            className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-blue-600" />
            <span>{showAddModal ? 'Hide Quick Panel' : 'Word Suggestions'}</span>
          </button>
        </div>

        {/* Word Input Form */}
        <form onSubmit={(e) => handleAddNewWord(e)} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1">
            <input
              type="text"
              value={newWordInput}
              onChange={(e) => setNewWordInput(e.target.value)}
              placeholder="Type a new word to add (e.g. neighbor, waterfall, cheerful)..."
              className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-600 bg-slate-50/50"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={newWordTheme}
              onChange={(e) => setNewWordTheme(e.target.value)}
              className="px-3 py-2.5 rounded-2xl border border-slate-200 text-xs font-bold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              <option value="Auto">Auto-Detect Theme</option>
              {THEME_OPTIONS.filter((t) => t.value !== 'All').map((t) => (
                <option key={t.value} value={t.value}>{t.value}</option>
              ))}
            </select>

            <button
              type="submit"
              disabled={isLoadingAI || !newWordInput.trim()}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm transition-all disabled:opacity-50 shrink-0 cursor-pointer"
            >
              {isLoadingAI ? (
                <>
                  <span className="animate-spin text-sm">🌀</span>
                  <span>Generating Meaning...</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Add with Definition</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Quick Suggestion Chips */}
        {showAddModal && (
          <div className="pt-3 border-t border-slate-100 animate-in fade-in duration-150">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Bonus Everyday Words to Explore (Click to auto-generate):
            </span>
            <div className="flex flex-wrap gap-2">
              {suggestedWords.map((item) => (
                <button
                  key={item.word}
                  onClick={() => handleAddNewWord(undefined, item.word)}
                  disabled={isLoadingAI}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 hover:border-teal-300 border border-slate-200 text-xs font-bold text-slate-800 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{item.icon}</span>
                  <span className="capitalize">{item.word}</span>
                  <span className="text-[10px] text-slate-400">({item.theme})</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* THEME CLASSIFICATION BAR */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>Filter by Theme (10 Sessions + Classic Story Themes):</span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={handlePlayAllFiltered}
                disabled={filteredWords.length === 0}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer disabled:opacity-40 ${
                  isPlayingAll
                    ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs'
                    : 'bg-teal-600 hover:bg-teal-700 text-white shadow-xs'
                }`}
              >
                {isPlayingAll ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    <span>Stop Pronouncing All</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Pronounce All ({filteredWords.length})</span>
                  </>
                )}
              </button>

              <span className="text-xs font-semibold text-slate-500">
                Showing <strong className="text-slate-900">{filteredWords.length}</strong> words
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Compact Full Theme Selector Dropdown + Quick Popular Chips */}
            <select
              value={selectedTheme}
              onChange={(e) => {
                playSound('click');
                setSelectedTheme(e.target.value as 'All' | WordTheme);
                setGrammarSubFilter('All');
              }}
              className="bg-[#F2F6EC] text-[#243028] text-xs font-bold px-3 py-2 rounded-xl border border-[#DFE8D4] focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
            >
              {THEME_OPTIONS.map((themeOpt) => {
                const count = wordBank.filter((w) => doesWordMatchTheme(w, themeOpt.value)).length;
                return (
                  <option key={themeOpt.value} value={themeOpt.value}>
                    {themeOpt.shortLabel} ({count})
                  </option>
                );
              })}
            </select>

            {(
              [
                'All',
                'Action Verbs',
                'Present Continuous',
                'Daily Expressions',
                'Grammar Power Words',
              ] as const
            ).map((quickVal) => {
              const isSelected = selectedTheme === quickVal;
              const label =
                quickVal === 'All'
                  ? 'All'
                  : quickVal === 'Present Continuous'
                  ? 'Present -ing'
                  : quickVal === 'Grammar Power Words'
                  ? 'Power Words'
                  : quickVal;
              return (
                <button
                  key={quickVal}
                  onClick={() => {
                    playSound('click');
                    setSelectedTheme(quickVal);
                    setGrammarSubFilter('All');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#3B9B54] text-white'
                      : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grammar Power Words Category Sub-filter */}
        {selectedTheme === 'Grammar Power Words' && (
          <div className="pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-violet-700">Grammar Group:</span>
            {(['All', 'Verbs', 'Adjectives', 'Adverbs', 'Connectors'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playSound('click');
                  setGrammarSubFilter(cat);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  grammarSubFilter === cat
                    ? 'bg-violet-600 text-white'
                    : 'bg-violet-50 text-violet-800 hover:bg-violet-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Secondary Filter & Search Strip */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Status Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <span className="text-xs font-semibold text-slate-400 mr-1">Mastery:</span>
            {['All', 'Learning', 'Practiced', 'Mastered', 'New Words'].map((status) => (
              <button
                key={status}
                onClick={() => {
                  playSound('click');
                  setStatusFilter(status);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  statusFilter === status
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search word, English definition, example..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs w-full sm:w-72 focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
            />
          </div>
        </div>
      </div>

      {/* ACTIVE SESSION FOCUS, WRITING TARGET & DIALOGUES BANNER */}
      {activeSession && (
        <div className="bg-gradient-to-r from-indigo-50 via-blue-50 to-teal-50 border border-blue-200 rounded-3xl p-5 space-y-4 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                  {activeSession.sessionNumber ? `Session ${activeSession.sessionNumber}` : activeSession.theme}
                </span>
                <h2 className="text-base font-extrabold text-slate-900 font-display">
                  {activeSession.title}
                </h2>
              </div>
              <p className="text-xs text-slate-600">
                <strong>Focus:</strong> {activeSession.focus}
              </p>
              <p className="text-xs text-indigo-900 flex items-center gap-1.5">
                <PenTool className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span><strong>Writing Target:</strong> {activeSession.writingTarget}</span>
              </p>
              <p className="text-xs text-slate-700 italic">
                Example: "{activeSession.exampleSentence}"
              </p>
            </div>

            <button
              onClick={() =>
                triggerSentenceAudio(
                  'session:sentence',
                  activeSession.exampleSentence,
                  `Session ${activeSession.sessionNumber || activeSession.theme} sentence`,
                  activeAccent
                )
              }
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-bold shadow-xs transition-all shrink-0 self-start md:self-center cursor-pointer ${
                playingTarget === 'session:sentence'
                  ? 'bg-blue-600 border-blue-700 text-white'
                  : 'bg-white hover:bg-blue-50 border-blue-200 text-blue-800'
              }`}
            >
              <Volume2 className={`w-4 h-4 ${playingTarget === 'session:sentence' ? 'animate-pulse text-white' : 'text-blue-600'}`} />
              <span>
                {playingTarget === 'session:sentence'
                  ? `Playing (${activeAccent})...`
                  : `Hear Target Sentence (${activeAccent})`}
              </span>
            </button>
          </div>

          {activeSession.dialogues && activeSession.dialogues.length > 0 && (
            <div className="pt-3 border-t border-blue-200/70 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-950 uppercase tracking-wider">
                <MessageCircle className="w-4 h-4 text-indigo-600" />
                <span>Natural Human Dialogues for Writing & Speaking ({activeAccent} Accent):</span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {activeSession.dialogues.map((dlg) => {
                  const dlgKey = `session:dlg:${dlg.id}`;
                  const isDlgPlaying = playingTarget === dlgKey;
                  return (
                    <div
                      key={dlg.id}
                      className={`p-4 rounded-2xl border bg-white/90 space-y-2.5 transition-all ${
                        isDlgPlaying ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-blue-200/80'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xs font-extrabold text-slate-900">{dlg.title}</h3>
                          <p className="text-[11px] text-slate-500">{dlg.setting}</p>
                        </div>
                        <button
                          onClick={() => triggerDialogueAudio(dlgKey, dlg.lines, dlg.title, activeAccent)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all shrink-0 cursor-pointer ${
                            isDlgPlaying
                              ? 'bg-indigo-600 text-white shadow-xs'
                              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200'
                          }`}
                        >
                          <Volume2 className={`w-3.5 h-3.5 ${isDlgPlaying ? 'animate-pulse' : ''}`} />
                          <span>{isDlgPlaying ? 'Playing 2 Voices...' : `Hear Dialogue (${activeAccent})`}</span>
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        {dlg.lines.map((line, lineIdx) => {
                          const isCurrentLine =
                            isDlgPlaying && activeDialogueLine?.targetKey === dlgKey && activeDialogueLine.index === lineIdx;
                          return (
                            <div
                              key={lineIdx}
                              className={`text-xs px-2.5 py-1.5 rounded-xl transition-colors ${
                                isCurrentLine
                                  ? 'bg-indigo-600 text-white font-semibold shadow-2xs'
                                  : 'bg-slate-50 text-slate-700'
                              }`}
                            >
                              <span className="font-extrabold mr-1.5">{line.speaker}:</span>
                              <span>"{line.text}"</span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="pt-2 border-t border-slate-100 text-[11px] text-teal-900 bg-teal-50/70 px-2.5 py-1.5 rounded-xl">
                        <strong>✍️ Writing Starter:</strong> <span className="italic">{dlg.writingStarter}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Words Cards Grid */}
      {filteredWords.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredWords.map((item) => {
            const isReviewInCurrentTab =
              selectedTheme !== 'All' &&
              item.theme !== selectedTheme &&
              Boolean(activeThemeMeta?.sessionTag && item.sessions?.includes(activeThemeMeta.sessionTag));

            const isCardPlaying = playingTarget?.startsWith(`${item.id}:`) || false;

            return (
              <div
                key={item.id}
                className={`bg-white rounded-3xl p-5 border transition-all flex flex-col justify-between ${
                  isCardPlaying
                    ? 'border-teal-500 ring-2 ring-teal-300 shadow-md'
                    : 'border-slate-200 shadow-sm hover:border-slate-300'
                }`}
              >
                <div>
                  {/* Theme Tag + Review / Grammar Tag + Mastery Badge */}
                  <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${
                          themeBadges[item.theme] || 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {item.theme}
                      </span>

                      {isReviewInCurrentTab && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200 flex items-center gap-1">
                          <Repeat className="w-2.5 h-2.5" />
                          <span>Review</span>
                        </span>
                      )}

                      {item.grammarCategory && item.grammarCategory !== 'Core Vocabulary' && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-violet-100 text-violet-800">
                          {item.grammarCategory}
                        </span>
                      )}
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.status === 'Mastered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.status === 'Learning'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  {/* Session Membership Strip */}
                  {item.sessions && item.sessions.length > 0 && (
                    <div className="flex items-center gap-1 flex-wrap mb-2">
                      {item.sessions.map((sessLabel) => (
                        <span
                          key={sessLabel}
                          className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600"
                        >
                          {sessLabel}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Word & Phonetics */}
                  <div className="flex items-baseline justify-between mt-1 gap-2">
                    <div className="flex items-center gap-2">
                      <div>
                        {recallMode === 'hide-word' && !revealedCards[item.id] ? (
                          <button
                            type="button"
                            onClick={() => {
                              playSound('click');
                              setRevealedCards((prev) => ({ ...prev, [item.id]: true }));
                            }}
                            className="px-3 py-1 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] border border-[#D4E0C5] text-xs font-bold text-[#2D5E38] flex items-center gap-1.5 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Reveal Word ({item.word.length} letters)</span>
                          </button>
                        ) : (
                          <h3 className={`${isYoungLearner ? 'text-2xl' : 'text-xl'} font-extrabold text-slate-900 font-display capitalize`}>
                            {item.word}
                          </h3>
                        )}
                        <span className="text-[11px] text-slate-400 italic block">({item.pos || 'vocabulary'})</span>
                      </div>
                      <button
                        onClick={() => triggerWordAudio(`${item.id}:quick`, item.word, activeAccent)}
                        className={`p-2 rounded-xl border transition-all cursor-pointer ${
                          playingTarget === `${item.id}:quick`
                            ? 'bg-teal-600 border-teal-700 text-white shadow-xs'
                            : 'bg-teal-50 hover:bg-teal-100 border-teal-200 text-teal-800'
                        }`}
                        title={`Pronounce "${item.word}" (${activeAccent})`}
                        aria-label={`Pronounce ${item.word}`}
                      >
                        <Volume2 className={`w-4 h-4 ${playingTarget === `${item.id}:quick` ? 'animate-pulse' : ''}`} />
                      </button>
                    </div>

                    {/* Dual IPA transcription display */}
                    <div className="text-right">
                      <span className="text-[11px] font-mono font-semibold text-blue-700 block" title="US American IPA">
                        🇺🇸 {item.ipaUS || item.ipa}
                      </span>
                      {item.ipaUK && (
                        <span className="text-[10px] font-mono text-purple-700 block" title="UK British IPA">
                          🇬🇧 {item.ipaUK}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* English Definition */}
                  <div className="mt-2.5 p-3.5 bg-slate-50/90 rounded-2xl border border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                      English Meaning
                    </span>
                    {recallMode === 'hide-meaning' && !revealedCards[item.id] ? (
                      <button
                        type="button"
                        onClick={() => {
                          playSound('click');
                          setRevealedCards((prev) => ({ ...prev, [item.id]: true }));
                        }}
                        className="mt-1 px-3 py-1.5 rounded-xl bg-white hover:bg-[#EAF6E5] border border-[#D4E0C5] text-xs font-bold text-[#2D5E38] flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Tap to reveal meaning</span>
                      </button>
                    ) : (
                      <div className="space-y-1">
                        {item.meaningId && (
                          <div className="text-[11px] font-bold text-[#2E6F3E] capitalize">
                            ID: {item.meaningId}
                          </div>
                        )}
                        <p className="text-xs text-slate-700 font-medium leading-relaxed">
                          {item.meaning}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Sentence Example in Context with Audio */}
                  {item.example && (
                    <div className="mt-2.5 px-2 flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                          Example in Sentence:
                        </span>
                        <p className="text-xs text-blue-950 italic font-medium leading-relaxed">
                          "{recallMode === 'hide-word' && !revealedCards[item.id]
                            ? item.example.replace(new RegExp(`\\b${item.word}\\b`, 'gi'), '_____')
                            : item.example}"
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          triggerSentenceAudio(
                            `${item.id}:sentence`,
                            item.example,
                            `Sentence: ${item.word}`,
                            activeAccent
                          )
                        }
                        className={`p-1.5 rounded-lg shrink-0 mt-3 cursor-pointer transition-all ${
                          playingTarget === `${item.id}:sentence`
                            ? 'bg-blue-600 text-white'
                            : 'bg-blue-50 hover:bg-blue-100 text-blue-700'
                        }`}
                        title={`Hear example sentence (${activeAccent} accent)`}
                      >
                        <Volume2 className={`w-3.5 h-3.5 ${playingTarget === `${item.id}:sentence` ? 'animate-pulse' : ''}`} />
                      </button>
                    </div>
                  )}

                  {/* Collocations & Register Nuance (highlighted for teen/adult/retrieval learners) */}
                  {item.collocations && item.collocations.length > 0 && (
                    <div className={`mt-2.5 p-2.5 rounded-xl border ${isAdvancedOrRetrieval ? 'bg-[#F3F7EE] border-[#DCE6CE]' : 'bg-slate-50 border-slate-100'}`}>
                      <span className="text-[10px] font-bold text-[#3C6E47] uppercase tracking-wider block mb-1">
                        Natural Collocations
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.collocations.map((col, cIdx) => (
                          <span
                            key={cIdx}
                            className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white border border-[#DCE6CE] text-[#243028]"
                          >
                            {col}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.nuanceNote && (
                    <div className="mt-2.5 text-[11px] bg-amber-50/80 border border-amber-200/80 text-amber-950 p-2.5 rounded-xl font-medium">
                      <strong>Usage Nuance:</strong> {item.nuanceNote}
                    </div>
                  )}

                  {/* Accent Comparison Tip if present */}
                  {item.usVsUkNote && (
                    <div className="mt-2.5 text-[11px] bg-purple-50/80 border border-purple-100 text-purple-900 p-2.5 rounded-xl font-medium flex items-start gap-1.5">
                      <span>🗣️</span>
                      <span><strong>Accent difference:</strong> {item.usVsUkNote}</span>
                    </div>
                  )}

                  {item.writingTip && (
                    <div className="mt-2.5 text-[11px] bg-teal-50/80 border border-teal-200/80 text-teal-950 p-2.5 rounded-xl font-medium flex items-start gap-1.5">
                      <PenTool className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                      <span><strong>Writing Tip:</strong> {item.writingTip}</span>
                    </div>
                  )}

                  {item.dialogue && item.dialogue.length > 0 && (
                    <div className="mt-2.5 p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" />
                          <span>Mini Dialogue</span>
                        </span>
                        <button
                          onClick={() =>
                            triggerDialogueAudio(
                              `${item.id}:dialogue`,
                              item.dialogue!,
                              `Dialogue: ${item.word}`,
                              activeAccent
                            )
                          }
                          className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                            playingTarget === `${item.id}:dialogue`
                              ? 'bg-indigo-600 text-white'
                              : 'bg-white hover:bg-indigo-100 text-indigo-800 border border-indigo-200'
                          }`}
                          title={`Hear natural 2-voice dialogue (${activeAccent})`}
                        >
                          <Volume2 className={`w-3 h-3 ${playingTarget === `${item.id}:dialogue` ? 'animate-pulse' : ''}`} />
                          <span>{playingTarget === `${item.id}:dialogue` ? 'Playing...' : 'Hear Dialogue'}</span>
                        </button>
                      </div>
                      <div className="space-y-1">
                        {item.dialogue.map((turn, tIdx) => {
                          const isLineActive =
                            playingTarget === `${item.id}:dialogue` &&
                            activeDialogueLine?.targetKey === `${item.id}:dialogue` &&
                            activeDialogueLine.index === tIdx;
                          return (
                            <p
                              key={tIdx}
                              className={`text-[11px] leading-snug px-2 py-1 rounded-lg transition-colors ${
                                isLineActive
                                  ? 'bg-indigo-600 text-white font-semibold'
                                  : 'bg-white/80 text-slate-700'
                              }`}
                            >
                              <strong className="mr-1">{turn.speaker}:</strong>"{turn.text}"
                            </p>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {item.errorNote && (
                    <div className="mt-2.5 text-[11px] bg-rose-50 border border-rose-100 text-rose-800 p-2.5 rounded-xl font-medium flex items-start gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>Spelling Tip: {item.errorNote}</span>
                    </div>
                  )}
                </div>

                {/* Bottom Actions: Side-by-Side Dual US & UK Audio Buttons */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex flex-col gap-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => triggerWordAudio(`${item.id}:US`, item.word, 'US')}
                      className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer group ${
                        playingTarget === `${item.id}:US`
                          ? 'bg-blue-600 border-blue-700 text-white shadow-xs'
                          : 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-800'
                      }`}
                      title="Listen in US American English"
                    >
                      <span>🇺🇸</span>
                      <Volume2 className={`w-3.5 h-3.5 transition-transform ${playingTarget === `${item.id}:US` ? 'animate-pulse' : 'group-hover:scale-110'}`} />
                      <span>{playingTarget === `${item.id}:US` ? 'Playing US...' : 'US Accent'}</span>
                    </button>

                    <button
                      onClick={() => triggerWordAudio(`${item.id}:UK`, item.word, 'UK')}
                      className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer group ${
                        playingTarget === `${item.id}:UK`
                          ? 'bg-purple-600 border-purple-700 text-white shadow-xs'
                          : 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-800'
                      }`}
                      title="Listen in UK British English"
                    >
                      <span>🇬🇧</span>
                      <Volume2 className={`w-3.5 h-3.5 transition-transform ${playingTarget === `${item.id}:UK` ? 'animate-pulse' : 'group-hover:scale-110'}`} />
                      <span>{playingTarget === `${item.id}:UK` ? 'Playing UK...' : 'UK Accent'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => triggerWordAudio(`${item.id}:slow`, item.word, activeAccent, true)}
                      className={`text-[11px] font-semibold flex items-center gap-1 cursor-pointer ${
                        playingTarget === `${item.id}:slow`
                          ? 'text-teal-700 font-bold'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                      title="Slow pronunciation"
                    >
                      <span>{playingTarget === `${item.id}:slow` ? `🐢 Speaking Slowly (${activeAccent})...` : `🐢 Slow (${activeAccent})`}</span>
                    </button>

                    <button
                      onClick={() => {
                        playSound('click');
                        onOpenWordModal(item);
                      }}
                      className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Full Card</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
          <span className="text-4xl block mb-2">🔍</span>
          <h3 className="text-base font-bold text-slate-800 font-display">
            No words found under "{selectedTheme}"
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Try switching sessions or type a new word above to have WordWise AI generate its English meaning, example sentence, and dual US/UK pronunciation.
          </p>
        </div>
      )}
    </div>
  );
};
