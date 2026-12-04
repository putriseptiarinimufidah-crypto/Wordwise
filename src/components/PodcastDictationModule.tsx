import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  AgeGroup,
  EnglishAccent,
  LearnerTrack,
  PodcastEpisode,
  SyncedWord,
  WordBankEntry,
} from '../types';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import {
  pauseHumanAudio,
  playSound,
  resumeHumanAudio,
  setGlobalAccent,
  speakFeedbackSound,
  speakHumanPassage,
  speakWordWithAccent,
  stopSpeech,
} from '../utils/audio';
import {
  Check,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  Headphones,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Square,
  Video,
  Volume2,
} from 'lucide-react';

interface PodcastDictationModuleProps {
  podcasts: PodcastEpisode[];
  studentName?: string;
  studentTrack?: LearnerTrack;
  ageGroup?: AgeGroup;
  savedWordsList: string[];
  onAddToWordBank: (word: SyncedWord | WordBankEntry) => void;
  onCompletedStep: (points: number) => void;
}

type TranscriptMode = 'full' | 'keywords' | 'hidden';

function toYoutubeEmbedUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  try {
    const trimmed = rawUrl.trim();
    if (trimmed.includes('youtube.com/embed/')) return trimmed;
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
    if (url.hostname.includes('youtube.com')) {
      const v = url.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}?rel=0`;
    }
    return null;
  } catch {
    return null;
  }
}

function scoreEpisodeMatch(
  ep: PodcastEpisode,
  ageGroup: AgeGroup,
  studentTrack: LearnerTrack
): number {
  const ageExact = Boolean(ep.ageGroups?.includes(ageGroup));
  if (ageExact && ep.targetTrack === studentTrack) return 0;
  if (ageExact) return 1;
  if (ep.targetTrack === studentTrack) return 2;
  if (ep.targetTrack === 'all') return 3;
  return 4;
}

function normalizeSentenceTokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export const PodcastDictationModule: React.FC<PodcastDictationModuleProps> = ({
  podcasts,
  studentName = 'Learner',
  studentTrack = 'retrieval-writer',
  ageGroup = '11-13',
  savedWordsList,
  onAddToWordBank,
  onCompletedStep,
}) => {
  const [accent, setAccent] = useState<EnglishAccent>('US');
  const [showRecommendedOnly, setShowRecommendedOnly] = useState<boolean>(true);
  const [brokenCovers, setBrokenCovers] = useState<Record<string, boolean>>({});

  const visibleEpisodes = useMemo(() => {
    const sorted = [...podcasts].sort(
      (a, b) => scoreEpisodeMatch(a, ageGroup, studentTrack) - scoreEpisodeMatch(b, ageGroup, studentTrack)
    );
    if (!showRecommendedOnly) return sorted;
    const matched = sorted.filter(
      (p) => p.ageGroups?.includes(ageGroup) || p.targetTrack === studentTrack || p.targetTrack === 'all'
    );
    return matched.length > 0 ? matched : sorted;
  }, [podcasts, ageGroup, studentTrack, showRecommendedOnly]);

  const [selectedId, setSelectedId] = useState<string>(visibleEpisodes[0]?.id || '');
  const activeEpisode =
    visibleEpisodes.find((p) => p.id === selectedId) || visibleEpisodes[0] || podcasts[0];

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(null);
  const [activeCharInSentence, setActiveCharInSentence] = useState<number | null>(null);
  const [chunkProgressRatio, setChunkProgressRatio] = useState<number>(0);
  const [playbackCompleted, setPlaybackCompleted] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1.0);
  const [transcriptMode, setTranscriptMode] = useState<TranscriptMode>('full');
  const [spottedWords, setSpottedWords] = useState<string[]>([]);
  const [useStudioAudioFallback, setUseStudioAudioFallback] = useState(false);
  const [voiceStatusLabel, setVoiceStatusLabel] = useState<string>('Studio Human Voice');

  // Dictation state
  const [dictationInput, setDictationInput] = useState('');
  const [dictationChecked, setDictationChecked] = useState<{
    accuracy: number;
    passed: boolean;
    tokenChecks: { expected: string; matched: boolean }[];
  } | null>(null);
  const [dictationRewardClaimed, setDictationRewardClaimed] = useState(false);

  const sentenceRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const transcriptSentences = useMemo(() => {
    if (!activeEpisode?.transcript) return [];
    const parts = activeEpisode.transcript
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return parts.length > 0 ? parts : [activeEpisode.transcript.trim()];
  }, [activeEpisode?.transcript]);

  useEffect(() => {
    if (visibleEpisodes[0] && !visibleEpisodes.some((e) => e.id === selectedId)) {
      setSelectedId(visibleEpisodes[0].id);
    }
  }, [ageGroup, studentTrack, visibleEpisodes, selectedId]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  // Reset playback & dictation when switching episodes
  useEffect(() => {
    stopSpeech();
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSentenceIdx(null);
    setActiveCharInSentence(null);
    setChunkProgressRatio(0);
    setPlaybackCompleted(false);
    setSpottedWords([]);
    setDictationInput('');
    setDictationChecked(null);
    setDictationRewardClaimed(false);
    setUseStudioAudioFallback(false);
  }, [activeEpisode?.id]);

  // Smoothly scroll the currently spoken sentence into view when active
  useEffect(() => {
    if (activeSentenceIdx === null) return;
    const node = sentenceRefs.current[activeSentenceIdx];
    if (node) {
      node.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeSentenceIdx]);

  if (!activeEpisode) return null;

  const firstName = studentName.split(' ')[0] || 'Learner';
  const youtubeEmbed = toYoutubeEmbedUrl(activeEpisode.sourceUrl);
  const targetDictation =
    activeEpisode.dictationTargetText ||
    transcriptSentences[0] ||
    activeEpisode.transcript;

  const totalSentences = Math.max(1, transcriptSentences.length);
  const overallProgressPercent = playbackCompleted
    ? 100
    : activeSentenceIdx !== null
    ? Math.min(100, Math.round(((activeSentenceIdx + chunkProgressRatio) / totalSentences) * 100))
    : 0;

  const handleAccentChange = (next: EnglishAccent) => {
    playSound('click');
    setAccent(next);
    setGlobalAccent(next);
    if (isPlaying) {
      stopSpeech();
      setIsPlaying(false);
      setIsPaused(false);
      setActiveSentenceIdx(null);
      setActiveCharInSentence(null);
      setChunkProgressRatio(0);
    }
  };

  const startPassagePlayback = (rateToUse: number, startIdx = 0) => {
    if (transcriptSentences.length === 0) return;
    const boundedStart = Math.max(0, Math.min(startIdx, transcriptSentences.length - 1));
    setPlaybackCompleted(false);
    setActiveSentenceIdx(boundedStart);
    setActiveCharInSentence(0);
    setChunkProgressRatio(0);
    setIsPaused(false);
    setIsPlaying(true);

    void speakHumanPassage(activeEpisode.transcript, {
      accent,
      rate: rateToUse,
      segments: transcriptSentences,
      startIndex: boundedStart,
      onChunk: (idx) => {
        setActiveSentenceIdx(idx);
        setActiveCharInSentence(0);
        setChunkProgressRatio(0);
      },
      onBoundaryChar: (charIndex, chunkIdx, segText) => {
        setActiveSentenceIdx(chunkIdx);
        setActiveCharInSentence(charIndex);
        setChunkProgressRatio(
          segText.length > 0 ? Math.min(1, (charIndex + 4) / segText.length) : 0.5
        );
      },
      onAudioTime: (currentSec, durationSec, chunkIdx) => {
        setActiveSentenceIdx(chunkIdx);
        const ratio = durationSec > 0 ? Math.min(1, currentSec / durationSec) : 0;
        setChunkProgressRatio(ratio);
        const segLen = transcriptSentences[chunkIdx]?.length || 0;
        setActiveCharInSentence(Math.floor(ratio * segLen));
      },
      onEngine: (engine) => {
        setVoiceStatusLabel(
          engine === 'browser' ? 'Natural Human Speech' : 'Studio Human Voice'
        );
      },
      onEnd: () => {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveSentenceIdx(null);
        setActiveCharInSentence(null);
        setChunkProgressRatio(1);
        setPlaybackCompleted(true);
      },
    });
  };

  const handlePlayPause = () => {
    playSound('click');
    if (isPlaying && !isPaused) {
      pauseHumanAudio();
      setIsPaused(true);
      return;
    }
    if (isPlaying && isPaused) {
      const resumed = resumeHumanAudio();
      if (resumed) {
        setIsPaused(false);
        return;
      }
    }
    startPassagePlayback(speed, activeSentenceIdx ?? 0);
  };

  const handleStop = () => {
    playSound('click');
    stopSpeech();
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSentenceIdx(null);
    setActiveCharInSentence(null);
    setChunkProgressRatio(0);
    setPlaybackCompleted(false);
  };

  const handleSpeedChange = (nextRate: number) => {
    playSound('click');
    setSpeed(nextRate);
    if (isPlaying) {
      startPassagePlayback(nextRate, activeSentenceIdx ?? 0);
    }
  };

  const handleSpotWord = (word: string) => {
    const clean = word.toLowerCase();
    speakWordWithAccent(clean, accent);
    if (!spottedWords.includes(clean)) {
      setSpottedWords((prev) => [...prev, clean]);
      playSound('correct');
      onCompletedStep(10);
    } else {
      playSound('pop');
    }
  };

  const handleSaveWord = (word: string) => {
    const clean = word.toLowerCase().trim();
    if (!clean) return;
    onAddToWordBank({
      id: Date.now(),
      text: clean,
      time: 0,
      end: 0,
      theme: activeEpisode.theme,
      meaning: `Target vocabulary heard in "${activeEpisode.title}".`,
      example: `I heard and practiced "${clean}" in Podcast & Dictation.`,
    });
  };

  const handleSaveAllTargetWords = () => {
    playSound('pop');
    activeEpisode.targetWords.forEach((w) => {
      const clean = w.toLowerCase();
      if (!savedWordsList.includes(clean)) {
        handleSaveWord(clean);
      }
    });
  };

  const handlePlayDictationSentence = () => {
    playSound('click');
    setIsPlaying(false);
    setIsPaused(false);
    void speakHumanPassage(targetDictation, {
      accent,
      rate: speed < 0.9 ? 0.8 : 0.9,
    });
  };

  const handleCheckDictation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dictationInput.trim()) return;

    const expectedTokens = normalizeSentenceTokens(targetDictation);
    const userTokens = normalizeSentenceTokens(dictationInput);

    let hits = 0;
    const tokenChecks = expectedTokens.map((exp, idx) => {
      const matched = userTokens[idx] === exp || userTokens.includes(exp);
      if (matched) hits++;
      return { expected: exp, matched };
    });

    const accuracy =
      expectedTokens.length > 0 ? Math.round((hits / expectedTokens.length) * 100) : 0;
    const passed = accuracy >= 85;
    setDictationChecked({ accuracy, passed, tokenChecks });

    if (passed) {
      playSound('correct');
      speakFeedbackSound(true);
      if (!dictationRewardClaimed) {
        setDictationRewardClaimed(true);
        onCompletedStep(25);
      }
    } else {
      playSound('wrong');
      speakFeedbackSound(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Studio Header */}
      <div className="bg-[#FFFDF8] rounded-2xl p-4 sm:p-5 border border-[#E2EAD6] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5D6D5B]">
            <span>Listening & Dictation Hub</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#3B9B54]">
              {formatAgeGroupLabel(ageGroup)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{voiceStatusLabel}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#243028] font-display mt-0.5">
            Podcast & Dictation Studio
          </h1>
          <p className="text-xs text-[#60705E] mt-0.5">
            Listen to BBC Learning English, Daily Dictation, and Studio stories with adjustable speed, transcript modes, and instant spelling accuracy checks.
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
              setShowRecommendedOnly((prev) => !prev);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showRecommendedOnly
                ? 'bg-[#DCF5D4] border-[#B4DFAA] text-[#225E2E]'
                : 'bg-[#FFFDF8] border-[#DFE8D4] text-[#5D6D5B]'
            }`}
          >
            {showRecommendedOnly
              ? `Matched to ${formatAgeGroupLabel(ageGroup)}`
              : 'Browse All Ages'}
          </button>
        </div>
      </div>

      {/* Main Split: Episode Shelf + Interactive Listening & Dictation Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Episode Selector */}
        <div className="lg:col-span-4 space-y-2.5">
          {visibleEpisodes.map((ep) => {
            const active = ep.id === activeEpisode.id;
            const mediaBadge =
              ep.mediaType === 'youtube'
                ? 'YouTube'
                : ep.mediaType === 'web-dictation'
                ? 'Web Dictation'
                : 'WordWise Studio';
            return (
              <button
                key={ep.id}
                type="button"
                onClick={() => {
                  playSound('click');
                  setSelectedId(ep.id);
                }}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                  active
                    ? 'bg-[#DCF5D4]/70 border-[#3B9B54] shadow-xs'
                    : 'bg-[#FFFDF8] border-[#E2EAD6] hover:border-[#B9CEAE]'
                }`}
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#DFE8D4] bg-[#F2F6EC] shrink-0 flex items-center justify-center">
                  {ep.coverImage && !brokenCovers[ep.coverImage] ? (
                    <img
                      src={ep.coverImage}
                      alt={ep.title}
                      onError={() =>
                        setBrokenCovers((prev) => ({ ...prev, [ep.coverImage!]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Headphones className="w-5 h-5 text-[#3B9B54]" />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[#3B9B54] truncate">
                      {mediaBadge} · {ep.theme}
                    </span>
                    <span className="font-mono tabular-nums text-[#6B7A69] shrink-0">
                      {ep.durationLabel}
                    </span>
                  </div>
                  <h2 className="text-xs sm:text-sm font-bold text-[#243028] font-display leading-snug">
                    {ep.title}
                  </h2>
                  <p className="text-[11px] text-[#5D6D5B] line-clamp-2">{ep.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Podcast + Dictation Studio */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-[#FFFDF8] rounded-3xl p-5 sm:p-6 border border-[#E2EAD6] shadow-xs space-y-5">
            {/* Episode Title & Speed Controls */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#E8EFE0]">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5D6D5B]">
                  <span className="font-semibold text-[#3B9B54]">
                    {activeEpisode.sourceName || 'WordWise Studio'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Host: {activeEpisode.host}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEpisode.theme}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#243028] font-display">
                  {activeEpisode.title}
                </h2>
              </div>

              <div className="flex items-center gap-1.5 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4] shrink-0 self-start">
                {[0.8, 1.0].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => handleSpeedChange(spd)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      speed === spd
                        ? 'bg-white text-[#243028] shadow-xs'
                        : 'text-[#5D6D5B] hover:text-[#243028]'
                    }`}
                  >
                    {spd === 0.8 ? '0.8x Slow' : '1.0x Normal'}
                  </button>
                ))}
              </div>
            </div>

            {/* External YouTube Video OR Curated Web Dictation Source Card */}
            {activeEpisode.mediaType === 'youtube' && youtubeEmbed && (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#243028] flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-[#3B9B54]" />
                    <span>Featured Video Podcast</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setUseStudioAudioFallback((prev) => !prev);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#F2F6EC] border border-[#DFE8D4] text-[11px] font-bold text-[#243028] cursor-pointer"
                    >
                      {useStudioAudioFallback
                        ? 'Show Video Player'
                        : 'Video blocked? Switch to Studio Audio'}
                    </button>
                    {activeEpisode.sourceUrl && (
                      <a
                        href={activeEpisode.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-white border border-[#DFE8D4] text-[11px] font-bold text-[#3B9B54] inline-flex items-center gap-1 hover:bg-[#F2F6EC]"
                      >
                        <span>Open on YouTube</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                {!useStudioAudioFallback ? (
                  <div className="rounded-2xl overflow-hidden border border-[#DFE8D4] bg-slate-900 aspect-video">
                    <iframe
                      src={youtubeEmbed}
                      title={activeEpisode.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-[#FAFDF6] border border-[#DFE8D4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-[#455447]">
                      Playing directly inside WordWise using the Studio Human Voice player and live transcript below.
                    </p>
                    {activeEpisode.sourceUrl && (
                      <a
                        href={activeEpisode.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-[#243028] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                      >
                        <span>Open Video Link</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeEpisode.mediaType === 'web-dictation' && activeEpisode.sourceUrl && (
              <div className="p-3.5 rounded-2xl bg-[#FAFDF6] border border-[#DFE8D4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#DCF5D4] text-[#225E2E] flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="text-xs">
                    <span className="font-bold text-[#243028] block">
                      Curated Resource: {activeEpisode.sourceName}
                    </span>
                    <span className="text-[#5D6D5B]">
                      Listen right here with Studio Human Voice, or explore extra dictation drills on the partner site.
                    </span>
                  </div>
                </div>
                <a
                  href={activeEpisode.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center"
                >
                  <span>Open Dictation Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {/* Unified Human-Voice Audio Player */}
            <div className="p-4 rounded-2xl bg-[#F2F6EC] border border-[#DFE8D4] flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={handlePlayPause}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0 cursor-pointer shadow-xs transition-colors ${
                  isPlaying && !isPaused
                    ? 'bg-amber-500 hover:bg-amber-600'
                    : 'bg-[#3B9B54] hover:bg-[#318547]'
                }`}
                aria-label={isPlaying && !isPaused ? 'Pause audio' : 'Play human audio'}
              >
                {isPlaying && !isPaused ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  startPassagePlayback(speed);
                }}
                className="p-2.5 rounded-xl bg-white border border-[#DFE8D4] text-[#455447] hover:bg-[#FAFDF6] cursor-pointer"
                title="Replay from beginning"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {isPlaying && (
                <button
                  type="button"
                  onClick={handleStop}
                  className="p-2.5 rounded-xl bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                  title="Stop audio"
                >
                  <Square className="w-4 h-4 fill-current" />
                </button>
              )}

              <div className="flex-1 min-w-[180px]">
                <div className="flex justify-between text-xs font-mono tabular-nums text-[#5D6D5B] mb-1.5">
                  <span>
                    {isPlaying
                      ? isPaused
                        ? `Paused · Line ${(activeSentenceIdx ?? 0) + 1}/${totalSentences}`
                        : `Synced Line ${(activeSentenceIdx ?? 0) + 1}/${totalSentences} (${accent} · ${speed}x)`
                      : playbackCompleted
                      ? 'Finished · Tap Replay or any line'
                      : 'Ready · Tap Play or any sentence'}
                  </span>
                  <span>
                    {overallProgressPercent}% · {activeEpisode.durationLabel}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-[#DCE6D0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#3B9B54] transition-all duration-150 rounded-full"
                    style={{ width: `${overallProgressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Interactive Speech-Synced Transcript Mode Switcher */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#243028]">Transcript Mode:</span>
                  <span className="text-[11px] text-[#5D6D5B]">
                    Tap any sentence to hear from that line
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
                  {[
                    { id: 'full' as TranscriptMode, label: 'Full Transcript', icon: <Eye className="w-3.5 h-3.5" /> },
                    { id: 'keywords' as TranscriptMode, label: 'Key Words Only', icon: <Sparkles className="w-3.5 h-3.5" /> },
                    { id: 'hidden' as TranscriptMode, label: 'Hidden Challenge', icon: <EyeOff className="w-3.5 h-3.5" /> },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setTranscriptMode(mode.id);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer ${
                        transcriptMode === mode.id
                          ? 'bg-white text-[#243028] shadow-xs'
                          : 'text-[#5D6D5B] hover:text-[#243028]'
                      }`}
                    >
                      {mode.icon}
                      <span>{mode.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] min-h-[112px] space-y-2 max-h-72 overflow-y-auto custom-scroll">
                {transcriptMode === 'hidden' ? (
                  <div className="text-center py-3 space-y-2">
                    <Headphones className="w-6 h-6 text-[#3B9B54] mx-auto" />
                    <p className="text-xs font-bold text-[#243028]">
                      {isPlaying
                        ? `Listening Sync: Sentence ${(activeSentenceIdx ?? 0) + 1} of ${totalSentences} (${overallProgressPercent}%)`
                        : 'Blind Listening Mode Active'}
                    </p>
                    <p className="text-xs text-[#5D6D5B]">
                      Listen closely without reading, tap heard words in Word Spotter, then complete the Dictation Check below.
                    </p>
                  </div>
                ) : transcriptMode === 'keywords' ? (
                  <div className="space-y-1.5">
                    {transcriptSentences.map((sentence, sIdx) => {
                      const isActiveSent = activeSentenceIdx === sIdx;
                      const isPastSent =
                        playbackCompleted ||
                        (activeSentenceIdx !== null && sIdx < activeSentenceIdx);
                      let cursor = 0;
                      const words = sentence.split(/\s+/);
                      return (
                        <button
                          key={`kw_s_${sIdx}`}
                          ref={(el) => {
                            sentenceRefs.current[sIdx] = el;
                          }}
                          type="button"
                          onClick={() => {
                            playSound('click');
                            startPassagePlayback(speed, sIdx);
                          }}
                          className={`w-full text-left p-2.5 rounded-xl border transition-colors cursor-pointer flex flex-wrap items-center gap-1.5 ${
                            isActiveSent
                              ? 'bg-[#DCF5D4]/70 border-[#3B9B54] shadow-xs'
                              : isPastSent
                              ? 'bg-[#F2F6EC]/70 border-[#E2EAD6]'
                              : 'bg-white border-transparent hover:border-[#DFE8D4]'
                          }`}
                        >
                          <span className="text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded bg-white border border-[#DFE8D4] text-[#5D6D5B] mr-1">
                            {sIdx + 1}
                          </span>
                          {words.map((tok, wIdx) => {
                            const wordStart = cursor;
                            const wordEnd = cursor + tok.length;
                            cursor = wordEnd + 1;
                            const clean = tok.toLowerCase().replace(/[^a-z]/g, '');
                            const isTarget = activeEpisode.targetWords.includes(clean);
                            const isSpokenNow =
                              isActiveSent &&
                              activeCharInSentence !== null &&
                              activeCharInSentence >= wordStart &&
                              activeCharInSentence <= wordEnd + 1;
                            return isTarget ? (
                              <span
                                key={wIdx}
                                className={`px-2 py-0.5 rounded-lg text-xs font-bold transition-all ${
                                  isSpokenNow
                                    ? 'bg-amber-300 text-[#1F2A22] ring-2 ring-amber-400 scale-105'
                                    : 'bg-[#DCF5D4] text-[#205E2C]'
                                }`}
                              >
                                {tok}
                              </span>
                            ) : (
                              <span
                                key={wIdx}
                                className={`text-xs select-none ${
                                  isSpokenNow ? 'text-[#3B9B54] font-bold' : 'text-[#B8C4B4]'
                                }`}
                              >
                                ••••
                              </span>
                            );
                          })}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {transcriptSentences.map((sentence, sIdx) => {
                      const isActiveSent = activeSentenceIdx === sIdx;
                      const isPastSent =
                        playbackCompleted ||
                        (activeSentenceIdx !== null && sIdx < activeSentenceIdx);
                      let cursor = 0;
                      const words = sentence.split(/\s+/);
                      return (
                        <button
                          key={`full_s_${sIdx}`}
                          ref={(el) => {
                            sentenceRefs.current[sIdx] = el;
                          }}
                          type="button"
                          onClick={() => {
                            playSound('click');
                            startPassagePlayback(speed, sIdx);
                          }}
                          className={`w-full text-left p-2.5 rounded-xl border transition-colors cursor-pointer flex items-start gap-2 text-sm leading-relaxed ${
                            isActiveSent
                              ? 'bg-[#DCF5D4]/75 border-[#3B9B54] text-[#1A281D] shadow-xs'
                              : isPastSent
                              ? 'bg-[#F2F6EC]/70 border-[#E2EAD6] text-[#354437]'
                              : 'bg-white border-transparent text-[#2D382F] hover:border-[#DFE8D4]'
                          }`}
                        >
                          <span className="text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded bg-white border border-[#DFE8D4] text-[#5D6D5B] mt-1 shrink-0">
                            {sIdx + 1}
                          </span>
                          <span className="flex flex-wrap gap-x-1 gap-y-0.5">
                            {words.map((tok, wIdx) => {
                              const wordStart = cursor;
                              const wordEnd = cursor + tok.length;
                              cursor = wordEnd + 1;
                              const clean = tok.toLowerCase().replace(/[^a-z]/g, '');
                              const isTarget = activeEpisode.targetWords.includes(clean);
                              const isSpokenNow =
                                isActiveSent &&
                                activeCharInSentence !== null &&
                                activeCharInSentence >= wordStart &&
                                activeCharInSentence <= wordEnd + 1;
                              return (
                                <span
                                  key={wIdx}
                                  className={`px-0.5 rounded transition-colors ${
                                    isSpokenNow
                                      ? 'bg-amber-300 text-[#1F2A22] font-bold'
                                      : isTarget
                                      ? 'bg-[#DCF5D4] text-[#205E2C] font-bold px-1'
                                      : ''
                                  }`}
                                >
                                  {tok}
                                </span>
                              );
                            })}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Word Spotter & 1-Click Save to Word Cards */}
            <div className="p-4 rounded-2xl bg-[#FFF9EC] border border-amber-200/80 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-bold text-[#243028]">
                    Word Spotter & 1-Click Save to Word Cards
                  </h3>
                  <p className="text-[11px] text-[#5D6D5B]">{activeEpisode.spotterPrompt}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-[#3B9B54]">
                    {spottedWords.length}/{activeEpisode.targetWords.length} spotted
                  </span>
                  <button
                    type="button"
                    onClick={handleSaveAllTargetWords}
                    className="text-xs font-bold text-[#225E2E] hover:underline cursor-pointer"
                  >
                    + Save All to {firstName}'s Bank
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeEpisode.targetWords.map((word) => {
                  const clean = word.toLowerCase();
                  const spotted = spottedWords.includes(clean);
                  const saved = savedWordsList.includes(clean);
                  return (
                    <div
                      key={clean}
                      className="flex items-center rounded-xl border border-[#DFE8D4] bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => handleSpotWord(clean)}
                        className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          spotted
                            ? 'bg-[#3B9B54] text-white'
                            : 'text-[#243028] hover:bg-[#F2F6EC]'
                        }`}
                      >
                        {spotted ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 text-[#3B9B54]" />
                        )}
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

          {/* Interactive Dictation Typing Check */}
          <div className="bg-[#FFFDF8] rounded-3xl p-5 sm:p-6 border border-[#E2EAD6] shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#243028] font-display">
                  Dictation Accuracy Check
                </h3>
                <p className="text-xs text-[#5D6D5B]">
                  {activeEpisode.dictationPrompt ||
                    'Listen to the sentence clip and type exactly what you hear.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handlePlayDictationSentence}
                className="px-4 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold inline-flex items-center gap-2 shrink-0 self-start sm:self-center cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Play Dictation Clip ({accent})</span>
              </button>
            </div>

            <form onSubmit={handleCheckDictation} className="space-y-3">
              <textarea
                rows={2}
                value={dictationInput}
                onChange={(e) => setDictationInput(e.target.value)}
                placeholder="Type every word you hear..."
                className="w-full rounded-2xl border border-[#D4E2CA] bg-white px-4 py-3 text-sm font-medium text-[#243028] focus:outline-none focus:border-[#3B9B54] resize-none"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-[#6B7A69]">
                  Tip: Aim for 85%+ accuracy to earn +25 XP.
                </span>
                <div className="flex items-center gap-2">
                  {dictationChecked && (
                    <button
                      type="button"
                      onClick={() => {
                        setDictationInput('');
                        setDictationChecked(null);
                      }}
                      className="px-3.5 py-2 rounded-xl border border-[#DFE8D4] bg-white text-xs font-bold text-[#455447] hover:bg-[#F2F6EC] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={!dictationInput.trim()}
                    className="px-5 py-2 rounded-xl bg-[#243028] hover:bg-[#18211B] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    Check Dictation
                  </button>
                </div>
              </div>
            </form>

            {dictationChecked && (
              <div
                className={`p-4 rounded-2xl border space-y-3 ${
                  dictationChecked.passed
                    ? 'bg-[#DCF5D4]/70 border-[#A6D89B]'
                    : 'bg-amber-50/90 border-amber-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold text-[#243028]">
                    {dictationChecked.passed
                      ? `Sharp listening, ${firstName}! ${dictationChecked.accuracy}% match (+25 XP)`
                      : `Good try — ${dictationChecked.accuracy}% match. Replay the clip and inspect highlighted words.`}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {dictationChecked.tokenChecks.map((tok, i) => (
                    <span
                      key={`${tok.expected}_${i}`}
                      className={`px-2 py-0.5 rounded-lg text-xs font-bold ${
                        tok.matched
                          ? 'bg-white text-[#205E2C] border border-[#B4DFAA]'
                          : 'bg-rose-100 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {tok.expected}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
