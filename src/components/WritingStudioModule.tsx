import React, { useState, useEffect } from 'react';
import {
  AgeGroup,
  DifficultyTier,
  LearnerTrack,
  WritingAnalysisResult,
  WritingIssue,
} from '../types';
import { CURRICULUM_SESSIONS, EVERYDAY_WORD_BANK } from '../curriculumVocab';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import {
  playSound,
  speakHumanPassage,
  speakSentenceWithAccent,
  speakWordWithAccent,
  speakDialogueWithHumanVoice,
  speakFeedbackSound,
  stopSpeech,
  getGlobalAccent,
} from '../utils/audio';
import {
  Sparkles,
  Bot,
  Volume2,
  Send,
  Check,
  CheckCircle2,
  Lightbulb,
  MessageCircle,
  Square,
} from 'lucide-react';

interface WritingStudioModuleProps {
  studentName?: string;
  studentTrack?: LearnerTrack;
  ageGroup?: AgeGroup;
  difficultyTier?: DifficultyTier;
  primaryFocus?: string;
  initialDraft?: string;
  onTurnInDraft: (submissionText: string, detectedIssues: WritingIssue[]) => void;
}

export const WritingStudioModule: React.FC<WritingStudioModuleProps> = ({
  studentName = 'Nayyira',
  studentTrack = 'retrieval-writer',
  ageGroup = '11-13',
  difficultyTier = 'intermediate',
  primaryFocus,
  initialDraft,
  onTurnInDraft,
}) => {
  const firstName = studentName.split(' ')[0] || 'Student';
  const defaultDraftForStudent =
    initialDraft ??
    (studentTrack === 'phonics-starter'
      ? 'i see a green frog by a blue ship. we clap and swim in the pond.'
      : 'last Sunday I goed to the park with my family. it was a beautifull sunny day. we played soccer and we was very happy! my brother laft when my dog jumped high.');
  const [writingMode, setWritingMode] = useState<'guided' | 'independent' | 'revision'>('guided');
  const [aiFeedbackMode, setAiFeedbackMode] = useState<'student' | 'teacher'>('student');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [selectedSessionId, setSelectedSessionId] = useState<string>('session_action_verbs');
  const [playingDialogueId, setPlayingDialogueId] = useState<string | null>(null);
  const [activeDialogueLineIdx, setActiveDialogueLineIdx] = useState<number | null>(null);
  const [activeVocabTab, setActiveVocabTab] = useState<'action-verbs' | 'present-continuous' | 'daily-expressions'>('action-verbs');

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const activeWritingSession =
    CURRICULUM_SESSIONS.find((s) => s.id === selectedSessionId) || CURRICULUM_SESSIONS[0];

  const actionVerbsList = React.useMemo(
    () => EVERYDAY_WORD_BANK.filter((w) => w.theme === 'Action Verbs'),
    []
  );
  const presentContinuousList = React.useMemo(
    () =>
      EVERYDAY_WORD_BANK.filter(
        (w) => w.theme === 'Present Continuous' || w.sessions?.includes('Present Continuous')
      ),
    []
  );
  const dailyExpressionsList = React.useMemo(
    () => EVERYDAY_WORD_BANK.filter((w) => w.theme === 'Daily Expressions'),
    []
  );

  const powerWordsByCategory = React.useMemo(() => {
    const groups = ['Verbs', 'Adjectives', 'Adverbs', 'Connectors', 'Expressions'] as const;
    return groups.map((cat) => ({
      category: cat,
      words: EVERYDAY_WORD_BANK.filter((w) => w.grammarCategory === cat).map((w) => w.word),
    }));
  }, []);

  // Pre-filled with active student's draft
  const [draftText, setDraftText] = useState<string>(defaultDraftForStudent);

  const [selectedIssue, setSelectedIssue] = useState<WritingIssue | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [liveAnalysisResult, setLiveAnalysisResult] = useState<WritingAnalysisResult | null>(null);

  useEffect(() => {
    setDraftText(defaultDraftForStudent);
    setSelectedIssue(null);
    setLiveAnalysisResult(null);
  }, [studentName, defaultDraftForStudent]);

  // Student-first correction input states (Student writes first without seeing spoiler answers)
  const [studentFixInput, setStudentFixInput] = useState<string>('');
  const [fixStatus, setFixStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [revealedAnswerId, setRevealedAnswerId] = useState<string | null>(null);

  React.useEffect(() => {
    setStudentFixInput('');
    setFixStatus('idle');
    setRevealedAnswerId(null);
  }, [selectedIssue?.id]);

  // Grammarly-style offline fallback analysis rules
  const localIssues: WritingIssue[] = React.useMemo(() => {
    const issues: WritingIssue[] = [];

    // 1. Sentence Capitalization: "last" at index 0
    if (/^last\b/.test(draftText)) {
      issues.push({
        id: 'cap_last',
        type: 'capitalization',
        token: 'last',
        startIndex: 0,
        endIndex: 4,
        category: 'Capitalization',
        title: 'Capitalize Sentence Starter',
        studentHint: "Notice the first word: 'last'. Every sentence in English starts with a capital letter! Change 'last' to 'Last'.",
        teacherAnalysis: 'Orthographic conventions: lack of initial sentence capitalization.',
        suggestedCorrection: 'Last',
        rule: 'Capitalize the first letter of each sentence.'
      });
    }

    // 2. Irregular verb error: "goed" -> "went"
    const goedMatch = draftText.match(/\bgoed\b/i);
    if (goedMatch && goedMatch.index !== undefined) {
      issues.push({
        id: 'err_goed',
        type: 'verb',
        token: goedMatch[0],
        startIndex: goedMatch.index,
        endIndex: goedMatch.index + goedMatch[0].length,
        category: 'Action Verb',
        title: 'Past Action Verb (Go)',
        studentHint:
          "Let's investigate this verb! You wrote 'goed'. The action happened last Sunday. Is 'go' a regular or irregular verb? What does 'go' turn into in the past?",
        teacherAnalysis:
          "Morphological overregularization: child applies regular '-ed' past suffix to irregular verb 'go'. CEFR A1 difficulty.",
        suggestedCorrection: 'went',
        rule: 'Irregular verbs change forms completely in the past (go -> went).'
      });
    }

    // 3. Lowercase after period: "it" -> "It"
    const itMatch = draftText.match(/\.\s+(it)\b/);
    if (itMatch && itMatch.index !== undefined) {
      const tokenIndex = itMatch.index + itMatch[0].length - 2;
      issues.push({
        id: 'cap_it',
        type: 'capitalization',
        token: 'it',
        startIndex: tokenIndex,
        endIndex: tokenIndex + 2,
        category: 'Capitalization',
        title: 'Capitalize After Full Stop',
        studentHint: "After a period (.), your new thought begins with a capital letter. Change 'it' to 'It'.",
        teacherAnalysis: 'Orthographic conventions: lower-case letter following terminal punctuation.',
        suggestedCorrection: 'It',
        rule: 'Start new sentences with an uppercase letter.'
      });
    }

    // 4. Spelling slip: "beautifull" -> "beautiful"
    const beautifullMatch = draftText.match(/\bbeautifull\b/i);
    if (beautifullMatch && beautifullMatch.index !== undefined) {
      issues.push({
        id: 'err_beautifull',
        type: 'spelling',
        token: beautifullMatch[0],
        startIndex: beautifullMatch.index,
        endIndex: beautifullMatch.index + beautifullMatch[0].length,
        category: 'Spelling',
        title: "Suffix '-ful' Single L Rule",
        studentHint:
          "Look at the ending of 'beautifull'. The suffix '-ful' only ever has ONE letter 'L' when added to adjectives (like cheerful, wonderful, beautiful). Try taking one 'l' away!",
        teacherAnalysis:
          "Orthographic suffix error: Double 'll' used instead of single 'l' in suffix '-ful'. High frequency in young learners.",
        suggestedCorrection: 'beautiful',
        rule: "The suffix -ful is spelled with a single 'l'."
      });
    }

    // 5. Lowercase after period: "we" -> "We"
    const weMatch = draftText.match(/\.\s+(we)\b/);
    if (weMatch && weMatch.index !== undefined) {
      const tokenIndex = weMatch.index + weMatch[0].length - 2;
      issues.push({
        id: 'cap_we',
        type: 'capitalization',
        token: 'we',
        startIndex: tokenIndex,
        endIndex: tokenIndex + 2,
        category: 'Capitalization',
        title: 'Capitalize Sentence Starter',
        studentHint: "After the period (.), make the 'w' uppercase in 'We'.",
        teacherAnalysis: 'Orthographic mechanics: sentence initial lower-case pronoun.',
        suggestedCorrection: 'We',
        rule: 'Always capitalize the first word of a sentence.'
      });
    }

    // 6. Subject-verb agreement: "we was" -> "we were"
    const weWasMatch = draftText.match(/\bwe\s+was\b/i);
    if (weWasMatch && weWasMatch.index !== undefined) {
      issues.push({
        id: 'err_wewas',
        type: 'grammar',
        token: weWasMatch[0],
        startIndex: weWasMatch.index,
        endIndex: weWasMatch.index + weWasMatch[0].length,
        category: 'Grammar',
        title: 'Plural Subject Agreement',
        studentHint:
          "Team check! You used 'we' (more than one person). For multiple people in the past, do we say 'we was' or 'we were'?",
        teacherAnalysis:
          "Plural pronoun subject paired with singular past copula 'was'. Syntactic agreement breakdown.",
        suggestedCorrection: 'we were',
        rule: 'Plural subjects use were (we were).'
      });
    }

    // 7. Lowercase after exclamation: "my" -> "My"
    const myMatch = draftText.match(/!\s+(my)\b/);
    if (myMatch && myMatch.index !== undefined) {
      const tokenIndex = myMatch.index + myMatch[0].length - 2;
      issues.push({
        id: 'cap_my',
        type: 'capitalization',
        token: 'my',
        startIndex: tokenIndex,
        endIndex: tokenIndex + 2,
        category: 'Capitalization',
        title: 'Capitalize After Exclamation',
        studentHint: "After the exclamation mark (!), your next sentence must begin with a capital letter: 'My'.",
        teacherAnalysis: 'Mechanics: capitalization following terminal exclamation punctuation.',
        suggestedCorrection: 'My',
        rule: 'Capitalize the first word after an exclamation mark.'
      });
    }

    // 8. Phonetic spelling: "laft" -> "laughed"
    const laftMatch = draftText.match(/\blaft\b/i);
    if (laftMatch && laftMatch.index !== undefined) {
      issues.push({
        id: 'err_laft',
        type: 'spelling',
        token: laftMatch[0],
        startIndex: laftMatch.index,
        endIndex: laftMatch.index + laftMatch[0].length,
        category: 'Spelling',
        title: "Secret Letters in 'laugh'",
        studentHint:
          "It sounds like 'laft', but English spelling loves secret letters! The word 'laugh' uses 'GH' to make the /f/ sound, and ends in '-ed' for past tense.",
        teacherAnalysis:
          "Phonetic spelling approximation (/læft/). Omission of 'augh' digraph. Needs targeted etymological visual reinforcement.",
        suggestedCorrection: 'laughed',
        rule: '-gh- makes the /f/ sound in words like laugh and cough.'
      });
    }

    return issues;
  }, [draftText]);

  const activeIssues = liveAnalysisResult ? liveAnalysisResult.issues : localIssues;

  // Filter issues by category (All, Spelling, Grammar, Capitalization, Verb, Punctuation)
  const displayedIssues = activeIssues.filter((iss) => {
    if (activeCategoryFilter === 'all') return true;
    return iss.type === activeCategoryFilter;
  });

  // Grammarly-style Interactive Color Codes
  const getBadgeStyle = (type: string) => {
    switch (type) {
      case 'spelling':
        return {
          bg: 'bg-rose-50',
          text: 'text-rose-700',
          border: 'border-rose-300',
          underline: 'decoration-rose-500 decoration-wavy',
          tag: 'Spelling'
        };
      case 'verb':
        return {
          bg: 'bg-amber-50',
          text: 'text-amber-800',
          border: 'border-amber-300',
          underline: 'decoration-amber-500 decoration-solid decoration-2',
          tag: 'Verb Form'
        };
      case 'capitalization':
        return {
          bg: 'bg-blue-50',
          text: 'text-blue-700',
          border: 'border-blue-300',
          underline: 'decoration-blue-500 decoration-dashed',
          tag: 'Capitalization'
        };
      case 'punctuation':
        return {
          bg: 'bg-emerald-50',
          text: 'text-emerald-800',
          border: 'border-emerald-300',
          underline: 'decoration-emerald-500 decoration-dotted',
          tag: 'Punctuation'
        };
      default:
        return {
          bg: 'bg-purple-50',
          text: 'text-purple-700',
          border: 'border-purple-300',
          underline: 'decoration-purple-500 decoration-solid',
          tag: 'Grammar'
        };
    }
  };

  // Real AI writing analysis via server-side Express route
  const handleRequestLiveAIAnalysis = async () => {
    playSound('pop');
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/ai/analyze-writing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: draftText,
          studentLevel: `${formatAgeGroupLabel(ageGroup)} · ${difficultyTier} tier${
            primaryFocus ? ` (${primaryFocus})` : ''
          }`,
          topic: `${firstName}'s Writing Draft`
        })
      });

      if (res.ok) {
        const data: WritingAnalysisResult = await res.json();
        setLiveAnalysisResult(data);
        if (data.issues && data.issues.length > 0) {
          setSelectedIssue(data.issues[0]);
        }
        playSound('success');
      } else {
        if (localIssues.length > 0) setSelectedIssue(localIssues[0]);
      }
    } catch (err) {
      console.error('Error invoking server AI analysis:', err);
      if (localIssues.length > 0) setSelectedIssue(localIssues[0]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Instant 1-click self-correction replacement
  const handleApplyCorrection = (issue: WritingIssue) => {
    playSound('correct');
    const updated = draftText.replace(issue.token, issue.suggestedCorrection);
    setDraftText(updated);
    setSelectedIssue(null);
  };

  // Student writes and tests their own correction first (No spoilers!)
  const handleTestStudentFix = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIssue || !studentFixInput.trim()) return;

    const cleanInput = studentFixInput.trim();
    const cleanExpected = selectedIssue.suggestedCorrection.trim();

    if (cleanInput.toLowerCase() === cleanExpected.toLowerCase()) {
      setFixStatus('correct');
      playSound('correct');
      speakFeedbackSound(true);
      const updated = draftText.replace(selectedIssue.token, cleanInput);
      setDraftText(updated);
    } else {
      setFixStatus('wrong');
      playSound('wrong');
      speakFeedbackSound(false);
    }
  };

  const wordCount = draftText.trim().split(/\s+/).filter(Boolean).length;
  const sentenceCount = draftText.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;

  return (
    <div className="space-y-6">
      {/* Title & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#3B9B54]">
            <span>Writing Studio</span>
            <span aria-hidden="true">·</span>
            <span>{formatAgeGroupLabel(ageGroup)} ({difficultyTier})</span>
            {primaryFocus && (
              <>
                <span aria-hidden="true">·</span>
                <span>{primaryFocus}</span>
              </>
            )}
          </div>
          <h1 className="text-2xl font-extrabold text-[#243028] font-display mt-1">
            Grammar, Spelling & Sentence Polisher
          </h1>
          <p className="text-xs text-[#566658]">
            {difficultyTier === 'early'
              ? 'Early Writer Coach: Build short 3–5 word picture sentences with capital letters and end periods.'
              : difficultyTier === 'elementary'
              ? 'Elementary Coach: Connect everyday nouns and action verbs while checking spelling patterns.'
              : difficultyTier === 'advanced'
              ? 'Precision & Academic Coach: Strengthen cohesion, natural collocations, register nuance, and zero-typo proofreading.'
              : 'Retrieval & Fluency Coach: Watch for irregular past verbs (go → went), suffix spelling (-ful), and active word retrieval.'}
          </p>
        </div>

        {/* Writing Mode Controls */}
        <div className="flex items-center gap-1 bg-white border border-slate-200 p-1.5 rounded-2xl">
          <button
            onClick={() => {
              playSound('click');
              setWritingMode('guided');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              writingMode === 'guided'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Guided
          </button>
          <button
            onClick={() => {
              playSound('click');
              setWritingMode('independent');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              writingMode === 'independent'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Independent
          </button>
          <button
            onClick={() => {
              playSound('click');
              setWritingMode('revision');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              writingMode === 'revision'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Grammarly Revision
          </button>
        </div>
      </div>

      {/* Guided Prompts Box with Session 1–10 Writing Target Selector & Grammar Power Words */}
      {writingMode === 'guided' && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider">
              <span>🌟 Guided Session Writing Target:</span>
              <span className="font-display text-sm normal-case text-slate-900">
                {activeWritingSession.title}
              </span>
            </div>

            <select
              value={selectedSessionId}
              onChange={(e) => {
                playSound('click');
                setSelectedSessionId(e.target.value);
              }}
              className="px-3 py-1.5 rounded-xl border border-amber-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {CURRICULUM_SESSIONS.map((sess) => (
                <option key={sess.id} value={sess.id}>
                  {sess.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-white/90 p-4 rounded-2xl border border-amber-200/60 space-y-1.5">
              <span className="font-bold text-slate-800 block">1. Writing Target & Focus:</span>
              <p className="text-slate-700 font-semibold">{activeWritingSession.writingTarget}</p>
              <p className="text-slate-500">Focus: {activeWritingSession.focus}</p>
            </div>

            <div className="bg-white/90 p-4 rounded-2xl border border-amber-200/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">2. Model Example Sentence:</span>
                <button
                  type="button"
                  onClick={() => speakSentenceWithAccent(activeWritingSession.exampleSentence, getGlobalAccent())}
                  className="p-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 cursor-pointer"
                  title="Hear example sentence"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-slate-700 italic leading-relaxed">
                "{activeWritingSession.exampleSentence}"
              </p>
            </div>

            <div className="bg-white/90 p-4 rounded-2xl border border-amber-200/60">
              <span className="font-bold text-slate-800 block mb-1.5">
                3. Session Vocabulary (Click to hear & insert):
              </span>
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                {activeWritingSession.words.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => {
                      speakWordWithAccent(w, getGlobalAccent());
                      setDraftText((prev) =>
                        prev.trim().length > 0 ? `${prev.trim()} ${w}` : w
                      );
                    }}
                    className="px-2 py-1 bg-amber-100 hover:bg-amber-200 text-amber-950 rounded-lg font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                    title="Click to hear and add word or expression to your draft"
                  >
                    <Volume2 className="w-3 h-3 text-amber-700" />
                    <span>+{w}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Session Dialogues (Natural 2-Voice Human Audio + 1-Click Starter) */}
          {activeWritingSession.dialogues && activeWritingSession.dialogues.length > 0 && (
            <div className="bg-white/90 p-4 rounded-2xl border border-indigo-200/80 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-extrabold text-indigo-950 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 text-indigo-600" />
                  <span>Natural Human Dialogues (Listen to real conversation & practice writing):</span>
                </span>
                {playingDialogueId && (
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      setPlayingDialogueId(null);
                      setActiveDialogueLineIdx(null);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Square className="w-2.5 h-2.5 fill-current" />
                    <span>Stop Dialogue</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {activeWritingSession.dialogues.map((dlg) => {
                  const isPlayingThis = playingDialogueId === dlg.id;
                  return (
                    <div
                      key={dlg.id}
                      className={`p-3.5 rounded-2xl border transition-all space-y-2 ${
                        isPlayingThis
                          ? 'bg-indigo-50/80 border-indigo-400 ring-1 ring-indigo-300'
                          : 'bg-slate-50/80 border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-900">{dlg.title}</h4>
                          <p className="text-[11px] text-slate-500">{dlg.setting}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setPlayingDialogueId(dlg.id);
                            setActiveDialogueLineIdx(0);
                            void speakDialogueWithHumanVoice(
                              dlg.lines,
                              getGlobalAccent(),
                              (idx) => setActiveDialogueLineIdx(idx),
                              () => {
                                setPlayingDialogueId((prev) => (prev === dlg.id ? null : prev));
                                setActiveDialogueLineIdx(null);
                              }
                            );
                          }}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all shrink-0 cursor-pointer ${
                            isPlayingThis
                              ? 'bg-indigo-600 text-white shadow-xs'
                              : 'bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-800'
                          }`}
                        >
                          <Volume2 className={`w-3.5 h-3.5 ${isPlayingThis ? 'animate-pulse' : ''}`} />
                          <span>{isPlayingThis ? 'Playing 2 Voices...' : 'Hear Human Dialogue'}</span>
                        </button>
                      </div>

                      <div className="space-y-1">
                        {dlg.lines.map((line, lineIdx) => (
                          <p
                            key={lineIdx}
                            className={`text-[11px] px-2.5 py-1 rounded-xl transition-colors ${
                              isPlayingThis && activeDialogueLineIdx === lineIdx
                                ? 'bg-indigo-600 text-white font-semibold'
                                : 'bg-white text-slate-700'
                            }`}
                          >
                            <strong className="mr-1">{line.speaker}:</strong>"{line.text}"
                          </p>
                        ))}
                      </div>

                      <div className="pt-1.5 flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[11px] text-slate-600 italic truncate max-w-xs">
                          Starter: "{dlg.writingStarter}"
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            playSound('pop');
                            setDraftText((prev) =>
                              prev.trim().length > 0
                                ? `${prev.trim()} ${dlg.writingStarter}`
                                : dlg.writingStarter
                            );
                          }}
                          className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold cursor-pointer shrink-0"
                        >
                          + Insert Writing Starter
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Action Verbs, Present Continuous & Daily Expressions Writing Vocabulary Palette */}
          <div className="bg-white/90 p-3.5 rounded-2xl border border-teal-200/80 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-teal-900 uppercase tracking-wider">
                🏃⏳💬 Writing Vocabulary Builder — Verbs, Present Continuous & Expressions (Click to hear & insert):
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setActiveVocabTab('action-verbs')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                    activeVocabTab === 'action-verbs'
                      ? 'bg-cyan-600 text-white'
                      : 'bg-cyan-50 text-cyan-900 hover:bg-cyan-100'
                  }`}
                >
                  🏃 Action Verbs ({actionVerbsList.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveVocabTab('present-continuous')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                    activeVocabTab === 'present-continuous'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                  }`}
                >
                  ⏳ Present Continuous ({presentContinuousList.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveVocabTab('daily-expressions')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                    activeVocabTab === 'daily-expressions'
                      ? 'bg-amber-600 text-white'
                      : 'bg-amber-50 text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  💬 Daily Expressions ({dailyExpressionsList.length})
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(activeVocabTab === 'action-verbs'
                ? actionVerbsList
                : activeVocabTab === 'present-continuous'
                ? presentContinuousList
                : dailyExpressionsList
              ).map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => {
                    speakWordWithAccent(entry.word, getGlobalAccent());
                    setDraftText((prev) =>
                      prev.trim().length > 0 ? `${prev.trim()} ${entry.word}` : entry.word
                    );
                  }}
                  className={`px-2.5 py-1 rounded-xl border text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                    activeVocabTab === 'action-verbs'
                      ? 'bg-cyan-50 hover:bg-cyan-100 border-cyan-200 text-cyan-950'
                      : activeVocabTab === 'present-continuous'
                      ? 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-950'
                  }`}
                  title={entry.writingTip || entry.meaning}
                >
                  <Volume2 className="w-3 h-3 opacity-70" />
                  <span>{entry.word}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Clickable Grammar Power Words Strip */}
          <div className="bg-white/80 p-3.5 rounded-2xl border border-amber-200/60 space-y-2">
            <span className="text-[11px] font-bold text-violet-900 uppercase tracking-wider block">
              ⚡ Grammar Power Words (Click any word to hear pronunciation & insert into draft):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-[11px]">
              {powerWordsByCategory.map((grp) => (
                <div key={grp.category} className="bg-violet-50/70 p-2 rounded-xl border border-violet-100">
                  <span className="font-extrabold text-violet-800 block mb-1">{grp.category}:</span>
                  <div className="flex flex-wrap gap-1">
                    {grp.words.slice(0, 12).map((pw) => (
                      <button
                        key={pw}
                        type="button"
                        onClick={() => {
                          speakWordWithAccent(pw, getGlobalAccent());
                          setDraftText((prev) =>
                            prev.trim().length > 0 ? `${prev.trim()} ${pw}` : pw
                          );
                        }}
                        className="px-1.5 py-0.5 rounded bg-white hover:bg-violet-100 border border-violet-200 text-violet-900 font-semibold cursor-pointer"
                      >
                        {pw}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* GRAMMARLY-STYLE VISUAL ERROR LEGEND BAR */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-700">Filter Issue Highlights:</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: 'all', label: `All (${activeIssues.length})` },
              { id: 'capitalization', label: '🔤 Capitalization' },
              { id: 'verb', label: '⚡ Verb Forms' },
              { id: 'spelling', label: '✏️ Spelling' },
              { id: 'grammar', label: '🧩 Grammar' },
              { id: 'punctuation', label: '🛑 Punctuation' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  playSound('click');
                  setActiveCategoryFilter(cat.id);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  activeCategoryFilter === cat.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleRequestLiveAIAnalysis}
          disabled={isAnalyzing}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-bold transition-colors disabled:opacity-50"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>{isAnalyzing ? 'Analyzing with AI...' : 'Run Live AI Scan'}</span>
        </button>
      </div>

      {/* Main Studio 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Editor Pad (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 text-xs text-slate-400 font-semibold">
                <span className="font-display text-slate-700 font-bold">
                  {firstName}'s Interactive Writing Canvas
                </span>
                <div className="flex items-center gap-3 text-slate-600">
                  <span>
                    <strong className="text-slate-900">{wordCount}</strong> Words
                  </span>
                  <span>·</span>
                  <span>
                    <strong className="text-slate-900">{sentenceCount}</strong> Sentences
                  </span>
                </div>
              </div>

              {/* Textarea Input */}
              <textarea
                rows={6}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="Start writing your thoughts here..."
                className="w-full text-base sm:text-lg text-slate-800 leading-relaxed focus:outline-none resize-none font-sans"
              />

              {/* VISUAL GRAMMARLY HIGHLIGHT INSPECTION MIRROR: Renders visible underlines & badges */}
              <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Grammarly-Style Visual Error Detection Mirror (Click any token):
                </span>

                <div className="text-base sm:text-lg leading-relaxed text-slate-800 font-sans flex flex-wrap gap-x-1.5 gap-y-2">
                  {draftText.split(/(\s+)/).map((segment, idx) => {
                    const cleanWord = segment.trim().replace(/[.,!?;:]/g, '');
                    const matchingIssue = activeIssues.find(
                      (iss) =>
                        iss.token.toLowerCase() === cleanWord.toLowerCase() ||
                        segment.includes(iss.token)
                    );

                    if (!matchingIssue || !segment.trim()) {
                      return <span key={idx}>{segment}</span>;
                    }

                    const style = getBadgeStyle(matchingIssue.type);
                    const isSelected = selectedIssue?.id === matchingIssue.id;

                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          playSound('click');
                          setSelectedIssue(matchingIssue);
                        }}
                        className={`inline-block px-1.5 py-0.5 rounded-lg border font-bold text-left transition-all ${
                          style.bg
                        } ${style.text} ${style.border} ${
                          isSelected ? 'ring-2 ring-blue-500 scale-105 shadow-xs' : ''
                        }`}
                        title={`${matchingIssue.title}: Click to see how to improve`}
                      >
                        <span className={`underline ${style.underline}`}>{segment}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Visible Clickable Badges Strip */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-600">
                  {displayedIssues.length > 0
                    ? `Click to inspect and fix (${displayedIssues.length} items):`
                    : '🎉 Everything looks spotless! No errors found.'}
                </span>
              </div>

              {displayedIssues.length > 0 && (
                <div className="flex items-center flex-wrap gap-2">
                  {displayedIssues.map((issue) => {
                    const style = getBadgeStyle(issue.type);
                    const isSelected = selectedIssue?.id === issue.id;

                    return (
                      <button
                        key={issue.id}
                        onClick={() => {
                          playSound('click');
                          setSelectedIssue(issue);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
                          style.bg
                        } ${style.text} ${style.border} ${
                          isSelected ? 'ring-2 ring-blue-600 shadow-xs' : 'hover:brightness-95'
                        }`}
                      >
                        <span className="text-[10px] uppercase font-mono px-1 py-0.2 rounded bg-white/70">
                          {style.tag}
                        </span>
                        <span>"{issue.token}" ({issue.title})</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                playSound('click');
                void speakHumanPassage(draftText, { accent: getGlobalAccent(), rate: 0.94 });
              }}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
            >
              <Volume2 className="w-4 h-4" />
              <span>Read Aloud</span>
            </button>

            <button
              onClick={() => {
                playSound('success');
                onTurnInDraft(draftText, activeIssues);
              }}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Turn In to Teacher Portal</span>
            </button>
          </div>
        </div>

        {/* AI Assistant Inspector Panel (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex-1 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 font-display">
                      Grammarly Suggestion Card
                    </h3>
                    <p className="text-[10px] text-slate-400">
                      {liveAnalysisResult?.isLiveAI ? 'Live Gemini 3.8 Flash' : 'Smart Diagnostic Rulebook'}
                    </p>
                  </div>
                </div>

                {/* Perspective Toggle */}
                <div className="bg-slate-100 p-0.5 rounded-xl flex text-[10px] font-bold">
                  <button
                    onClick={() => {
                      playSound('click');
                      setAiFeedbackMode('student');
                    }}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      aiFeedbackMode === 'student'
                        ? 'bg-white text-indigo-700 shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Child Mode
                  </button>
                  <button
                    onClick={() => {
                      playSound('click');
                      setAiFeedbackMode('teacher');
                    }}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      aiFeedbackMode === 'teacher'
                        ? 'bg-white text-teal-800 shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Teacher Mode
                  </button>
                </div>
              </div>

              {/* Active Selected Card Detail */}
              {selectedIssue ? (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        selectedIssue.type === 'spelling'
                          ? 'bg-rose-100 text-rose-800'
                          : selectedIssue.type === 'verb'
                          ? 'bg-amber-100 text-amber-800'
                          : selectedIssue.type === 'capitalization'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}
                    >
                      {selectedIssue.category || selectedIssue.type} · {selectedIssue.title}
                    </span>
                    <span className="text-xs font-mono font-bold text-rose-600 line-through">
                      "{selectedIssue.token}"
                    </span>
                  </div>

                  {aiFeedbackMode === 'student' ? (
                    <div className="p-5 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-4">
                      <div className="flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <p className="text-xs text-indigo-950 font-medium leading-relaxed">
                          {selectedIssue.studentHint}
                        </p>
                      </div>

                      {/* Student Types First To Correct (No Spoiled Answers!) */}
                      <form onSubmit={handleTestStudentFix} className="p-3.5 bg-white rounded-2xl border border-indigo-100 space-y-2.5 shadow-xs">
                        <label className="text-[11px] font-bold text-slate-700 block">
                          ✏️ Write your correction first:
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={studentFixInput}
                            onChange={(e) => setStudentFixInput(e.target.value)}
                            placeholder={`How would you fix "${selectedIssue.token}"?`}
                            className="flex-1 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-sans"
                            autoFocus
                          />
                          <button
                            type="submit"
                            disabled={!studentFixInput.trim()}
                            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs disabled:opacity-50 transition-colors shrink-0"
                          >
                            Check Fix
                          </button>
                        </div>

                        {fixStatus === 'correct' && (
                          <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-800 text-[11px] font-bold flex items-center gap-1.5 animate-in fade-in">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>Awesome! You wrote the correct fix and your story has been updated!</span>
                          </div>
                        )}

                        {fixStatus === 'wrong' && (
                          <div className="p-2.5 bg-rose-50 rounded-xl text-rose-800 text-[11px] font-medium animate-in fade-in">
                            Not quite right yet! Re-read the hint above and give it another try.
                          </div>
                        )}
                      </form>

                      {/* Optional Reveal Teacher Answer for guidance if needed */}
                      <div className="pt-2 border-t border-indigo-100 flex items-center justify-between">
                        {revealedAnswerId !== selectedIssue.id ? (
                          <button
                            type="button"
                            onClick={() => {
                              playSound('hint');
                              setRevealedAnswerId(selectedIssue.id);
                            }}
                            className="text-[11px] text-indigo-600 hover:text-indigo-900 font-bold underline"
                          >
                            Need help? Show teacher's answer
                          </button>
                        ) : (
                          <button
                            onClick={() => handleApplyCorrection(selectedIssue)}
                            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Change to: "{selectedIssue.suggestedCorrection}"</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-teal-50 border border-teal-100 space-y-2.5 text-xs">
                      <span className="font-bold text-teal-900 block">
                        Linguistic Classification:
                      </span>
                      <p className="text-teal-800 leading-relaxed">
                        {selectedIssue.teacherAnalysis}
                      </p>
                      <div className="pt-2 border-t border-teal-200 text-[11px] text-teal-950">
                        <strong>Rule:</strong> {selectedIssue.rule}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 text-center text-slate-400 space-y-2">
                  <span className="text-3xl block">👈</span>
                  <p className="text-xs font-semibold text-slate-600">
                    Click any highlighted token in your draft to see why it was flagged and how to improve it!
                  </p>
                </div>
              )}
            </div>

            {/* Safe Guard notice */}
            <div className="mt-4 p-3 bg-slate-50 rounded-2xl border border-slate-100 text-[11px] text-slate-500 leading-relaxed">
              🛡️ <strong>Student-Centered Feedback:</strong> WordWise points out why mistakes happen so you learn the grammar pattern, without rewriting your sentences for you.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
