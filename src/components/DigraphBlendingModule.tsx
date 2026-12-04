import React, { useState, useEffect } from 'react';
import { DigraphBlendingChallenge, EnglishAccent } from '../types';
import {
  playSound,
  playHumanAudio,
  speakWordWithAccent,
  speakFeedbackSound,
  speakPhoneticBlend,
  speakPhoneme,
  getPhonemeSpokenSound,
  stopSpeech,
  PHONICS_ANCHOR_MAP,
  getGlobalAccent,
  setGlobalAccent,
  getAudioEngineMode,
  setAudioEngineMode,
  AudioEngineMode,
} from '../utils/audio';
import {
  Volume2,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Headphones,
  Square,
} from 'lucide-react';

interface DigraphBlendingModuleProps {
  challenges: DigraphBlendingChallenge[];
  onScoreSuccess: (pts: number) => void;
}

export const DigraphBlendingModule: React.FC<DigraphBlendingModuleProps> = ({
  challenges,
  onScoreSuccess,
}) => {
  // Top-level Navigation: 'soundboard' | 'dictation-quiz'
  const [activeTab, setActiveTab] = useState<'soundboard' | 'dictation-quiz'>('soundboard');

  // Accent Selection ('US' | 'UK') & Voice Engine Mode
  const [phonicsAccent, setPhonicsAccent] = useState<EnglishAccent>(getGlobalAccent());
  const [audioEngine, setAudioEngine] = useState<AudioEngineMode>(getAudioEngineMode());
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [lastEngine, setLastEngine] = useState<'api' | 'cache' | 'browser' | null>(null);

  // Soundboard selected sound
  const [selectedBlendKey, setSelectedBlendKey] = useState<string>('bl');
  const [soundboardFilter, setSoundboardFilter] = useState<'all' | 'l-blends' | 'r-blends' | 's-blends' | 'digraphs'>('all');

  // Dictation Challenge State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [hintShown, setHintShown] = useState(false);
  const [answerRevealed, setAnswerRevealed] = useState(false);

  const currentChallenge = challenges[currentIndex] || challenges[0];
  const activeAnchorItem = PHONICS_ANCHOR_MAP[selectedBlendKey] || PHONICS_ANCHOR_MAP['bl'];

  useEffect(() => {
    setUserInput('');
    setStatus('idle');
    setHintShown(false);
    setAnswerRevealed(false);
  }, [currentIndex]);

  const triggerBlendAudio = (blendKey: string, targetId: string) => {
    setPlayingKey(targetId);
    speakPhoneticBlend(
      blendKey,
      () => setPlayingKey((prev) => (prev === targetId ? null : prev)),
      phonicsAccent,
      (engine) => setLastEngine(engine)
    );
  };

  const triggerSampleWordAudio = (word: string) => {
    const targetId = `word:${word}`;
    setPlayingKey(targetId);
    speakWordWithAccent(
      word,
      phonicsAccent,
      false,
      () => setPlayingKey((prev) => (prev === targetId ? null : prev)),
      (engine) => setLastEngine(engine)
    );
  };

  // Audio for dictation: ONLY speaks the phonemes + prompting question (NO ANSWER SPOILER!)
  const playSoundBlendingAudio = () => {
    playSound('pop');
    // Pronounce the pure phonetic sounds separated without revealing the answer word or spelling letters
    const phonemeSequence = currentChallenge.phonemes
      .map((p) => getPhonemeSpokenSound(p))
      .join(' ... ');

    const promptMessage = `Listen to the blended sounds: ${phonemeSequence}. What word does it make? Type your answer!`;
    setPlayingKey('dictation:blend');
    void playHumanAudio(promptMessage, {
      rate: 0.88,
      accent: phonicsAccent,
      onEnd: () => setPlayingKey((prev) => (prev === 'dictation:blend' ? null : prev)),
      onEngine: (engine) => setLastEngine(engine)
    });
  };

  // Play isolated target blend phoneme in dictation (does NOT spoil anchor word like "crow" or "crab")
  const playTargetSoundOnly = () => {
    playSound('click');
    setPlayingKey('dictation:target');
    speakPhoneme(
      currentChallenge.targetSound,
      () => setPlayingKey((prev) => (prev === 'dictation:target' ? null : prev)),
      phonicsAccent,
      (engine) => setLastEngine(engine)
    );
  };

  // Check student written answer
  const handleCheckAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const cleanUser = userInput.trim().toLowerCase().replace(/[.,!?;:]/g, '');
    const cleanTarget = currentChallenge.targetWord.trim().toLowerCase().replace(/[.,!?;:]/g, '');

    if (cleanUser === cleanTarget) {
      setStatus('correct');
      playSound('correct');
      speakFeedbackSound(true); // Says "Excellent job!" or "Awesome work!"
      onScoreSuccess(35);
    } else {
      setStatus('wrong');
      playSound('wrong');
      speakFeedbackSound(false); // Says "lol dumbass, try again!" / "Oh nooo, try again!"
    }
  };

  const handleNextChallenge = () => {
    playSound('click');
    if (currentIndex < challenges.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  // Soundboard keys grouped by educational categories
  const soundboardKeys = Object.keys(PHONICS_ANCHOR_MAP);
  const filteredKeys = soundboardKeys.filter((key) => {
    if (soundboardFilter === 'all') return true;
    if (soundboardFilter === 'l-blends') return ['bl', 'cl', 'fl', 'gl', 'pl', 'sl'].includes(key);
    if (soundboardFilter === 'r-blends') return ['br', 'cr', 'dr', 'fr', 'gr', 'pr', 'tr'].includes(key);
    if (soundboardFilter === 's-blends') return ['sk', 'sl', 'sp', 'st', 'sw', 'spr', 'scr', 'str'].includes(key);
    if (soundboardFilter === 'digraphs') return ['ch', 'sh', 'th', 'wh', 'ng', 'nk'].includes(key);
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-purple-700">
            <span>Core Phonics Engine</span>
            <span>·</span>
            <span>Natural Blend & Digraph Phonemes</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 font-display mt-1">
            Phonics, Phonemes & Blending Lab
          </h1>
          <p className="text-xs text-slate-500">
            Learn authentic phonetic blending in <strong>US 🇺🇸 and UK 🇬🇧 accents</strong> (e.g. <strong>bl is "BLUH" like in blue</strong>, never letter names like "bi el")
          </p>
        </div>

        {/* View Switcher, Engine Selector & Accent Buttons */}
        <div className="flex flex-col items-start sm:items-end gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* Accent Switcher */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => {
                  playSound('click');
                  setPhonicsAccent('US');
                  setGlobalAccent('US');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  phonicsAccent === 'US'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                🇺🇸 US
              </button>
              <button
                onClick={() => {
                  playSound('click');
                  setPhonicsAccent('UK');
                  setGlobalAccent('UK');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  phonicsAccent === 'UK'
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                🇬🇧 UK
              </button>
            </div>

            <div className="flex items-center gap-1 bg-white border border-slate-200 p-1.5 rounded-2xl shadow-xs">
              <button
                onClick={() => {
                  playSound('click');
                  setActiveTab('soundboard');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'soundboard'
                    ? 'bg-purple-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>26 Sound Reference Library</span>
              </button>

              <button
                onClick={() => {
                  playSound('click');
                  setActiveTab('dictation-quiz');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'dictation-quiz'
                    ? 'bg-purple-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Headphones className="w-3.5 h-3.5" />
                <span>Sound Blending & Dictation</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="font-bold text-slate-500">Voice Engine:</span>
            {(
              [
                { id: 'auto', label: 'Auto (API + Speech)' },
                { id: 'api', label: 'AI Voice API' },
                { id: 'browser', label: 'Browser Speech' }
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => {
                  playSound('click');
                  setAudioEngine(opt.id);
                  setAudioEngineMode(opt.id);
                }}
                className={`px-2 py-0.5 rounded-lg font-bold border transition-all cursor-pointer ${
                  audioEngine === opt.id
                    ? 'bg-purple-100 border-purple-300 text-purple-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}

            {playingKey && (
              <button
                onClick={() => {
                  stopSpeech();
                  setPlayingKey(null);
                }}
                className="px-2 py-0.5 rounded-lg bg-rose-600 text-white font-bold flex items-center gap-1 cursor-pointer"
              >
                <Square className="w-2.5 h-2.5 fill-current" />
                <span>Stop</span>
              </button>
            )}

            {lastEngine && (
              <span className="text-slate-400 font-medium ml-1">
                ({lastEngine === 'api' ? 'Gemini Voice API' : lastEngine === 'cache' ? 'Cached Audio' : 'Browser Speech'})
              </span>
            )}
          </div>
        </div>
      </div>

      {/* VIEW 1: COMPREHENSIVE 26 SOUND REFERENCE LIBRARY (bl, cl, fl, gl, pl, br, cr, dr, fr, gr, pr, tr, sk, sl, sp, st, sw, spr, scr, str, ch, sh, th, wh, ng, nk) */}
      {activeTab === 'soundboard' && (
        <div className="space-y-6">
          {/* Category Filter */}
          <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-bold text-slate-700">Filter Blends:</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'all', label: 'All 26 Sounds' },
                { id: 'l-blends', label: 'L-Blends (bl, cl, fl, gl, pl, sl)' },
                { id: 'r-blends', label: 'R-Blends (br, cr, dr, fr, gr, pr, tr)' },
                { id: 's-blends', label: 'S-Blends & 3-Letter (sk, sp, st, spr, str)' },
                { id: 'digraphs', label: 'Digraphs & Nasals (ch, sh, th, wh, ng, nk)' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    playSound('click');
                    setSoundboardFilter(f.id as any);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    soundboardFilter === f.id
                      ? 'bg-purple-700 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sound Tiles Grid (7 Cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-extrabold text-slate-900 font-display uppercase tracking-wider">
                  Interactive Soundboard: Click to Hear Real Pronunciation
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  {filteredKeys.length} Sounds
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                {filteredKeys.map((key) => {
                  const item = PHONICS_ANCHOR_MAP[key];
                  const isSelected = selectedBlendKey === key;
                  const isTilePlaying = playingKey === `tile:${key}`;

                  return (
                    <button
                      key={key}
                      onClick={() => {
                        playSound('pop');
                        setSelectedBlendKey(key);
                        triggerBlendAudio(key, `tile:${key}`);
                      }}
                      className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 group ${
                        isTilePlaying
                          ? 'bg-teal-600 text-white border-teal-700 ring-2 ring-teal-300 shadow-md scale-102'
                          : isSelected
                          ? 'bg-purple-600 text-white border-purple-700 ring-2 ring-purple-300 shadow-md scale-102'
                          : 'bg-slate-50 border-slate-200 hover:bg-purple-50 hover:border-purple-300 text-slate-800'
                      }`}
                    >
                      <span className="font-mono font-black text-xl tracking-tight">
                        /{key}/
                      </span>
                      <span
                        className={`text-[10px] font-bold ${
                          isSelected || isTilePlaying ? 'text-purple-100' : 'text-slate-500'
                        }`}
                      >
                        {isTilePlaying ? '🔊 Speaking...' : item.anchorWord.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Sound Detail & Real Example Words (5 Cols) */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
              <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">
                    Selected Sound Anchor
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 font-display">
                    Sound: /{activeAnchorItem.sound}/
                  </h3>
                </div>

                <button
                  onClick={() => triggerBlendAudio(selectedBlendKey, 'anchor:play')}
                  className={`p-3 rounded-2xl transition-colors shadow-xs cursor-pointer ${
                    playingKey === 'anchor:play'
                      ? 'bg-purple-700 text-white'
                      : 'bg-purple-100 hover:bg-purple-200 text-purple-800'
                  }`}
                  title="Hear Sound with Anchor Word"
                >
                  <Volume2 className={`w-5 h-5 ${playingKey === 'anchor:play' ? 'animate-pulse' : ''}`} />
                </button>
              </div>

              {/* Phonetic Pronunciation Guide */}
              <div className="p-4 bg-purple-50/80 rounded-2xl border border-purple-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-950">
                    Phonetic Voicing Rule:
                  </span>
                  <span className="px-2 py-0.5 rounded bg-purple-200 text-purple-900 text-xs font-mono font-extrabold uppercase">
                    {activeAnchorItem.phoneticSpoken}
                  </span>
                </div>
                <p className="text-xs text-purple-900 font-medium">
                  Pronounced as <strong>"{activeAnchorItem.phoneticSpoken.toUpperCase()}"</strong> like in{' '}
                  <strong className="underline decoration-purple-400">{activeAnchorItem.anchorWord}</strong>.
                  Never spelled out letter by letter!
                </p>
              </div>

              {/* Exact Example Words provided by User */}
              <div className="space-y-2.5">
                <span className="text-xs font-extrabold text-slate-700 block">
                  Example Words with /{activeAnchorItem.sound}/ ({phonicsAccent === 'US' ? '🇺🇸 American' : '🇬🇧 British'} Audio):
                </span>

                <div className="flex flex-wrap gap-2">
                  {activeAnchorItem.sampleWords.map((word) => {
                    const isWordPlaying = playingKey === `word:${word}`;
                    return (
                      <button
                        key={word}
                        onClick={() => triggerSampleWordAudio(word)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 group cursor-pointer ${
                          isWordPlaying
                            ? 'bg-purple-600 border-purple-700 text-white shadow-xs'
                            : 'bg-slate-50 hover:bg-purple-50 border-slate-200 hover:border-purple-300 text-slate-800'
                        }`}
                      >
                        <Volume2
                          className={`w-3 h-3 transition-colors ${
                            isWordPlaying ? 'animate-pulse text-white' : 'text-slate-400 group-hover:text-purple-600'
                          }`}
                        />
                        <span>{word}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Dictation Practice Trigger */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    playSound('click');
                    setActiveTab('dictation-quiz');
                  }}
                  className="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  Test Ear: Jump to Blending Dictation →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: SOUND BLENDING & DICTATION CHALLENGE (STUDENT WRITES FIRST - NO ANSWER SPOILERS!) */}
      {activeTab === 'dictation-quiz' && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm text-center relative overflow-hidden space-y-6">
          {/* Top Challenge Marker */}
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 font-bold uppercase text-[10px]">
                {currentChallenge.soundCategory}
              </span>
              <span>
                Target Sound: <strong className="text-slate-900 font-mono text-sm">/{currentChallenge.targetSound}/</strong>
              </span>
            </div>
            <span className="font-mono">
              Challenge {currentIndex + 1} of {challenges.length}
            </span>
          </div>

          {/* Audio Listening Center (DOES NOT SPOIL THE ANSWER!) */}
          <div className="py-2 space-y-4 max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={playSoundBlendingAudio}
                className={`px-6 py-4 rounded-3xl text-white font-extrabold text-sm shadow-md inline-flex items-center gap-2.5 transition-transform active:scale-95 group cursor-pointer ${
                  playingKey === 'dictation:blend'
                    ? 'bg-teal-600 hover:bg-teal-700'
                    : 'bg-purple-600 hover:bg-purple-700'
                }`}
              >
                <Volume2 className={`w-5 h-5 transition-transform ${playingKey === 'dictation:blend' ? 'animate-pulse' : 'group-hover:scale-110'}`} />
                <span>
                  {playingKey === 'dictation:blend'
                    ? '🔊 Playing Blended Phonemes...'
                    : '🔊 Listen to Blended Sounds (No Spoilers)'}
                </span>
              </button>

              <button
                onClick={playTargetSoundOnly}
                className={`px-4 py-4 rounded-3xl border font-bold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  playingKey === 'dictation:target'
                    ? 'bg-purple-600 text-white border-purple-700'
                    : 'bg-purple-50 hover:bg-purple-100 text-purple-800 border-purple-200'
                }`}
              >
                <span>
                  {playingKey === 'dictation:target'
                    ? `Speaking /${currentChallenge.targetSound}/...`
                    : `Hear Blend /${currentChallenge.targetSound}/`}
                </span>
              </button>
            </div>

            <p className="text-xs text-slate-500 italic">
              "Listen to the blended phonemes carefully. Write what you hear before checking!"
            </p>
          </div>

          {/* Visual Phoneme Sound Sequence without revealing word */}
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 max-w-md mx-auto space-y-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Phoneme Sound Sequence:
            </span>

            <div className="flex items-center justify-center gap-3">
              {currentChallenge.phonemes.map((ph, idx) => {
                const chipKey = `chip:${idx}:${ph}`;
                const isChipPlaying = playingKey === chipKey;
                return (
                  <React.Fragment key={idx}>
                    <button
                      onClick={() => {
                        playSound('pop');
                        setPlayingKey(chipKey);
                        speakPhoneme(
                          ph,
                          () => setPlayingKey((prev) => (prev === chipKey ? null : prev)),
                          phonicsAccent,
                          (engine) => setLastEngine(engine)
                        );
                      }}
                      className={`px-4 py-3 rounded-2xl border-2 shadow-xs font-mono font-black text-xl hover:scale-105 transition-all cursor-pointer ${
                        isChipPlaying
                          ? 'bg-purple-600 border-purple-700 text-white'
                          : 'bg-white border-purple-300 text-purple-900'
                      }`}
                      title="Click to hear phoneme sound"
                    >
                      /{ph}/
                    </button>
                    {idx < currentChallenge.phonemes.length - 1 && (
                      <span className="text-slate-300 font-black text-lg">+</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <p className="text-xs text-slate-600 pt-2 font-medium">
              Sentence Clue: "{currentChallenge.sentenceContext}"
            </p>
          </div>

          {/* Student Typing Input Form: STUDENT WRITES FIRST */}
          <form onSubmit={handleCheckAnswer} className="max-w-xs mx-auto space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-500 block mb-1">
                Type the blended word:
              </label>
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value.toLowerCase())}
                placeholder="Write your spelling..."
                className="w-full text-center text-2xl font-bold py-3.5 border-2 border-slate-300 rounded-2xl focus:border-purple-600 focus:outline-none font-display uppercase tracking-wider"
                autoFocus
                disabled={status === 'correct'}
              />
            </div>

            {status === 'correct' && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs sm:text-sm text-emerald-900 font-bold flex items-center justify-center gap-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  Superstar! You blended and spelled: <strong>"{currentChallenge.targetWord}"</strong>!
                </span>
              </div>
            )}

            {status === 'wrong' && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-800 space-y-1">
                <p className="font-bold">Not quite right yet! Listen closely and try again.</p>
                {!hintShown ? (
                  <button
                    type="button"
                    onClick={() => {
                      playSound('hint');
                      setHintShown(true);
                    }}
                    className="underline text-purple-900 font-semibold"
                  >
                    Need a clue? Show Phonics Hint 💡
                  </button>
                ) : (
                  <p className="text-slate-700 bg-white p-2 rounded-xl mt-1">
                    💡 Hint: {currentChallenge.hint}
                  </p>
                )}
              </div>
            )}

            <div className="flex items-center justify-center gap-3 pt-2">
              {status !== 'correct' ? (
                <>
                  <button
                    type="submit"
                    disabled={!userInput.trim()}
                    className="px-6 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-sm transition-all disabled:opacity-50"
                  >
                    Check My Spelling
                  </button>

                  {!answerRevealed && (
                    <button
                      type="button"
                      onClick={() => {
                        playSound('hint');
                        setAnswerRevealed(true);
                      }}
                      className="px-3 py-2.5 text-xs text-slate-500 hover:text-slate-800 font-semibold underline"
                    >
                      Give Up? Show Word
                    </button>
                  )}

                  {answerRevealed && (
                    <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded-md">
                      Word: {currentChallenge.targetWord}
                    </span>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleNextChallenge}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all"
                >
                  <span>Next Phonics Challenge</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
