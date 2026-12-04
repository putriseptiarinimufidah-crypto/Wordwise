import React, { useState, useEffect, useMemo } from 'react';
import {
  AgeGroup,
  DialogueScenario,
  EnglishAccent,
  LearnerTrack,
  SyncedWord,
  WordBankEntry,
} from '../types';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import {
  getGlobalAccent,
  playSound,
  setGlobalAccent,
  speakDialogueWithHumanVoice,
  speakFeedbackSound,
  speakSentenceWithAccent,
  speakWordWithAccent,
  stopSpeech,
} from '../utils/audio';
import {
  Check,
  CheckCircle2,
  HelpCircle,
  MessageCircle,
  Play,
  Plus,
  Square,
  Volume2,
} from 'lucide-react';

interface DialoguesModuleProps {
  scenarios: DialogueScenario[];
  studentName?: string;
  studentTrack?: LearnerTrack;
  ageGroup?: AgeGroup;
  savedWordsList: string[];
  onAddToWordBank: (word: SyncedWord | WordBankEntry) => void;
  onCompletedStep: (points: number) => void;
}

function scoreScenario(
  scenario: DialogueScenario,
  ageGroup: AgeGroup,
  studentTrack: LearnerTrack
): number {
  const ageExact = scenario.ageGroups.includes(ageGroup);
  if (ageExact && scenario.targetTrack === studentTrack) return 0;
  if (ageExact) return 1;
  if (scenario.targetTrack === studentTrack) return 2;
  if (scenario.targetTrack === 'all') return 3;
  return 4;
}

export const DialoguesModule: React.FC<DialoguesModuleProps> = ({
  scenarios,
  studentName = 'Learner',
  studentTrack = 'retrieval-writer',
  ageGroup = '11-13',
  savedWordsList,
  onAddToWordBank,
  onCompletedStep,
}) => {
  const [accent, setAccent] = useState<EnglishAccent>(getGlobalAccent());
  const [showMatchedOnly, setShowMatchedOnly] = useState<boolean>(true);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(scenarios.map((s) => s.category)))],
    [scenarios]
  );

  const visibleScenarios = useMemo(() => {
    const sorted = [...scenarios].sort(
      (a, b) => scoreScenario(a, ageGroup, studentTrack) - scoreScenario(b, ageGroup, studentTrack)
    );
    return sorted.filter((s) => {
      const catOk = categoryFilter === 'All' || s.category === categoryFilter;
      if (!catOk) return false;
      if (!showMatchedOnly) return true;
      return s.ageGroups.includes(ageGroup) || s.targetTrack === 'all' || s.targetTrack === studentTrack;
    });
  }, [scenarios, ageGroup, studentTrack, showMatchedOnly, categoryFilter]);

  const fallbackScenarios = visibleScenarios.length > 0 ? visibleScenarios : scenarios;
  const [selectedId, setSelectedId] = useState<string>(fallbackScenarios[0]?.id || '');
  const activeScenario =
    fallbackScenarios.find((s) => s.id === selectedId) || fallbackScenarios[0] || scenarios[0];

  const [isDialoguePlaying, setIsDialoguePlaying] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null);
  const [voiceLabel, setVoiceLabel] = useState<string>('Studio 2-Voice Human Audio');

  // Reply check
  const [replyInput, setReplyInput] = useState('');
  const [replyStatus, setReplyStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (fallbackScenarios[0] && !fallbackScenarios.some((s) => s.id === selectedId)) {
      setSelectedId(fallbackScenarios[0].id);
    }
  }, [ageGroup, studentTrack, fallbackScenarios, selectedId]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    stopSpeech();
    setIsDialoguePlaying(false);
    setActiveLineIdx(null);
    setPlayingLineIdx(null);
    setReplyInput('');
    setReplyStatus('idle');
    setShowHint(false);
  }, [activeScenario?.id]);

  if (!activeScenario) return null;

  const firstName = studentName.split(' ')[0] || 'Learner';

  const handleAccentChange = (next: EnglishAccent) => {
    playSound('click');
    setAccent(next);
    setGlobalAccent(next);
    if (isDialoguePlaying || playingLineIdx !== null) {
      stopSpeech();
      setIsDialoguePlaying(false);
      setActiveLineIdx(null);
      setPlayingLineIdx(null);
    }
  };

  const handlePlayFullDialogue = () => {
    playSound('click');
    if (isDialoguePlaying) {
      stopSpeech();
      setIsDialoguePlaying(false);
      setActiveLineIdx(null);
      return;
    }
    setPlayingLineIdx(null);
    setIsDialoguePlaying(true);
    setActiveLineIdx(0);
    void speakDialogueWithHumanVoice(
      activeScenario.lines.map((l) => ({ speaker: l.speaker, text: l.text })),
      accent,
      (idx) => setActiveLineIdx(idx),
      () => {
        setIsDialoguePlaying(false);
        setActiveLineIdx(null);
      },
      (engine) => {
        setVoiceLabel(
          engine === 'browser' ? 'Natural 2-Voice Speech' : 'Studio 2-Voice Human Audio'
        );
      }
    );
  };

  const handlePlaySingleLine = (idx: number, text: string) => {
    playSound('click');
    setIsDialoguePlaying(false);
    setActiveLineIdx(null);
    setPlayingLineIdx(idx);
    speakSentenceWithAccent(text, accent, () => {
      setPlayingLineIdx((prev) => (prev === idx ? null : prev));
    });
  };

  const handleSaveWord = (word: string) => {
    const clean = word.toLowerCase().trim();
    if (!clean) return;
    onAddToWordBank({
      id: Date.now(),
      text: clean,
      time: 0,
      end: 0,
      theme: 'Daily Expressions',
      meaning: `Conversational phrase or word from "${activeScenario.title}".`,
      example: activeScenario.lines[0]?.text || `I practiced "${clean}" in Dialogues.`,
    });
  };

  const handleCheckReply = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = replyInput.trim().toLowerCase().replace(/[.,!?;:]/g, '');
    const expected = activeScenario.replyCheck.expectedAnswer
      .trim()
      .toLowerCase()
      .replace(/[.,!?;:]/g, '');
    if (!cleaned) return;
    if (cleaned === expected || cleaned.includes(expected)) {
      setReplyStatus('correct');
      playSound('correct');
      speakFeedbackSound(true);
      onCompletedStep(20);
    } else {
      setReplyStatus('wrong');
      playSound('wrong');
      speakFeedbackSound(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Compact Header */}
      <div className="bg-[#FFFDF8] rounded-2xl p-4 sm:p-5 border border-[#E2EAD6] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5D6D5B]">
            <span>Conversational Roleplay</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#3B9B54]">
              {formatAgeGroupLabel(ageGroup)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{voiceLabel}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#243028] font-display mt-0.5">
            Real-Life Dialogues
          </h1>
          <p className="text-xs text-[#60705E] mt-0.5">
            Hear natural two-speaker conversations with phrasing notes, practice polite replies, and save expressions straight to your Word Cards.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
            {(['US', 'UK'] as EnglishAccent[]).map((acc) => (
              <button
                key={acc}
                type="button"
                onClick={() => handleAccentChange(acc)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  accent === acc
                    ? 'bg-white text-[#243028] shadow-xs'
                    : 'text-[#5D6D5B] hover:text-[#243028]'
                }`}
              >
                {acc} Voice
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              setShowMatchedOnly((prev) => !prev);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showMatchedOnly
                ? 'bg-[#DCF5D4] border-[#B4DFAA] text-[#225E2E]'
                : 'bg-[#FFFDF8] border-[#DFE8D4] text-[#5D6D5B]'
            }`}
          >
            {showMatchedOnly
              ? `Matched to ${formatAgeGroupLabel(ageGroup)}`
              : 'Browse All Ages'}
          </button>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              playSound('click');
              setCategoryFilter(cat);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              categoryFilter === cat
                ? 'bg-[#3B9B54] text-white'
                : 'bg-[#FFFDF8] border border-[#E2EAD6] text-[#455447] hover:bg-[#F2F6EC]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Scenario Picker */}
        <div className="lg:col-span-4 space-y-2.5">
          {fallbackScenarios.map((sc) => {
            const active = sc.id === activeScenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  playSound('click');
                  setSelectedId(sc.id);
                }}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                  active
                    ? 'bg-[#DCF5D4]/70 border-[#3B9B54] shadow-xs'
                    : 'bg-[#FFFDF8] border-[#E2EAD6] hover:border-[#B9CEAE]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="text-[#3B9B54]">{sc.category}</span>
                  <span className="text-[#6B7A69]">{sc.lines.length} turns</span>
                </div>
                <h2 className="text-sm font-bold text-[#243028] font-display leading-snug">
                  {sc.title}
                </h2>
                <p className="text-[11px] text-[#5D6D5B]">{sc.setting}</p>
              </button>
            );
          })}
        </div>

        {/* Active Conversation Stage */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-[#FFFDF8] rounded-3xl p-5 sm:p-6 border border-[#E2EAD6] shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E8EFE0]">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5D6D5B] font-medium">
                  <span className="font-semibold text-[#3B9B54]">{activeScenario.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeScenario.setting}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#243028] font-display mt-0.5">
                  {activeScenario.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={handlePlayFullDialogue}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shrink-0 self-start sm:self-center cursor-pointer transition-colors ${
                  isDialoguePlaying
                    ? 'bg-rose-600 hover:bg-rose-700 text-white'
                    : 'bg-[#3B9B54] hover:bg-[#318547] text-white'
                }`}
              >
                {isDialoguePlaying ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop Dialogue</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play Full Dialogue ({accent})</span>
                  </>
                )}
              </button>
            </div>

            {/* Goal Tip */}
            <div className="px-4 py-3 rounded-2xl bg-[#F2F6EC] border border-[#DFE8D4] flex items-center gap-2.5 text-xs text-[#243028]">
              <MessageCircle className="w-4 h-4 text-[#3B9B54] shrink-0" />
              <span>
                <strong>Conversation Tip:</strong> {activeScenario.goalTip}
              </span>
            </div>

            {/* Dialogue Turns */}
            <div className="space-y-3">
              {activeScenario.lines.map((line, idx) => {
                const isActive =
                  (isDialoguePlaying && activeLineIdx === idx) || playingLineIdx === idx;
                const isFirstSpeaker = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                      isActive
                        ? 'bg-[#DCF5D4]/80 border-[#3B9B54] ring-2 ring-[#3B9B54]/25'
                        : isFirstSpeaker
                        ? 'bg-[#FAFDF6] border-[#E8EFE0]'
                        : 'bg-white border-[#DFE8D4]'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-[#243028] font-display">
                          {line.speaker}
                        </span>
                        <span aria-hidden="true" className="text-[#A8B7A3]">
                          ·
                        </span>
                        <span className="text-[11px] text-[#6B7A69]">Turn {idx + 1}</span>
                      </div>
                      <p className="text-sm sm:text-base font-medium text-[#243028] leading-relaxed">
                        "{line.text}"
                      </p>
                      {line.phrasingNote && (
                        <p className="text-[11px] text-[#4C5C4E]">
                          Note: {line.phrasingNote}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePlaySingleLine(idx, line.text)}
                      className={`p-2.5 rounded-xl border shrink-0 cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[#3B9B54] border-[#3B9B54] text-white'
                          : 'bg-white border-[#DFE8D4] text-[#3B9B54] hover:bg-[#F2F6EC]'
                      }`}
                      title={`Hear ${line.speaker}'s line`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Save Expressions / Target Words */}
            <div className="p-4 rounded-2xl bg-[#FFF9EC] border border-amber-200/80 space-y-2.5">
              <span className="text-xs font-bold text-[#243028] block">
                Key Words & Expressions (Hear or save to {firstName}'s Word Cards):
              </span>
              <div className="flex flex-wrap gap-2">
                {activeScenario.targetWords.map((tw) => {
                  const clean = tw.toLowerCase();
                  const saved = savedWordsList.includes(clean);
                  return (
                    <div
                      key={clean}
                      className="flex items-center rounded-xl border border-[#DFE8D4] bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => speakWordWithAccent(clean, accent)}
                        className="px-3 py-1.5 text-xs font-bold text-[#243028] hover:bg-[#F2F6EC] flex items-center gap-1.5 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-[#3B9B54]" />
                        <span>{clean}</span>
                      </button>
                      <button
                        type="button"
                        disabled={saved}
                        onClick={() => handleSaveWord(clean)}
                        className={`px-2 py-1.5 text-[11px] font-bold border-l border-[#E8EFE0] flex items-center gap-0.5 cursor-pointer ${
                          saved
                            ? 'bg-[#DCF5D4] text-[#205E2C]'
                            : 'text-[#3B9B54] hover:bg-[#F2F6EC]'
                        }`}
                      >
                        {saved ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        <span>{saved ? 'Saved' : 'Bank'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Spoken-to-Written Reply Check */}
          <div className="bg-[#FFFDF8] rounded-3xl p-5 sm:p-6 border border-[#E2EAD6] shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-[#243028] font-display">
                  Spoken-to-Written Reply Check
                </h3>
                <p className="text-xs text-[#5D6D5B]">{activeScenario.replyCheck.prompt}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakSentenceWithAccent(
                    `${activeScenario.replyCheck.givenStart} ${activeScenario.replyCheck.expectedAnswer}`,
                    accent
                  )
                }
                className="px-3 py-1.5 rounded-xl bg-[#F2F6EC] border border-[#DFE8D4] text-xs font-bold text-[#243028] flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#3B9B54]" />
                <span>Hear Full Reply</span>
              </button>
            </div>

            <form onSubmit={handleCheckReply} className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] flex flex-wrap items-center gap-2 text-sm sm:text-base font-bold text-[#243028]">
                <span>{activeScenario.replyCheck.givenStart}</span>
                <input
                  type="text"
                  value={replyInput}
                  onChange={(e) => {
                    setReplyInput(e.target.value);
                    if (replyStatus !== 'idle') setReplyStatus('idle');
                  }}
                  placeholder="type reply ending..."
                  disabled={replyStatus === 'correct'}
                  className="flex-1 min-w-[180px] px-3 py-1.5 rounded-xl border-2 border-[#D4E2CA] bg-white text-sm font-bold text-[#243028] focus:outline-none focus:border-[#3B9B54]"
                />
              </div>

              {replyStatus === 'wrong' && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-semibold">
                    Close! Listen again and double-check the exact phrasing.
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => !prev)}
                    className="font-bold underline flex items-center gap-1 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                  </button>
                </div>
              )}

              {showHint && replyStatus !== 'correct' && (
                <p className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 font-medium">
                  Hint: {activeScenario.replyCheck.hint}
                </p>
              )}

              {replyStatus === 'correct' && (
                <div className="p-3 rounded-xl bg-[#DCF5D4] border border-[#B4DFAA] text-xs font-bold text-[#205E2C] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    Natural and accurate! "{activeScenario.replyCheck.givenStart}{' '}
                    {activeScenario.replyCheck.expectedAnswer}" (+20 XP)
                  </span>
                </div>
              )}

              <div className="flex justify-end gap-2">
                {replyStatus !== 'correct' ? (
                  <button
                    type="submit"
                    disabled={!replyInput.trim()}
                    className="px-5 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    Check Reply
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setReplyInput('');
                      setReplyStatus('idle');
                      setShowHint(false);
                    }}
                    className="px-4 py-2 rounded-xl border border-[#DFE8D4] bg-white text-xs font-bold text-[#243028] cursor-pointer"
                  >
                    Practice Again
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
