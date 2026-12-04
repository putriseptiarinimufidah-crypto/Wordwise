import React, { useState, useEffect, useRef } from 'react';
import {
  INITIAL_LESSON,
  LESSON_CATALOG,
  INITIAL_STUDENTS_ROSTER,
  INITIAL_SUBMISSION,
  DAILY_MISSIONS,
  SAMPLE_DIGRAPH_CHALLENGES,
  INITIAL_PODCASTS,
  INITIAL_VIDEOS,
  INITIAL_EXTERNAL_BOOKS,
  DIALOGUE_SCENARIOS,
  GRAMMAR_HUB_TOPICS,
  createInitialWordBankByStudent,
  createInitialSpellingTasksByStudent,
  createInitialLessonsByStudent,
  createInitialSubmissionsByStudent,
  createInitialMissionsByStudent,
  mergeOpenWordBankForStudent,
  mergeOpenSpellingTasksForStudent,
  enrichWordBankEntry,
  INDONESIAN_WORD_TRANSLATIONS,
  INITIAL_READING_HUB_PASSAGES,
  READING_HUB_SOURCES,
} from './mockData';
import {
  AgeGroup,
  DailyMissionTheme,
  DifficultyTier,
  ExternalBookItem,
  LearnerTrack,
  LearningStylePreference,
  Lesson,
  SpellingTask,
  StorybookPage,
  StudentProfile,
  SyncedWord,
  VideoLesson,
  WordBankEntry,
  WordTheme,
  WritingIssue,
  WritingSubmission,
} from './types';
import { playSound } from './utils/audio';
import { buildSpellingTaskFromWordEntry } from './utils/spellingHelpers';
import {
  AGE_GROUP_OPTIONS,
  analyzeGoalDeterministic,
  deriveTrackFromFocusProfile,
  formatAgeGroupLabel,
  normalizeAgeGroup,
  normalizeFocusProfileFromPayload,
} from './utils/goalAnalyzer';
import { ListenReadModule } from './components/ListenReadModule';
import { ReadingHubModule } from './components/ReadingHubModule';
import { PodcastDictationModule } from './components/PodcastDictationModule';
import { DialoguesModule } from './components/DialoguesModule';
import { GrammarHubModule } from './components/GrammarHubModule';
import { DigraphBlendingModule } from './components/DigraphBlendingModule';
import { WordExplorerModule } from './components/WordExplorerModule';
import { FlashcardsModule } from './components/FlashcardsModule';
import { SpellingLabModule } from './components/SpellingLabModule';
import { SubwaySurfGameModule } from './components/SubwaySurfGameModule';
import { WritingStudioModule } from './components/WritingStudioModule';
import { StudentProgressModule } from './components/StudentProgressModule';
import { TeacherPortal } from './components/TeacherPortal';
import { WordDetailModal } from './components/WordDetailModal';
import { LandingExploreHub, ExploreTarget } from './components/LandingExploreHub';
import {
  LearnerSetupModal,
  LearnerSetupResult,
} from './components/LearnerSetupModal';
import {
  CheckCircle,
  AlertTriangle,
  BookOpen,
  ChevronDown,
  SlidersHorizontal,
} from 'lucide-react';

const STORAGE_KEY = 'wordwise_workspace_v3';

type StudentNavTab =
  | 'dashboard'
  | 'listen-read'
  | 'reading-hub'
  | 'podcast-dictation'
  | 'dialogues'
  | 'diagraph-blending'
  | 'word-explorer'
  | 'flashcards'
  | 'grammar-hub'
  | 'spelling-lab'
  | 'subway-game'
  | 'writing-studio'
  | 'progress';

interface PersistedWorkspace {
  selectedStudentId: string;
  students: StudentProfile[];
  wordBankByStudent: Record<string, WordBankEntry[]>;
  spellingTasksByStudent: Record<string, SpellingTask[]>;
  lessonsCatalogByStudent: Record<string, Record<string, Lesson>>;
  submissionsByStudent: Record<string, WritingSubmission>;
  selectedMissionByStudent: Record<string, DailyMissionTheme>;
  externalBooks: ExternalBookItem[];
  customVideos: VideoLesson[];
}

function buildFreshWorkspace(): PersistedWorkspace {
  const students = INITIAL_STUDENTS_ROSTER.map((s) => ({ ...s }));
  const wordBankByStudent = createInitialWordBankByStudent(students);
  const spellingTasksByStudent = createInitialSpellingTasksByStudent(
    students,
    wordBankByStudent
  );
  const lessonsCatalogByStudent = createInitialLessonsByStudent(students);
  const submissionsByStudent = createInitialSubmissionsByStudent(students);
  const selectedMissionByStudent = createInitialMissionsByStudent(students);

  return {
    selectedStudentId: students[0].id,
    students,
    wordBankByStudent,
    spellingTasksByStudent,
    lessonsCatalogByStudent,
    submissionsByStudent,
    selectedMissionByStudent,
    externalBooks: INITIAL_EXTERNAL_BOOKS.map((b) => ({ ...b })),
    customVideos: [],
  };
}

function loadWorkspace(): PersistedWorkspace {
  const fresh = buildFreshWorkspace();
  if (typeof window === 'undefined') return fresh;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    const parsed = JSON.parse(raw) as Partial<PersistedWorkspace>;
    if (!parsed || !Array.isArray(parsed.students) || parsed.students.length === 0) {
      return fresh;
    }

    const students: StudentProfile[] = parsed.students.map((s) => {
      const track: LearnerTrack =
        s.track === 'phonics-starter' ? 'phonics-starter' : 'retrieval-writer';
      const inferredAgeGroup: AgeGroup = normalizeAgeGroup(
        s.ageGroup,
        s.age,
        s.id
      );
      const isDefaultDasher =
        s.id === 'std_dasher' && s.age === 8 && s.grade === 'Grade 3 (Room 3-A)';
      const customGoalNote =
        s.customGoalNote || s.goal || s.improvementArea || 'Balanced literacy practice';
      const learningStyle: LearningStylePreference = s.learningStyle || 'balanced';
      const focusProfile = s.focusProfile
        ? normalizeFocusProfileFromPayload(
            s.focusProfile,
            inferredAgeGroup,
            customGoalNote,
            learningStyle
          )
        : analyzeGoalDeterministic(inferredAgeGroup, customGoalNote, learningStyle);

      return {
        ...s,
        track,
        age: isDefaultDasher ? 6 : s.age,
        grade: isDefaultDasher ? 'Dasher 5 (Ages 3–7)' : s.grade,
        ageGroup: inferredAgeGroup,
        customGoalNote,
        learningStyle,
        focusProfile,
      };
    });

    const selectedStudentId =
      parsed.selectedStudentId && students.some((s) => s.id === parsed.selectedStudentId)
        ? parsed.selectedStudentId
        : students[0].id;

    const mergedWordBanks: Record<string, WordBankEntry[]> = {
      ...fresh.wordBankByStudent,
      ...(parsed.wordBankByStudent || {}),
    };
    const mergedSpellingTasks: Record<string, SpellingTask[]> = {
      ...fresh.spellingTasksByStudent,
      ...(parsed.spellingTasksByStudent || {}),
    };
    const mergedLessonsByStudent: Record<string, Record<string, Lesson>> = {
      ...fresh.lessonsCatalogByStudent,
    };

    for (const st of students) {
      const baseBank = mergedWordBanks[st.id] || fresh.wordBankByStudent[st.id] || [];
      const fullBank = mergeOpenWordBankForStudent(baseBank, st.id);
      mergedWordBanks[st.id] = fullBank;

      const baseTasks = mergedSpellingTasks[st.id] || fresh.spellingTasksByStudent[st.id] || [];
      mergedSpellingTasks[st.id] = mergeOpenSpellingTasksForStudent(
        baseTasks,
        fullBank,
        st.track,
        st.focusProfile?.difficultyTier || 'intermediate',
        st.id
      );

      mergedLessonsByStudent[st.id] = {
        ...LESSON_CATALOG,
        ...(fresh.lessonsCatalogByStudent[st.id] || {}),
        ...(parsed.lessonsCatalogByStudent?.[st.id] || {}),
      };
    }

    return {
      selectedStudentId,
      students,
      wordBankByStudent: mergedWordBanks,
      spellingTasksByStudent: mergedSpellingTasks,
      lessonsCatalogByStudent: mergedLessonsByStudent,
      submissionsByStudent: {
        ...fresh.submissionsByStudent,
        ...(parsed.submissionsByStudent || {}),
      },
      selectedMissionByStudent: {
        ...fresh.selectedMissionByStudent,
        ...(parsed.selectedMissionByStudent || {}),
      },
      externalBooks:
        Array.isArray(parsed.externalBooks) && parsed.externalBooks.length > 0
          ? parsed.externalBooks
          : fresh.externalBooks,
      customVideos: Array.isArray(parsed.customVideos) ? parsed.customVideos : [],
    };
  } catch {
    return fresh;
  }
}

export default function App() {
  const initialWorkspace = useRef<PersistedWorkspace | null>(null);
  if (!initialWorkspace.current) {
    initialWorkspace.current = loadWorkspace();
  }

  // Global View States
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [studentNav, setStudentNav] = useState<StudentNavTab>('dashboard');
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement | null>(null);

  const [wordBankPreset, setWordBankPreset] = useState<{
    theme?: 'All' | WordTheme;
    focusSearch?: boolean;
    key: number;
  }>({ key: 0 });

  // Student-Scoped Application States (persisted in localStorage)
  const [students, setStudents] = useState<StudentProfile[]>(
    initialWorkspace.current.students
  );
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    initialWorkspace.current.selectedStudentId
  );
  const [wordBankByStudent, setWordBankByStudent] = useState<
    Record<string, WordBankEntry[]>
  >(initialWorkspace.current.wordBankByStudent);
  const [spellingTasksByStudent, setSpellingTasksByStudent] = useState<
    Record<string, SpellingTask[]>
  >(initialWorkspace.current.spellingTasksByStudent);
  const [lessonsCatalogByStudent, setLessonsCatalogByStudent] = useState<
    Record<string, Record<string, Lesson>>
  >(initialWorkspace.current.lessonsCatalogByStudent);
  const [submissionsByStudent, setSubmissionsByStudent] = useState<
    Record<string, WritingSubmission>
  >(initialWorkspace.current.submissionsByStudent);
  const [selectedMissionByStudent, setSelectedMissionByStudent] = useState<
    Record<string, DailyMissionTheme>
  >(initialWorkspace.current.selectedMissionByStudent);
  const [externalBooks, setExternalBooks] = useState<ExternalBookItem[]>(
    initialWorkspace.current.externalBooks
  );
  const [customVideos, setCustomVideos] = useState<VideoLesson[]>(
    initialWorkspace.current.customVideos
  );

  const [selectedLessonIdByStudent, setSelectedLessonIdByStudent] = useState<
    Record<string, string>
  >({});

  // Modal & Toast States
  const [selectedWordModal, setSelectedWordModal] = useState<
    SyncedWord | WordBankEntry | null
  >(null);
  const [setupModalState, setSetupModalState] = useState<{
    isOpen: boolean;
    mode: 'create' | 'edit';
    studentId?: string;
  }>({ isOpen: false, mode: 'create' });
  const [toastState, setToastState] = useState<{
    message: string;
    type: 'success' | 'warning';
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState<boolean>(false);

  // Persist workspace to localStorage whenever scoped data changes
  useEffect(() => {
    try {
      const payload: PersistedWorkspace = {
        selectedStudentId,
        students,
        wordBankByStudent,
        spellingTasksByStudent,
        lessonsCatalogByStudent,
        submissionsByStudent,
        selectedMissionByStudent,
        externalBooks,
        customVideos,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [
    selectedStudentId,
    students,
    wordBankByStudent,
    spellingTasksByStudent,
    lessonsCatalogByStudent,
    submissionsByStudent,
    selectedMissionByStudent,
    externalBooks,
    customVideos,
  ]);

  // Close desktop "More" menu on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        moreMenuRef.current &&
        !moreMenuRef.current.contains(e.target as Node)
      ) {
        setMoreMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const activeStudent =
    students.find((s) => s.id === selectedStudentId) || students[0];

  const wordBank = wordBankByStudent[activeStudent.id] || [];
  const spellingTasks = spellingTasksByStudent[activeStudent.id] || [];
  const lessonsCatalog = lessonsCatalogByStudent[activeStudent.id] || LESSON_CATALOG;
  const submission = submissionsByStudent[activeStudent.id] || INITIAL_SUBMISSION;
  const selectedMission =
    selectedMissionByStudent[activeStudent.id] ||
    (activeStudent.track === 'phonics-starter'
      ? DAILY_MISSIONS[1]
      : DAILY_MISSIONS[0]);

  const allLessonsForStudent = Object.values(lessonsCatalog);
  const activeTier = activeStudent.focusProfile?.difficultyTier;
  const defaultLessonForTrack =
    activeStudent.ageGroup === '14-17' ||
    activeStudent.ageGroup === '18+' ||
    activeTier === 'advanced'
      ? lessonsCatalog['lesson-adult-01'] || allLessonsForStudent[0] || INITIAL_LESSON
      : activeStudent.track === 'phonics-starter' || activeTier === 'early'
      ? lessonsCatalog['lesson-dasher-01'] || allLessonsForStudent[0] || INITIAL_LESSON
      : lessonsCatalog[selectedMission.listeningLessonId] ||
        lessonsCatalog['lesson-101'] ||
        allLessonsForStudent[0] ||
        INITIAL_LESSON;

  const currentLessonId = selectedLessonIdByStudent[activeStudent.id];
  const currentLesson =
    (currentLessonId && lessonsCatalog[currentLessonId]) || defaultLessonForTrack;

  const showToast = (msg: string, type: 'success' | 'warning' = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastState({ message: msg, type });
    toastTimerRef.current = window.setTimeout(() => {
      setToastState(null);
    }, 4200);
  };

  const handleResetDemoData = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    const fresh = buildFreshWorkspace();
    setStudents(fresh.students);
    setSelectedStudentId(fresh.selectedStudentId);
    setWordBankByStudent(fresh.wordBankByStudent);
    setSpellingTasksByStudent(fresh.spellingTasksByStudent);
    setLessonsCatalogByStudent(fresh.lessonsCatalogByStudent);
    setSubmissionsByStudent(fresh.submissionsByStudent);
    setSelectedMissionByStudent(fresh.selectedMissionByStudent);
    setExternalBooks(fresh.externalBooks);
    setCustomVideos(fresh.customVideos);
    setSelectedLessonIdByStudent({});
    showToast('Demo data reset to factory defaults!', 'success');
  };

  const normalizeToWordTheme = (raw?: string): WordTheme => {
    const validThemes: WordTheme[] = [
      'People & Relationships',
      'Daily Routines',
      'Home & Household',
      'Food & Drinks',
      'School & Learning',
      'Feelings & Emotions',
      'Places & Transportation',
      'Weather & Nature',
      'Hobbies & Activities',
      'Health & Body',
      'Action Verbs',
      'Present Continuous',
      'Daily Expressions',
      'Sports',
      'Grammar Power Words',
      'Places',
      'Animals',
      'Nature',
      'Emotions & Actions',
      'Family & Friends',
      'Food & Daily Life',
    ];
    if (raw && validThemes.includes(raw as WordTheme)) {
      return raw as WordTheme;
    }
    const lower = (raw || '').toLowerCase();
    if (lower.includes('sport') || lower.includes('football') || lower.includes('basket') || lower.includes('swim') || lower.includes('cycl'))
      return 'Sports';
    if (lower.includes('continuous') || lower.includes('-ing')) return 'Present Continuous';
    if (lower.includes('expression') || lower.includes('phrase') || lower.includes('greeting'))
      return 'Daily Expressions';
    if (lower.includes('transport')) return 'Places & Transportation';
    if (lower.includes('place')) return 'Places';
    if (lower.includes('animal')) return 'Animals';
    if (lower.includes('weather')) return 'Weather & Nature';
    if (lower.includes('nature')) return 'Nature';
    if (lower.includes('verb') && !lower.includes('power')) return 'Action Verbs';
    if (lower.includes('action') && lower.includes('emotion')) return 'Emotions & Actions';
    if (lower.includes('action')) return 'Action Verbs';
    if (lower.includes('emotion') || lower.includes('feeling')) return 'Feelings & Emotions';
    if (lower.includes('family') || lower.includes('friend') || lower.includes('people'))
      return 'People & Relationships';
    if (lower.includes('food') || lower.includes('drink')) return 'Food & Drinks';
    if (lower.includes('school') || lower.includes('science') || lower.includes('learn'))
      return 'School & Learning';
    if (lower.includes('home') || lower.includes('house')) return 'Home & Household';
    if (lower.includes('routine') || lower.includes('daily')) return 'Daily Routines';
    if (lower.includes('hobby') || lower.includes('hobbies') || lower.includes('activit'))
      return 'Hobbies & Activities';
    if (lower.includes('health') || lower.includes('body')) return 'Health & Body';
    if (lower.includes('grammar') || lower.includes('power')) return 'Grammar Power Words';
    return 'School & Learning';
  };

  // Sync a newly added word into the active student's tiered Spelling Lab queue
  const syncWordToSpellingLab = (
    entry: WordBankEntry,
    studentId: string,
    track: LearnerTrack,
    difficultyTier?: DifficultyTier
  ) => {
    const task = buildSpellingTaskFromWordEntry(entry, track, difficultyTier);
    const letterCount = task.word.replace(/\s+/g, '').length;
    if (letterCount < 2) return;

    setSpellingTasksByStudent((prev) => {
      const currentList = prev[studentId] || [];
      if (currentList.some((t) => t.word.toUpperCase() === task.word)) {
        return prev;
      }
      return {
        ...prev,
        [studentId]: [task, ...currentList],
      };
    });
  };

  // Add word to active student's Word Bank & Spelling Lab
  const handleAddToWordBank = (
    wordObj: SyncedWord | WordBankEntry,
    options?: { silentToast?: boolean }
  ) => {
    const studentId = activeStudent.id;
    const rawWord = ('text' in wordObj ? wordObj.text : wordObj.word) || '';
    const clean = rawWord.replace(/[.,!?;:]/g, '').toLowerCase().trim();
    if (!clean) return;

    const currentBank = wordBankByStudent[studentId] || [];
    const exists = currentBank.some((w) => w.word.toLowerCase() === clean);
    if (exists) {
      if (!options?.silentToast) {
        showToast(`"${clean}" is already in ${activeStudent.name.split(' ')[0]}'s Word Bank!`);
      }
      return;
    }

    const themeVal: WordTheme = normalizeToWordTheme(
      'theme' in wordObj ? wordObj.theme : undefined
    );

    const tr = INDONESIAN_WORD_TRANSLATIONS[clean];
    const newEntry: WordBankEntry = enrichWordBankEntry({
      id: `wb_${Date.now()}_${clean}`,
      word: clean,
      ipa: wordObj.ipa || '/wɜːd/',
      ipaUS: wordObj.ipaUS || wordObj.ipa,
      ipaUK: wordObj.ipaUK,
      pos: wordObj.pos || 'noun',
      meaningId: wordObj.meaningId || tr?.meaningId,
      shortMeaning: wordObj.shortMeaning || tr?.shortMeaning,
      meaning: wordObj.meaning || 'A newly discovered everyday English vocabulary word.',
      example: wordObj.example || `I practiced reading the word "${clean}".`,
      theme: themeVal,
      status: 'Learning',
      encounters: 1,
      accuracy: '70%',
      errorNote: 'commonMistake' in wordObj ? wordObj.commonMistake : ('errorNote' in wordObj ? wordObj.errorNote : undefined),
      dateAdded: 'Today',
    });

    setWordBankByStudent((prev) => ({
      ...prev,
      [studentId]: [newEntry, ...(prev[studentId] || [])],
    }));
    syncWordToSpellingLab(
      newEntry,
      studentId,
      activeStudent.track,
      activeStudent.focusProfile?.difficultyTier
    );
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, xp: s.xp + 15 } : s))
    );
    playSound('success');
    if (!options?.silentToast) {
      showToast(
        `Added "${clean}" to ${activeStudent.name.split(' ')[0]}'s Word Bank & Spelling Lab (+15 XP)!`
      );
    }
  };

  // Query server AI to generate word details; show explicit warning toast when AI fails or falls back
  const handleAddNewWordCustom = async (wordStr: string, customTheme?: string) => {
    const studentId = activeStudent.id;
    const studentTrack = activeStudent.track;
    const cleanInput = wordStr.trim();
    if (!cleanInput) return;

    setIsLoadingAI(true);
    try {
      const targetTheme = customTheme
        ? normalizeToWordTheme(customTheme)
        : normalizeToWordTheme(selectedMission.themeName);
      const res = await fetch('/api/ai/explore-word', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: cleanInput, theme: customTheme || 'Auto' }),
      });

      if (res.ok) {
        const data = await res.json();
        const cleanWord = (data.word || cleanInput).toLowerCase();
        const resolvedTheme = customTheme
          ? normalizeToWordTheme(customTheme)
          : normalizeToWordTheme(data.theme || targetTheme);

        const currentBank = wordBankByStudent[studentId] || [];
        const existingIndex = currentBank.findIndex(
          (w) => w.word.toLowerCase() === cleanWord
        );

        const tr = INDONESIAN_WORD_TRANSLATIONS[cleanWord];
        const entry: WordBankEntry = enrichWordBankEntry({
          id: existingIndex !== -1 ? currentBank[existingIndex].id : `wb_${Date.now()}`,
          word: cleanWord,
          ipa: data.ipaUS || data.ipa || `/${cleanWord}/`,
          ipaUS: data.ipaUS || data.ipa || `/${cleanWord}/`,
          ipaUK: data.ipaUK || `/${cleanWord}/`,
          pos: data.pos || 'noun',
          theme: resolvedTheme,
          meaningId: tr?.meaningId,
          shortMeaning: tr?.shortMeaning,
          meaning: data.meaning || `Everyday vocabulary word "${cleanWord}".`,
          example: data.example || `I used "${cleanWord}" in a clear sentence today.`,
          status: 'Learning',
          encounters: 1,
          accuracy: '75%',
          errorNote: data.commonMistake,
          usVsUkNote: data.usVsUkNote,
          dateAdded: 'Today',
        });

        if (existingIndex !== -1) {
          setWordBankByStudent((prev) => {
            const list = [...(prev[studentId] || [])];
            list[existingIndex] = { ...list[existingIndex], ...entry };
            return { ...prev, [studentId]: list };
          });
        } else {
          setWordBankByStudent((prev) => ({
            ...prev,
            [studentId]: [entry, ...(prev[studentId] || [])],
          }));
          setStudents((prev) =>
            prev.map((s) => (s.id === studentId ? { ...s, xp: s.xp + 20 } : s))
          );
        }

        syncWordToSpellingLab(
          entry,
          studentId,
          studentTrack,
          activeStudent.focusProfile?.difficultyTier
        );

        if (data.isLiveAI === false) {
          playSound('pop');
          showToast(
            `Live AI unavailable — saved "${entry.word}" using offline dictionary/placeholder data.`,
            'warning'
          );
        } else {
          playSound('success');
          showToast(
            existingIndex !== -1
              ? `Updated "${entry.word}" with live AI definition & accents!`
              : `Added "${entry.word}" with live AI definition & Spelling task (+20 XP)!`,
            'success'
          );
        }
      } else {
        handleAddToWordBank(
          {
            id: Date.now(),
            text: cleanInput,
            time: 0,
            end: 0,
            theme: targetTheme,
            meaning: `Everyday vocabulary word "${cleanInput}" saved offline for spelling practice.`,
          },
          { silentToast: true }
        );
        showToast(
          `AI enrichment failed (HTTP ${res.status}) — saved basic offline card for "${cleanInput}".`,
          'warning'
        );
      }
    } catch {
      handleAddToWordBank(
        {
          id: Date.now(),
          text: cleanInput,
          time: 0,
          end: 0,
          theme: normalizeToWordTheme(customTheme || selectedMission.themeName),
          meaning: `Everyday vocabulary word "${cleanInput}" saved offline for spelling practice.`,
        },
        { silentToast: true }
      );
      showToast(
        `Could not reach AI word helper — saved basic offline card for "${cleanInput}".`,
        'warning'
      );
    } finally {
      setIsLoadingAI(false);
    }
  };

  // Teacher quick-add student with isolated data pools
  const handleAddNewStudent = (newProfile: {
    name: string;
    age: number;
    ageGroup?: AgeGroup;
    grade: string;
    track: LearnerTrack;
    bestSkill: string;
    improvementArea: string;
    goal: string;
  }) => {
    const avatarList = ['👦🏽', '👧🏼', '👦🏻', '👧🏾', '🦁', '🐼'];
    const assignedAvatar = avatarList[students.length % avatarList.length];
    const id = `std_${Date.now()}`;

    const inferredAgeGroup: AgeGroup = normalizeAgeGroup(
      newProfile.ageGroup,
      newProfile.age
    );
    const customGoalNote = `${newProfile.goal}. Focus: ${newProfile.improvementArea}`;
    const focusProfile = analyzeGoalDeterministic(
      inferredAgeGroup,
      customGoalNote,
      'balanced'
    );

    const newStudentObj: StudentProfile = {
      id,
      name: newProfile.name,
      age: newProfile.age,
      ageGroup: inferredAgeGroup,
      grade: newProfile.grade,
      avatar: assignedAvatar,
      track: newProfile.track,
      customGoalNote,
      learningStyle: 'balanced',
      focusProfile,
      xp: 500,
      streakDays: 1,
      level:
        newProfile.track === 'phonics-starter'
          ? 'Level 2 Phonics Starter'
          : 'Level 3 Retrieval Explorer',
      learningLevel: `${formatAgeGroupLabel(inferredAgeGroup)} · ${focusProfile.difficultyTier} tier`,
      bestSkill: newProfile.bestSkill,
      improvementArea: newProfile.improvementArea,
      goal: newProfile.goal,
      strengths: [newProfile.bestSkill, 'Engaged with interactive audio & stories'],
      challenges: [newProfile.improvementArea],
      stats: {
        listeningComp: 78,
        readingFluency: 72,
        spellingAccuracy: 62,
        grammarMastery: 64,
        writingFluency: 66,
        independenceRate: 62,
      },
      frequentSpellingErrors: [
        newProfile.track === 'phonics-starter'
          ? {
              word: 'ship',
              studentWrote: 'sip',
              rule: 'Use digraph sh- for the quiet /sh/ sound',
              occurrences: 1,
            }
          : {
              word: 'practice',
              studentWrote: 'practis',
              rule: 'Pay attention to the soft -ce ending',
              occurrences: 1,
            },
      ],
    };

    const seedBank = createInitialWordBankByStudent([newStudentObj])[id];
    const seedTasks = createInitialSpellingTasksByStudent([newStudentObj], {
      [id]: seedBank,
    })[id];
    const seedLessons = createInitialLessonsByStudent([newStudentObj])[id];
    const seedSubmission = createInitialSubmissionsByStudent([newStudentObj])[id];
    const seedMission = createInitialMissionsByStudent([newStudentObj])[id];

    setStudents((prev) => [...prev, newStudentObj]);
    setWordBankByStudent((prev) => ({ ...prev, [id]: seedBank }));
    setSpellingTasksByStudent((prev) => ({ ...prev, [id]: seedTasks }));
    setLessonsCatalogByStudent((prev) => ({ ...prev, [id]: seedLessons }));
    setSubmissionsByStudent((prev) => ({ ...prev, [id]: seedSubmission }));
    setSelectedMissionByStudent((prev) => ({ ...prev, [id]: seedMission }));
    setSelectedStudentId(id);
    showToast(`Profile for ${newProfile.name} created with isolated adaptive data!`);
  };

  // Multi-Step AI Learner Setup Wizard Save (Create or Edit)
  const handleSaveLearnerSetup = (result: LearnerSetupResult) => {
    const derivedTrack = deriveTrackFromFocusProfile(
      result.ageGroup,
      result.focusProfile
    );
    const ageOption = AGE_GROUP_OPTIONS.find((o) => o.id === result.ageGroup);

    if (result.mode === 'edit' && result.studentId) {
      setStudents((prev) =>
        prev.map((s) => {
          if (s.id !== result.studentId) return s;
          const nextGrade =
            s.ageGroup !== result.ageGroup && ageOption
              ? ageOption.defaultGrade
              : s.grade;
          return {
            ...s,
            name: result.name,
            age: result.age,
            ageGroup: result.ageGroup,
            grade: nextGrade,
            track: derivedTrack,
            customGoalNote: result.customGoalNote,
            learningStyle: result.learningStyle,
            focusProfile: result.focusProfile,
            learningLevel: `${formatAgeGroupLabel(result.ageGroup)} · ${result.focusProfile.difficultyTier} tier`,
            improvementArea: result.focusProfile.primaryFocus,
            goal: result.customGoalNote,
          };
        })
      );

      // Refresh tier metadata on active student's tasks without losing custom words
      setSpellingTasksByStudent((prev) => {
        const list = prev[result.studentId!] || [];
        return {
          ...prev,
          [result.studentId!]: list.map((t) => ({
            ...t,
            difficultyTier: result.focusProfile.difficultyTier,
          })),
        };
      });

      setSetupModalState({ isOpen: false, mode: 'edit' });
      showToast(
        `Updated ${result.name.split(' ')[0]}'s focus: ${result.focusProfile.primaryFocus}`
      );
      return;
    }

    // Create new learner with complete isolated pools
    const avatarList = ['🌟', '🦉', '🦊', '🐼', '🚀', '📚'];
    const id = `std_${Date.now()}`;
    const newStudentObj: StudentProfile = {
      id,
      name: result.name,
      age: result.age,
      ageGroup: result.ageGroup,
      grade: ageOption?.defaultGrade || 'Learner',
      avatar: avatarList[students.length % avatarList.length],
      track: derivedTrack,
      customGoalNote: result.customGoalNote,
      learningStyle: result.learningStyle,
      focusProfile: result.focusProfile,
      xp: 350,
      streakDays: 1,
      level: `${formatAgeGroupLabel(result.ageGroup)} · ${result.focusProfile.difficultyTier}`,
      learningLevel: `${formatAgeGroupLabel(result.ageGroup)} · ${result.focusProfile.primaryFocus}`,
      bestSkill: 'Goal-guided active learner',
      improvementArea: result.focusProfile.primaryFocus,
      goal: result.customGoalNote,
      strengths: result.focusProfile.detectedFocusTags.slice(0, 2),
      challenges: [result.focusProfile.primaryFocus],
      stats: {
        listeningComp: 76,
        readingFluency: 74,
        spellingAccuracy: 68,
        grammarMastery: 70,
        writingFluency: 68,
        independenceRate: 66,
      },
      frequentSpellingErrors:
        result.focusProfile.difficultyTier === 'early'
          ? [
              {
                word: 'ship',
                studentWrote: 'sip',
                rule: 'Digraph sh- makes the quiet /sh/ sound',
                occurrences: 1,
              },
            ]
          : result.focusProfile.difficultyTier === 'advanced'
          ? [
              {
                word: 'resilient',
                studentWrote: 'resiliant',
                rule: 'Use -ient ending (r-e-s-i-l-i-e-n-t)',
                occurrences: 1,
              },
            ]
          : [
              {
                word: 'beautiful',
                studentWrote: 'beautifull',
                rule: "Suffix -ful uses a single 'l'",
                occurrences: 1,
              },
            ],
    };

    const seedBank = createInitialWordBankByStudent([newStudentObj])[id];
    const seedTasks = createInitialSpellingTasksByStudent([newStudentObj], {
      [id]: seedBank,
    })[id];
    const seedLessons = createInitialLessonsByStudent([newStudentObj])[id];
    const seedSubmission = createInitialSubmissionsByStudent([newStudentObj])[id];
    const seedMission = createInitialMissionsByStudent([newStudentObj])[id];

    setStudents((prev) => [...prev, newStudentObj]);
    setWordBankByStudent((prev) => ({ ...prev, [id]: seedBank }));
    setSpellingTasksByStudent((prev) => ({ ...prev, [id]: seedTasks }));
    setLessonsCatalogByStudent((prev) => ({ ...prev, [id]: seedLessons }));
    setSubmissionsByStudent((prev) => ({ ...prev, [id]: seedSubmission }));
    setSelectedMissionByStudent((prev) => ({ ...prev, [id]: seedMission }));
    setSelectedStudentId(id);
    setSetupModalState({ isOpen: false, mode: 'create' });
    showToast(
      `Welcome ${result.name.split(' ')[0]}! Tuned for ${result.focusProfile.primaryFocus}.`
    );
  };

  // Score increments scoped to active student
  const handleScoreReward = (pts: number) => {
    const studentId = activeStudent.id;
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, xp: s.xp + pts } : s))
    );
    showToast(`Great progress, ${activeStudent.name.split(' ')[0]}! +${pts} XP earned.`);
  };

  // Update mastery status on a word card / flashcard
  const handleUpdateWordStatus = (
    wordId: string,
    nextStatus: WordBankEntry['status']
  ) => {
    const studentId = activeStudent.id;
    setWordBankByStudent((prev) => {
      const list = prev[studentId] || [];
      return {
        ...prev,
        [studentId]: list.map((w) =>
          w.id === wordId ? { ...w, status: nextStatus, encounters: w.encounters + 1 } : w
        ),
      };
    });
  };

  // Patch fields (e.g., external imageUrl, meaningId, shortMeaning) on a word entry
  const handleUpdateWordEntry = (
    wordId: string,
    patch: Partial<WordBankEntry>
  ) => {
    const studentId = activeStudent.id;
    setWordBankByStudent((prev) => {
      const list = prev[studentId] || [];
      return {
        ...prev,
        [studentId]: list.map((w) => (w.id === wordId ? { ...w, ...patch } : w)),
      };
    });
    showToast('Updated flashcard details!', 'success');
  };

  // Record student spelling errors scoped to active student
  const handleRecordSpellingError = (word: string, attempt: string, rule: string) => {
    const studentId = activeStudent.id;
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const existing = s.frequentSpellingErrors.find(
          (e) => e.word.toLowerCase() === word.toLowerCase()
        );
        if (existing) {
          return {
            ...s,
            frequentSpellingErrors: s.frequentSpellingErrors.map((e) =>
              e.word.toLowerCase() === word.toLowerCase()
                ? { ...e, occurrences: e.occurrences + 1, studentWrote: attempt }
                : e
            ),
          };
        }
        return {
          ...s,
          frequentSpellingErrors: [
            ...s.frequentSpellingErrors,
            { word, studentWrote: attempt, rule, occurrences: 1 },
          ],
        };
      })
    );
  };

  // Handle draft turn-in scoped to active student
  const handleTurnInDraft = (draftText: string, detectedIssues: WritingIssue[]) => {
    const studentId = activeStudent.id;
    const updatedSub: WritingSubmission = {
      ...submission,
      id: submission.id || `sub_${studentId}`,
      studentId,
      studentName: activeStudent.name,
      title: `${activeStudent.name.split(' ')[0]}'s Writing Draft`,
      text: draftText,
      wordCount: draftText.trim().split(/\s+/).filter(Boolean).length,
      submittedAt: 'Just now',
      status: 'Pending',
      detectedIssues,
    };

    setSubmissionsByStudent((prev) => ({
      ...prev,
      [studentId]: updatedSub,
    }));
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, xp: s.xp + 50 } : s))
    );
    playSound('success');
    showToast(
      `Draft submitted for ${activeStudent.name.split(' ')[0]} (+50 XP)!`
    );
  };

  // Teacher review scoped to active student
  const handleUpdateSubmissionReview = (grade: string, note: string) => {
    const studentId = activeStudent.id;
    setSubmissionsByStudent((prev) => ({
      ...prev,
      [studentId]: {
        ...(prev[studentId] || submission),
        teacherGrade: grade,
        teacherNote: note,
        status: 'Reviewed',
      },
    }));
    showToast(`Feedback and rubric published to ${activeStudent.name}!`);
  };

  // Teacher publishes a storybook lesson to matching track students (or active student)
  const handlePublishNewLesson = (newLesson: Partial<Lesson>) => {
    const lessonId = `lesson_${Date.now()}`;
    const pages: StorybookPage[] | undefined =
      newLesson.pages && newLesson.pages.length > 0
        ? newLesson.pages
        : newLesson.syncedWords
        ? [
            {
              pageNumber: 1,
              sceneTitle: 'Scene 1 · Story Opening',
              caption: newLesson.syncedWords.map((w) => w.text).join(' '),
              sceneGradient: 'from-[#E6F4DF] via-[#FFF9E4] to-[#E2F1FA]',
              syncedWords: newLesson.syncedWords,
              duration: newLesson.duration || 8,
            },
          ]
        : undefined;

    const fullLesson: Lesson = {
      ...INITIAL_LESSON,
      ...newLesson,
      id: lessonId,
      pages,
    } as Lesson;

    const targetTrack = fullLesson.targetTrack || 'all';
    setLessonsCatalogByStudent((prev) => {
      const next = { ...prev };
      for (const s of students) {
        if (targetTrack === 'all' || s.track === targetTrack || s.id === activeStudent.id) {
          next[s.id] = {
            ...(next[s.id] || LESSON_CATALOG),
            [lessonId]: fullLesson,
          };
        }
      }
      return next;
    });

    setSelectedLessonIdByStudent((prev) => ({
      ...prev,
      [activeStudent.id]: lessonId,
    }));
    showToast(`Published storybook: "${fullLesson.title}"!`);
  };

  const handleAddExternalBook = (book: Omit<ExternalBookItem, 'id'>) => {
    const newBook: ExternalBookItem = {
      ...book,
      id: `ext_book_${Date.now()}`,
    };
    setExternalBooks((prev) => [newBook, ...prev]);
    showToast(`Added "${newBook.title}" to Curated Web Books!`);
  };

  const handleAddCustomVideo = (video: VideoLesson) => {
    setCustomVideos((prev) => [video, ...prev]);
    showToast(`Added YouTube Story "${video.title}" to Video Studio!`);
  };

  const savedWordsList = wordBank.map((w) => w.word.toLowerCase());

  const handleExploreNavigate = (target: ExploreTarget) => {
    if (target.type === 'teacher') {
      setRole('teacher');
      return;
    }
    setRole('student');
    if (target.type === 'wordbank') {
      setWordBankPreset({
        theme: target.theme,
        focusSearch: Boolean(target.focusSearch),
        key: Date.now(),
      });
      setStudentNav('word-explorer');
      return;
    }
    if (target.type === 'flashcards') {
      setWordBankPreset({
        theme: target.theme,
        key: Date.now(),
      });
      setStudentNav('flashcards');
      return;
    }
    setStudentNav(target.nav);
  };

  const secondaryNavItems: { id: StudentNavTab; label: string }[] = [
    { id: 'grammar-hub', label: 'Grammar Hub' },
    { id: 'dialogues', label: 'Dialogues' },
    { id: 'spelling-lab', label: 'Spelling Lab' },
    { id: 'subway-game', label: 'Word Dash' },
    { id: 'diagraph-blending', label: 'Phonics Blends' },
    { id: 'writing-studio', label: 'Writing Studio' },
    { id: 'progress', label: 'My Growth' },
  ];
  const isSecondaryNavActive = secondaryNavItems.some(
    (item) => item.id === studentNav
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F7EE] text-[#243028]">
      {/* CONSOLIDATED SINGLE TOP BAR */}
      <header className="bg-[#FFFDF8]/95 backdrop-blur-xs border-b border-[#E2EAD6] sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            onClick={() => {
              playSound('click');
              setRole('student');
              setStudentNav('dashboard');
            }}
            className="flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none"
          >
            <span className="w-8 h-8 rounded-xl bg-[#3B9B54] flex items-center justify-center text-white shadow-xs">
              <BookOpen className="w-4 h-4" />
            </span>
            <span className="text-lg font-bold tracking-tight text-[#243028] font-display">
              WordWise
            </span>
          </button>

          {/* Zone 2: Consolidated Desktop Nav */}
          {role === 'student' ? (
            <nav className="hidden md:flex items-center gap-5 text-xs font-semibold text-[#5A6859]">
              {(
                [
                  { id: 'dashboard', label: 'Explore' },
                  { id: 'listen-read', label: 'Storybooks' },
                  { id: 'reading-hub', label: 'Reading Hub' },
                  { id: 'podcast-dictation', label: 'Podcasts' },
                  { id: 'word-explorer', label: 'Word Cards' },
                  { id: 'flashcards', label: 'Flashcards' },
                ] as { id: StudentNavTab; label: string }[]
              ).map((item) => {
                const isActive = studentNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      playSound('click');
                      setStudentNav(item.id);
                      setMoreMenuOpen(false);
                    }}
                    className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'border-[#3B9B54] text-[#243028] font-bold'
                        : 'border-transparent hover:text-[#243028]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {/* Compact More Dropdown for remaining modules */}
              <div className="relative" ref={moreMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setMoreMenuOpen((prev) => !prev);
                  }}
                  className={`py-1 border-b-2 flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSecondaryNavActive
                      ? 'border-[#3B9B54] text-[#243028] font-bold'
                      : 'border-transparent hover:text-[#243028]'
                  }`}
                >
                  <span>
                    {isSecondaryNavActive
                      ? secondaryNavItems.find((i) => i.id === studentNav)?.label
                      : 'More'}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {moreMenuOpen && (
                  <div className="absolute left-0 mt-2 w-44 bg-[#FFFDF8] rounded-2xl border border-[#DCE6D0] shadow-lg p-1.5 z-50">
                    {secondaryNavItems.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => {
                          playSound('click');
                          setStudentNav(sub.id);
                          setMoreMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          studentNav === sub.id
                            ? 'bg-[#3B9B54] text-white'
                            : 'text-[#243028] hover:bg-[#EFF5E8]'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          ) : (
            <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-[#48574A]">
              <span>Teacher Desk</span>
              <span aria-hidden="true">·</span>
              <span>{students.length} Learners</span>
              <span aria-hidden="true">·</span>
              <span>
                Active: {activeStudent.name.split(' ')[0]} (
                {activeStudent.track === 'phonics-starter'
                  ? 'Phonics'
                  : 'Retrieval'}
                )
              </span>
            </div>
          )}

          {/* Zone 3: Learner Picker, Goal Setup & Teacher Switch */}
          <div className="flex items-center gap-2 shrink-0">
            <select
              value={activeStudent.id}
              onChange={(e) => {
                playSound('click');
                if (e.target.value === '__create_new__') {
                  setSetupModalState({ isOpen: true, mode: 'create' });
                  return;
                }
                setSelectedStudentId(e.target.value);
              }}
              aria-label="Select learner"
              className="bg-[#F2F6EC] text-[#243028] font-semibold text-xs py-1.5 px-2.5 rounded-xl border border-[#DFE8D4] focus:outline-none max-w-[165px] sm:max-w-none"
            >
              {students.map((std) => (
                <option key={std.id} value={std.id}>
                  {std.name.split(' ')[0]} · {formatAgeGroupLabel(std.ageGroup)} ({std.xp} XP)
                </option>
              ))}
              <option value="__create_new__">+ New Learner Setup...</option>
            </select>

            <button
              type="button"
              onClick={() => {
                playSound('click');
                setSetupModalState({
                  isOpen: true,
                  mode: 'edit',
                  studentId: activeStudent.id,
                });
              }}
              title="Edit learner age & main goal"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F2F6EC] hover:bg-[#E7EFE0] text-[#2D3A2F] border border-[#DFE8D4] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#3B9B54]" />
              <span>Goal Setup</span>
            </button>

            <button
              onClick={() => {
                playSound('click');
                setRole((prev) => (prev === 'student' ? 'teacher' : 'student'));
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                role === 'teacher'
                  ? 'bg-[#3B9B54] text-white'
                  : 'bg-[#F2F6EC] hover:bg-[#E7EFE0] text-[#2D3A2F] border border-[#DFE8D4]'
              }`}
            >
              {role === 'teacher' ? 'Back to Student' : 'Teacher Desk'}
            </button>
          </div>
        </div>

        {/* Mobile Compact Nav */}
        {role === 'student' && (
          <div className="md:hidden border-t border-[#E8EFE0] px-4 py-1.5 flex items-center gap-1.5 overflow-x-auto custom-scroll">
            {(
              [
                { id: 'dashboard', label: 'Explore' },
                { id: 'listen-read', label: 'Storybooks' },
                { id: 'reading-hub', label: 'Reading Hub' },
                { id: 'podcast-dictation', label: 'Podcasts' },
                { id: 'dialogues', label: 'Dialogues' },
                { id: 'word-explorer', label: 'Word Cards' },
                { id: 'flashcards', label: 'Flashcards' },
                { id: 'grammar-hub', label: 'Grammar' },
                { id: 'spelling-lab', label: 'Spelling' },
                { id: 'subway-game', label: 'Word Dash' },
                { id: 'diagraph-blending', label: 'Phonics' },
                { id: 'writing-studio', label: 'Writing' },
                { id: 'progress', label: 'Growth' },
              ] as { id: StudentNavTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  playSound('click');
                  setStudentNav(tab.id);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  studentNav === tab.id
                    ? 'bg-[#3B9B54] text-white'
                    : 'text-[#5A6859] hover:bg-[#EEF3E8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* GLOBAL TOAST NOTIFICATION */}
      {toastState && (
        <div className="fixed bottom-5 right-5 z-50 animate-in fade-in slide-in-from-bottom-2 duration-150 max-w-sm">
          <div
            className={`px-4 py-3 rounded-2xl text-xs font-bold shadow-xl border flex items-center gap-2.5 ${
              toastState.type === 'warning'
                ? 'bg-amber-950 text-amber-50 border-amber-700'
                : 'bg-slate-900 text-white border-slate-700'
            }`}
          >
            {toastState.type === 'warning' ? (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span>{toastState.message}</span>
          </div>
        </div>
      )}

      {/* MAIN VIEW CONTENT CONTAINER */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {role === 'student' ? (
          <div className="space-y-4">
            {studentNav === 'dashboard' && (
              <LandingExploreHub
                student={activeStudent}
                selectedMission={selectedMission}
                onSelectMission={(mission) => {
                  setSelectedMissionByStudent((prev) => ({
                    ...prev,
                    [activeStudent.id]: mission,
                  }));
                  const matchedLesson = lessonsCatalog[mission.listeningLessonId];
                  if (matchedLesson) {
                    setSelectedLessonIdByStudent((prev) => ({
                      ...prev,
                      [activeStudent.id]: matchedLesson.id,
                    }));
                  }
                }}
                wordCount={wordBank.length}
                submission={submission}
                onNavigate={handleExploreNavigate}
                onOpenSetup={(mode) =>
                  setSetupModalState({
                    isOpen: true,
                    mode,
                    studentId: activeStudent.id,
                  })
                }
              />
            )}

            {studentNav === 'listen-read' && (
              <ListenReadModule
                lesson={currentLesson}
                allLessons={allLessonsForStudent}
                videos={[...customVideos, ...INITIAL_VIDEOS]}
                externalBooks={externalBooks}
                studentName={activeStudent.name}
                studentTrack={activeStudent.track}
                ageGroup={activeStudent.ageGroup}
                difficultyTier={activeStudent.focusProfile?.difficultyTier}
                focusTags={activeStudent.focusProfile?.detectedFocusTags}
                onSelectLesson={(l) => {
                  setSelectedLessonIdByStudent((prev) => ({
                    ...prev,
                    [activeStudent.id]: l.id,
                  }));
                  const matchedMission = DAILY_MISSIONS.find(
                    (m) => m.listeningLessonId === l.id
                  );
                  if (matchedMission) {
                    setSelectedMissionByStudent((prev) => ({
                      ...prev,
                      [activeStudent.id]: matchedMission,
                    }));
                  }
                }}
                onOpenWord={(word) => setSelectedWordModal(word)}
                onAddToWordBank={handleAddToWordBank}
                onAddCustomVideo={handleAddCustomVideo}
                onCompletedStep={handleScoreReward}
                savedWordsList={savedWordsList}
              />
            )}

            {studentNav === 'reading-hub' && (
              <ReadingHubModule
                passages={INITIAL_READING_HUB_PASSAGES}
                sources={READING_HUB_SOURCES}
                studentName={activeStudent.name}
                studentTrack={activeStudent.track}
                ageGroup={activeStudent.ageGroup}
                savedWordsList={savedWordsList}
                onOpenWord={(word) => setSelectedWordModal(word)}
                onAddToWordBank={handleAddToWordBank}
                onCompletedStep={handleScoreReward}
              />
            )}

            {studentNav === 'podcast-dictation' && (
              <PodcastDictationModule
                podcasts={INITIAL_PODCASTS}
                studentName={activeStudent.name}
                studentTrack={activeStudent.track}
                ageGroup={activeStudent.ageGroup}
                savedWordsList={savedWordsList}
                onAddToWordBank={handleAddToWordBank}
                onCompletedStep={handleScoreReward}
              />
            )}

            {studentNav === 'dialogues' && (
              <DialoguesModule
                scenarios={DIALOGUE_SCENARIOS}
                studentName={activeStudent.name}
                studentTrack={activeStudent.track}
                ageGroup={activeStudent.ageGroup}
                savedWordsList={savedWordsList}
                onAddToWordBank={handleAddToWordBank}
                onCompletedStep={handleScoreReward}
              />
            )}

            {studentNav === 'grammar-hub' && (
              <GrammarHubModule
                topics={GRAMMAR_HUB_TOPICS}
                studentName={activeStudent.name}
                ageGroup={activeStudent.ageGroup}
                difficultyTier={activeStudent.focusProfile?.difficultyTier}
                onCompletedStep={handleScoreReward}
              />
            )}

            {studentNav === 'diagraph-blending' && (
              <DigraphBlendingModule
                challenges={SAMPLE_DIGRAPH_CHALLENGES}
                onScoreSuccess={handleScoreReward}
              />
            )}

            {studentNav === 'word-explorer' && (
              <WordExplorerModule
                wordBank={wordBank}
                onOpenWordModal={(word) => setSelectedWordModal(word)}
                onAddNewWordCustom={handleAddNewWordCustom}
                onOpenFlashcards={(theme) => {
                  setWordBankPreset({ theme, key: Date.now() });
                  setStudentNav('flashcards');
                }}
                isLoadingAI={isLoadingAI}
                initialTheme={wordBankPreset.theme}
                autoFocusSearch={wordBankPreset.focusSearch}
                presetKey={wordBankPreset.key}
                ageGroup={activeStudent.ageGroup}
                difficultyTier={activeStudent.focusProfile?.difficultyTier}
                focusProfile={activeStudent.focusProfile}
                studentName={activeStudent.name}
              />
            )}

            {studentNav === 'flashcards' && (
              <FlashcardsModule
                wordBank={wordBank}
                initialTheme={wordBankPreset.theme}
                presetKey={wordBankPreset.key}
                ageGroup={activeStudent.ageGroup}
                difficultyTier={activeStudent.focusProfile?.difficultyTier}
                studentName={activeStudent.name}
                onScoreReward={handleScoreReward}
                onUpdateWordStatus={handleUpdateWordStatus}
                onUpdateWordEntry={handleUpdateWordEntry}
                onAddNewWordCustom={handleAddNewWordCustom}
                isLoadingAI={isLoadingAI}
                onJumpToWordCards={(theme) => {
                  setWordBankPreset({ theme, key: Date.now() });
                  setStudentNav('word-explorer');
                }}
              />
            )}

            {studentNav === 'spelling-lab' && (
              <SpellingLabModule
                tasks={spellingTasks}
                studentTrack={activeStudent.track}
                studentName={activeStudent.name}
                difficultyTier={activeStudent.focusProfile?.difficultyTier}
                ageGroup={activeStudent.ageGroup}
                focusTags={activeStudent.focusProfile?.detectedFocusTags}
                onScoreSuccess={handleScoreReward}
                onRecordError={handleRecordSpellingError}
                onAddNewWordCustom={handleAddNewWordCustom}
                isLoadingAI={isLoadingAI}
              />
            )}

            {studentNav === 'subway-game' && (
              <SubwaySurfGameModule
                tasks={spellingTasks}
                difficultyTier={activeStudent.focusProfile?.difficultyTier}
                ageGroup={activeStudent.ageGroup}
                primaryFocus={activeStudent.focusProfile?.primaryFocus}
                studentName={activeStudent.name}
                onScoreSuccess={handleScoreReward}
                onRecordError={handleRecordSpellingError}
              />
            )}

            {studentNav === 'writing-studio' && (
              <WritingStudioModule
                studentName={activeStudent.name}
                studentTrack={activeStudent.track}
                ageGroup={activeStudent.ageGroup}
                difficultyTier={activeStudent.focusProfile?.difficultyTier}
                primaryFocus={activeStudent.focusProfile?.primaryFocus}
                initialDraft={submission.text}
                onTurnInDraft={handleTurnInDraft}
              />
            )}

            {studentNav === 'progress' && (
              <StudentProgressModule student={activeStudent} />
            )}
          </div>
        ) : (
          <TeacherPortal
            students={students}
            selectedStudentId={activeStudent.id}
            onSelectStudent={(id) => setSelectedStudentId(id)}
            onAddNewStudent={handleAddNewStudent}
            onOpenSetupWizard={(mode, stuId) =>
              setSetupModalState({
                isOpen: true,
                mode,
                studentId: stuId || activeStudent.id,
              })
            }
            submission={submission}
            onUpdateSubmissionReview={handleUpdateSubmissionReview}
            onPublishNewLesson={handlePublishNewLesson}
            externalBooks={externalBooks}
            onAddExternalBook={handleAddExternalBook}
            onResetDemoData={handleResetDemoData}
            wordBank={wordBank}
            onAddNewWordCustom={handleAddNewWordCustom}
            onOpenLearnerView={(target, theme) => {
              setRole('student');
              setWordBankPreset({ theme, key: Date.now() });
              setStudentNav(target);
            }}
          />
        )}
      </main>

      {/* MULTI-STEP LEARNER SETUP & GOAL WIZARD MODAL */}
      <LearnerSetupModal
        isOpen={setupModalState.isOpen}
        mode={setupModalState.mode}
        initialStudent={
          students.find((s) => s.id === setupModalState.studentId) || activeStudent
        }
        existingStudents={students}
        onClose={() => setSetupModalState((prev) => ({ ...prev, isOpen: false }))}
        onSave={handleSaveLearnerSetup}
        onQuickSwitchStudent={(stuId) => {
          setSelectedStudentId(stuId);
          setSetupModalState((prev) => ({ ...prev, isOpen: false }));
        }}
      />

      {/* INTERACTIVE IPA WORD DETAIL MODAL */}
      {selectedWordModal && (
        <WordDetailModal
          wordData={selectedWordModal}
          onClose={() => setSelectedWordModal(null)}
          onAddToWordBank={handleAddToWordBank}
          isAlreadySaved={savedWordsList.includes(
            (('text' in selectedWordModal
              ? selectedWordModal.text
              : selectedWordModal.word) || '')
              .replace(/[.,!?;:]/g, '')
              .toLowerCase()
          )}
        />
      )}

      {/* QUIET FOOTER */}
      <footer className="border-t border-[#E2EAD6] bg-[#FFFDF8] py-4 mt-8 text-xs text-[#6B7A69]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#243028] font-display">WordWise</span>
            <span aria-hidden="true">·</span>
            <span>English Reading, Phonics, Spelling & Writing Studio</span>
          </div>

          <div className="text-[#7E8D7B]">
            Listen · Read · Spell · Write · Play
          </div>
        </div>
      </footer>
    </div>
  );
}
