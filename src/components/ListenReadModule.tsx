import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  AgeGroup,
  CaptionCue,
  CefrBand,
  DifficultyTier,
  Lesson,
  StoryComprehensionQuestion,
  SyncedWord,
  ContinuationAudioStep,
  EnglishAccent,
  LearnerTrack,
  VideoLesson,
  ExternalBookItem,
  WordBankEntry,
} from '../types';
import { CURATED_CEFR_YOUTUBE_CHANNELS } from '../mockData';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import {
  playSound,
  speakWordWithAccent,
  speakHumanPassage,
  pauseHumanAudio,
  resumeHumanAudio,
  stopSpeech,
  speakFeedbackSound,
  getGlobalAccent,
  setGlobalAccent,
} from '../utils/audio';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Video,
  Globe,
  ExternalLink,
  Plus,
  Check,
  HelpCircle,
  Sparkles,
  BookMarked,
  Clock,
  Link2,
  Search,
  RefreshCw,
} from 'lucide-react';

interface ListenReadModuleProps {
  lesson: Lesson;
  allLessons?: Lesson[];
  videos?: VideoLesson[];
  externalBooks?: ExternalBookItem[];
  studentName?: string;
  studentTrack?: LearnerTrack;
  ageGroup?: AgeGroup;
  difficultyTier?: DifficultyTier;
  focusTags?: string[];
  onSelectLesson?: (lesson: Lesson) => void;
  onOpenWord: (word: SyncedWord) => void;
  onAddToWordBank: (word: SyncedWord | WordBankEntry) => void;
  onAddCustomVideo?: (video: VideoLesson) => void;
  onCompletedStep: (points: number) => void;
  savedWordsList: string[];
}

type MediaFormatTab = 'storybooks' | 'web-books' | 'video-studio';

function toYoutubeEmbedUrl(rawUrl: string): string | null {
  try {
    const trimmed = rawUrl.trim();
    if (trimmed.includes('youtube.com/embed/')) {
      return trimmed;
    }
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
    if (url.hostname.includes('youtube.com')) {
      const v = url.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}?rel=0`;
      if (url.pathname.startsWith('/shorts/')) {
        const id = url.pathname.split('/')[2];
        return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

function isDirectVideoFile(url: string): boolean {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url.trim());
}

function getTargetWordMeta(lesson: Lesson, wordText: string): SyncedWord {
  const clean = wordText.toLowerCase().replace(/[.,!?;:]/g, '');
  const found = lesson.syncedWords.find(
    (w) => w.text.toLowerCase().replace(/[.,!?;:]/g, '') === clean
  );
  if (found) return found;
  return {
    id: Date.now() + Math.floor(Math.random() * 1000),
    text: clean,
    time: 0,
    end: 0,
    theme: lesson.theme,
    meaning: `Target vocabulary word from "${lesson.title}".`,
    example: `I spotted the word "${clean}" in my reading today.`,
  };
}

function scoreMediaMatch(
  itemAgeGroups: AgeGroup[] | undefined,
  itemTrack: LearnerTrack | 'all' | undefined,
  ageGroup: AgeGroup | undefined,
  studentTrack: LearnerTrack
): number {
  const ageExact = Boolean(ageGroup && itemAgeGroups?.includes(ageGroup));
  if (ageExact && itemTrack === studentTrack) return 0;
  if (ageExact) return 1;
  if (itemTrack === studentTrack) return 2;
  if (!itemTrack || itemTrack === 'all') return 3;
  return 4;
}

function mapCharToWordIndex(words: SyncedWord[], charIdx: number): number {
  let cursor = 0;
  for (let i = 0; i < words.length; i++) {
    const len = words[i].text.length;
    if (charIdx <= cursor + len) return i;
    cursor += len + 1;
  }
  return Math.max(0, words.length - 1);
}

function mapCharToStringTokenIndex(tokens: string[], charIdx: number): number {
  let cursor = 0;
  for (let i = 0; i < tokens.length; i++) {
    const len = tokens[i].length;
    if (charIdx <= cursor + len) return i;
    cursor += len + 1;
  }
  return Math.max(0, tokens.length - 1);
}

function capitalizeFirst(text: string): string {
  const t = text.trim();
  if (!t) return '';
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function toMultipleChoiceQuestion(
  q: StoryComprehensionQuestion,
  video: VideoLesson
): StoryComprehensionQuestion {
  if (q.type === 'choice' && q.options && q.options.length >= 2) {
    return {
      ...q,
      explanation:
        q.explanation || q.hint || `Correct answer: ${q.correctAnswer}.`,
    };
  }
  const cleanAns = capitalizeFirst(q.correctAnswer);
  const vocabWords = video.keyVocab.map((kv) => kv.word).filter(Boolean);
  const pool = [
    cleanAns,
    vocabWords[0]
      ? `Focusing mainly on "${vocabWords[0]}" and a sudden storm`
      : 'Ignoring the main character’s feelings',
    'Traveling to an empty desert island alone',
    'Forgetting the main lesson of the story',
  ];
  const uniqueOpts: string[] = [];
  for (const item of pool) {
    if (!uniqueOpts.some((u) => u.toLowerCase() === item.toLowerCase())) {
      uniqueOpts.push(item);
    }
  }
  while (uniqueOpts.length < 4) {
    uniqueOpts.push(`Option ${uniqueOpts.length + 1}`);
  }
  // Deterministically rotate based on prompt length so correct answer isn't always option A
  const shift = q.prompt.length % uniqueOpts.length;
  const rotated = [...uniqueOpts.slice(shift), ...uniqueOpts.slice(0, shift)];
  return {
    ...q,
    type: 'choice',
    options: rotated.slice(0, 4),
    correctAnswer: cleanAns,
    explanation: q.explanation || q.hint || `Key idea: ${cleanAns}.`,
  };
}

export const ListenReadModule: React.FC<ListenReadModuleProps> = ({
  lesson,
  allLessons = [],
  videos = [],
  externalBooks = [],
  studentName = 'Learner',
  studentTrack = 'retrieval-writer',
  ageGroup = '11-13',
  difficultyTier,
  focusTags = [],
  onSelectLesson,
  onOpenWord,
  onAddToWordBank,
  onAddCustomVideo,
  onCompletedStep,
  savedWordsList,
}) => {
  const [mediaFormat, setMediaFormat] = useState<MediaFormatTab>('storybooks');
  const [storyAccent, setStoryAccent] = useState<EnglishAccent>(getGlobalAccent());
  const [showRecommendedOnly, setShowRecommendedOnly] = useState<boolean>(true);
  const [cefrFilter, setCefrFilter] = useState<'all' | CefrBand>('all');

  // ---------------- TAB 1: ILLUSTRATED STORYBOOKS STATE ----------------
  const [storyViewMode, setStoryViewMode] = useState<'per-part' | 'full-story'>('per-part');
  const [pageIndex, setPageIndex] = useState(0);
  const [activeSpokenPageIdx, setActiveSpokenPageIdx] = useState<number>(0);
  const [activeWordIdx, setActiveWordIdx] = useState<number | null>(null);
  const [storyPartProgress, setStoryPartProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPausedStory, setIsPausedStory] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [storybookActivity, setStorybookActivity] = useState<
    'read' | 'scene-recall' | 'continuation' | 'quiz'
  >('read');

  // End-of-book Scene Recall & Spell Check
  const [recallIndex, setRecallIndex] = useState(0);
  const [recallInput, setRecallInput] = useState('');
  const [recallStatus, setRecallStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [recallHint, setRecallHint] = useState(false);

  // Progressive Continuation Spelling State
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [continuationInput, setContinuationInput] = useState('');
  const [continuationStatus, setContinuationStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [hintRevealed, setHintRevealed] = useState(false);
  const [spellingFlowCompleted, setSpellingFlowCompleted] = useState(false);

  // Comprehension Quiz & Below-Player Story Comprehension
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [compInputs, setCompInputs] = useState<Record<string, string>>({});
  const [compStatus, setCompStatus] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [compHints, setCompHints] = useState<Record<string, boolean>>({});
  const [compRewarded, setCompRewarded] = useState<Record<string, boolean>>({});

  // ---------------- TAB 3: VIDEO STUDIO & CEFR CHANNELS STATE ----------------
  const [channelFilter, setChannelFilter] = useState<string>('all');
  const [videoSearchQuery, setVideoSearchQuery] = useState<string>('');
  const [liveSyncedVideos, setLiveSyncedVideos] = useState<VideoLesson[]>([]);
  const [isSyncingChannel, setIsSyncingChannel] = useState<boolean>(false);
  const [syncNotice, setSyncNotice] = useState<string>('');

  const allMergedVideos = useMemo(() => {
    const seenUrls = new Set<string>();
    const merged: VideoLesson[] = [];
    for (const v of [...videos, ...liveSyncedVideos]) {
      const key = v.videoUrl.trim();
      if (!seenUrls.has(key)) {
        seenUrls.add(key);
        merged.push(v);
      }
    }
    return merged;
  }, [videos, liveSyncedVideos]);

  const cefrFilteredVideos = useMemo(() => {
    if (cefrFilter === 'all') return allMergedVideos;
    return allMergedVideos.filter((v) => v.cefrBand === cefrFilter);
  }, [allMergedVideos, cefrFilter]);

  const visibleChannelsForLevel = useMemo(() => {
    return CURATED_CEFR_YOUTUBE_CHANNELS.filter(
      (ch) => cefrFilter === 'all' || ch.cefrBand === cefrFilter
    );
  }, [cefrFilter]);

  const sortedVideos = useMemo(() => {
    let base = cefrFilteredVideos;
    if (channelFilter !== 'all') {
      const chObj = CURATED_CEFR_YOUTUBE_CHANNELS.find((c) => c.id === channelFilter);
      base = base.filter(
        (v) =>
          v.channelId === channelFilter ||
          (chObj && v.channelName?.toLowerCase() === chObj.name.toLowerCase())
      );
    }
    if (videoSearchQuery.trim()) {
      const q = videoSearchQuery.trim().toLowerCase();
      base = base.filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          (v.channelName || '').toLowerCase().includes(q) ||
          v.description.toLowerCase().includes(q) ||
          v.keyVocab.some((kv) => kv.word.toLowerCase().includes(q))
      );
    }
    const sorted = [...base].sort(
      (a, b) =>
        scoreMediaMatch(a.ageGroups, a.targetTrack, ageGroup, studentTrack) -
        scoreMediaMatch(b.ageGroups, b.targetTrack, ageGroup, studentTrack)
    );
    if (!showRecommendedOnly || cefrFilter !== 'all' || channelFilter !== 'all' || videoSearchQuery.trim()) {
      return sorted;
    }
    const matched = sorted.filter(
      (v) =>
        v.isCustomAdded ||
        v.ageGroups?.includes(ageGroup) ||
        v.targetTrack === studentTrack ||
        v.targetTrack === 'all'
    );
    return matched.length > 0 ? matched : sorted;
  }, [
    cefrFilteredVideos,
    ageGroup,
    studentTrack,
    showRecommendedOnly,
    cefrFilter,
    channelFilter,
    videoSearchQuery,
  ]);

  const [selectedVideoId, setSelectedVideoId] = useState<string>(
    sortedVideos[0]?.id || ''
  );
  const [showVideoFallbackCard, setShowVideoFallbackCard] = useState<boolean>(false);
  const [pauseSpellInput, setPauseSpellInput] = useState('');
  const [pauseSpellStatus, setPauseSpellStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [pauseSpellHint, setPauseSpellHint] = useState(false);

  // Moving / Synced Captions below video player (driven directly by speech callbacks)
  const [isVideoCaptionPlaying, setIsVideoCaptionPlaying] = useState(false);
  const [activeVideoCueIdx, setActiveVideoCueIdx] = useState<number>(0);
  const [activeVideoWordIdx, setActiveVideoWordIdx] = useState<number | null>(null);
  const [videoCaptionSec, setVideoCaptionSec] = useState(0);

  // Connect Custom YouTube Story URL form
  const [showAddYoutubeForm, setShowAddYoutubeForm] = useState(false);
  const [customYtUrl, setCustomYtUrl] = useState('');
  const [customYtTitle, setCustomYtTitle] = useState('');
  const [customYtChannel, setCustomYtChannel] = useState('');
  const [customYtCefr, setCustomYtCefr] = useState<CefrBand>('B1-B2');
  const [customYtCaptionText, setCustomYtCaptionText] = useState('');
  const [customYtWord, setCustomYtWord] = useState('');
  const [customYtError, setCustomYtError] = useState('');
  const [isLookingUpYt, setIsLookingUpYt] = useState(false);

  // ---------------- TAB 2: CURATED STORYBERRIES & WEB BOOKS STATE ----------------
  const filteredBooks = useMemo(() => {
    const sorted = [...externalBooks].sort(
      (a, b) =>
        scoreMediaMatch(a.ageGroups, a.targetTrack, ageGroup, studentTrack) -
        scoreMediaMatch(b.ageGroups, b.targetTrack, ageGroup, studentTrack)
    );
    if (!showRecommendedOnly) return sorted;
    const matched = sorted.filter(
      (b) =>
        b.ageGroups?.includes(ageGroup) ||
        b.targetTrack === 'all' ||
        b.targetTrack === studentTrack
    );
    return matched.length > 0 ? matched : sorted;
  }, [externalBooks, showRecommendedOnly, ageGroup, studentTrack]);

  const [selectedBookId, setSelectedBookId] = useState<string>(
    filteredBooks[0]?.id || externalBooks[0]?.id || ''
  );
  const [tryIframePreview, setTryIframePreview] = useState(false);
  const [playingChapterIdx, setPlayingChapterIdx] = useState<number | null>(null);
  const [bookResponseInput, setBookResponseInput] = useState('');
  const [bookResponseSaved, setBookResponseSaved] = useState(false);

  const fullStoryPartRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoCueRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasRealStorySyncRef = useRef<boolean>(false);

  // Sync selections when ageGroup, track, cefrFilter, or channelFilter changes
  useEffect(() => {
    if (sortedVideos[0]) setSelectedVideoId(sortedVideos[0].id);
    if (filteredBooks[0]) setSelectedBookId(filteredBooks[0].id);
  }, [ageGroup, studentTrack, cefrFilter, channelFilter]);

  useEffect(() => {
    if (
      channelFilter !== 'all' &&
      !visibleChannelsForLevel.some((c) => c.id === channelFilter)
    ) {
      setChannelFilter('all');
    }
  }, [cefrFilter, visibleChannelsForLevel, channelFilter]);

  // Reset storybook state when lesson changes
  useEffect(() => {
    stopSpeech();
    setIsPlaying(false);
    setIsPausedStory(false);
    setPageIndex(0);
    setActiveSpokenPageIdx(0);
    setActiveWordIdx(null);
    setStoryPartProgress(0);
    setStorybookActivity('read');
    setRecallIndex(0);
    setRecallInput('');
    setRecallStatus('idle');
    setRecallHint(false);
    setCurrentStepIndex(0);
    setContinuationInput('');
    setContinuationStatus('idle');
    setHintRevealed(false);
    setSpellingFlowCompleted(false);
    setQuizAnswers({});
    setIsQuizSubmitted(false);
    setQuizScore(null);
  }, [lesson.id]);

  // Clean up speech on unmount, media tab change, or video switch
  useEffect(() => {
    stopSpeech();
    setIsPlaying(false);
    setIsPausedStory(false);
    setActiveWordIdx(null);
    setIsVideoCaptionPlaying(false);
    setActiveVideoCueIdx(0);
    setActiveVideoWordIdx(null);
    setVideoCaptionSec(0);
    setPlayingChapterIdx(null);
  }, [mediaFormat, selectedVideoId]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  // Derive pages cleanly (falls back to single page if custom lesson has no pages array)
  const pages = useMemo(() => {
    if (lesson.pages && lesson.pages.length > 0) return lesson.pages;
    return [
      {
        pageNumber: 1,
        sceneTitle: lesson.title,
        caption: lesson.description,
        imageUrl: lesson.coverImage,
        sceneGradient: 'from-emerald-100 via-lime-50 to-amber-50',
        syncedWords: lesson.syncedWords,
        duration: lesson.duration,
      },
    ];
  }, [lesson]);

  const currentPage = pages[Math.min(pageIndex, pages.length - 1)] || pages[0];
  const activeSpokenPage = pages[Math.min(activeSpokenPageIdx, pages.length - 1)] || pages[0];
  const activeStep: ContinuationAudioStep =
    lesson.audioSpellingFlow[currentStepIndex] || lesson.audioSpellingFlow[0];

  const activeVideo =
    sortedVideos.find((v) => v.id === selectedVideoId) || sortedVideos[0];
  const activeBook =
    externalBooks.find((b) => b.id === selectedBookId) || filteredBooks[0];

  const activeWord = useMemo(() => {
    if (activeWordIdx === null) return undefined;
    return activeSpokenPage.syncedWords[activeWordIdx];
  }, [activeWordIdx, activeSpokenPage.syncedWords]);

  useEffect(() => {
    if (storyViewMode === 'full-story' && isPlaying) {
      const node = fullStoryPartRefs.current[activeSpokenPageIdx];
      if (node) {
        node.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }, [activeSpokenPageIdx, storyViewMode, isPlaying]);

  const visibleLessons = useMemo(() => {
    const sorted = [...allLessons].sort(
      (a, b) =>
        scoreMediaMatch(a.ageGroups, a.targetTrack, ageGroup, studentTrack) -
        scoreMediaMatch(b.ageGroups, b.targetTrack, ageGroup, studentTrack)
    );
    if (!showRecommendedOnly) return sorted;
    const matched = sorted.filter(
      (l) =>
        l.ageGroups?.includes(ageGroup) ||
        !l.targetTrack ||
        l.targetTrack === 'all' ||
        l.targetTrack === studentTrack
    );
    return matched.length > 0 ? matched : sorted;
  }, [allLessons, showRecommendedOnly, ageGroup, studentTrack]);

  // Real Speech-Synced Storybook Playback (per-part or full-story sequential)
  const playStoryFromPage = (
    targetPageIdx: number,
    mode: 'per-part' | 'full-story',
    rateToUse: number
  ) => {
    const boundedIdx = Math.max(0, Math.min(targetPageIdx, pages.length - 1));
    const segmentList =
      mode === 'full-story'
        ? pages.map((p) => p.syncedWords.map((w) => w.text).join(' '))
        : [pages[boundedIdx].syncedWords.map((w) => w.text).join(' ')];
    const startSegmentIndex = mode === 'full-story' ? boundedIdx : 0;

    hasRealStorySyncRef.current = false;
    setActiveSpokenPageIdx(boundedIdx);
    setActiveWordIdx(0);
    setStoryPartProgress(0);
    setIsPausedStory(false);
    setIsPlaying(true);

    void speakHumanPassage(segmentList.join(' '), {
      accent: storyAccent,
      rate: rateToUse,
      segments: segmentList,
      startIndex: startSegmentIndex,
      onChunk: (chunkIdx) => {
        const realPageIdx = mode === 'full-story' ? chunkIdx : boundedIdx;
        setActiveSpokenPageIdx(realPageIdx);
        setActiveWordIdx(0);
        setStoryPartProgress(0);
      },
      onBoundaryChar: (charIdx, chunkIdx) => {
        hasRealStorySyncRef.current = true;
        const realPageIdx = mode === 'full-story' ? chunkIdx : boundedIdx;
        const words = pages[realPageIdx]?.syncedWords || [];
        if (words.length === 0) return;
        const wordIdx = mapCharToWordIndex(words, charIdx);
        setActiveSpokenPageIdx(realPageIdx);
        setActiveWordIdx(wordIdx);
        setStoryPartProgress((wordIdx + 1) / words.length);
      },
      onAudioTime: (curSec, durSec, chunkIdx) => {
        hasRealStorySyncRef.current = true;
        const realPageIdx = mode === 'full-story' ? chunkIdx : boundedIdx;
        const words = pages[realPageIdx]?.syncedWords || [];
        if (words.length === 0 || durSec <= 0) return;
        const ratio = Math.max(0, Math.min(1, curSec / durSec));
        const wordIdx = Math.min(words.length - 1, Math.floor(ratio * words.length));
        setActiveSpokenPageIdx(realPageIdx);
        setActiveWordIdx(wordIdx);
        setStoryPartProgress(ratio);
      },
      onEnd: () => {
        setIsPlaying(false);
        setIsPausedStory(false);
        setActiveWordIdx(null);
        setStoryPartProgress(1);
      },
    });
  };

  // Storybook Handlers (Unified Human Voice Engine)
  const handleStoryPlayPause = () => {
    playSound('click');
    if (isPlaying && !isPausedStory) {
      pauseHumanAudio();
      setIsPausedStory(true);
      return;
    }
    if (isPlaying && isPausedStory) {
      const resumed = resumeHumanAudio();
      if (resumed) {
        setIsPausedStory(false);
        return;
      }
    }
    const startPage = storyViewMode === 'full-story' ? 0 : pageIndex;
    playStoryFromPage(startPage, storyViewMode, playbackRate);
  };

  const handleStoryRestart = () => {
    playSound('click');
    stopSpeech();
    const startPage = storyViewMode === 'full-story' ? 0 : pageIndex;
    playStoryFromPage(startPage, storyViewMode, playbackRate);
  };

  const handlePageSwitch = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= pages.length) return;
    playSound('click');
    stopSpeech();
    setIsPlaying(false);
    setIsPausedStory(false);
    setPageIndex(nextIdx);
    setActiveSpokenPageIdx(nextIdx);
    setActiveWordIdx(null);
    setStoryPartProgress(0);
  };

  const handleRateChange = (rate: number) => {
    playSound('click');
    setPlaybackRate(rate);
    if (isPlaying) {
      playStoryFromPage(activeSpokenPageIdx, storyViewMode, rate);
    }
  };

  const handleWordClick = (word: SyncedWord) => {
    if (isPlaying) {
      setIsPlaying(false);
      setIsPausedStory(false);
      setActiveWordIdx(null);
      stopSpeech();
    }
    speakWordWithAccent(word.text.replace(/[.,!?;:]/g, ''), storyAccent, false);
    onOpenWord(word);
  };

  // Scene Recall Words at end of Storybook
  const recallWordList = lesson.targetWords.length > 0 ? lesson.targetWords : ['beautiful'];
  const currentRecallWord = recallWordList[recallIndex % recallWordList.length];
  const recallWordMeta = useMemo(
    () => getTargetWordMeta(lesson, currentRecallWord),
    [lesson, currentRecallWord]
  );

  const handleVerifyRecall = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = recallInput.trim().toLowerCase();
    if (!cleaned) return;
    if (cleaned === currentRecallWord.toLowerCase()) {
      setRecallStatus('correct');
      playSound('correct');
      speakFeedbackSound(true);
      onCompletedStep(20);
    } else {
      setRecallStatus('wrong');
      playSound('wrong');
      speakFeedbackSound(false);
    }
  };

  // Continuation Handlers
  const handleVerifyContinuation = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = continuationInput.trim().toLowerCase().replace(/[.,!?;:]/g, '');
    const cleanExpected = activeStep.expectedInput.trim().toLowerCase().replace(/[.,!?;:]/g, '');
    if (cleanUser === cleanExpected) {
      setContinuationStatus('correct');
      playSound('correct');
      speakFeedbackSound(true);
      onCompletedStep(25);
    } else {
      setContinuationStatus('wrong');
      playSound('wrong');
      speakFeedbackSound(false);
    }
  };

  const handleNextContinuationStep = () => {
    playSound('click');
    if (currentStepIndex < lesson.audioSpellingFlow.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
      setContinuationInput('');
      setContinuationStatus('idle');
      setHintRevealed(false);
    } else {
      setSpellingFlowCompleted(true);
      playSound('success');
      onCompletedStep(50);
    }
  };

  // Quiz Handlers
  const handleCheckQuiz = () => {
    let correctCount = 0;
    lesson.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correct) correctCount++;
    });
    const calculated = Math.round((correctCount / lesson.quiz.length) * 100);
    setQuizScore(calculated);
    setIsQuizSubmitted(true);
    if (calculated >= 70) {
      playSound('success');
      onCompletedStep(40);
    } else {
      playSound('hint');
    }
  };

  const addSimpleWordToBank = (word: string, themeHint: string, meaning?: string, example?: string) => {
    onAddToWordBank({
      id: Date.now(),
      text: word.toLowerCase(),
      time: 0,
      end: 0,
      theme: themeHint,
      meaning: meaning || `Target word "${word}" saved from ${studentName}'s listening & reading studio.`,
      example: example || `I practiced reading and spelling "${word}" today.`,
    });
  };

  // Derived multiple-choice comprehension questions for Storybooks & Video Studio
  const storyComprehensionList: StoryComprehensionQuestion[] = useMemo(() => {
    if (lesson.comprehensionQuestions && lesson.comprehensionQuestions.length > 0) {
      return lesson.comprehensionQuestions;
    }
    return lesson.quiz.map((q) => ({
      id: `derived_${q.id}`,
      prompt: q.question,
      type: 'choice',
      options: q.options,
      correctAnswer: q.options[q.correct] || q.options[0] || '',
      hint: q.hint,
      explanation: q.hint,
    }));
  }, [lesson]);

  const activeVideoCaptions: CaptionCue[] = useMemo(() => {
    if (!activeVideo) return [];
    if (activeVideo.syncedCaptions && activeVideo.syncedCaptions.length > 0) {
      return activeVideo.syncedCaptions;
    }
    const baseLines = [
      activeVideo.description,
      ...activeVideo.keyVocab.map((kv) => `${kv.word}: ${kv.example}`),
    ].filter(Boolean);
    return baseLines.map((line, i) => ({
      id: `vc_auto_${activeVideo.id}_${i}`,
      startSec: i * 6,
      endSec: (i + 1) * 6,
      text: line,
    }));
  }, [activeVideo]);

  const activeVideoMaxSec =
    activeVideoCaptions.length > 0
      ? activeVideoCaptions[activeVideoCaptions.length - 1].endSec
      : 18;

  const currentVideoCue =
    activeVideoCaptions[
      Math.max(0, Math.min(activeVideoCueIdx, Math.max(0, activeVideoCaptions.length - 1)))
    ] || activeVideoCaptions[0];

  const videoComprehensionList: StoryComprehensionQuestion[] = useMemo(() => {
    if (!activeVideo) return [];
    const baseQuestions: StoryComprehensionQuestion[] =
      activeVideo.comprehensionQuestions && activeVideo.comprehensionQuestions.length > 0
        ? activeVideo.comprehensionQuestions
        : [
            {
              id: `vq_auto_${activeVideo.id}_1`,
              prompt: `Which key vocabulary word fits the story in "${activeVideo.title}"?`,
              type: 'choice',
              options: [
                activeVideo.pauseAndSpell.word,
                'umbrella',
                'bicycle',
                'telescope',
              ],
              correctAnswer: activeVideo.pauseAndSpell.word,
              hint: `Check the key focus word: "${activeVideo.pauseAndSpell.word}".`,
              explanation: `"${activeVideo.pauseAndSpell.word}" appears right in "${activeVideo.title}".`,
            },
          ];
    return baseQuestions.map((q) => toMultipleChoiceQuestion(q, activeVideo));
  }, [activeVideo]);

  useEffect(() => {
    if (isVideoCaptionPlaying) {
      const node = videoCueRefs.current[activeVideoCueIdx];
      if (node) {
        node.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }, [activeVideoCueIdx, isVideoCaptionPlaying]);

  const startVideoCaptionsFromCue = (cueIdx: number) => {
    if (!activeVideo || activeVideoCaptions.length === 0) return;
    const bounded = Math.max(0, Math.min(cueIdx, activeVideoCaptions.length - 1));
    const segments = activeVideoCaptions.map((c) => c.text);
    setActiveVideoCueIdx(bounded);
    setActiveVideoWordIdx(0);
    setVideoCaptionSec(activeVideoCaptions[bounded]?.startSec ?? 0);
    setIsVideoCaptionPlaying(true);

    void speakHumanPassage(segments.join(' '), {
      accent: storyAccent,
      rate: playbackRate,
      segments,
      startIndex: bounded,
      onChunk: (idx) => {
        setActiveVideoCueIdx(idx);
        setActiveVideoWordIdx(0);
        setVideoCaptionSec(activeVideoCaptions[idx]?.startSec ?? 0);
      },
      onBoundaryChar: (charIdx, chunkIdx, segText) => {
        setActiveVideoCueIdx(chunkIdx);
        const tokens = segText.split(/\s+/).filter(Boolean);
        const wIdx = mapCharToStringTokenIndex(tokens, charIdx);
        setActiveVideoWordIdx(wIdx);
        const cue = activeVideoCaptions[chunkIdx];
        if (cue && tokens.length > 0) {
          const span = Math.max(1, cue.endSec - cue.startSec);
          setVideoCaptionSec(cue.startSec + (wIdx / tokens.length) * span);
        }
      },
      onAudioTime: (curSec, durSec, chunkIdx) => {
        setActiveVideoCueIdx(chunkIdx);
        const cue = activeVideoCaptions[chunkIdx];
        const tokens = (cue?.text || '').split(/\s+/).filter(Boolean);
        if (durSec > 0 && tokens.length > 0) {
          const ratio = Math.max(0, Math.min(1, curSec / durSec));
          setActiveVideoWordIdx(Math.min(tokens.length - 1, Math.floor(ratio * tokens.length)));
          if (cue) {
            setVideoCaptionSec(cue.startSec + ratio * Math.max(1, cue.endSec - cue.startSec));
          }
        }
      },
      onEnd: () => {
        setIsVideoCaptionPlaying(false);
        setActiveVideoWordIdx(null);
        setVideoCaptionSec(activeVideoMaxSec);
      },
    });
  };

  const handleToggleVideoCaptionPlayback = () => {
    if (!activeVideo || activeVideoCaptions.length === 0) return;
    playSound('click');
    if (isVideoCaptionPlaying) {
      stopSpeech();
      setIsVideoCaptionPlaying(false);
      setActiveVideoWordIdx(null);
      return;
    }
    const startCueIdx =
      activeVideoCueIdx >= activeVideoCaptions.length - 1 &&
      videoCaptionSec >= activeVideoMaxSec - 0.5
        ? 0
        : activeVideoCueIdx;
    startVideoCaptionsFromCue(startCueIdx);
  };

  const handleCheckComprehensionChoice = (
    q: StoryComprehensionQuestion,
    chosenOption: string
  ) => {
    setCompInputs((prev) => ({ ...prev, [q.id]: chosenOption }));
    const isOk =
      chosenOption.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
    setCompStatus((prev) => ({ ...prev, [q.id]: isOk ? 'correct' : 'wrong' }));
    if (isOk) {
      playSound('correct');
      speakFeedbackSound(true);
      if (!compRewarded[q.id]) {
        setCompRewarded((prev) => ({ ...prev, [q.id]: true }));
        onCompletedStep(15);
      }
    } else {
      playSound('wrong');
      speakFeedbackSound(false);
    }
  };

  const handleSyncActiveChannel = async (channelIdKey: string) => {
    const ch = CURATED_CEFR_YOUTUBE_CHANNELS.find((c) => c.id === channelIdKey);
    if (!ch?.youtubeChannelId) return;
    playSound('click');
    setIsSyncingChannel(true);
    setSyncNotice('');
    try {
      const res = await fetch(
        `/api/youtube/channel-videos?channelId=${encodeURIComponent(
          ch.youtubeChannelId
        )}&channelName=${encodeURIComponent(ch.name)}&channelKey=${encodeURIComponent(
          ch.id
        )}&cefrBand=${encodeURIComponent(ch.cefrBand)}`
      );
      if (!res.ok) throw new Error('Sync unavailable');
      const data = await res.json();
      if (Array.isArray(data.videos) && data.videos.length > 0) {
        setLiveSyncedVideos((prev) => {
          const map = new Map(prev.map((v) => [v.videoUrl, v]));
          data.videos.forEach((v: VideoLesson) => {
            if (!map.has(v.videoUrl)) map.set(v.videoUrl, v);
          });
          return Array.from(map.values());
        });
        setSyncNotice(`Connected live to YouTube · ${data.videos.length} latest episodes checked for ${ch.name}`);
      } else {
        setSyncNotice(`Synced ${ch.name} — showing curated story playlist.`);
      }
    } catch {
      setSyncNotice(`Using offline verified playlist for ${ch.name}.`);
    } finally {
      setIsSyncingChannel(false);
    }
  };

  const handleAutoLookupYoutubeUrl = async () => {
    if (!customYtUrl.trim()) return;
    setIsLookingUpYt(true);
    setCustomYtError('');
    try {
      const res = await fetch(
        `/api/youtube/video-info?url=${encodeURIComponent(customYtUrl.trim())}`
      );
      if (!res.ok) {
        setCustomYtError('Could not load details automatically—please type a title below.');
        return;
      }
      const data = await res.json();
      if (data.title && !customYtTitle.trim()) setCustomYtTitle(data.title);
      if (data.authorName && !customYtChannel.trim()) setCustomYtChannel(data.authorName);
    } catch {
      setCustomYtError('Could not reach YouTube oEmbed—please type a title manually.');
    } finally {
      setIsLookingUpYt(false);
    }
  };

  const handleCreateCustomYoutubeVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setCustomYtError('');
    const embedUrl = toYoutubeEmbedUrl(customYtUrl);
    if (!embedUrl) {
      setCustomYtError(
        'Please paste a valid YouTube link (e.g. https://www.youtube.com/watch?v=... or https://youtu.be/...).'
      );
      return;
    }
    let resolvedTitle = customYtTitle.trim();
    let resolvedChannel = customYtChannel.trim();
    let resolvedThumb = '';
    if (!resolvedTitle || !resolvedChannel) {
      try {
        const res = await fetch(
          `/api/youtube/video-info?url=${encodeURIComponent(customYtUrl.trim())}`
        );
        if (res.ok) {
          const info = await res.json();
          if (!resolvedTitle && info.title) resolvedTitle = info.title;
          if (!resolvedChannel && info.authorName) resolvedChannel = info.authorName;
          if (info.thumbnailUrl) resolvedThumb = info.thumbnailUrl;
        }
      } catch {
        // graceful fallback below
      }
    }
    const cleanTitle = resolvedTitle || `Custom Story Video (${customYtCefr})`;
    const cleanChannel = resolvedChannel || 'Connected YouTube Story';
    const captionLines = customYtCaptionText
      .split(/\n|(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const captions: CaptionCue[] = (
      captionLines.length > 0
        ? captionLines
        : [
            `${cleanTitle} from ${cleanChannel}. Listen closely to character voices, story events, and key phrases.`,
          ]
    ).map((txt, idx) => ({
      id: `custom_cue_${Date.now()}_${idx}`,
      startSec: idx * 6,
      endSec: (idx + 1) * 6,
      text: txt,
    }));
    const targetWord =
      customYtWord.trim().toLowerCase().replace(/[^a-z]/g, '') || 'story';
    const newVid: VideoLesson = {
      id: `vid_custom_${Date.now()}`,
      title: `${cleanTitle} · ${cleanChannel}`,
      videoUrl: customYtUrl.trim(),
      posterImage: resolvedThumb || undefined,
      durationLabel: 'YouTube',
      theme: 'School & Learning',
      cefrBand: customYtCefr,
      channelName: cleanChannel,
      channelUrl: customYtUrl.trim(),
      isCustomAdded: true,
      targetTrack: 'all',
      ageGroups:
        customYtCefr === 'A1-A2'
          ? ['3-7', '7-11']
          : customYtCefr === 'B1-B2'
          ? ['11-13', '14-17']
          : ['14-17', '18+'],
      description: `Connected YouTube story (${customYtCefr}) from ${cleanChannel}. Watch the story, follow moving captions below, and reflect on character actions.`,
      keyVocab: [
        {
          word: targetWord,
          meaning: `Key focus word selected for "${cleanTitle}".`,
          example: `We spotted "${targetWord}" while watching ${cleanTitle}.`,
        },
      ],
      syncedCaptions: captions,
      comprehensionQuestions: [
        {
          id: `vq_cust_${Date.now()}_1`,
          prompt: `Which source channel shared "${cleanTitle}"?`,
          type: 'choice',
          options: [
            cleanChannel,
            'A silent comic strip',
            'A cooking radio show',
            'An astronomy textbook',
          ],
          correctAnswer: cleanChannel,
          hint: 'Look at the channel badge near the top of this video.',
          explanation: `This story episode comes from ${cleanChannel}.`,
        },
        {
          id: `vq_cust_${Date.now()}_2`,
          prompt: `Which focus vocabulary word did we highlight for "${cleanTitle}"?`,
          type: 'choice',
          options: [targetWord, 'refrigerator', 'telescope', 'submarine'],
          correctAnswer: targetWord,
          hint: 'Check the Key Vocabulary card or Pause & Spell word.',
          explanation: `"${targetWord}" is your key spelling & listening target for this story.`,
        },
      ],
      focusPrompts: [
        {
          timeLabel: '0:30',
          prompt: 'Listen for who the main characters are and how they feel at the start.',
        },
        {
          timeLabel: '1:30',
          prompt: 'Pause to spot one useful phrase and add it to your Word Bank!',
        },
      ],
      pauseAndSpell: {
        word: targetWord,
        hint: `${targetWord.length} letters, starting with "${targetWord[0]?.toUpperCase()}".`,
        sentence: `While watching "${cleanTitle}", listen closely for the word _____.`,
      },
    };
    onAddCustomVideo?.(newVid);
    setCefrFilter(customYtCefr);
    setSelectedVideoId(newVid.id);
    setShowAddYoutubeForm(false);
    setCustomYtUrl('');
    setCustomYtTitle('');
    setCustomYtChannel('');
    setCustomYtCaptionText('');
    setCustomYtWord('');
  };

  // Video Studio Pause & Spell Handler
  const handleCheckPauseSpell = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeVideo) return;
    if (pauseSpellInput.trim().toLowerCase() === activeVideo.pauseAndSpell.word.toLowerCase()) {
      setPauseSpellStatus('correct');
      playSound('correct');
      speakFeedbackSound(true);
      onCompletedStep(25);
    } else {
      setPauseSpellStatus('wrong');
      playSound('wrong');
      speakFeedbackSound(false);
    }
  };

  const trackLabel =
    studentTrack === 'phonics-starter' ? 'Phonics Starter Track' : 'Retrieval & Writer Track';
  const tierLabel = difficultyTier
    ? `${formatAgeGroupLabel(ageGroup)} (${difficultyTier})`
    : formatAgeGroupLabel(ageGroup);

  return (
    <div className="space-y-4">
      {/* Compact Multimodal Studio Header */}
      <div className="bg-[#FFFDF8] rounded-2xl p-4 sm:p-5 border border-[#E2EAD6] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5D6D5B]">
            <span>Multimodal Reading & Media Hub</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#3B9B54]">{tierLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{studentName}</span>
            {focusTags.length > 0 ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{focusTags[0]}</span>
              </>
            ) : (
              <>
                <span aria-hidden="true">·</span>
                <span>{trackLabel}</span>
              </>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#243028] font-display mt-0.5">
            Listen, Watch & Read Studio
          </h1>
        </div>

        {/* Global Accent + 4 Media Format Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
            {(['US', 'UK'] as EnglishAccent[]).map((acc) => (
              <button
                key={acc}
                onClick={() => {
                  playSound('click');
                  setStoryAccent(acc);
                  setGlobalAccent(acc);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  storyAccent === acc
                    ? 'bg-white text-[#243028] shadow-xs'
                    : 'text-[#5D6D5B] hover:text-[#243028]'
                }`}
              >
                {acc === 'US' ? '🇺🇸 US' : '🇬🇧 UK'}
              </button>
            ))}
          </div>

          <button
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

      {/* 3 FOCUSED MEDIA FORMAT TABS (Storybooks, Storyberries Shelf, Video Studio) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          {
            id: 'storybooks' as MediaFormatTab,
            label: 'Illustrated Storybooks',
            sub: `${visibleLessons.length} interactive readers`,
            icon: <BookOpen className="w-4 h-4" />,
            activeBg: 'bg-[#3B9B54] text-white border-[#3B9B54]',
          },
          {
            id: 'web-books' as MediaFormatTab,
            label: 'Storyberries & Web Shelf',
            sub: `${filteredBooks.length} curated books`,
            icon: <Globe className="w-4 h-4" />,
            activeBg: 'bg-[#3B9B54] text-white border-[#3B9B54]',
          },
          {
            id: 'video-studio' as MediaFormatTab,
            label: 'YouTube Story Channels',
            sub: `${allMergedVideos.length} CEFR A1–C2 videos`,
            icon: <Video className="w-4 h-4" />,
            activeBg: 'bg-[#3B9B54] text-white border-[#3B9B54]',
          },
        ].map((tab) => {
          const active = mediaFormat === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                playSound('click');
                setMediaFormat(tab.id);
              }}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                active
                  ? `${tab.activeBg} shadow-sm`
                  : 'bg-[#FFFDF8] border-[#E2EAD6] text-[#243028] hover:border-[#B9CEAE]'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  active ? 'bg-white/20 text-white' : 'bg-[#F2F6EC] text-[#3B9B54]'
                }`}
              >
                {tab.icon}
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold block truncate">{tab.label}</span>
                <span
                  className={`text-[11px] block truncate ${
                    active ? 'text-white/85' : 'text-[#6B7A69]'
                  }`}
                >
                  {tab.sub}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* ===================================================================== */}
      {/* FORMAT 1: ILLUSTRATED STORYBOOKS                                      */}
      {/* ===================================================================== */}
      {mediaFormat === 'storybooks' && (
        <div className="space-y-4">
          {/* Storybook Shelf Selector */}
          {visibleLessons.length > 0 && (
            <div className="bg-[#FFFDF8] rounded-2xl p-3.5 border border-[#E2EAD6] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                {visibleLessons.map((l) => {
                  const isSelected = l.id === lesson.id;
                  return (
                    <button
                      key={l.id}
                      onClick={() => {
                        playSound('click');
                        if (onSelectLesson) onSelectLesson(l);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#243028] text-white'
                          : 'bg-[#F2F6EC] text-[#455447] hover:bg-[#E5EEDB]'
                      }`}
                    >
                      <span>{l.title.split(':')[0]}</span>
                      {l.targetTrack === 'phonics-starter' && (
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-200/80 text-amber-950">
                          Phonics
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Activity Switcher inside Storybook */}
              <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4] overflow-x-auto">
                {[
                  { id: 'read', label: 'Picture Book' },
                  { id: 'scene-recall', label: 'Scene Recall & Spell' },
                  { id: 'continuation', label: 'Audio Continuation' },
                  { id: 'quiz', label: `Quiz (${lesson.quiz.length})` },
                ].map((act) => (
                  <button
                    key={act.id}
                    onClick={() => {
                      playSound('click');
                      setStorybookActivity(act.id as typeof storybookActivity);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                      storybookActivity === act.id
                        ? 'bg-white text-[#243028] shadow-xs'
                        : 'text-[#5D6D5B] hover:text-[#243028]'
                    }`}
                  >
                    {act.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Direct Bridge to 156+ Leveled YouTube Storybook Videos */}
          <div className="bg-[#FAFDF6] rounded-2xl px-4 py-2.5 border border-[#DCE6D0] flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[#455447]">
              Looking for animated read-aloud storybooks? Explore{' '}
              <strong className="text-[#243028]">{allMergedVideos.length} YouTube stories</strong>{' '}
              across 13 channels (A1–C2).
            </span>
            <button
              type="button"
              onClick={() => {
                playSound('click');
                setMediaFormat('video-studio');
              }}
              className="px-3 py-1.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Open YouTube Storybooks</span>
            </button>
          </div>

          {/* STORYBOOK ACTIVITY 1: PER-PART OR FULL STORY READER */}
          {storybookActivity === 'read' && (
            <div className="bg-[#FFFDF8] rounded-3xl border border-[#E2EAD6] shadow-xs overflow-hidden">
              {/* Top Audio Controls & View Mode Strip */}
              <div className="p-4 sm:p-5 border-b border-[#E8EFE0] flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#FAFDF6]">
                <div className="flex items-center gap-3 w-full lg:w-auto">
                  <button
                    type="button"
                    onClick={handleStoryPlayPause}
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-xs transition-transform active:scale-95 shrink-0 cursor-pointer ${
                      isPlaying && !isPausedStory
                        ? 'bg-amber-500 hover:bg-amber-600'
                        : 'bg-[#3B9B54] hover:bg-[#318547]'
                    }`}
                    aria-label={isPlaying && !isPausedStory ? 'Pause Story' : 'Play Story'}
                  >
                    {isPlaying && !isPausedStory ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5 ml-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleStoryRestart}
                    className="p-2.5 rounded-xl border border-[#DFE8D4] bg-white text-[#455447] hover:bg-[#F2F6EC] cursor-pointer"
                    title={storyViewMode === 'full-story' ? 'Restart full story' : 'Restart current part'}
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <div className="flex-1 sm:w-56">
                    <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#5D6D5B] mb-1">
                      <span>
                        {storyViewMode === 'full-story'
                          ? `Full Story · Part ${activeSpokenPageIdx + 1}/${pages.length}`
                          : `Part ${pageIndex + 1}/${pages.length}`}
                      </span>
                      <span>
                        {activeWordIdx !== null
                          ? `Word ${activeWordIdx + 1}/${activeSpokenPage.syncedWords.length}`
                          : isPlaying
                          ? 'Synced'
                          : `${activeSpokenPage.syncedWords.length} words`}
                      </span>
                    </div>
                    <div className="w-full bg-[#E2EAD6] h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#3B9B54] h-full transition-all duration-150 rounded-full"
                        style={{
                          width: `${
                            storyViewMode === 'full-story'
                              ? Math.min(
                                  100,
                                  ((activeSpokenPageIdx + storyPartProgress) /
                                    Math.max(1, pages.length)) *
                                    100
                                )
                              : Math.min(100, storyPartProgress * 100)
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Per-Part vs Full Story Toggle + Speed + Part Nav */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
                    {[
                      { id: 'per-part' as const, label: 'Per-Part Pages' },
                      { id: 'full-story' as const, label: `Full Story (${pages.length} Parts)` },
                    ].map((vm) => (
                      <button
                        key={vm.id}
                        type="button"
                        onClick={() => {
                          playSound('click');
                          stopSpeech();
                          setIsPlaying(false);
                          setIsPausedStory(false);
                          setActiveWordIdx(null);
                          setStoryPartProgress(0);
                          setStoryViewMode(vm.id);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap ${
                          storyViewMode === vm.id
                            ? 'bg-[#3B9B54] text-white shadow-xs'
                            : 'text-[#5D6D5B] hover:text-[#243028]'
                        }`}
                      >
                        {vm.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
                    {[0.8, 1.0].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => handleRateChange(rate)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                          playbackRate === rate
                            ? 'bg-white text-[#243028] shadow-xs'
                            : 'text-[#5D6D5B] hover:text-[#243028]'
                        }`}
                      >
                        {rate === 0.8 ? '0.8x Slow' : '1.0x Normal'}
                      </button>
                    ))}
                  </div>

                  {storyViewMode === 'per-part' && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handlePageSwitch(pageIndex - 1)}
                        disabled={pageIndex === 0}
                        className="px-2.5 py-1.5 rounded-xl border border-[#DFE8D4] bg-white text-xs font-bold text-[#243028] disabled:opacity-40 cursor-pointer flex items-center gap-1"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePageSwitch(pageIndex + 1)}
                        disabled={pageIndex >= pages.length - 1}
                        className="px-2.5 py-1.5 rounded-xl border border-[#DFE8D4] bg-white text-xs font-bold text-[#243028] disabled:opacity-40 cursor-pointer flex items-center gap-1"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {storyViewMode === 'per-part' ? (
                /* PER-PART SPREAD: Illustration + Synced Interactive Text */
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Scene Illustration */}
                  <div className="lg:col-span-5 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#E8EFE0] flex flex-col justify-between bg-[#FAFDF6]">
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold text-[#455447] mb-2">
                        <span>{currentPage.sceneTitle}</span>
                        <span className="font-mono tabular-nums text-[#6B7A69]">
                          {pageIndex + 1} / {pages.length}
                        </span>
                      </div>

                      <div
                        className={`relative rounded-2xl overflow-hidden border border-[#DFE8D4] aspect-[16/10] bg-gradient-to-br ${
                          currentPage.sceneGradient || 'from-emerald-100 via-lime-50 to-amber-50'
                        } flex items-center justify-center`}
                      >
                        {currentPage.imageUrl && !brokenImages[currentPage.imageUrl] ? (
                          <img
                            src={currentPage.imageUrl}
                            alt={currentPage.sceneTitle}
                            onError={() =>
                              setBrokenImages((prev) => ({
                                ...prev,
                                [currentPage.imageUrl!]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="p-6 text-center space-y-2">
                            <BookOpen className="w-10 h-10 text-[#3B9B54] mx-auto opacity-80" />
                            <p className="text-xs font-bold text-[#243028]">
                              {currentPage.sceneTitle}
                            </p>
                            <p className="text-[11px] text-[#5D6D5B]">{lesson.theme}</p>
                          </div>
                        )}
                      </div>

                      <p className="text-xs text-[#5D6D5B] mt-2.5 leading-relaxed">
                        {currentPage.caption}
                      </p>
                      {lesson.externalStoryUrl && (
                        <div className="mt-2 flex items-center justify-between gap-2 text-[11px] bg-[#F2F6EC] px-3 py-1.5 rounded-xl border border-[#DFE8D4]">
                          <span className="font-semibold text-[#225E2E]">
                            {lesson.sourceLabel || 'Storyberries Illustrated Edition'}
                          </span>
                          <a
                            href={lesson.externalStoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#3B9B54] hover:underline inline-flex items-center gap-1"
                          >
                            <span>Open on Storyberries</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Target Words Quick Save Strip */}
                    <div className="mt-4 pt-3 border-t border-[#E8EFE0]">
                      <span className="text-[11px] font-bold text-[#5D6D5B] uppercase tracking-wider block mb-2">
                        Story Target Words (Save to {studentName.split(' ')[0]}'s Word Bank):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {lesson.targetWords.map((tw) => {
                          const clean = tw.toLowerCase();
                          const isSaved = savedWordsList.includes(clean);
                          const meta = getTargetWordMeta(lesson, clean);
                          return (
                            <button
                              key={clean}
                              type="button"
                              onClick={() => {
                                speakWordWithAccent(clean, storyAccent);
                                if (!isSaved) onAddToWordBank(meta);
                              }}
                              className={`px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 border transition-colors cursor-pointer ${
                                isSaved
                                  ? 'bg-[#DCF5D4] border-[#B4DFAA] text-[#205E2C]'
                                  : 'bg-white border-[#DFE8D4] text-[#243028] hover:bg-[#F2F6EC]'
                              }`}
                            >
                              {isSaved ? (
                                <Check className="w-3 h-3" />
                              ) : (
                                <Plus className="w-3 h-3 text-[#3B9B54]" />
                              )}
                              <span>{clean}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Synced Interactive Reading Stream */}
                  <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4 text-xs text-[#6B7A69]">
                        <span className="font-semibold">
                          Tap any word to hear it & view its meaning
                        </span>
                        <span className="font-mono">{lesson.theme}</span>
                      </div>

                      <div className="text-xl sm:text-2xl leading-relaxed font-medium text-[#2D382F] flex flex-wrap gap-x-2 gap-y-3">
                        {currentPage.syncedWords.map((item, wIdx) => {
                          const isCurrentlySpoken =
                            isPlaying &&
                            activeSpokenPageIdx === pageIndex &&
                            activeWordIdx === wIdx;
                          const cleanWord = item.text.toLowerCase().replace(/[.,!?;:]/g, '');
                          const isTargetWord = lesson.targetWords.includes(cleanWord);
                          const isSaved = savedWordsList.includes(cleanWord);

                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleWordClick(item)}
                              className={`text-left inline-block px-2.5 py-1 rounded-xl transition-all duration-150 relative cursor-pointer font-display ${
                                isCurrentlySpoken
                                  ? 'bg-amber-300 text-[#1F2A22] font-bold scale-105 shadow-sm ring-2 ring-amber-400'
                                  : isTargetWord
                                  ? 'bg-[#DCF5D4] text-[#205E2C] font-semibold border-b-2 border-[#3B9B54] hover:bg-[#CDECC3]'
                                  : 'hover:bg-[#F2F6EC]'
                              }`}
                            >
                              <span>{item.text}</span>
                              {isSaved && !isCurrentlySpoken && (
                                <span
                                  className="ml-1 text-[10px] text-[#3B9B54] font-bold"
                                  title="Saved in Word Bank"
                                >
                                  ✓
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {activeWord && activeSpokenPageIdx === pageIndex && (
                        <div className="mt-6 p-3.5 bg-amber-50/90 border border-amber-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="text-base font-bold text-amber-950 font-display">
                              {activeWord.text}
                            </span>
                            {activeWord.ipa && (
                              <span className="font-mono text-[#5D6D5B]">[{activeWord.ipa}]</span>
                            )}
                            {activeWord.meaning && (
                              <span className="text-[#455447]">— {activeWord.meaning}</span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenWord(activeWord)}
                            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer"
                          >
                            Inspect Word
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Page Footer Call-to-Action */}
                    <div className="mt-6 pt-4 border-t border-[#E8EFE0] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        {pages.map((p, idx) => (
                          <button
                            key={p.pageNumber}
                            type="button"
                            onClick={() => handlePageSwitch(idx)}
                            className={`h-2.5 rounded-full transition-all cursor-pointer ${
                              idx === pageIndex ? 'w-7 bg-[#3B9B54]' : 'w-2.5 bg-[#D4E2CA]'
                            }`}
                            aria-label={`Go to page ${idx + 1}`}
                          />
                        ))}
                      </div>

                      {pageIndex < pages.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => handlePageSwitch(pageIndex + 1)}
                          className="px-4 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Turn to Page {pageIndex + 2}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            playSound('click');
                            setStorybookActivity('scene-recall');
                          }}
                          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Finish Book: Scene Recall & Spell Check</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* FULL STORY FLOW MODE: All Parts Continuously with Sequential Highlighting */
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8EFE0]">
                    <div className="text-xs text-[#5D6D5B]">
                      <strong className="text-[#243028]">Full Story Flow:</strong> Read or listen continuously across all {pages.length} parts, or tap "Play from Part" on any scene.
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {lesson.targetWords.map((tw) => {
                        const clean = tw.toLowerCase();
                        const isSaved = savedWordsList.includes(clean);
                        const meta = getTargetWordMeta(lesson, clean);
                        return (
                          <button
                            key={clean}
                            type="button"
                            onClick={() => {
                              speakWordWithAccent(clean, storyAccent);
                              if (!isSaved) onAddToWordBank(meta);
                            }}
                            className={`px-2 py-0.5 rounded-lg text-[11px] font-bold flex items-center gap-1 border cursor-pointer ${
                              isSaved
                                ? 'bg-[#DCF5D4] border-[#B4DFAA] text-[#205E2C]'
                                : 'bg-white border-[#DFE8D4] text-[#243028] hover:bg-[#F2F6EC]'
                            }`}
                          >
                            {isSaved ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3 text-[#3B9B54]" />}
                            <span>{clean}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    {pages.map((p, pIdx) => {
                      const isPartActive = isPlaying && activeSpokenPageIdx === pIdx;
                      const isPartPast = isPlaying && pIdx < activeSpokenPageIdx;
                      return (
                        <div
                          key={p.pageNumber}
                          ref={(el) => {
                            fullStoryPartRefs.current[pIdx] = el;
                          }}
                          className={`rounded-2xl border p-4 sm:p-5 transition-colors flex flex-col md:flex-row gap-4 ${
                            isPartActive
                              ? 'bg-[#DCF5D4]/55 border-[#3B9B54] shadow-xs'
                              : isPartPast
                              ? 'bg-[#F5F9F0] border-[#D4E2CA]'
                              : 'bg-[#FAFDF6] border-[#E8EFE0]'
                          }`}
                        >
                          <div className="md:w-44 shrink-0 space-y-2">
                            <div
                              className={`rounded-xl overflow-hidden border border-[#DFE8D4] aspect-[16/10] bg-gradient-to-br ${
                                p.sceneGradient || 'from-emerald-100 via-lime-50 to-amber-50'
                              } flex items-center justify-center`}
                            >
                              {p.imageUrl && !brokenImages[p.imageUrl] ? (
                                <img
                                  src={p.imageUrl}
                                  alt={p.sceneTitle}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <BookOpen className="w-6 h-6 text-[#3B9B54]" />
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                playSound('click');
                                playStoryFromPage(pIdx, 'full-story', playbackRate);
                              }}
                              className={`w-full px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                                isPartActive
                                  ? 'bg-[#3B9B54] text-white'
                                  : 'bg-white border border-[#DFE8D4] text-[#243028] hover:bg-[#F2F6EC]'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{isPartActive ? 'Playing Part...' : `Play from Part ${pIdx + 1}`}</span>
                            </button>
                          </div>

                          <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-bold text-[#243028]">{p.sceneTitle}</span>
                              <span className="text-[11px] text-[#5D6D5B]">{p.caption}</span>
                            </div>

                            <div className="text-lg sm:text-xl leading-relaxed font-medium text-[#2D382F] flex flex-wrap gap-x-1.5 gap-y-2">
                              {p.syncedWords.map((item, wIdx) => {
                                const isCurrentlySpoken =
                                  isPartActive && activeWordIdx === wIdx;
                                const cleanWord = item.text
                                  .toLowerCase()
                                  .replace(/[.,!?;:]/g, '');
                                const isTargetWord = lesson.targetWords.includes(cleanWord);
                                return (
                                  <button
                                    key={`${p.pageNumber}_${item.id}`}
                                    type="button"
                                    onClick={() => handleWordClick(item)}
                                    className={`px-2 py-0.5 rounded-xl transition-all cursor-pointer font-display ${
                                      isCurrentlySpoken
                                        ? 'bg-amber-300 text-[#1F2A22] font-bold scale-105 shadow-xs ring-2 ring-amber-400'
                                        : isTargetWord
                                        ? 'bg-[#DCF5D4] text-[#205E2C] font-semibold border-b-2 border-[#3B9B54]'
                                        : 'hover:bg-white'
                                    }`}
                                  >
                                    {item.text}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Moving / Synced Text Strip Directly Below Storybook Player */}
              <div className="border-t border-[#E8EFE0] bg-[#F7FAF3] px-5 py-4 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#3D523E]">
                  <span>
                    Moving Caption Track (Part {activeSpokenPageIdx + 1} of {pages.length})
                  </span>
                  <span className="font-mono text-[#5D6D5B]">
                    {isPlaying
                      ? isPausedStory
                        ? 'Paused'
                        : 'Live Speech Syncing'
                      : 'Tap Play Above or Click Any Word'}
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#DCE6D0] overflow-x-auto flex items-center gap-1.5 whitespace-nowrap custom-scroll">
                  {activeSpokenPage.syncedWords.map((w, wIdx) => {
                    const isSpoken = isPlaying && activeWordIdx === wIdx;
                    const isPast =
                      isPlaying && activeWordIdx !== null && wIdx < activeWordIdx;
                    return (
                      <button
                        key={`ticker_${activeSpokenPageIdx}_${w.id}`}
                        type="button"
                        onClick={() => handleWordClick(w)}
                        className={`px-2 py-0.5 rounded-lg text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                          isSpoken
                            ? 'bg-[#3B9B54] text-white scale-105 shadow-xs'
                            : isPast
                            ? 'text-[#243028] bg-[#ECF5E6]'
                            : 'text-[#5D6D5B] hover:bg-[#F2F6EC]'
                        }`}
                      >
                        {w.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Direct Multiple-Choice Reading Comprehension Directly Below Each Storybook */}
          {storybookActivity === 'read' && (
            <div className="bg-[#FFFDF8] rounded-3xl p-5 sm:p-6 border border-[#E2EAD6] shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-[#3B9B54]">
                    Multiple-Choice Comprehension (+15 XP each)
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#243028] font-display">
                    Check What Happened in "{lesson.title.split('·')[0].trim()}"
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-[#F2F6EC] border border-[#DFE8D4] text-xs font-mono font-bold tabular-nums text-[#205E2C]">
                  {
                    storyComprehensionList.filter((q) => compStatus[q.id] === 'correct')
                      .length
                  }
                  /{storyComprehensionList.length} correct
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {storyComprehensionList.map((q, idx) => {
                  const status = compStatus[q.id];
                  const showHint = compHints[q.id];
                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] space-y-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs sm:text-sm font-bold text-[#243028]">
                            {idx + 1}. {q.prompt}
                          </p>
                          <button
                            type="button"
                            onClick={() => void speakHumanPassage(q.prompt, { accent: storyAccent })}
                            className="p-1.5 rounded-lg bg-white border border-[#DFE8D4] text-[#3B9B54] hover:bg-[#F2F6EC] shrink-0 cursor-pointer"
                            title="Hear question"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="space-y-1.5">
                          {(q.options || [q.correctAnswer]).map((opt) => {
                            const selected = compInputs[q.id] === opt;
                            const isRightOpt =
                              opt.toLowerCase() === q.correctAnswer.toLowerCase();
                            let cls =
                              'bg-white border-[#DFE8D4] text-[#243028] hover:bg-[#F2F6EC]';
                            if (status && selected) {
                              cls =
                                status === 'correct'
                                  ? 'bg-[#3B9B54] border-[#3B9B54] text-white'
                                  : 'bg-rose-500 border-rose-500 text-white';
                            } else if (status === 'correct' && isRightOpt) {
                              cls = 'bg-[#DCF5D4] border-[#3B9B54] text-[#205E2C]';
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleCheckComprehensionChoice(q, opt)}
                                className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2 pt-1">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <button
                            type="button"
                            onClick={() =>
                              setCompHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                            }
                            className="font-bold text-[#5D6D5B] hover:text-[#243028] cursor-pointer"
                          >
                            {showHint ? 'Hide Hint' : 'Need a Hint?'}
                          </button>
                          {status === 'correct' && (
                            <span className="font-bold text-[#205E2C] flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Spot on! (+15 XP)
                            </span>
                          )}
                          {status === 'wrong' && (
                            <span className="font-semibold text-rose-700">
                              Try another option!
                            </span>
                          )}
                        </div>

                        {status === 'correct' && q.explanation && (
                          <p className="text-[11px] bg-[#DCF5D4]/80 border border-[#A6D89B] text-[#205E2C] px-3 py-2 rounded-xl font-medium">
                            {q.explanation}
                          </p>
                        )}

                        {showHint && status !== 'correct' && (
                          <p className="text-[11px] bg-amber-50 border border-amber-200 text-amber-950 px-3 py-2 rounded-xl">
                            {q.hint}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STORYBOOK ACTIVITY 2: SCENE RECALL & SPELL CHECK */}
          {storybookActivity === 'scene-recall' && (
            <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E2EAD6] shadow-xs max-w-2xl mx-auto space-y-5 text-center">
              <div className="flex items-center justify-between text-xs font-semibold text-[#5D6D5B] border-b border-[#E8EFE0] pb-3">
                <span>End-of-Book Scene Recall & Spell Check</span>
                <span className="font-mono">
                  Word {recallIndex + 1} of {recallWordList.length}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F2F6EC] border border-[#DFE8D4] space-y-2">
                <p className="text-xs font-bold text-[#455447] uppercase tracking-wider">
                  Clue from "{lesson.title}"
                </p>
                <p className="text-sm font-semibold text-[#243028]">
                  {recallWordMeta.meaning || `A key word from ${lesson.title}.`}
                </p>
                {recallWordMeta.example && (
                  <p className="text-xs text-[#5D6D5B] italic">
                    "{recallWordMeta.example.replace(new RegExp(`\\b${currentRecallWord}\\b`, 'gi'), '_____')}"
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => speakWordWithAccent(currentRecallWord, storyAccent)}
                className="px-5 py-2.5 rounded-xl bg-white border border-[#DFE8D4] hover:bg-[#F2F6EC] text-[#243028] text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#3B9B54]" />
                <span>Hear Word ({storyAccent})</span>
              </button>

              <form onSubmit={handleVerifyRecall} className="space-y-3 max-w-sm mx-auto">
                <input
                  type="text"
                  value={recallInput}
                  onChange={(e) => setRecallInput(e.target.value)}
                  placeholder="Type the word from memory..."
                  className="w-full text-center text-lg font-bold py-3 px-4 border-2 border-[#D4E2CA] rounded-2xl focus:border-[#3B9B54] focus:outline-none font-display bg-white"
                  disabled={recallStatus === 'correct'}
                />

                {recallStatus === 'wrong' && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-1">
                    <p className="font-semibold">Close! Listen again and check the clue.</p>
                    {!recallHint ? (
                      <button
                        type="button"
                        onClick={() => setRecallHint(true)}
                        className="underline font-bold cursor-pointer"
                      >
                        Show Hint ({currentRecallWord.length} letters)
                      </button>
                    ) : (
                      <p className="font-mono text-[#243028]">
                        Starts with "{currentRecallWord[0].toUpperCase()}" · {currentRecallWord.length} letters
                        {recallWordMeta.commonMistake ? ` · Watch out: ${recallWordMeta.commonMistake}` : ''}
                      </p>
                    )}
                  </div>
                )}

                {recallStatus === 'correct' && (
                  <div className="p-3 rounded-xl bg-[#DCF5D4] border border-[#B4DFAA] text-xs font-bold text-[#205E2C] flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Spot on! "{currentRecallWord}" mastered (+20 XP)</span>
                  </div>
                )}

                <div className="flex items-center justify-center gap-2 pt-1">
                  {recallStatus !== 'correct' ? (
                    <button
                      type="submit"
                      disabled={!recallInput.trim()}
                      className="px-5 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                    >
                      Check Spelling
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setRecallIndex((prev) => (prev + 1) % recallWordList.length);
                        setRecallInput('');
                        setRecallStatus('idle');
                        setRecallHint(false);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#243028] text-white text-xs font-bold cursor-pointer"
                    >
                      Next Recall Word →
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* STORYBOOK ACTIVITY 3: AUDIO CONTINUATION */}
          {storybookActivity === 'continuation' && (
            <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E2EAD6] shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E8EFE0]">
                <div>
                  <span className="text-xs font-bold text-amber-700">
                    Step {currentStepIndex + 1} of {lesson.audioSpellingFlow.length} · {activeStep.title}
                  </span>
                  <p className="text-xs text-[#5D6D5B] mt-0.5">{activeStep.instruction}</p>
                </div>
                <button
                  onClick={() =>
                    void speakHumanPassage(activeStep.targetAudioText, {
                      accent: storyAccent,
                      rate: 0.86,
                    })
                  }
                  className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-amber-600" />
                  <span>Play Audio Clip</span>
                </button>
              </div>

              {!spellingFlowCompleted ? (
                <form onSubmit={handleVerifyContinuation} className="max-w-lg mx-auto space-y-4 text-center">
                  <div className="p-4 rounded-2xl bg-[#F2F6EC] border border-[#DFE8D4] text-base sm:text-xl font-bold font-display text-[#243028]">
                    "{activeStep.givenPrefix}{' '}
                    <span className="px-2 py-0.5 rounded-lg bg-amber-200 text-amber-950">
                      {continuationInput.trim() || '_____'}
                    </span>
                    "
                  </div>

                  <input
                    type="text"
                    value={continuationInput}
                    onChange={(e) => setContinuationInput(e.target.value)}
                    placeholder="Type what continues next..."
                    className="w-full text-center text-base font-bold py-3 px-4 border-2 border-[#D4E2CA] rounded-2xl focus:border-[#3B9B54] focus:outline-none bg-white"
                    disabled={continuationStatus === 'correct'}
                  />

                  {continuationStatus === 'wrong' && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800">
                      <p className="font-semibold">Listen closely and try again.</p>
                      {!hintRevealed ? (
                        <button
                          type="button"
                          onClick={() => setHintRevealed(true)}
                          className="underline font-bold mt-1 cursor-pointer"
                        >
                          Show Spelling Hint
                        </button>
                      ) : (
                        <p className="mt-1 text-[#243028]">{activeStep.explanation}</p>
                      )}
                    </div>
                  )}

                  {continuationStatus === 'correct' && (
                    <div className="p-3 bg-[#DCF5D4] border border-[#B4DFAA] rounded-xl text-xs font-bold text-[#205E2C]">
                      Great listening! "{activeStep.expectedInput}" (+25 XP)
                    </div>
                  )}

                  <div>
                    {continuationStatus !== 'correct' ? (
                      <button
                        type="submit"
                        disabled={!continuationInput.trim()}
                        className="px-6 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                      >
                        Check Audio Spelling
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleNextContinuationStep}
                        className="px-6 py-2.5 rounded-xl bg-[#243028] text-white text-xs font-bold cursor-pointer"
                      >
                        {currentStepIndex < lesson.audioSpellingFlow.length - 1
                          ? 'Next Step →'
                          : 'Complete Continuation (+50 XP)'}
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                <div className="py-8 text-center space-y-3">
                  <p className="text-lg font-bold text-[#243028] font-display">
                    Continuation Challenge Complete!
                  </p>
                  <button
                    onClick={() => setStorybookActivity('quiz')}
                    className="px-5 py-2 rounded-xl bg-[#3B9B54] text-white text-xs font-bold cursor-pointer"
                  >
                    Go to Story Quiz →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STORYBOOK ACTIVITY 4: COMPREHENSION QUIZ */}
          {storybookActivity === 'quiz' && (
            <div className="bg-[#FFFDF8] rounded-3xl p-6 border border-[#E2EAD6] shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#243028] font-display">
                  Story Comprehension Check
                </h2>
                {isQuizSubmitted && (
                  <span className="px-3 py-1 rounded-full bg-[#DCF5D4] text-[#205E2C] text-xs font-bold">
                    Score: {quizScore}%
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {lesson.quiz.map((q, idx) => (
                  <div
                    key={q.id}
                    className="p-4 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] space-y-2.5"
                  >
                    <p className="text-sm font-bold text-[#243028]">
                      {idx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const chosen = quizAnswers[q.id] === optIdx;
                        let cls = 'bg-white text-[#2D382F] border-[#DFE8D4] hover:bg-[#F2F6EC]';
                        if (isQuizSubmitted) {
                          if (optIdx === q.correct) cls = 'bg-[#3B9B54] text-white border-[#3B9B54] font-bold';
                          else if (chosen) cls = 'bg-rose-500 text-white border-rose-500 font-bold';
                        } else if (chosen) {
                          cls = 'bg-[#243028] text-white border-[#243028] font-bold';
                        }
                        return (
                          <button
                            key={optIdx}
                            disabled={isQuizSubmitted}
                            onClick={() => {
                              playSound('click');
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            }}
                            className={`text-left p-3 rounded-xl border text-xs transition-colors cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {isQuizSubmitted && quizAnswers[q.id] !== q.correct && (
                      <p className="text-xs text-amber-900 bg-amber-50 p-2 rounded-xl border border-amber-200">
                        Hint: {q.hint}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                {!isQuizSubmitted ? (
                  <button
                    onClick={handleCheckQuiz}
                    disabled={Object.keys(quizAnswers).length < lesson.quiz.length}
                    className="px-5 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                  >
                    Check Answers
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setIsQuizSubmitted(false);
                      setQuizAnswers({});
                      setQuizScore(null);
                    }}
                    className="px-4 py-2 rounded-xl border border-[#DFE8D4] text-xs font-bold text-[#243028] cursor-pointer"
                  >
                    Try Again
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* FORMAT 3: LEVELED STORY VIDEOS & CURATED YOUTUBE CHANNELS             */}
      {/* ===================================================================== */}
      {mediaFormat === 'video-studio' && (
        <div className="space-y-4">
          {/* Compact CEFR Level Filter + Search + Live Sync + Connect Custom URL */}
          <div className="bg-[#FFFDF8] rounded-2xl p-3.5 border border-[#E2EAD6] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4] overflow-x-auto">
                {(
                  [
                    { id: 'all', label: `All Levels (${allMergedVideos.length})` },
                    {
                      id: 'A1-A2',
                      label: `Beginner A1–A2 (${allMergedVideos.filter((v) => v.cefrBand === 'A1-A2').length})`,
                    },
                    {
                      id: 'B1-B2',
                      label: `Intermediate B1–B2 (${allMergedVideos.filter((v) => v.cefrBand === 'B1-B2').length})`,
                    },
                    {
                      id: 'C1-C2',
                      label: `Advanced C1–C2 (${allMergedVideos.filter((v) => v.cefrBand === 'C1-C2').length})`,
                    },
                  ] as const
                ).map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setCefrFilter(lvl.id);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      cefrFilter === lvl.id
                        ? 'bg-[#3B9B54] text-white shadow-xs'
                        : 'text-[#5D6D5B] hover:text-[#243028]'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
                <div className="relative flex-1 sm:w-56">
                  <Search className="w-3.5 h-3.5 text-[#6B7A69] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={videoSearchQuery}
                    onChange={(e) => setVideoSearchQuery(e.target.value)}
                    placeholder="Search title, channel, or word..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-[#D4E2CA] bg-white text-xs text-[#243028] focus:outline-none focus:border-[#3B9B54]"
                  />
                </div>
                {onAddCustomVideo && (
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setShowAddYoutubeForm((prev) => !prev);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#243028] hover:bg-[#354437] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>{showAddYoutubeForm ? 'Close URL Form' : '+ Connect URL'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Channel Filter Strip (keeps 156+ videos compact and scannable!) */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E8EFE0]">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setChannelFilter('all');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  channelFilter === 'all'
                    ? 'bg-[#243028] text-white border-[#243028]'
                    : 'bg-[#F7FAF3] text-[#455447] border-[#DCE6D0] hover:bg-[#ECF3E4]'
                }`}
              >
                All Channels ({cefrFilteredVideos.length})
              </button>

              {visibleChannelsForLevel.map((ch) => {
                const count = cefrFilteredVideos.filter(
                  (v) =>
                    v.channelId === ch.id ||
                    v.channelName?.toLowerCase() === ch.name.toLowerCase()
                ).length;
                const active = channelFilter === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setChannelFilter(ch.id);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer flex items-center gap-1.5 ${
                      active
                        ? 'bg-[#DCF5D4] text-[#1F5629] border-[#3B9B54] font-bold'
                        : 'bg-white text-[#455447] border-[#E2EAD6] hover:bg-[#F7FAF3]'
                    }`}
                  >
                    <span>{ch.name}</span>
                    <span className="text-[10px] font-mono opacity-80">({count})</span>
                  </button>
                );
              })}

              {channelFilter !== 'all' && (
                <button
                  type="button"
                  disabled={isSyncingChannel}
                  onClick={() => void handleSyncActiveChannel(channelFilter)}
                  className="ml-auto px-2.5 py-1 rounded-lg bg-[#EAF6E5] border border-[#B4DFAA] text-[#225E2E] hover:bg-[#DCF5D4] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3 h-3 ${isSyncingChannel ? 'animate-spin' : ''}`} />
                  <span>{isSyncingChannel ? 'Syncing YouTube...' : 'Sync Live from YouTube'}</span>
                </button>
              )}
            </div>

            {syncNotice && (
              <p className="text-[11px] font-semibold text-[#225E2E] bg-[#EAF6E5] px-3 py-1.5 rounded-xl border border-[#CFE6C8]">
                {syncNotice}
              </p>
            )}
          </div>

          {/* Add Custom YouTube Story Form */}
          {showAddYoutubeForm && onAddCustomVideo && (
            <form
              onSubmit={handleCreateCustomYoutubeVideo}
              className="bg-[#FFFDF8] rounded-3xl p-5 border border-[#D4E2CA] shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#243028] font-display">
                    Connect Any YouTube Story URL
                  </h3>
                  <p className="text-xs text-[#5D6D5B]">
                    Paste a YouTube link, click Auto-Fill to fetch its real YouTube title & channel, and choose its CEFR level.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="md:col-span-2">
                  <label className="text-[11px] font-bold text-[#455447] block mb-1">
                    YouTube Video URL *
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="url"
                      required
                      value={customYtUrl}
                      onChange={(e) => setCustomYtUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-[#D4E2CA] bg-white text-xs font-semibold text-[#243028] focus:outline-none focus:border-[#3B9B54]"
                    />
                    <button
                      type="button"
                      disabled={!customYtUrl.trim() || isLookingUpYt}
                      onClick={() => void handleAutoLookupYoutubeUrl()}
                      className="px-2.5 py-2 rounded-xl bg-[#F2F6EC] border border-[#D4E2CA] text-xs font-bold text-[#243028] hover:bg-[#E4EED9] disabled:opacity-40 cursor-pointer shrink-0"
                    >
                      {isLookingUpYt ? '...' : 'Auto-Fill'}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#455447] block mb-1">
                    Story Title (auto-fetched if empty)
                  </label>
                  <input
                    type="text"
                    value={customYtTitle}
                    onChange={(e) => setCustomYtTitle(e.target.value)}
                    placeholder="e.g. Little Red Riding Hood"
                    className="w-full px-3 py-2 rounded-xl border border-[#D4E2CA] bg-white text-xs font-semibold text-[#243028] focus:outline-none focus:border-[#3B9B54]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#455447] block mb-1">
                    CEFR Level
                  </label>
                  <select
                    value={customYtCefr}
                    onChange={(e) => setCustomYtCefr(e.target.value as CefrBand)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D4E2CA] bg-white text-xs font-bold text-[#243028]"
                  >
                    <option value="A1-A2">Beginner (A1–A2)</option>
                    <option value="B1-B2">Intermediate (B1–B2)</option>
                    <option value="C1-C2">Advanced (C1–C2)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-[#455447] block mb-1">
                    Channel Name (optional)
                  </label>
                  <input
                    type="text"
                    value={customYtChannel}
                    onChange={(e) => setCustomYtChannel(e.target.value)}
                    placeholder="e.g. The Fable Cottage / storybooth"
                    className="w-full px-3 py-2 rounded-xl border border-[#D4E2CA] bg-white text-xs text-[#243028]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#455447] block mb-1">
                    Key Spelling Word (optional)
                  </label>
                  <input
                    type="text"
                    value={customYtWord}
                    onChange={(e) => setCustomYtWord(e.target.value)}
                    placeholder="e.g. curious"
                    className="w-full px-3 py-2 rounded-xl border border-[#D4E2CA] bg-white text-xs text-[#243028]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#455447] block mb-1">
                    Moving Captions / Transcript (optional)
                  </label>
                  <input
                    type="text"
                    value={customYtCaptionText}
                    onChange={(e) => setCustomYtCaptionText(e.target.value)}
                    placeholder="Paste 2–3 sentences for moving captions..."
                    className="w-full px-3 py-2 rounded-xl border border-[#D4E2CA] bg-white text-xs text-[#243028]"
                  />
                </div>
              </div>

              {customYtError && (
                <p className="text-xs font-semibold text-rose-700">{customYtError}</p>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold cursor-pointer"
                >
                  Save to Video Stories
                </button>
              </div>
            </form>
          )}

          {/* Compact Scrollable Video Thumbnail Shelf (12+ videos per channel cleanly organized) */}
          {sortedVideos.length === 0 ? (
            <div className="bg-[#FFFDF8] rounded-2xl p-6 border border-[#E2EAD6] text-center space-y-2">
              <p className="text-sm font-bold text-[#243028]">
                No story videos matched "{videoSearchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setVideoSearchQuery('');
                  setChannelFilter('all');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-[#3B9B54] text-white text-xs font-bold cursor-pointer"
              >
                Reset Search & Filters
              </button>
            </div>
          ) : (
            <div className="bg-[#FFFDF8] rounded-2xl p-3 border border-[#E2EAD6] space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-[#243028]">
                  Showing {sortedVideos.length} Story Episodes
                  {channelFilter !== 'all'
                    ? ` · ${
                        CURATED_CEFR_YOUTUBE_CHANNELS.find((c) => c.id === channelFilter)?.name ||
                        ''
                      }`
                    : ''}
                </span>
                <span className="text-[11px] text-[#5D6D5B]">Scroll horizontally to pick any story</span>
              </div>

              <div className="flex gap-2.5 overflow-x-auto pb-2 custom-scroll">
                {sortedVideos.map((v) => {
                  const active = activeVideo && v.id === activeVideo.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setSelectedVideoId(v.id);
                        setShowVideoFallbackCard(false);
                        setVideoCaptionSec(0);
                        setIsVideoCaptionPlaying(false);
                        setPauseSpellInput('');
                        setPauseSpellStatus('idle');
                        setPauseSpellHint(false);
                      }}
                      className={`w-56 shrink-0 rounded-2xl border p-2 text-left transition-all cursor-pointer flex flex-col gap-2 ${
                        active
                          ? 'bg-[#DCF5D4]/65 border-[#3B9B54] shadow-xs'
                          : 'bg-[#FAFDF6] border-[#E2EAD6] hover:border-[#B9CEAE]'
                      }`}
                    >
                      <div className="relative rounded-xl overflow-hidden aspect-video bg-[#EAF2E3] border border-[#DFE8D4]">
                        {v.posterImage && !brokenImages[v.posterImage] ? (
                          <img
                            src={v.posterImage}
                            alt={v.title}
                            loading="lazy"
                            onError={() =>
                              setBrokenImages((prev) => ({
                                ...prev,
                                [v.posterImage!]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Video className="w-6 h-6 text-[#3B9B54]" />
                          </div>
                        )}
                        <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/75 text-white text-[10px] font-mono">
                          {v.durationLabel}
                        </span>
                        {v.cefrBand && (
                          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-white/95 text-[#205E2C] text-[10px] font-bold">
                            {v.cefrBand}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <span className="text-[10px] font-bold text-[#3B9B54] block truncate">
                          {v.channelName || v.theme}
                        </span>
                        <span className="text-xs font-bold text-[#243028] line-clamp-2 leading-snug block">
                          {v.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeVideo && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Video Player + Moving Captions + Story Comprehension */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-[#FFFDF8] rounded-3xl p-4 sm:p-5 border border-[#E2EAD6] shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-bold text-[#3B9B54]">
                      <span>{activeVideo.cefrBand || 'All Levels'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeVideo.channelName || activeVideo.theme}</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#243028] font-display">
                      {activeVideo.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#6B7A69]">{activeVideo.durationLabel}</span>
                    <button
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setShowVideoFallbackCard((prev) => !prev);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#F2F6EC] border border-[#DFE8D4] text-[11px] font-bold text-[#243028] cursor-pointer"
                    >
                      {showVideoFallbackCard ? 'Show Video Player' : 'Video blocked? Audio Backup'}
                    </button>
                  </div>
                </div>

                {/* Responsive Player OR Safe Companion Audio Backup */}
                {showVideoFallbackCard ? (
                  <div className="rounded-2xl border border-[#DFE8D4] bg-[#FAFDF6] p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#243028]">
                        In-App Studio Audio & Story Companion
                      </span>
                      <a
                        href={activeVideo.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-[#3B9B54] text-white text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <span>Open on YouTube</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <p className="text-xs text-[#455447] leading-relaxed">
                      {activeVideo.description}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        void speakHumanPassage(
                          `${activeVideo.title}. ${activeVideoCaptions.map((c) => c.text).join(' ')}`,
                          { accent: storyAccent, rate: 0.95 }
                        )
                      }
                      className="px-4 py-2 rounded-xl bg-[#243028] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Hear Full Story Summary ({storyAccent})</span>
                    </button>
                  </div>
                ) : (
                  <div className="rounded-2xl overflow-hidden border border-[#DFE8D4] bg-slate-900 aspect-video">
                    {toYoutubeEmbedUrl(activeVideo.videoUrl) ? (
                      <iframe
                        src={toYoutubeEmbedUrl(activeVideo.videoUrl)!}
                        title={activeVideo.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : isDirectVideoFile(activeVideo.videoUrl) ? (
                      <video
                        controls
                        poster={activeVideo.posterImage}
                        src={activeVideo.videoUrl}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white space-y-3">
                        <Video className="w-10 h-10 text-emerald-400" />
                        <p className="text-xs text-slate-200 max-w-sm">
                          Open this external video link directly, then use the moving captions and comprehension check below.
                        </p>
                        <a
                          href={activeVideo.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl bg-[#3B9B54] text-white text-xs font-bold inline-flex items-center gap-1.5"
                        >
                          <span>Watch Video</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                  {/* MOVING / SYNCED TEXT DIRECTLY BELOW THE VIDEO PLAYER */}
                <div className="rounded-2xl border border-[#DCE6D0] bg-[#F7FAF3] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleToggleVideoCaptionPlayback}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer text-white ${
                          isVideoCaptionPlaying
                            ? 'bg-amber-500 hover:bg-amber-600'
                            : 'bg-[#3B9B54] hover:bg-[#318547]'
                        }`}
                      >
                        {isVideoCaptionPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5" />
                            <span>Pause Synced Text</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 ml-0.5" />
                            <span>Play Moving Text ({storyAccent})</span>
                          </>
                        )}
                      </button>
                      <span className="text-[11px] font-mono tabular-nums text-[#5D6D5B]">
                        Cue {Math.min(activeVideoCueIdx + 1, activeVideoCaptions.length)}/{activeVideoCaptions.length} · {Math.round(videoCaptionSec)}s
                      </span>
                    </div>

                    <span className="text-[11px] text-[#5D6D5B]">
                      Tap any word to inspect · Tap any cue line to play from there
                    </span>
                  </div>

                  {/* Active Moving Line Highlight (Word-by-Word Tracked) */}
                  {currentVideoCue && (
                    <div className="p-3 rounded-xl bg-white border border-[#CFE0C5] flex flex-wrap gap-1.5 items-center">
                      {currentVideoCue.text.split(/\s+/).filter(Boolean).map((rawToken, wIdx) => {
                        const cleanWord = rawToken.replace(/[.,!?;:"]/g, '').toLowerCase();
                        const matchedKv = activeVideo.keyVocab.find(
                          (k) => k.word.toLowerCase() === cleanWord
                        );
                        const isSpokenNow = isVideoCaptionPlaying && activeVideoWordIdx === wIdx;
                        return (
                          <button
                            key={`${currentVideoCue.id}_${wIdx}`}
                            type="button"
                            onClick={() => {
                              if (!cleanWord) return;
                              speakWordWithAccent(cleanWord, storyAccent, false);
                              onOpenWord({
                                id: Date.now() + wIdx,
                                text: cleanWord,
                                time: 0,
                                end: 0,
                                ipaUS: matchedKv?.ipaUS,
                                ipaUK: matchedKv?.ipaUK,
                                pos: matchedKv?.pos,
                                meaning:
                                  matchedKv?.meaning ||
                                  `Word spotted in "${activeVideo.title}".`,
                                example: matchedKv?.example || currentVideoCue.text,
                                theme: activeVideo.theme,
                              });
                            }}
                            className={`px-1.5 py-0.5 rounded-lg text-sm sm:text-base font-semibold cursor-pointer transition-all ${
                              isSpokenNow
                                ? 'bg-amber-300 text-[#1F2A22] font-bold scale-105 ring-2 ring-amber-400'
                                : matchedKv
                                ? 'bg-[#DCF5D4] text-[#205E2C] font-bold hover:bg-[#CBEBC0]'
                                : 'text-[#243028] hover:bg-[#F2F6EC]'
                            }`}
                          >
                            {rawToken}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Clickable Cue Timeline Strip */}
                  <div className="space-y-1 max-h-36 overflow-y-auto custom-scroll pr-1">
                    {activeVideoCaptions.map((cue, cIdx) => {
                      const isCurrent = currentVideoCue?.id === cue.id;
                      return (
                        <button
                          key={cue.id}
                          ref={(el) => {
                            videoCueRefs.current[cIdx] = el;
                          }}
                          type="button"
                          onClick={() => {
                            playSound('click');
                            startVideoCaptionsFromCue(cIdx);
                          }}
                          className={`w-full text-left px-3 py-1.5 rounded-xl text-xs transition-colors flex items-start gap-2 cursor-pointer ${
                            isCurrent
                              ? 'bg-[#DCF5D4]/80 border border-[#8ECC83] font-bold text-[#1F3F26]'
                              : 'bg-white/70 border border-transparent text-[#5D6D5B] hover:bg-white'
                          }`}
                        >
                          <span className="font-mono tabular-nums text-[10px] px-1.5 py-0.5 rounded bg-white border border-[#DFE8D4] shrink-0">
                            {cIdx + 1}
                          </span>
                          <span className="leading-snug">{cue.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5D6D5B]">
                  <p className="leading-relaxed">{activeVideo.description}</p>
                  <a
                    href={activeVideo.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#3B9B54] hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* MULTIPLE-CHOICE COMPREHENSION DIRECTLY BELOW EACH VIDEO */}
              <div className="bg-[#FFFDF8] rounded-3xl p-5 border border-[#E2EAD6] shadow-xs space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#3B9B54]">
                      Multiple-Choice Comprehension (+15 XP each)
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-[#243028] font-display">
                      Understand Characters, Motives & Details
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-xl bg-[#F2F6EC] border border-[#DFE8D4] text-xs font-mono font-bold tabular-nums text-[#205E2C]">
                    {
                      videoComprehensionList.filter((q) => compStatus[q.id] === 'correct')
                        .length
                    }
                    /{videoComprehensionList.length} correct
                  </span>
                </div>

                <div className="space-y-3">
                  {videoComprehensionList.map((q, idx) => {
                    const status = compStatus[q.id];
                    const showHint = compHints[q.id];
                    return (
                      <div
                        key={q.id}
                        className="p-3.5 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs sm:text-sm font-bold text-[#243028]">
                            {idx + 1}. {q.prompt}
                          </p>
                          <button
                            type="button"
                            onClick={() => void speakHumanPassage(q.prompt, { accent: storyAccent })}
                            className="p-1.5 rounded-lg bg-white border border-[#DFE8D4] text-[#3B9B54] hover:bg-[#F2F6EC] shrink-0 cursor-pointer"
                            title="Hear question"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="space-y-1.5">
                          {(q.options || [q.correctAnswer]).map((opt) => {
                            const selected = compInputs[q.id] === opt;
                            const isRightOpt =
                              opt.toLowerCase() === q.correctAnswer.toLowerCase();
                            let cls =
                              'bg-white border-[#DFE8D4] text-[#243028] hover:bg-[#F2F6EC]';
                            if (status && selected) {
                              cls =
                                status === 'correct'
                                  ? 'bg-[#3B9B54] border-[#3B9B54] text-white'
                                  : 'bg-rose-500 border-rose-500 text-white';
                            } else if (status === 'correct' && isRightOpt) {
                              cls = 'bg-[#DCF5D4] border-[#3B9B54] text-[#205E2C]';
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleCheckComprehensionChoice(q, opt)}
                                className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <button
                            type="button"
                            onClick={() =>
                              setCompHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                            }
                            className="font-bold text-[#5D6D5B] hover:text-[#243028] cursor-pointer"
                          >
                            {showHint ? 'Hide Hint' : 'Show Clue'}
                          </button>
                          {status === 'correct' && (
                            <span className="font-bold text-[#205E2C] flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Spot on! (+15 XP)
                            </span>
                          )}
                          {status === 'wrong' && (
                            <span className="font-semibold text-rose-700">
                              Check the moving captions above and retry!
                            </span>
                          )}
                        </div>

                        {status === 'correct' && q.explanation && (
                          <p className="text-[11px] bg-[#DCF5D4]/80 border border-[#A6D89B] text-[#205E2C] px-3 py-2 rounded-xl font-medium">
                            {q.explanation}
                          </p>
                        )}

                        {showHint && status !== 'correct' && (
                          <p className="text-[11px] bg-amber-50 border border-amber-200 text-amber-950 px-3 py-2 rounded-xl">
                            {q.hint}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Pause & Spell Check */}
              <div className="bg-[#FFFDF8] rounded-3xl p-5 border border-[#E2EAD6] shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#243028] font-display">
                    Pause & Spell Check
                  </h3>
                  <button
                    type="button"
                    onClick={() => speakWordWithAccent(activeVideo.pauseAndSpell.word, storyAccent)}
                    className="px-3 py-1 rounded-xl bg-[#F2F6EC] text-xs font-bold text-[#243028] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#3B9B54]" />
                    <span>Hear Target Word</span>
                  </button>
                </div>

                <p className="text-xs text-[#455447] italic">
                  "{activeVideo.pauseAndSpell.sentence}"
                </p>

                <form onSubmit={handleCheckPauseSpell} className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={pauseSpellInput}
                    onChange={(e) => setPauseSpellInput(e.target.value)}
                    placeholder="Type the word after watching..."
                    className="flex-1 min-w-[180px] text-sm font-bold px-3.5 py-2.5 rounded-xl border border-[#D4E2CA] bg-white focus:outline-none focus:border-[#3B9B54]"
                    disabled={pauseSpellStatus === 'correct'}
                  />
                  <button
                    type="submit"
                    disabled={!pauseSpellInput.trim() || pauseSpellStatus === 'correct'}
                    className="px-4 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                  >
                    Check Spelling
                  </button>
                  <button
                    type="button"
                    onClick={() => setPauseSpellHint((prev) => !prev)}
                    className="px-3 py-2.5 rounded-xl bg-[#F2F6EC] text-xs font-bold text-[#455447] cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                </form>

                {pauseSpellHint && (
                  <p className="text-xs text-amber-900 bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                    Hint: {activeVideo.pauseAndSpell.hint}
                  </p>
                )}

                {pauseSpellStatus === 'correct' && (
                  <p className="text-xs font-bold text-[#205E2C] bg-[#DCF5D4] p-2.5 rounded-xl">
                    Awesome! You spelled "{activeVideo.pauseAndSpell.word}" accurately (+25 XP).
                  </p>
                )}

                {pauseSpellStatus === 'wrong' && (
                  <p className="text-xs font-semibold text-rose-700">
                    Not quite yet — click "Hear Target Word" or check the hint!
                  </p>
                )}
              </div>
            </div>

            {/* Timestamped Focus Prompts + Key Vocabulary Cards + Curated CEFR Channels */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#FFFDF8] rounded-3xl p-5 border border-[#E2EAD6] shadow-xs space-y-3">
                <h3 className="text-sm font-bold text-[#243028] font-display flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#3B9B54]" />
                  <span>Timestamped Focus Prompts</span>
                </h3>
                <div className="space-y-2">
                  {activeVideo.focusPrompts.map((fp, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] flex items-start gap-2.5 text-xs"
                    >
                      <span className="font-mono font-bold px-2 py-0.5 rounded-md bg-[#DCF5D4] text-[#205E2C] shrink-0">
                        {fp.timeLabel}
                      </span>
                      <p className="text-[#2D382F] leading-relaxed">{fp.prompt}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FFFDF8] rounded-3xl p-5 border border-[#E2EAD6] shadow-xs space-y-3">
                <h3 className="text-sm font-bold text-[#243028] font-display">
                  Key Vocabulary Cards
                </h3>
                <div className="space-y-2.5">
                  {activeVideo.keyVocab.map((kv) => {
                    const clean = kv.word.toLowerCase();
                    const isSaved = savedWordsList.includes(clean);
                    return (
                      <div
                        key={kv.word}
                        className="p-3.5 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#243028] font-display capitalize">
                              {kv.word}
                            </span>
                            {kv.ipaUS && (
                              <span className="text-[11px] font-mono text-[#6B7A69]">
                                {storyAccent === 'UK' && kv.ipaUK ? kv.ipaUK : kv.ipaUS}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => speakWordWithAccent(clean, storyAccent)}
                              className="p-1.5 rounded-lg bg-white border border-[#DFE8D4] text-[#3B9B54] hover:bg-[#F2F6EC] cursor-pointer"
                              title={`Pronounce ${kv.word}`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() =>
                                addSimpleWordToBank(clean, activeVideo.theme, kv.meaning, kv.example)
                              }
                              disabled={isSaved}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                                isSaved
                                  ? 'bg-[#DCF5D4] text-[#205E2C]'
                                  : 'bg-[#3B9B54] text-white hover:bg-[#318547]'
                              }`}
                            >
                              {isSaved ? 'Saved ✓' : '+ Word Bank'}
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-[#455447]">{kv.meaning}</p>
                        <p className="text-[11px] text-[#6B7A69] italic">"{kv.example}"</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Curated Storyboard Channels Directory (A1-A2, B1-B2, C1-C2) */}
              <div className="bg-[#FFFDF8] rounded-3xl p-5 border border-[#E2EAD6] shadow-xs space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#243028] font-display">
                      Curated YouTube Story Channels
                    </h3>
                    <p className="text-[11px] text-[#5D6D5B]">
                      Explore {cefrFilter === 'all' ? 'all CEFR levels' : cefrFilter} & paste any favorite story URL above.
                    </p>
                  </div>
                </div>

                <div className="space-y-2 max-h-80 overflow-y-auto custom-scroll pr-1">
                  {CURATED_CEFR_YOUTUBE_CHANNELS.filter(
                    (ch) => cefrFilter === 'all' || ch.cefrBand === cefrFilter
                  ).map((ch) => (
                    <div
                      key={ch.id}
                      className="p-3 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-[#3B9B54] uppercase tracking-wider">
                            {ch.levelLabel}
                          </span>
                          <h4 className="text-xs font-bold text-[#243028] truncate">
                            {ch.name}
                          </h4>
                        </div>
                        <a
                          href={ch.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#DFE8D4] text-[11px] font-bold text-[#243028] hover:bg-[#F2F6EC] inline-flex items-center gap-1 shrink-0"
                        >
                          <span>Channel</span>
                          <ExternalLink className="w-3 h-3 text-[#3B9B54]" />
                        </a>
                      </div>
                      <p className="text-[11px] text-[#5D6D5B] leading-snug">{ch.focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* FORMAT 4: CURATED WEB BOOKS & EXTERNAL LIBRARY                        */}
      {/* ===================================================================== */}
      {mediaFormat === 'web-books' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Curated Reading Shelf */}
          <div className="lg:col-span-5 space-y-2.5">
            {filteredBooks.map((book) => {
              const active = activeBook?.id === book.id;
              return (
                <button
                  key={book.id}
                  onClick={() => {
                    playSound('click');
                    setSelectedBookId(book.id);
                    setTryIframePreview(false);
                    setBookResponseInput('');
                    setBookResponseSaved(false);
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                    active
                      ? 'bg-[#DCF5D4]/60 border-[#3B9B54] shadow-xs'
                      : 'bg-[#FFFDF8] border-[#E2EAD6] hover:border-[#B9CEAE]'
                  }`}
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#DFE8D4] bg-[#F2F6EC] shrink-0 flex items-center justify-center">
                    {book.coverImage && !brokenImages[book.coverImage] ? (
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [book.coverImage!]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <BookMarked className="w-6 h-6 text-[#3B9B54]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-bold text-[#3B9B54] truncate">
                        {book.sourceName || 'External Library'}
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-white border border-[#DFE8D4] text-[10px] font-semibold text-[#5D6D5B] shrink-0">
                        {book.targetTrack === 'all'
                          ? 'All Tracks'
                          : book.targetTrack === 'phonics-starter'
                          ? 'Phonics'
                          : 'Writer'}
                      </span>
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#243028] font-display leading-snug">
                      {book.title}
                    </h3>
                    <p className="text-[11px] text-[#5D6D5B] line-clamp-2">
                      {book.description || book.postReadingPrompt}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Storyberries / External Book Reader + Companion Word Bank & Post-Reading Check */}
          {activeBook && (
            <div className="lg:col-span-7 bg-[#FFFDF8] rounded-3xl p-5 sm:p-6 border border-[#E2EAD6] shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#E8EFE0]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#3B9B54]">
                    <span>{activeBook.sourceName || 'Curated Reading Resource'}</span>
                    {activeBook.author && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#5D6D5B] font-medium">{activeBook.author}</span>
                      </>
                    )}
                    {activeBook.readingTime && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#5D6D5B] font-medium">{activeBook.readingTime}</span>
                      </>
                    )}
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#243028] font-display mt-0.5">
                    {activeBook.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setTryIframePreview((prev) => !prev)}
                    className="px-3 py-1.5 rounded-xl border border-[#DFE8D4] bg-[#F2F6EC] text-xs font-bold text-[#243028] cursor-pointer"
                  >
                    {tryIframePreview ? 'Show Story Reader' : 'Try Live Site Frame'}
                  </button>
                  <a
                    href={activeBook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <span>Open Book Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Clean Fallback Card OR Optional Embedded Iframe */}
              {tryIframePreview ? (
                <div className="space-y-2">
                  <div className="rounded-2xl overflow-hidden border border-[#DFE8D4] bg-white h-72">
                    <iframe
                      src={activeBook.url}
                      title={activeBook.title}
                      className="w-full h-full"
                      sandbox="allow-scripts allow-same-origin allow-popups"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#5D6D5B] bg-[#FAFDF6] px-3 py-2 rounded-xl border border-[#E8EFE0]">
                    <span>
                      Some book websites block iframes for security — read the curated Storyberries chapters below or open in a new tab.
                    </span>
                    <a
                      href={activeBook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#3B9B54] underline inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Open in New Tab</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFDF6] border border-[#E8EFE0] flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-28 h-24 rounded-xl overflow-hidden border border-[#DFE8D4] bg-[#DCF5D4] shrink-0 flex items-center justify-center">
                    {activeBook.coverImage && !brokenImages[activeBook.coverImage] ? (
                      <img
                        src={activeBook.coverImage}
                        alt={activeBook.title}
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [activeBook.coverImage!]: true,
                          }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <BookOpen className="w-8 h-8 text-[#3B9B54]" />
                    )}
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <p className="text-xs text-[#2D382F] leading-relaxed">
                      {activeBook.description ||
                        'Read the in-app chapters with natural human voice below, or open Storyberries in a new tab for full illustrations.'}
                    </p>
                    <a
                      href={activeBook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#243028] text-white text-xs font-bold"
                    >
                      <span>Read Full Site "{activeBook.title.split('(')[0].trim()}"</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* In-App Storyberries / Companion Chapter Reader with Unified Human Voice */}
              {activeBook.companionStoryPages && activeBook.companionStoryPages.length > 0 && (
                <div className="space-y-2.5">
                  <span className="text-xs font-bold text-[#243028] block">
                    In-App Story Reader & Read-Aloud ({storyAccent} Human Voice)
                  </span>
                  <div className="space-y-2.5">
                    {activeBook.companionStoryPages.map((pg, chIdx) => {
                      const isReadingChapter = playingChapterIdx === chIdx;
                      return (
                        <div
                          key={chIdx}
                          className={`p-4 rounded-2xl border space-y-2 transition-colors ${
                            isReadingChapter
                              ? 'bg-[#DCF5D4]/70 border-[#3B9B54]'
                              : 'bg-[#FAFDF6] border-[#E8EFE0]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#225E2E]">
                              {pg.chapterTitle}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                playSound('click');
                                if (isReadingChapter) {
                                  stopSpeech();
                                  setPlayingChapterIdx(null);
                                  return;
                                }
                                setPlayingChapterIdx(chIdx);
                                void speakHumanPassage(pg.text, {
                                  accent: storyAccent,
                                  rate: 0.94,
                                  onEnd: () =>
                                    setPlayingChapterIdx((prev) =>
                                      prev === chIdx ? null : prev
                                    ),
                                });
                              }}
                              className={`px-3 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1.5 cursor-pointer ${
                                isReadingChapter
                                  ? 'bg-amber-500 text-white'
                                  : 'bg-white border border-[#DFE8D4] text-[#243028] hover:bg-[#F2F6EC]'
                              }`}
                            >
                              {isReadingChapter ? (
                                <>
                                  <Pause className="w-3 h-3" />
                                  <span>Stop</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-3 h-3 text-[#3B9B54]" />
                                  <span>Read Aloud</span>
                                </>
                              )}
                            </button>
                          </div>
                          <p className="text-sm text-[#2D382F] leading-relaxed">{pg.text}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Companion Target Word Bank */}
              <div className="p-4 rounded-2xl bg-[#F2F6EC] border border-[#DFE8D4] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#243028]">
                    Companion Target Words (Add to {studentName.split(' ')[0]}'s Word Bank)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      activeBook.targetWords.forEach((tw) => {
                        if (!savedWordsList.includes(tw.toLowerCase())) {
                          addSimpleWordToBank(tw, 'School & Learning');
                        }
                      });
                    }}
                    className="text-[11px] font-bold text-[#3B9B54] hover:underline cursor-pointer"
                  >
                    + Save All Words
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeBook.targetWords.map((tw) => {
                    const clean = tw.toLowerCase();
                    const saved = savedWordsList.includes(clean);
                    return (
                      <div
                        key={clean}
                        className="flex items-center rounded-xl border border-[#DFE8D4] bg-white overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => speakWordWithAccent(clean, storyAccent)}
                          className="px-2.5 py-1.5 text-xs font-bold text-[#243028] flex items-center gap-1 hover:bg-[#FAFDF6] cursor-pointer"
                        >
                          <Volume2 className="w-3 h-3 text-[#3B9B54]" />
                          <span>{clean}</span>
                        </button>
                        <button
                          type="button"
                          disabled={saved}
                          onClick={() => addSimpleWordToBank(clean, 'School & Learning')}
                          className={`px-2 py-1.5 text-[11px] font-bold border-l border-[#E8EFE0] cursor-pointer ${
                            saved
                              ? 'bg-[#DCF5D4] text-[#205E2C]'
                              : 'text-[#3B9B54] hover:bg-[#F2F6EC]'
                          }`}
                        >
                          {saved ? 'Saved' : '+Add'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Post-Reading Check */}
              <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#E2EAD6] space-y-2.5">
                <h3 className="text-xs font-bold text-[#243028]">Post-Reading Check</h3>
                <p className="text-xs text-[#455447]">{activeBook.postReadingPrompt}</p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={bookResponseInput}
                    onChange={(e) => {
                      setBookResponseInput(e.target.value);
                      setBookResponseSaved(false);
                    }}
                    placeholder="Write your short reflection or sentence..."
                    className="flex-1 text-xs px-3 py-2.5 rounded-xl border border-[#D4E2CA] bg-white focus:outline-none focus:border-[#3B9B54]"
                  />
                  <button
                    type="button"
                    disabled={!bookResponseInput.trim()}
                    onClick={() => {
                      playSound('success');
                      setBookResponseSaved(true);
                      onCompletedStep(25);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold disabled:opacity-50 cursor-pointer shrink-0"
                  >
                    {bookResponseSaved ? 'Completed ✓ (+25 XP)' : 'Submit Check'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
