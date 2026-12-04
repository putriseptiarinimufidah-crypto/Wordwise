import React, { useState, useEffect } from 'react';
import {
  AgeGroup,
  DifficultyTier,
  EnglishAccent,
  GrammarTopic,
} from '../types';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import {
  getGlobalAccent,
  pauseHumanAudio,
  playSound,
  resumeHumanAudio,
  setGlobalAccent,
  speakFeedbackSound,
  speakHumanPassage,
  speakSentenceWithAccent,
  stopSpeech,
} from '../utils/audio';
import {
  AlertCircle,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { GrammarCategory } from '../types';

interface GrammarHubModuleProps {
  topics: GrammarTopic[];
  studentName?: string;
  ageGroup?: AgeGroup;
  difficultyTier?: DifficultyTier;
  onCompletedStep: (points: number) => void;
}

const GRAMMAR_CATEGORIES: ('All' | GrammarCategory)[] = [
  'All',
  'Verb Tenses',
  'Nouns & Modifiers',
  'Modals & Questions',
  'Connectors & Clauses',
];

export const GrammarHubModule: React.FC<GrammarHubModuleProps> = ({
  topics,
  studentName = 'Learner',
  ageGroup = '11-13',
  difficultyTier = 'intermediate',
  onCompletedStep,
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    topics.find((t) => t.isFlagship)?.id || topics[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | GrammarCategory>('All');
  const [accent, setAccent] = useState<EnglishAccent>('US');
  const [rate, setRate] = useState<number>(1.0);
  const [isPlayingSummary, setIsPlayingSummary] = useState(false);
  const [isPausedSummary, setIsPausedSummary] = useState(false);
  const [playingExampleIdx, setPlayingExampleIdx] = useState<number | null>(null);

  // Micro-practice drill states keyed by question id
  const [choiceSelections, setChoiceSelections] = useState<Record<string, string>>({});
  const [fillInputs, setFillInputs] = useState<Record<string, string>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<
    Record<string, 'correct' | 'wrong'>
  >({});
  const [rewardedIds, setRewardedIds] = useState<Record<string, boolean>>({});

  const filteredTopics = topics.filter((topic) => {
    const matchesCat =
      selectedCategory === 'All' || topic.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      topic.title.toLowerCase().includes(q) ||
      topic.shortLabel.toLowerCase().includes(q) ||
      topic.badge.toLowerCase().includes(q) ||
      topic.formula.toLowerCase().includes(q) ||
      topic.howToUseBullets.some((b) => b.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  const activeTopic =
    filteredTopics.find((t) => t.id === selectedTopicId) ||
    filteredTopics[0] ||
    topics.find((t) => t.id === selectedTopicId) ||
    topics[0];

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    stopSpeech();
    setIsPlayingSummary(false);
    setIsPausedSummary(false);
    setPlayingExampleIdx(null);
  }, [activeTopic?.id]);

  if (!activeTopic) return null;

  const firstName = studentName.split(' ')[0] || 'Learner';
  const conciseBullets = activeTopic.howToUseBullets.slice(0, 3);

  const handleAccentChange = (next: EnglishAccent) => {
    playSound('click');
    setAccent(next);
    setGlobalAccent(next);
    stopSpeech();
    setIsPlayingSummary(false);
    setIsPausedSummary(false);
  };

  const playSummaryAudio = (targetRate: number) => {
    setPlayingExampleIdx(null);
    setIsPausedSummary(false);
    setIsPlayingSummary(true);
    void speakHumanPassage(activeTopic.spokenSummary, {
      accent,
      rate: targetRate,
      teacherTone: true,
      preferSingleClip: true,
      onEnd: () => {
        setIsPlayingSummary(false);
        setIsPausedSummary(false);
      },
    });
  };

  const handlePlayPauseSummary = () => {
    playSound('click');
    if (isPlayingSummary && !isPausedSummary) {
      pauseHumanAudio();
      setIsPausedSummary(true);
      return;
    }
    if (isPlayingSummary && isPausedSummary) {
      const resumed = resumeHumanAudio();
      if (resumed) {
        setIsPausedSummary(false);
        return;
      }
    }
    playSummaryAudio(rate);
  };

  const handleReplaySummary = () => {
    playSound('click');
    playSummaryAudio(rate);
  };

  const handlePlayExample = (idx: number, sentence: string) => {
    playSound('click');
    setIsPlayingSummary(false);
    setIsPausedSummary(false);
    setPlayingExampleIdx(idx);
    speakSentenceWithAccent(sentence, accent, () => {
      setPlayingExampleIdx((prev) => (prev === idx ? null : prev));
    });
  };

  const handleCheckChoice = (qId: string, chosen: string, expected: string) => {
    setChoiceSelections((prev) => ({ ...prev, [qId]: chosen }));
    const isOk = chosen.trim().toLowerCase() === expected.trim().toLowerCase();
    setCheckedQuestions((prev) => ({ ...prev, [qId]: isOk ? 'correct' : 'wrong' }));
    if (isOk) {
      playSound('correct');
      speakFeedbackSound(true);
      if (!rewardedIds[qId]) {
        setRewardedIds((prev) => ({ ...prev, [qId]: true }));
        onCompletedStep(15);
      }
    } else {
      playSound('wrong');
      speakFeedbackSound(false);
    }
  };

  const handleCheckFill = (
    e: React.FormEvent,
    qId: string,
    expected: string,
    acceptableAnswers?: string[]
  ) => {
    e.preventDefault();
    const normalize = (val: string) =>
      val.trim().toLowerCase().replace(/[.!?]+$/, '').replace(/’/g, "'");
    const typed = normalize(fillInputs[qId] || '');
    if (!typed) return;
    const validSet = [expected, ...(acceptableAnswers || [])].map(normalize);
    const isOk = validSet.includes(typed);
    setCheckedQuestions((prev) => ({ ...prev, [qId]: isOk ? 'correct' : 'wrong' }));
    if (isOk) {
      playSound('correct');
      speakFeedbackSound(true);
      if (!rewardedIds[qId]) {
        setRewardedIds((prev) => ({ ...prev, [qId]: true }));
        onCompletedStep(15);
      }
    } else {
      playSound('wrong');
      speakFeedbackSound(false);
    }
  };

  const handleResetTopicPractice = () => {
    playSound('click');
    const qIds = new Set(activeTopic.practice.map((q) => q.id));
    setChoiceSelections((prev) => {
      const next = { ...prev };
      qIds.forEach((id) => delete next[id]);
      return next;
    });
    setFillInputs((prev) => {
      const next = { ...prev };
      qIds.forEach((id) => delete next[id]);
      return next;
    });
    setCheckedQuestions((prev) => {
      const next = { ...prev };
      qIds.forEach((id) => delete next[id]);
      return next;
    });
  };

  const formulaList =
    activeTopic.formulas && activeTopic.formulas.length > 0
      ? activeTopic.formulas
      : [{ label: 'Pattern Formula', pattern: activeTopic.formula }];

  const practiceTotal = activeTopic.practice.length;
  const practiceCorrect = activeTopic.practice.filter(
    (q) => checkedQuestions[q.id] === 'correct'
  ).length;
  const practiceAnswered = activeTopic.practice.filter(
    (q) => Boolean(checkedQuestions[q.id])
  ).length;

  return (
    <div className="space-y-4">
      {/* Unified Header */}
      <div className="bg-[#FFFDF8] rounded-2xl p-4 sm:p-5 border border-[#E2EAD6] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5D6D5B]">
            <span>Unified Grammar Hub</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#3B9B54]">
              {formatAgeGroupLabel(ageGroup)} ({difficultyTier})
            </span>
            <span aria-hidden="true">·</span>
            <span>{topics.length} Essential Topics</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#243028] font-display mt-0.5">
            Grammar Hub & Quick Practice
          </h1>
          <p className="text-xs text-[#60705E] mt-0.5">
            Searchable, filterable English grammar with concise 2–3 line rules and unified human voice for {firstName}.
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

          <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
            {[0.8, 1.0].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => {
                  playSound('click');
                  setRate(spd);
                  if (isPlayingSummary) playSummaryAudio(spd);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  rate === spd
                    ? 'bg-white text-[#243028] shadow-xs'
                    : 'text-[#5D6D5B] hover:text-[#243028]'
                }`}
              >
                {spd === 0.8 ? '0.8x Slow' : '1.0x Normal'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search + Category Filter + Topic Selector */}
      <div className="bg-[#FFFDF8] rounded-2xl p-3.5 border border-[#E2EAD6] space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 text-[#60705E] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topic (e.g. continuous, modals, pronouns)..."
              aria-label="Search grammar topics"
              className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-[#DCE6D0] bg-[#FAFDF6] text-xs font-semibold text-[#243028] focus:outline-none focus:border-[#3B9B54]"
            />
          </div>

          <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4] overflow-x-auto">
            {GRAMMAR_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playSound('click');
                  setSelectedCategory(cat);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? 'bg-white text-[#243028] shadow-xs'
                    : 'text-[#5D6D5B] hover:text-[#243028]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {filteredTopics.length === 0 ? (
            <div className="w-full py-2 px-3 rounded-xl bg-[#FAFDF6] border border-[#E8EFE0] flex items-center justify-between text-xs text-[#5D6D5B]">
              <span>No grammar topics match "{searchQuery}".</span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="font-bold text-[#3B9B54] hover:underline cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const isSelected = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setSelectedTopicId(topic.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#3B9B54] text-white shadow-xs'
                      : 'bg-[#F2F6EC] text-[#354437] hover:bg-[#E4EFE0]'
                  }`}
                >
                  {topic.isFlagship && (
                    <Sparkles
                      className={`w-3 h-3 ${isSelected ? 'text-amber-200' : 'text-[#3B9B54]'}`}
                    />
                  )}
                  <span>{topic.shortLabel}</span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Active Topic Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: How to Use This + Formula + Examples + Common Mistake */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-[#FFFDF8] rounded-3xl p-5 sm:p-6 border border-[#E2EAD6] shadow-xs space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#E8EFE0]">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#3B9B54]">
                  <span>{activeTopic.badge}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTopic.level}</span>
                </div>
                <h2 className="text-xl font-bold text-[#243028] font-display mt-0.5">
                  {activeTopic.title}
                </h2>
              </div>

              {/* Unified Human Voice Controls for "How to Use This" */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePlayPauseSummary}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    isPlayingSummary && !isPausedSummary
                      ? 'bg-amber-500 hover:bg-amber-600 text-white'
                      : 'bg-[#3B9B54] hover:bg-[#318547] text-white'
                  }`}
                >
                  {isPlayingSummary && !isPausedSummary ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : isPlayingSummary && isPausedSummary ? (
                    <>
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                      <span>Resume</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen ({accent})</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReplaySummary}
                  className="p-2 rounded-xl border border-[#DFE8D4] bg-[#F2F6EC] text-[#243028] hover:bg-[#E4EFE0] cursor-pointer"
                  title="Replay quick review"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Concise "How to Use This" Box (Strictly 2–3 short bullet lines) */}
            <div className="p-4 rounded-2xl bg-[#F2F6EC] border border-[#DFE8D4] space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#225E2E]">
                How to Use This
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#243028]">
                {conciseBullets.map((line, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <span className="font-bold text-[#3B9B54] mt-0.5">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Complete Pattern Formulas Grid (Positive, Negative, Question, Variants) */}
            <div className="p-4 rounded-2xl bg-[#FAFDF6] border border-[#DFE8D4] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5D6D5B]">
                  All Pattern Formulas ({formulaList.length})
                </span>
                <span className="text-[11px] font-semibold text-[#3B9B54]">
                  {accent} Teacher Voice Ready
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {formulaList.map((fItem, fIdx) => (
                  <div
                    key={`${fItem.label}_${fIdx}`}
                    className="p-2.5 rounded-xl bg-white border border-[#E5EED9] space-y-1"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#3B9B54] block">
                      {fItem.label}
                    </span>
                    <code className="font-mono text-xs font-bold text-[#243028] block leading-snug">
                      {fItem.pattern}
                    </code>
                    {fItem.example && (
                      <p className="text-[11px] text-[#5D6D5B] italic leading-snug">
                        "{fItem.example}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Spoken & Written Examples */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5D6D5B]">
                Real Examples (Tap to Hear)
              </h3>
              {activeTopic.examples.map((ex, idx) => {
                const isExampleActive = playingExampleIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-colors ${
                      isExampleActive
                        ? 'bg-[#DCF5D4]/70 border-[#3B9B54]'
                        : 'bg-white border-[#E8EFE0]'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-[#243028]">
                        {ex.sentence}
                      </p>
                      <p className="text-[11px] text-[#5D6D5B]">
                        Focus: <strong className="text-[#225E2E]">{ex.highlight}</strong> · {ex.note}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handlePlayExample(idx, ex.sentence)}
                      className={`p-2 rounded-xl border shrink-0 cursor-pointer transition-colors ${
                        isExampleActive
                          ? 'bg-[#3B9B54] border-[#3B9B54] text-white'
                          : 'bg-[#FAFDF6] border-[#DFE8D4] text-[#3B9B54] hover:bg-[#F2F6EC]'
                      }`}
                      title="Play example sentence"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Clean Mistake Contrast Box (No border-l-4) */}
            <div className="rounded-2xl border border-[#E2EAD6] bg-[#FAFDF6] p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#243028]">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>Common Mistake Check</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-rose-50/90 border border-rose-200 text-rose-900">
                  <span className="font-bold block text-[11px] uppercase tracking-wider mb-0.5">
                    Avoid
                  </span>
                  <span className="line-through">{activeTopic.commonMistake.wrong}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#DCF5D4]/80 border border-[#A6D89B] text-[#205E2C]">
                  <span className="font-bold block text-[11px] uppercase tracking-wider mb-0.5">
                    Write Instead
                  </span>
                  <span className="font-semibold">{activeTopic.commonMistake.right}</span>
                </div>
              </div>
              <p className="text-[11px] text-[#5D6D5B]">{activeTopic.commonMistake.why}</p>
            </div>
          </div>
        </div>

        {/* Right: Exam-Style Mixed Practice */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#FFFDF8] rounded-3xl p-5 sm:p-6 border border-[#E2EAD6] shadow-xs space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-[#3B9B54]">
                  Exam-Style Practice (+15 XP each)
                </span>
                <h3 className="text-lg font-bold text-[#243028] font-display mt-0.5">
                  Practice {activeTopic.shortLabel}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2.5 py-1 rounded-xl bg-[#F2F6EC] border border-[#DFE8D4] text-xs font-mono font-bold tabular-nums text-[#205E2C]">
                  {practiceCorrect}/{practiceTotal} correct
                </span>
                {practiceAnswered > 0 && (
                  <button
                    type="button"
                    onClick={handleResetTopicPractice}
                    className="px-2.5 py-1 rounded-xl border border-[#DFE8D4] bg-white hover:bg-[#F2F6EC] text-[11px] font-bold text-[#455447] cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {activeTopic.practice.map((q, idx) => {
                const status = checkedQuestions[q.id];
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs sm:text-sm font-bold text-[#243028]">
                        {idx + 1}. {q.prompt}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          speakSentenceWithAccent(q.prompt.replace(/_+/g, 'blank'), accent)
                        }
                        className="p-1.5 rounded-lg bg-white border border-[#DFE8D4] text-[#3B9B54] hover:bg-[#F2F6EC] shrink-0 cursor-pointer"
                        title="Hear prompt"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {q.type === 'choice' && q.options ? (
                      <div className="grid grid-cols-2 gap-2">
                        {q.options.map((opt) => {
                          const selected = choiceSelections[q.id] === opt;
                          const isAnswer =
                            opt.toLowerCase() === q.correctAnswer.toLowerCase();
                          let cls =
                            'bg-white border-[#DFE8D4] text-[#243028] hover:bg-[#F2F6EC]';
                          if (status && selected) {
                            cls =
                              status === 'correct'
                                ? 'bg-[#3B9B54] border-[#3B9B54] text-white'
                                : 'bg-rose-500 border-rose-500 text-white';
                          } else if (status === 'correct' && isAnswer) {
                            cls = 'bg-[#DCF5D4] border-[#3B9B54] text-[#205E2C]';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                handleCheckChoice(q.id, opt, q.correctAnswer)
                              }
                              className={`p-2.5 rounded-xl border text-xs font-bold text-left transition-colors cursor-pointer ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <form
                        onSubmit={(e) =>
                          handleCheckFill(e, q.id, q.correctAnswer, q.acceptableAnswers)
                        }
                        className="flex items-center gap-2"
                      >
                        <input
                          type="text"
                          value={fillInputs[q.id] || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setFillInputs((prev) => ({ ...prev, [q.id]: val }));
                            if (status) {
                              setCheckedQuestions((prev) => {
                                const copy = { ...prev };
                                delete copy[q.id];
                                return copy;
                              });
                            }
                          }}
                          placeholder="Type answer..."
                          className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-[#D4E2CA] bg-white text-xs font-bold text-[#243028] focus:outline-none focus:border-[#3B9B54]"
                        />
                        <button
                          type="submit"
                          disabled={!fillInputs[q.id]?.trim()}
                          className="px-3.5 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold disabled:opacity-40 cursor-pointer shrink-0"
                        >
                          Check
                        </button>
                      </form>
                    )}

                    {status === 'correct' && (
                      <div className="p-2.5 rounded-xl bg-[#DCF5D4] border border-[#A6D89B] text-xs font-semibold text-[#205E2C] flex items-start gap-1.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{q.explanation}</span>
                      </div>
                    )}

                    {status === 'wrong' && (
                      <p className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 font-medium">
                        Not quite! {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
