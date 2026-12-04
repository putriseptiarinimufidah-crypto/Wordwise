import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AgeGroup,
  EnglishAccent,
  LearnerTrack,
  ReadingHubPassage,
  ReadingHubVocabItem,
  ReadingPronunciationFeedback,
  ReadingSourceDirectoryItem,
  SyncedWord,
  WordBankEntry,
} from '../types';
import {
  getGlobalAccent,
  getSpeechRecognitionConstructor,
  playSound,
  setGlobalAccent,
  speakHumanPassage,
  speakTeacherFeedback,
  speakWordWithAccent,
  stopSpeech,
} from '../utils/audio';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import {
  Award,
  BookOpen,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Headphones,
  Keyboard,
  Loader2,
  MessageSquareHeart,
  Mic,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Square,
  Video,
  Volume2,
  AlertCircle,
} from 'lucide-react';

interface ReadingHubModuleProps {
  passages: ReadingHubPassage[];
  sources: ReadingSourceDirectoryItem[];
  studentName?: string;
  studentTrack?: LearnerTrack;
  ageGroup?: AgeGroup;
  savedWordsList: string[];
  onOpenWord: (word: SyncedWord) => void;
  onAddToWordBank: (word: SyncedWord | WordBankEntry) => void;
  onCompletedStep: (points: number) => void;
}

type ReadingStatus = 'idle' | 'recording' | 'analyzing' | 'reviewed';
type SourceFilter = 'all' | ReadingHubPassage['sourceType'];

function extractYoutubeVideoId(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '').trim();
      return id || null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        return parsed.pathname.replace('/embed/', '').split('/')[0] || null;
      }
      return parsed.searchParams.get('v');
    }
  } catch {
    return null;
  }
  return null;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to read recorded audio.'));
    reader.readAsDataURL(blob);
  });
}

function vocabItemToSyncedWord(
  item: ReadingHubVocabItem,
  theme: ReadingHubPassage['theme'],
  index: number
): SyncedWord {
  return {
    id: index + 1,
    text: item.word,
    time: 0,
    end: 1,
    ipa: item.ipa || `/${item.word.toLowerCase()}/`,
    ipaUS: item.ipa || `/${item.word.toLowerCase()}/`,
    ipaUK: item.ipa || `/${item.word.toLowerCase()}/`,
    pos: item.pos || 'vocabulary',
    meaning: item.meaning,
    meaningId: item.meaningId,
    example:
      item.example || `Try reading "${item.word}" clearly in your next sentence.`,
    theme,
  };
}

export const ReadingHubModule: React.FC<ReadingHubModuleProps> = ({
  passages,
  sources,
  studentName = 'Learner',
  ageGroup = '7-11',
  savedWordsList,
  onOpenWord,
  onAddToWordBank,
  onCompletedStep,
}) => {
  const [accent, setAccent] = useState<EnglishAccent>(() => getGlobalAccent());
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [matchAgeOnly, setMatchAgeOnly] = useState<boolean>(false);

  const filteredPassages = useMemo(() => {
    return passages.filter((p) => {
      if (sourceFilter !== 'all' && p.sourceType !== sourceFilter) return false;
      if (matchAgeOnly && !p.ageGroups.includes(ageGroup)) return false;
      return true;
    });
  }, [passages, sourceFilter, matchAgeOnly, ageGroup]);

  const [selectedPassageId, setSelectedPassageId] = useState<string>(
    () => passages[0]?.id || ''
  );

  const activePassage = useMemo(() => {
    return (
      filteredPassages.find((p) => p.id === selectedPassageId) ||
      filteredPassages[0] ||
      passages[0]
    );
  }, [filteredPassages, passages, selectedPassageId]);

  const [selectedPartIdx, setSelectedPartIdx] = useState<number>(0);
  const activePart =
    activePassage?.parts[selectedPartIdx] || activePassage?.parts[0];

  // Audio playback states (strictly user-click triggered, never auto-played on mount/switch)
  const [isPlayingPassage, setIsPlayingPassage] = useState(false);
  const [playbackSlow, setPlaybackSlow] = useState(false);
  const [isPlayingTeacherVoice, setIsPlayingTeacherVoice] = useState(false);
  const [autoSpeakTeacher, setAutoSpeakTeacher] = useState(true);
  const [showYoutubePlayer, setShowYoutubePlayer] = useState(false);

  // Voice recording & speech recognition state
  const [status, setStatus] = useState<ReadingStatus>('idle');
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [micError, setMicError] = useState<string | null>(null);
  const [showManualFallback, setShowManualFallback] = useState(false);
  const [manualSpokenInput, setManualSpokenInput] = useState('');
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<ReadingPronunciationFeedback | null>(
    null
  );
  const [bestScoresByPart, setBestScoresByPart] = useState<
    Record<string, number>
  >({});

  // Mutable refs for safe cross-browser capture cleanup
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef<string>('');
  const latestTranscriptRef = useRef<string>('');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const recordedUrlRef = useRef<string | null>(null);

  const releaseRecordedAudioUrl = () => {
    if (recordedUrlRef.current) {
      try {
        URL.revokeObjectURL(recordedUrlRef.current);
      } catch {
        // Ignore
      }
      recordedUrlRef.current = null;
    }
    setRecordedAudioUrl(null);
  };

  const cleanupRecordingHandles = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore
      }
    }
    mediaRecorderRef.current = null;
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  // Stop any active audio or mic capture when switching passage/part or unmounting (zero auto-play!)
  useEffect(() => {
    stopSpeech();
    setIsPlayingPassage(false);
    setIsPlayingTeacherVoice(false);
    cleanupRecordingHandles();
    releaseRecordedAudioUrl();
    setStatus('idle');
    setRecordingSeconds(0);
    setLiveTranscript('');
    setMicError(null);
    setFeedback(null);
    finalTranscriptRef.current = '';
    latestTranscriptRef.current = '';
    return () => {
      stopSpeech();
      cleanupRecordingHandles();
      releaseRecordedAudioUrl();
    };
  }, [activePassage?.id, activePart?.id]);

  const handleAccentChange = (next: EnglishAccent) => {
    playSound('click');
    stopSpeech();
    setIsPlayingPassage(false);
    setIsPlayingTeacherVoice(false);
    setAccent(next);
    setGlobalAccent(next);
  };

  const handleSelectPassage = (passageId: string) => {
    playSound('click');
    setSelectedPassageId(passageId);
    setSelectedPartIdx(0);
    setShowYoutubePlayer(false);
  };

  const handlePlayPassageAudio = () => {
    if (!activePart) return;
    playSound('click');
    if (isPlayingPassage) {
      stopSpeech();
      setIsPlayingPassage(false);
      return;
    }
    setIsPlayingTeacherVoice(false);
    setIsPlayingPassage(true);
    void speakHumanPassage(activePart.text, {
      accent,
      rate: playbackSlow ? 0.84 : 0.98,
      onEnd: () => setIsPlayingPassage(false),
    });
  };

  const handlePlayTeacherVoice = (overrideScript?: string) => {
    const script =
      overrideScript ||
      feedback?.teacherFeedbackSpokenScript ||
      feedback?.teacherFeedbackText ||
      '';
    if (!script.trim()) return;
    if (isPlayingTeacherVoice && !overrideScript) {
      stopSpeech();
      setIsPlayingTeacherVoice(false);
      return;
    }
    setIsPlayingPassage(false);
    setIsPlayingTeacherVoice(true);
    speakTeacherFeedback(script, {
      accent,
      onEnd: () => setIsPlayingTeacherVoice(false),
    });
  };

  const handleWordInspectOrPronounce = (word: string) => {
    const clean = word.replace(/[.,!?;:"'()]/g, '').trim();
    if (!clean) return;
    playSound('click');
    setIsPlayingPassage(false);
    setIsPlayingTeacherVoice(false);
    speakWordWithAccent(clean, accent, false);
  };

  const submitEvaluation = async (
    transcriptText: string,
    audioBlob: Blob | null
  ) => {
    if (!activePart) return;
    setStatus('analyzing');
    setMicError(null);

    try {
      let audioBase64 = '';
      let audioMimeType = 'audio/webm';
      if (audioBlob && audioBlob.size > 0 && audioBlob.size <= 7 * 1024 * 1024) {
        audioMimeType = audioBlob.type || 'audio/webm';
        audioBase64 = await blobToBase64(audioBlob);
      }

      const trimmedTranscript = transcriptText.trim();
      if (!trimmedTranscript && !audioBase64) {
        setStatus('idle');
        setMicError(
          'No spoken words or audio were captured. Please tap Speak Now and read clearly into your microphone, or test using typed words below.'
        );
        return;
      }

      const res = await fetch('/api/ai/evaluate-reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetText: activePart.text,
          transcript: trimmedTranscript,
          audioBase64,
          audioMimeType,
          accent,
          ageGroup,
          studentName,
          partTitle: activePart.title,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data?.error || 'Could not evaluate your reading right now.'
        );
      }

      const result = data as ReadingPronunciationFeedback;
      setFeedback(result);
      setStatus('reviewed');

      const prevBest = bestScoresByPart[activePart.id];
      const isFirstPass = prevBest === undefined;
      const improved = !isFirstPass && result.overallScore > prevBest;
      if (isFirstPass || improved) {
        setBestScoresByPart((prev) => ({
          ...prev,
          [activePart.id]: result.overallScore,
        }));
      }

      if (isFirstPass) {
        playSound('success');
        onCompletedStep(25);
      } else if (improved) {
        playSound('correct');
        onCompletedStep(10);
      } else {
        playSound('click');
      }

      if (autoSpeakTeacher && (result.teacherFeedbackSpokenScript || result.teacherFeedbackText)) {
        handlePlayTeacherVoice(
          result.teacherFeedbackSpokenScript || result.teacherFeedbackText
        );
      }
    } catch (err: any) {
      setStatus('idle');
      setMicError(
        err?.message ||
          'Something went wrong while checking your speech. Please try again.'
      );
    }
  };

  const handleStartSpeakNow = async () => {
    if (!activePart) return;
    playSound('click');
    stopSpeech();
    setIsPlayingPassage(false);
    setIsPlayingTeacherVoice(false);
    cleanupRecordingHandles();
    releaseRecordedAudioUrl();

    setFeedback(null);
    setMicError(null);
    setLiveTranscript('');
    setManualSpokenInput('');
    setRecordingSeconds(0);
    finalTranscriptRef.current = '';
    latestTranscriptRef.current = '';
    audioChunksRef.current = [];

    const SpeechRec = getSpeechRecognitionConstructor();
    const canGetMic =
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia);

    if (!canGetMic && !SpeechRec) {
      setShowManualFallback(true);
      setMicError(
        'Microphone recording and browser speech recognition are unavailable in this browser. You can use the typed reading check below or switch to Chrome/Edge.'
      );
      return;
    }

    let startedAnything = false;

    if (canGetMic) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;

        if (typeof MediaRecorder !== 'undefined') {
          const candidates = [
            'audio/webm;codecs=opus',
            'audio/webm',
            'audio/mp4',
            'audio/ogg',
          ];
          const chosenMime = candidates.find(
            (m) =>
              typeof MediaRecorder.isTypeSupported === 'function' &&
              MediaRecorder.isTypeSupported(m)
          );
          const recorder = chosenMime
            ? new MediaRecorder(stream, { mimeType: chosenMime })
            : new MediaRecorder(stream);

          recorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) {
              audioChunksRef.current.push(ev.data);
            }
          };
          recorder.start(250);
          mediaRecorderRef.current = recorder;
        }
        startedAnything = true;
      } catch (err: any) {
        const name = err?.name || '';
        const deniedMsg =
          name === 'NotAllowedError' || name === 'PermissionDeniedError'
            ? 'Microphone permission was denied. Allow mic access in your browser bar and press Retry Mic, or test using typed words below.'
            : 'No active microphone was detected on this device. Plug in a mic and press Retry Mic, or test using typed words below.';
        if (!SpeechRec) {
          setShowManualFallback(true);
          setMicError(deniedMsg);
          return;
        }
        setMicError(deniedMsg);
      }
    }

    if (SpeechRec) {
      try {
        const recognition = new SpeechRec();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = accent === 'UK' ? 'en-GB' : 'en-US';

        recognition.onresult = (event: any) => {
          let interim = '';
          let finals = finalTranscriptRef.current;
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const piece = String(event.results[i][0]?.transcript || '');
            if (event.results[i].isFinal) {
              finals = `${finals} ${piece}`.trim();
            } else {
              interim = `${interim} ${piece}`.trim();
            }
          }
          finalTranscriptRef.current = finals;
          const combined = `${finals} ${interim}`.trim();
          latestTranscriptRef.current = combined;
          setLiveTranscript(combined);
        };

        recognition.onerror = (ev: any) => {
          if (ev?.error === 'not-allowed' || ev?.error === 'service-not-allowed') {
            setMicError(
              'Microphone permission is needed for live speech recognition. Check browser permissions or use typed check below.'
            );
            setShowManualFallback(true);
          }
        };

        recognition.start();
        recognitionRef.current = recognition;
        startedAnything = true;
      } catch {
        // Audio recorder alone still works via Gemini multimodal audio
      }
    }

    if (!startedAnything) {
      setShowManualFallback(true);
      setMicError(
        'Could not start microphone capture. Try Retry Mic or test with typed spoken words below.'
      );
      return;
    }

    setStatus('recording');
    timerRef.current = setInterval(() => {
      setRecordingSeconds((sec) => sec + 1);
    }, 1000);
  };

  const handleStopAndEvaluate = async () => {
    playSound('click');
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setStatus('analyzing');

    // Stop speech recognition and wait briefly for final words to flush
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      await new Promise((r) => setTimeout(r, 280));
      recognitionRef.current = null;
    }

    let recordedBlob: Blob | null = null;
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      recordedBlob = await new Promise<Blob | null>((resolve) => {
        const finish = () => {
          const mime = recorder.mimeType || 'audio/webm';
          if (audioChunksRef.current.length > 0) {
            resolve(new Blob(audioChunksRef.current, { type: mime }));
          } else {
            resolve(null);
          }
        };
        recorder.onstop = finish;
        try {
          recorder.stop();
        } catch {
          finish();
        }
      });
    } else if (audioChunksRef.current.length > 0) {
      recordedBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
    }

    mediaRecorderRef.current = null;
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (recordedBlob && recordedBlob.size > 0) {
      releaseRecordedAudioUrl();
      const url = URL.createObjectURL(recordedBlob);
      recordedUrlRef.current = url;
      setRecordedAudioUrl(url);
    }

    const finalText = (
      latestTranscriptRef.current ||
      finalTranscriptRef.current ||
      liveTranscript
    ).trim();

    await submitEvaluation(finalText, recordedBlob);
  };

  const handleRetakePart = () => {
    playSound('click');
    stopSpeech();
    setIsPlayingPassage(false);
    setIsPlayingTeacherVoice(false);
    cleanupRecordingHandles();
    releaseRecordedAudioUrl();
    setFeedback(null);
    setStatus('idle');
    setRecordingSeconds(0);
    setLiveTranscript('');
    setMicError(null);
    finalTranscriptRef.current = '';
    latestTranscriptRef.current = '';
  };

  const handleManualCheckSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualSpokenInput.trim()) return;
    playSound('click');
    stopSpeech();
    setIsPlayingPassage(false);
    setIsPlayingTeacherVoice(false);
    await submitEvaluation(manualSpokenInput.trim(), null);
  };

  const youtubeVideoId = extractYoutubeVideoId(activePassage?.youtubeUrl);

  const ratingBadgeClasses =
    feedback?.ratingBadge === 'Great Job'
      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
      : feedback?.ratingBadge === 'Good'
      ? 'bg-amber-100 text-amber-800 border-amber-300'
      : 'bg-rose-100 text-rose-800 border-rose-300';

  if (!activePassage || !activePart) {
    return (
      <div className="bg-[#FFFDF8] rounded-[24px] p-8 border border-[#DCE6CE] text-center space-y-3">
        <p className="text-sm font-bold text-[#243028]">
          No reading passages match this filter right now.
        </p>
        <button
          type="button"
          onClick={() => {
            setSourceFilter('all');
            setMatchAgeOnly(false);
          }}
          className="px-4 py-2 rounded-xl bg-[#3B9B54] text-white text-xs font-bold cursor-pointer"
        >
          Show All Passages
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="bg-[#FFFDF8] rounded-[24px] p-5 border border-[#DCE6CE] shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2F7D44]">
              <Mic className="w-3.5 h-3.5" />
              Reading Hub · Read Aloud &amp; AI Speaking Coach
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#243028] font-display tracking-tight">
              Read curated stories, tap Speak Now, and get instant coach feedback
            </h1>
            <p className="text-xs text-[#556556]">
              Explore passages from Unite for Literacy, Storyberries, The Fable Cottage, StoryBots, and BBC Learning English. Tap Listen when ready — audio never auto-plays.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* US / UK Accent Switcher */}
            <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DCE6CE]">
              {(['US', 'UK'] as EnglishAccent[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAccentChange(opt)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    accent === opt
                      ? 'bg-[#3B9B54] text-white shadow-xs'
                      : 'text-[#556556] hover:text-[#243028]'
                  }`}
                >
                  {opt === 'US' ? 'US Accent' : 'UK Accent'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                playSound('click');
                setMatchAgeOnly((prev) => !prev);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                matchAgeOnly
                  ? 'bg-[#E1F5E8] border-[#9CD5AF] text-[#225C32]'
                  : 'bg-[#F2F6EC] border-[#DCE6CE] text-[#4C5C4E] hover:text-[#243028]'
              }`}
            >
              {matchAgeOnly
                ? `Matched: ${formatAgeGroupLabel(ageGroup)}`
                : `All Ages (${formatAgeGroupLabel(ageGroup)} included)`}
            </button>
          </div>
        </div>

        {/* Source Filter Row */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#E8EFE0]">
          {(
            [
              { id: 'all', label: `All Sources (${passages.length})` },
              { id: 'unite-literacy', label: 'Unite for Literacy' },
              { id: 'storyberries', label: 'Storyberries' },
              { id: 'youtube-story', label: 'YouTube Stories' },
              { id: 'bbc-english', label: 'BBC Learning English' },
            ] as { id: SourceFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playSound('click');
                setSourceFilter(tab.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                sourceFilter === tab.id
                  ? 'bg-[#243028] text-white'
                  : 'bg-[#F3F7EE] text-[#4E5E4F] hover:bg-[#E4EFE0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Curated External Reading Resources Strip (Safe Outside-Iframe Fallback Cards) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {sources.map((src) => {
          const isActiveSource = sourceFilter === src.sourceType;
          return (
            <div
              key={src.id}
              className={`bg-[#FFFDF8] rounded-2xl p-3.5 border transition-colors flex flex-col justify-between gap-2.5 ${
                isActiveSource
                  ? 'border-[#3B9B54] ring-1 ring-[#3B9B54]/20'
                  : 'border-[#DCE6CE]'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#243028] truncate">
                    {src.name}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-[#E8F4E5] text-[#286839] text-[10px] font-bold shrink-0">
                    {src.cefrLabel}
                  </span>
                </div>
                <p className="text-[11px] text-[#566658] leading-snug">
                  {src.tagline}
                </p>
                <p className="text-[10px] text-[#788778] leading-snug">
                  {src.embedNote}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#EDF3E6]">
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setSourceFilter((prev) =>
                      prev === src.sourceType ? 'all' : src.sourceType
                    );
                  }}
                  className="text-[11px] font-bold text-[#2E7D44] hover:underline cursor-pointer"
                >
                  {isActiveSource ? 'Show All' : 'Filter Stories'}
                </button>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#243028] hover:text-[#3B9B54]"
                >
                  <span>Open Site</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Sidebar: Reading Passage Picker */}
        <aside className="lg:col-span-4 space-y-2.5">
          <div className="bg-[#FFFDF8] rounded-[22px] p-4 border border-[#DCE6CE] space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#243028] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#3B9B54]" />
                <span>Illustrated Passages ({filteredPassages.length})</span>
              </h2>
            </div>

            {filteredPassages.length === 0 ? (
              <div className="p-4 rounded-xl bg-[#F3F7EE] text-xs text-[#556556] space-y-2">
                <p>No passages match both filters.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSourceFilter('all');
                    setMatchAgeOnly(false);
                  }}
                  className="text-xs font-bold text-[#2F7D44] underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredPassages.map((p) => {
                  const selected = p.id === activePassage.id;
                  const completedParts = p.parts.filter(
                    (pt) => bestScoresByPart[pt.id] !== undefined
                  ).length;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPassage(p.id)}
                      className={`w-full text-left p-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                        selected
                          ? 'bg-[#EAF6E5] border-[#3B9B54] shadow-xs'
                          : 'bg-white border-[#E5ECE0] hover:border-[#B6CFAF]'
                      }`}
                    >
                      {p.coverImage ? (
                        <img
                          src={p.coverImage}
                          alt={p.title}
                          className="w-14 h-14 rounded-xl object-cover border border-[#DCE6CE] shrink-0"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-xl bg-[#DCF1FF] flex items-center justify-center shrink-0">
                          <BookOpen className="w-5 h-5 text-[#2B6CB0]" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-[#2F7D44] truncate">
                            {p.sourceName}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-white border border-[#DCE6CE] text-[10px] font-bold text-[#3D4B3E] shrink-0">
                            {p.cefrBand}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-[#243028] leading-snug line-clamp-2">
                          {p.title}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-[#617162]">
                          <span>{p.parts.length} parts</span>
                          <span aria-hidden="true">·</span>
                          <span>{p.readingTime}</span>
                          {completedParts > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-bold text-[#2F7D44]">
                                {completedParts}/{p.parts.length} checked
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        {/* Right Main Reader, Speak Now & Feedback Studio */}
        <section className="lg:col-span-8 space-y-4">
          <div className="bg-[#FFFDF8] rounded-[26px] p-5 sm:p-6 border border-[#DCE6CE] shadow-xs space-y-5">
            {/* Passage Title + External Resource / Video Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#E4F4E0] text-[#236333] font-bold">
                    {activePassage.sourceName}
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-[#F2F6EC] text-[#4C5C4E] font-semibold">
                    CEFR {activePassage.cefrBand}
                  </span>
                  <span className="text-[#6B7A69]">
                    {activePassage.theme} · {activePassage.readingTime}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-[#243028] font-display">
                  {activePassage.title}
                </h2>
                <p className="text-xs text-[#556556]">{activePassage.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {youtubeVideoId && (
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setShowYoutubePlayer((prev) => !prev);
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                      showYoutubePlayer
                        ? 'bg-[#243028] text-white border-[#243028]'
                        : 'bg-[#FFF3E6] text-[#9A4211] border-[#F4CFA6] hover:bg-[#FFE8CE]'
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>
                      {showYoutubePlayer ? 'Hide Video' : 'Watch Story Video'}
                    </span>
                  </button>
                )}
                <a
                  href={activePassage.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] border border-[#D4E0C5] text-xs font-bold text-[#243028] flex items-center gap-1.5"
                >
                  <span>Open Original</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Optional User-Clicked YouTube Video Embed (Zero Autoplay) */}
            {showYoutubePlayer && youtubeVideoId && (
              <div className="rounded-2xl overflow-hidden border border-[#DCE6CE] bg-[#161D18]">
                <div className="aspect-video w-full">
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeVideoId}?rel=0`}
                    title={activePassage.title}
                    className="w-full h-full"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="px-4 py-2 bg-[#F2F6EC] flex items-center justify-between text-[11px] text-[#4C5C4E]">
                  <span>
                    Video preview pauses cleanly while you read aloud below.
                  </span>
                  <a
                    href={activePassage.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#2F7D44] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}

            {/* Part Selector Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {activePassage.parts.map((pt, idx) => {
                const isSelected = idx === selectedPartIdx;
                const best = bestScoresByPart[pt.id];
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setSelectedPartIdx(idx);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-[#3B9B54] text-white border-[#3B9B54] shadow-xs'
                        : 'bg-[#F3F7EE] text-[#354437] border-[#DCE6CE] hover:bg-[#E7F1E2]'
                    }`}
                  >
                    <span>Part {pt.partNumber}</span>
                    {best !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {best}%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Scene Visual Card + Reading Text + Click-to-Play Audio */}
            <div className="rounded-2xl border border-[#DCE6CE] overflow-hidden bg-white">
              <div
                className={`p-4 sm:p-5 bg-gradient-to-r ${
                  activePart.sceneGradient || 'from-[#E4F4E0] via-[#FBFDF7] to-[#E1EFFD]'
                } border-b border-[#E5ECE0] flex flex-col sm:flex-row sm:items-center gap-4`}
              >
                {activePart.imageUrl && (
                  <img
                    src={activePart.imageUrl}
                    alt={activePart.title}
                    className="w-full sm:w-28 h-32 sm:h-24 rounded-xl object-cover border border-white/80 shadow-xs shrink-0"
                  />
                )}
                <div className="space-y-1 flex-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2E7D44]">
                    {activePart.title}
                  </div>
                  <p className="text-xs text-[#425244] font-medium">
                    {activePart.sceneCaption}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Click-Only Listen Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePlayPassageAudio}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                        isPlayingPassage
                          ? 'bg-rose-600 hover:bg-rose-700 text-white'
                          : 'bg-[#3B9B54] hover:bg-[#318547] text-white shadow-xs'
                      }`}
                    >
                      {isPlayingPassage ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          <span>Stop Audio</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4" />
                          <span>Listen to Part {activePart.partNumber}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setPlaybackSlow((prev) => !prev);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        playbackSlow
                          ? 'bg-amber-50 border-amber-300 text-amber-800'
                          : 'bg-[#F3F7EE] border-[#DCE6CE] text-[#4C5C4E]'
                      }`}
                    >
                      Speed: {playbackSlow ? 'Slow (0.84x)' : 'Normal (1.0x)'}
                    </button>
                  </div>

                  <span className="text-[11px] font-medium text-[#6B7A69]">
                    Tap any highlighted vocabulary card below to inspect IPA
                  </span>
                </div>

                {/* Passage Paragraph */}
                <p className="text-lg sm:text-xl leading-relaxed font-medium text-[#223026] bg-[#FCFDF9] p-4 sm:p-5 rounded-2xl border border-[#E9EFE3]">
                  {activePart.text}
                </p>

                {/* Key Vocabulary Chips */}
                {activePart.keyVocabulary.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#5A6B5C]">
                      Key Vocabulary in {activePart.title}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activePart.keyVocabulary.map((vocab, vocabIdx) => {
                        const synced = vocabItemToSyncedWord(
                          vocab,
                          activePassage.theme,
                          vocabIdx
                        );
                        const isSaved = savedWordsList.includes(
                          vocab.word.toLowerCase()
                        );
                        return (
                          <div
                            key={vocab.word}
                            className="inline-flex items-center rounded-xl border border-[#DCE6CE] bg-[#F7FAF3] overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                playSound('click');
                                onOpenWord(synced);
                              }}
                              className="px-3 py-1.5 text-xs font-bold text-[#243028] hover:bg-[#EAF4E6] flex items-center gap-1.5 cursor-pointer"
                            >
                              <span>{vocab.word}</span>
                              {vocab.ipa && (
                                <span className="text-[11px] font-normal text-[#617162]">
                                  {vocab.ipa}
                                </span>
                              )}
                              {vocab.meaningId && (
                                <span className="text-[11px] font-medium text-[#2F7D44]">
                                  · {vocab.meaningId}
                                </span>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                playSound('click');
                                onAddToWordBank(synced);
                              }}
                              title={
                                isSaved ? 'Saved in Word Cards' : 'Save to Word Cards'
                              }
                              className={`px-2 py-1.5 border-l border-[#DCE6CE] text-xs cursor-pointer ${
                                isSaved
                                  ? 'text-[#3B9B54] bg-[#E8F6E6]'
                                  : 'text-[#60705E] hover:bg-[#EAF4E6]'
                              }`}
                            >
                              {isSaved ? (
                                <BookmarkCheck className="w-3.5 h-3.5" />
                              ) : (
                                <BookmarkPlus className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* SPEAK NOW CAPTURE & AI CHECK PANEL */}
            <div className="rounded-2xl border border-[#CFE0C5] bg-[#F6FAF1] p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#243028]">
                      Your Turn to Read Aloud
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        status === 'recording'
                          ? 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse'
                          : status === 'analyzing'
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : status === 'reviewed'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-white text-[#4C5C4E] border-[#DCE6CE]'
                      }`}
                    >
                      {status === 'recording'
                        ? `Listening / Recording... (${recordingSeconds}s)`
                        : status === 'analyzing'
                        ? 'Analyzing pronunciation...'
                        : status === 'reviewed'
                        ? 'Teacher Review Ready'
                        : 'Ready · Press Speak Now'}
                    </span>
                  </div>
                  <p className="text-xs text-[#556556]">
                    Read {activePart.title} aloud clearly. Missed or mispronounced words will highlight in red with coach guidance.
                  </p>
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#3C4B3E] cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={autoSpeakTeacher}
                    onChange={(e) => setAutoSpeakTeacher(e.target.checked)}
                    className="rounded accent-[#3B9B54]"
                  />
                  <span>Speak teacher feedback after check</span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                {status !== 'recording' ? (
                  <button
                    type="button"
                    disabled={status === 'analyzing'}
                    onClick={() => void handleStartSpeakNow()}
                    className="px-5 py-3 rounded-2xl bg-[#3B9B54] hover:bg-[#318547] disabled:opacity-60 text-white text-sm font-bold shadow-xs flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    {status === 'analyzing' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Checking Reading &amp; Pronunciation...</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4" />
                        <span>
                          {status === 'reviewed'
                            ? 'Speak Now (New Attempt)'
                            : 'Speak Now'}
                        </span>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleStopAndEvaluate()}
                    className="px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-xs flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <Square className="w-4 h-4 fill-current" />
                    <span>Stop &amp; Check My Reading ({recordingSeconds}s)</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setShowManualFallback((prev) => !prev);
                  }}
                  className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#EFF5E8] border border-[#D4E0C5] text-xs font-bold text-[#3C4B3E] flex items-center gap-1.5 cursor-pointer"
                >
                  <Keyboard className="w-3.5 h-3.5 text-[#3B9B54]" />
                  <span>
                    {showManualFallback
                      ? 'Hide Typed Practice'
                      : 'Type Spoken Words (No-Mic)'}
                  </span>
                </button>
              </div>

              {/* Live Speech Recognition Stream */}
              {(status === 'recording' || liveTranscript) && (
                <div className="rounded-xl bg-white border border-[#DCE6CE] p-3.5 space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#2F7D44]">
                    Live Voice Transcript
                  </div>
                  <p className="text-sm text-[#243028] min-h-[1.5rem]">
                    {liveTranscript || (
                      <span className="text-[#788778] italic">
                        Listening for your voice... keep reading smoothly!
                      </span>
                    )}
                  </p>
                </div>
              )}

              {/* Graceful Mic / Recognition Error & Retry Panel */}
              {micError && (
                <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-xs text-amber-900">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{micError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleStartSpeakNow()}
                    className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retry Mic</span>
                  </button>
                </div>
              )}

              {/* Optional No-Mic Typed Fallback Practice */}
              {showManualFallback && (
                <form
                  onSubmit={(e) => void handleManualCheckSubmit(e)}
                  className="rounded-xl bg-white border border-[#DCE6CE] p-3.5 space-y-2.5"
                >
                  <label className="block text-xs font-bold text-[#243028]">
                    Type or paste what you spoke aloud to test AI word-by-word checking:
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={manualSpokenInput}
                      onChange={(e) => setManualSpokenInput(e.target.value)}
                      placeholder="Type the sentences as you read them..."
                      className="flex-1 px-3 py-2 rounded-xl border border-[#DCE6CE] text-sm text-[#243028] focus:outline-none focus:border-[#3B9B54]"
                    />
                    <button
                      type="submit"
                      disabled={status === 'analyzing' || !manualSpokenInput.trim()}
                      className="px-4 py-2 rounded-xl bg-[#243028] hover:bg-[#19231C] disabled:opacity-50 text-white text-xs font-bold whitespace-nowrap cursor-pointer"
                    >
                      Check Reading
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* AI PRONUNCIATION & ACCURACY FEEDBACK VIEW */}
            {status === 'reviewed' && feedback && (
              <div className="space-y-4 pt-2 border-t border-[#E4ECDA]">
                {/* Metrics Header */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#DCE6CE] p-3.5">
                    <div className="text-[11px] font-bold text-[#60705E]">
                      Overall Score
                    </div>
                    <div className="text-2xl font-bold text-[#243028] font-mono mt-0.5">
                      {feedback.overallScore}%
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#DCE6CE] p-3.5">
                    <div className="text-[11px] font-bold text-[#60705E]">
                      Reading Accuracy
                    </div>
                    <div className="text-2xl font-bold text-[#2F7D44] font-mono mt-0.5">
                      {feedback.readingAccuracy}%
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#DCE6CE] p-3.5">
                    <div className="text-[11px] font-bold text-[#60705E]">
                      Pronunciation
                    </div>
                    <div className="text-2xl font-bold text-[#243028] font-mono mt-0.5">
                      {feedback.pronunciationAccuracy}%
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#DCE6CE] p-3.5 flex flex-col justify-between">
                    <div className="text-[11px] font-bold text-[#60705E]">
                      Rating
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 self-start px-2.5 py-1 rounded-xl text-xs font-bold border mt-1 ${ratingBadgeClasses}`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      {feedback.ratingBadge}
                    </span>
                  </div>
                </div>

                {/* Learner Recording Playback (if mic captured audio) */}
                {recordedAudioUrl && (
                  <div className="rounded-2xl bg-[#F3F7EE] border border-[#DCE6CE] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#243028]">
                      <Headphones className="w-4 h-4 text-[#3B9B54]" />
                      <span>Hear Your Recording</span>
                    </div>
                    <audio
                      controls
                      src={recordedAudioUrl}
                      className="h-9 w-full sm:w-72"
                    />
                  </div>
                )}

                {/* Visual Word-by-Word Error Breakdown (Red Highlights!) */}
                <div className="rounded-2xl bg-white border border-[#DCE6CE] p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#243028]">
                      Word-by-Word Check (Tap any red word to hear it clearly)
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                        Accurate
                      </span>
                      <span className="inline-flex items-center gap-1 text-red-700">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                        Missed / Pronunciation
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 leading-relaxed">
                    {feedback.wordAnalysis.map((item, idx) => {
                      const isAccurate = item.status === 'accurate';
                      const isMissed = item.status === 'missed';
                      return (
                        <button
                          key={`${item.word}-${idx}`}
                          type="button"
                          onClick={() => handleWordInspectOrPronounce(item.word)}
                          title={
                            isAccurate
                              ? 'Accurate — tap to hear pronunciation'
                              : item.tip ||
                                (isMissed
                                  ? 'Missed word — tap to hear pronunciation'
                                  : 'Check pronunciation — tap to listen')
                          }
                          className={`px-2.5 py-1 rounded-xl border text-sm font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-1.5 ${
                            isAccurate
                              ? 'bg-emerald-50/70 text-[#1F3A26] border-emerald-200'
                              : isMissed
                              ? 'bg-red-50 text-red-700 border-red-300 ring-1 ring-red-200'
                              : 'bg-red-50 text-red-700 border-red-400 underline decoration-wavy decoration-red-500 ring-1 ring-red-200'
                          }`}
                        >
                          <span>{item.word}</span>
                          {!isAccurate && (
                            <span className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px] font-bold uppercase tracking-wide no-underline">
                              {isMissed ? 'Missed' : 'Check'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {feedback.transcript && (
                    <div className="text-xs text-[#556556] pt-2 border-t border-[#EDF3E6]">
                      <span className="font-bold text-[#243028]">
                        What we heard:{' '}
                      </span>
                      "{feedback.transcript}"
                    </div>
                  )}
                </div>

                {/* Pro Speaking & Conversation Teacher Feedback Card */}
                <div className="rounded-2xl bg-[#F4FAF0] border border-[#BFE0B6] p-4 sm:p-5 space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-xl bg-[#3B9B54] text-white flex items-center justify-center shrink-0">
                        <MessageSquareHeart className="w-4 h-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-[#243028]">
                          Speaking &amp; Conversation Teacher Feedback
                        </h3>
                        <p className="text-[11px] text-[#556556]">
                          {feedback.isLiveAI
                            ? 'Live AI Pronunciation Coach'
                            : 'Instant Alignment Coach'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePlayTeacherVoice()}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer ${
                        isPlayingTeacherVoice
                          ? 'bg-rose-600 hover:bg-rose-700 text-white'
                          : 'bg-[#243028] hover:bg-[#18211B] text-white'
                      }`}
                    >
                      {isPlayingTeacherVoice ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          <span>Stop Teacher Voice</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Play / Replay Teacher Voice</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-sm text-[#223026] leading-relaxed font-medium">
                    {feedback.teacherFeedbackText}
                  </p>

                  {feedback.pronunciationIssues.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-red-700">
                        Words to Polish
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {feedback.pronunciationIssues.map((issue, i) => (
                          <button
                            key={`${issue.word}-${i}`}
                            type="button"
                            onClick={() => handleWordInspectOrPronounce(issue.word)}
                            className="text-left p-2.5 rounded-xl bg-white border border-red-200 hover:border-red-400 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-red-700">
                                {issue.word}
                                {issue.spokenAs
                                  ? ` (heard "${issue.spokenAs}")`
                                  : ''}
                              </span>
                              <Volume2 className="w-3.5 h-3.5 text-red-600 shrink-0" />
                            </div>
                            <p className="text-[11px] text-[#4C5C4E] mt-0.5 leading-snug">
                              {issue.tip}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {feedback.naturalConversationTip && (
                    <div className="rounded-xl bg-white/90 border border-[#D4E6CD] p-3 flex items-start gap-2 text-xs text-[#2C4532]">
                      <Sparkles className="w-4 h-4 text-[#3B9B54] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Conversation Tip: </span>
                        {feedback.naturalConversationTip}
                      </div>
                    </div>
                  )}
                </div>

                {/* "Do you want to retake?" Loop Banner */}
                <div className="rounded-2xl bg-[#FFFDF8] border-2 border-[#3B9B54]/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#3B9B54] shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-[#243028]">
                        Do you want to retake?
                      </div>
                      <p className="text-xs text-[#556556]">
                        Practice those red words once more and beat your {feedback.overallScore}% score!
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleRetakePart}
                      className="px-4 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Retake Part</span>
                    </button>

                    {selectedPartIdx < activePassage.parts.length - 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          playSound('click');
                          setSelectedPartIdx((idx) => idx + 1);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] border border-[#D4E0C5] text-[#243028] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Next Part</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
