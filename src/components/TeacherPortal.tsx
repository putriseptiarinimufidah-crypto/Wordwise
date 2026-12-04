import React, { useState, useEffect } from 'react';
import {
  AgeGroup,
  StudentProfile,
  WritingSubmission,
  Lesson,
  LearnerTrack,
  ExternalBookItem,
  StorybookPage,
  WordBankEntry,
  WordTheme,
} from '../types';
import { AGE_GROUP_OPTIONS, formatAgeGroupLabel } from '../utils/goalAnalyzer';
import { WORD_THEME_OPTIONS, doesWordMatchTheme } from '../constants/wordThemes';
import { STUDENT_MODULE_BOOKS } from '../data/studentModuleBooks';
import { FlashcardVisual } from './FlashcardVisual';
import { playSound, speakWordWithAccent } from '../utils/audio';
import {
  Users,
  FileText,
  PlusCircle,
  CheckCircle2,
  Printer,
  UserPlus,
  Target,
  Globe,
  RotateCcw,
  ExternalLink,
  BookOpen,
  Sparkles,
  SlidersHorizontal,
  Layers,
  Search,
  Volume2,
  Plus,
} from 'lucide-react';

interface TeacherPortalProps {
  students: StudentProfile[];
  selectedStudentId: string;
  onSelectStudent: (studentId: string) => void;
  onAddNewStudent: (newProfile: {
    name: string;
    age: number;
    ageGroup?: AgeGroup;
    grade: string;
    track: LearnerTrack;
    bestSkill: string;
    improvementArea: string;
    goal: string;
  }) => void;
  onOpenSetupWizard?: (mode: 'create' | 'edit', studentId?: string) => void;
  submission: WritingSubmission;
  onUpdateSubmissionReview: (grade: string, note: string) => void;
  onPublishNewLesson: (newLesson: Partial<Lesson>) => void;
  externalBooks: ExternalBookItem[];
  onAddExternalBook: (book: Omit<ExternalBookItem, 'id'>) => void;
  onResetDemoData: () => void;
  wordBank?: WordBankEntry[];
  onAddNewWordCustom?: (wordStr: string, theme?: string) => Promise<void>;
  onOpenLearnerView?: (target: 'word-explorer' | 'flashcards', theme: 'All' | WordTheme) => void;
}

export const TeacherPortal: React.FC<TeacherPortalProps> = ({
  students,
  selectedStudentId,
  onSelectStudent,
  onAddNewStudent,
  onOpenSetupWizard,
  submission,
  onUpdateSubmissionReview,
  onPublishNewLesson,
  externalBooks,
  onAddExternalBook,
  onResetDemoData,
  wordBank = [],
  onAddNewWordCustom,
  onOpenLearnerView,
}) => {
  const [activeTeacherTab, setActiveTeacherTab] = useState<
    | 'roster'
    | 'student-detail'
    | 'add-student'
    | 'submission-review'
    | 'lesson-builder'
    | 'web-books'
    | 'word-library'
  >('roster');

  const [libTheme, setLibTheme] = useState<'All' | WordTheme>('All');
  const [libSearch, setLibSearch] = useState('');
  const [libNewWord, setLibNewWord] = useState('');
  const [libAdding, setLibAdding] = useState(false);

  const currentStudent =
    students.find((s) => s.id === selectedStudentId) || students[0];

  // Reset Demo Data inline confirmation (no window.confirm)
  const [confirmingReset, setConfirmingReset] = useState(false);

  // Add Student Form State
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentAge, setNewStudentAge] = useState<number>(9);
  const [newStudentAgeGroup, setNewStudentAgeGroup] = useState<AgeGroup>('7-11');
  const [newStudentGrade, setNewStudentGrade] = useState('Grade 4');
  const [newStudentTrack, setNewStudentTrack] = useState<LearnerTrack>('retrieval-writer');
  const [newStudentBestSkill, setNewStudentBestSkill] = useState('');
  const [newStudentImprovement, setNewStudentImprovement] = useState('');
  const [newStudentGoal, setNewStudentGoal] = useState('');
  const [studentAddedSuccess, setStudentAddedSuccess] = useState(false);

  // Teacher Review States (synced when switching students)
  const [teacherGrade, setTeacherGrade] = useState<string>(
    submission.teacherGrade || 'Satisfactory +'
  );
  const [teacherNote, setTeacherNote] = useState<string>(submission.teacherNote || '');
  const [isSavedReview, setIsSavedReview] = useState(false);

  useEffect(() => {
    setTeacherGrade(submission.teacherGrade || 'Satisfactory +');
    setTeacherNote(submission.teacherNote || '');
    setIsSavedReview(false);
  }, [submission.id, submission.studentId, submission.teacherGrade, submission.teacherNote]);

  // Lesson Creator States
  const [lessonTitle, setLessonTitle] = useState('A Sunny Morning at the Beach');
  const [lessonTheme, setLessonTheme] = useState('Nature');
  const [lessonTargetTrack, setLessonTargetTrack] = useState<LearnerTrack | 'all'>('all');
  const [lessonAgeGroups, setLessonAgeGroups] = useState<AgeGroup[]>(['7-11', '11-13']);
  const [lessonPassage, setLessonPassage] = useState(
    'Early in the morning, we walked along the quiet shore. The gentle waves splashed against the rocks.'
  );
  const [lessonPageTwoText, setLessonPageTwoText] = useState(
    'We searched for colorful shells together and smiled all day in the warm sunshine.'
  );
  const [targetWords, setTargetWords] = useState('shore, gentle, searched, colorful');
  const [isPublished, setIsPublished] = useState(false);

  // Curated Web Books Builder States
  const [bookTitle, setBookTitle] = useState('');
  const [bookSourceName, setBookSourceName] = useState('');
  const [bookUrl, setBookUrl] = useState('');
  const [bookCoverImage, setBookCoverImage] = useState('');
  const [bookTrack, setBookTrack] = useState<'all' | LearnerTrack>('all');
  const [bookAgeGroups, setBookAgeGroups] = useState<AgeGroup[]>(['7-11', '11-13']);
  const [bookTargetWords, setBookTargetWords] = useState('');
  const [bookPostPrompt, setBookPostPrompt] = useState('');
  const [bookDescription, setBookDescription] = useState('');
  const [bookSavedBanner, setBookSavedBanner] = useState(false);

  // Custom Target State (synced when switching students)
  const [customTarget, setCustomTarget] = useState(
    `Focus on: ${currentStudent.improvementArea}. Target goal: ${currentStudent.goal}.`
  );
  const [isTargetSaved, setIsTargetSaved] = useState(false);

  useEffect(() => {
    setCustomTarget(
      `Focus on: ${currentStudent.improvementArea}. Target goal: ${currentStudent.goal}.`
    );
    setIsTargetSaved(false);
  }, [currentStudent.id, currentStudent.improvementArea, currentStudent.goal]);

  const handleSaveReview = () => {
    playSound('success');
    onUpdateSubmissionReview(teacherGrade, teacherNote);
    setIsSavedReview(true);
    setTimeout(() => setIsSavedReview(false), 3000);
  };

  const handleFormAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;

    playSound('success');
    onAddNewStudent({
      name: newStudentName.trim(),
      age: Number(newStudentAge),
      ageGroup: newStudentAgeGroup,
      grade: newStudentGrade,
      track: newStudentTrack,
      bestSkill:
        newStudentBestSkill.trim() ||
        (newStudentTrack === 'phonics-starter'
          ? 'Sounding out short words & matching picture clues'
          : 'Active oral storytelling & vocabulary expression'),
      improvementArea:
        newStudentImprovement.trim() ||
        (newStudentTrack === 'phonics-starter'
          ? 'Consonant blends (bl, fr, sw) and digraphs (sh, ch)'
          : 'Spelling irregular past verbs and full-word recall'),
      goal:
        newStudentGoal.trim() ||
        (newStudentTrack === 'phonics-starter'
          ? 'Build 20 blend and digraph words confidently with audio & tiles'
          : 'Achieve 85% full-word retrieval and write complete stories'),
    });

    setStudentAddedSuccess(true);
    setTimeout(() => {
      setStudentAddedSuccess(false);
      setActiveTeacherTab('roster');
    }, 1800);

    setNewStudentName('');
    setNewStudentBestSkill('');
    setNewStudentImprovement('');
    setNewStudentGoal('');
  };

  const handlePublishLesson = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('success');
    const wordsArray = targetWords
      .split(',')
      .map((w) => w.trim().toLowerCase())
      .filter(Boolean);

    const buildTokens = (text: string, startId = 1) =>
      text
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word, idx) => ({
          id: startId + idx,
          text: word,
          time: Number((idx * 0.6).toFixed(1)),
          end: Number((idx * 0.6 + 0.5).toFixed(1)),
          meaning: 'Key word used in reading passage.',
        }));

    const page1Tokens = buildTokens(lessonPassage, 1);
    const page2Tokens = lessonPageTwoText.trim()
      ? buildTokens(lessonPageTwoText, 1)
      : [];
    const allTokens = buildTokens(
      `${lessonPassage} ${lessonPageTwoText}`.trim(),
      1
    );

    const pages: StorybookPage[] = [
      {
        pageNumber: 1,
        sceneTitle: 'Scene 1 · Opening',
        caption: lessonPassage.trim(),
        sceneGradient: 'from-[#E6F4DF] via-[#FFF9E4] to-[#E2F1FA]',
        syncedWords: page1Tokens,
        duration: Math.max(3, Math.ceil(page1Tokens.length * 0.65)),
      },
      ...(page2Tokens.length > 0
        ? [
            {
              pageNumber: 2,
              sceneTitle: 'Scene 2 · Continuing the Story',
              caption: lessonPageTwoText.trim(),
              sceneGradient: 'from-[#FFF1DB] via-[#FAF6EA] to-[#E5F4E3]',
              syncedWords: page2Tokens,
              duration: Math.max(3, Math.ceil(page2Tokens.length * 0.65)),
            },
          ]
        : []),
    ];

    const firstWord = wordsArray[0] || 'story';

    onPublishNewLesson({
      title: lessonTitle.trim(),
      level:
        lessonTargetTrack === 'phonics-starter'
          ? 'Early Reader (CEFR Pre-A1/A1)'
          : 'Elementary (CEFR A2)',
      targetTrack: lessonTargetTrack,
      ageGroups: lessonAgeGroups.length > 0 ? lessonAgeGroups : ['7-11', '11-13'],
      targetWords: wordsArray,
      description: 'Custom teacher-created picture storybook lesson.',
      theme: lessonTheme,
      duration: Math.max(4, Math.ceil(allTokens.length * 0.65)),
      syncedWords: allTokens,
      pages,
      quiz: [
        {
          id: `q_${Date.now()}`,
          question: `Which focus word appeared in "${lessonTitle.trim()}"?`,
          options: [firstWord, 'submarine', 'calculator', 'astronaut'],
          correct: 0,
          hint: 'Look back at Scene 1 or check your Target Words!',
        },
      ],
      audioSpellingFlow: [
        {
          stepNumber: 1,
          type: 'single-word',
          title: 'Step 1: Single Focus Word',
          instruction: 'Listen and type the focus word.',
          givenPrefix: 'Focus word:',
          targetAudioText: firstWord,
          expectedInput: firstWord,
          explanation: `"${firstWord}" is one of the target words from this storybook.`,
        },
      ],
    });

    setIsPublished(true);
    setTimeout(() => setIsPublished(false), 3500);
  };

  const handleAddBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim() || !bookUrl.trim()) return;
    playSound('success');

    const parsedWords = bookTargetWords
      .split(',')
      .map((w) => w.trim().toLowerCase())
      .filter(Boolean);

    onAddExternalBook({
      title: bookTitle.trim(),
      sourceName: bookSourceName.trim() || 'External Story Library',
      url: bookUrl.trim(),
      coverImage: bookCoverImage.trim() || undefined,
      targetTrack: bookTrack,
      ageGroups: bookAgeGroups.length > 0 ? bookAgeGroups : ['7-11', '11-13'],
      targetWords: parsedWords.length > 0 ? parsedWords : ['story', 'friend', 'happy'],
      postReadingPrompt:
        bookPostPrompt.trim() ||
        'Write 1 or 2 sentences summarizing your favorite part using a target word.',
      description:
        bookDescription.trim() ||
        'Curated external reading link paired with companion Word Bank & post-reading check.',
    });

    setBookTitle('');
    setBookSourceName('');
    setBookUrl('');
    setBookCoverImage('');
    setBookTargetWords('');
    setBookPostPrompt('');
    setBookDescription('');
    setBookSavedBanner(true);
    setTimeout(() => setBookSavedBanner(false), 3200);
  };

  const renderDynamicHighlightedSubmission = () => {
    const text = submission.text || '';
    const issues = submission.detectedIssues || [];
    if (!text.trim()) {
      return <p className="text-sm text-[#6B7A69] italic">No draft text submitted yet.</p>;
    }

    const segments = text.split(/(\s+)/);
    return (
      <div className="text-base sm:text-lg text-[#243028] leading-relaxed font-sans p-5 bg-[#F8FAF4] rounded-2xl border border-[#E2EAD6]">
        {segments.map((segment, idx) => {
          const cleanToken = segment.trim().replace(/[.,!?;:]/g, '').toLowerCase();
          const matchedIssue = issues.find(
            (iss) =>
              cleanToken.length > 0 &&
              (iss.token.toLowerCase() === cleanToken ||
                iss.token.toLowerCase().split(/\s+/).includes(cleanToken))
          );
          if (!matchedIssue || !segment.trim()) {
            return <React.Fragment key={idx}>{segment}</React.Fragment>;
          }

          const styleMap: Record<string, string> = {
            capitalization:
              'bg-blue-100 text-blue-800 underline decoration-blue-500 decoration-dashed',
            verb: 'bg-amber-100 text-amber-800 underline decoration-amber-500',
            spelling:
              'bg-rose-100 text-rose-800 underline decoration-rose-500 decoration-wavy',
            grammar: 'bg-purple-100 text-purple-800 underline decoration-purple-500',
            punctuation:
              'bg-emerald-100 text-emerald-800 underline decoration-emerald-500 decoration-dotted',
          };
          const cls =
            styleMap[matchedIssue.type] ||
            'bg-amber-100 text-amber-800 underline decoration-amber-500';

          return (
            <span
              key={idx}
              title={`${matchedIssue.title}: Suggested "${matchedIssue.suggestedCorrection}"`}
              className={`font-bold px-1.5 py-0.5 rounded-md ${cls}`}
            >
              {segment}
            </span>
          );
        })}
      </div>
    );
  };

  const getTrackBadge = (track: LearnerTrack | 'all') => {
    if (track === 'phonics-starter') {
      return {
        label: 'Phonics Starter',
        cls: 'bg-[#FFF1BF] text-[#7A5400] border-[#F0D98A]',
      };
    }
    if (track === 'retrieval-writer') {
      return {
        label: 'Retrieval & Writer',
        cls: 'bg-[#DCF5D4] text-[#235B30] border-[#B4DFAA]',
      };
    }
    return {
      label: 'All Learners',
      cls: 'bg-[#EEF3E8] text-[#455647] border-[#D7E2CE]',
    };
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#3C6E47]">
            <span>Teacher Portal</span>
            <span>·</span>
            <span>Dual-Track Classroom & Persistence</span>
          </div>
          <h1 className="text-2xl font-extrabold text-[#243028] font-display mt-1">
            Educator Diagnostic Command Center
          </h1>
          <p className="text-xs text-[#5E6D5C]">
            Manage Phonics Starter & Retrieval-Writer learners, assign stories or web books, and review writing drafts
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenSetupWizard && (
            <button
              onClick={() => {
                playSound('click');
                onOpenSetupWizard('create');
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white font-bold text-xs shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Setup Wizard</span>
            </button>
          )}

          <button
            onClick={() => {
              playSound('click');
              setActiveTeacherTab('add-student');
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-[#DFE8D4] hover:bg-[#F2F6EC] text-[#243028] font-bold text-xs shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Quick Add Student</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-[#DFE8D4] text-[#243028] font-bold text-xs hover:bg-[#F2F6EC] transition-colors shadow-xs cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>

          {!confirmingReset ? (
            <button
              onClick={() => {
                playSound('click');
                setConfirmingReset(true);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-rose-200 text-rose-700 font-bold text-xs hover:bg-rose-50 transition-colors shadow-xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-50 border border-rose-300 text-xs">
              <span className="font-bold text-rose-800">Restore defaults?</span>
              <button
                onClick={() => {
                  playSound('pop');
                  setConfirmingReset(false);
                  onResetDemoData();
                }}
                className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                onClick={() => setConfirmingReset(false)}
                className="px-2 py-1 rounded-lg bg-white border border-rose-200 text-slate-700 font-semibold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Teacher Sub-Navigation Tabs */}
      <div className="flex items-center gap-1.5 border-b border-[#DFE8D4] pb-2 overflow-x-auto">
        <button
          onClick={() => {
            playSound('click');
            setActiveTeacherTab('roster');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTeacherTab === 'roster'
              ? 'bg-[#243028] text-white shadow-xs'
              : 'text-[#5A6859] hover:text-[#243028] hover:bg-[#EAF1E4]'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Class Roster ({students.length})</span>
        </button>

        <button
          onClick={() => {
            playSound('click');
            setActiveTeacherTab('student-detail');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTeacherTab === 'student-detail'
              ? 'bg-[#3B9B54] text-white shadow-xs'
              : 'text-[#5A6859] hover:text-[#243028] hover:bg-[#EAF1E4]'
          }`}
        >
          <span>{currentStudent.avatar} {currentStudent.name.split(' ')[0]}'s Profile</span>
        </button>

        <button
          onClick={() => {
            playSound('click');
            setActiveTeacherTab('add-student');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTeacherTab === 'add-student'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-[#5A6859] hover:text-[#243028] hover:bg-[#EAF1E4]'
          }`}
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>+ Add Student</span>
        </button>

        <button
          onClick={() => {
            playSound('click');
            setActiveTeacherTab('submission-review');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTeacherTab === 'submission-review'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-[#5A6859] hover:text-[#243028] hover:bg-[#EAF1E4]'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Writing Review ({submission.status})</span>
        </button>

        <button
          onClick={() => {
            playSound('click');
            setActiveTeacherTab('lesson-builder');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTeacherTab === 'lesson-builder'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'text-[#5A6859] hover:text-[#243028] hover:bg-[#EAF1E4]'
          }`}
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>Lesson Builder</span>
        </button>

        <button
          onClick={() => {
            playSound('click');
            setActiveTeacherTab('web-books');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTeacherTab === 'web-books'
              ? 'bg-[#2C7A7B] text-white shadow-xs'
              : 'text-[#5A6859] hover:text-[#243028] hover:bg-[#EAF1E4]'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Curated Web Books ({externalBooks.length})</span>
        </button>

        <button
          onClick={() => {
            playSound('click');
            setActiveTeacherTab('word-library');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTeacherTab === 'word-library'
              ? 'bg-[#2E6F3E] text-white shadow-xs'
              : 'text-[#5A6859] hover:text-[#243028] hover:bg-[#EAF1E4]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Word & Flashcard Library ({wordBank.length})</span>
        </button>
      </div>

      {/* 1. CLASS ROSTER VIEW */}
      {activeTeacherTab === 'roster' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Students Enrolled"
              val={`${students.length} Learners`}
              subtitle="Isolated per-student data"
              color="text-[#3B9B54]"
            />
            <MetricCard
              title="Active Submission"
              val={submission.status}
              subtitle={`From ${submission.studentName}`}
              color="text-amber-600"
            />
            <MetricCard
              title="Curated Web Books"
              val={`${externalBooks.length} Links`}
              subtitle="Playable with Word Bank checks"
              color="text-teal-700"
            />
            <MetricCard
              title="Tracks Supported"
              val="2 Workflows"
              subtitle="Phonics Starter & Retrieval-Writer"
              color="text-indigo-600"
            />
          </div>

          <div className="bg-[#FFFDF8] rounded-3xl border border-[#E2EAD6] shadow-sm overflow-hidden">
            <div className="p-5 border-b border-[#E8EFE0] flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-[#243028] text-sm font-display">
                  Active Student Profiles & Learning Tracks
                </h3>
                <p className="text-xs text-[#6B7A69]">
                  Switching learners isolates their Word Bank, Spelling Lab tasks, Stories, and Writing Drafts
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#4A594B]">
                <thead className="bg-[#F4F8EE] text-[#5D6D5B] uppercase text-[10px] tracking-wider border-b border-[#E2EAD6] font-bold">
                  <tr>
                    <th className="p-4">Learner</th>
                    <th className="p-4">Age Band & Tier</th>
                    <th className="p-4">Primary Focus</th>
                    <th className="p-4">Goal & Target</th>
                    <th className="p-4">Listening Acc</th>
                    <th className="p-4 text-right">Switch Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF3E8] font-medium">
                  {students.map((std) => {
                    const isSelected = std.id === currentStudent.id;
                    const badge = getTrackBadge(std.track);
                    return (
                      <tr
                        key={std.id}
                        className={`transition-colors ${
                          isSelected ? 'bg-[#ECF6E7] font-semibold' : 'hover:bg-[#F7FAF3]'
                        }`}
                      >
                        <td className="p-4 flex items-center gap-3">
                          <span className="text-2xl">{std.avatar}</span>
                          <div>
                            <strong className="text-[#243028] block font-bold font-display">
                              {std.name}
                            </strong>
                            <span className="text-[#6B7A69] text-[11px]">
                              Age {std.age} · {std.grade}
                            </span>
                          </div>
                        </td>

                        <td className="p-4">
                          <div className="space-y-1">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full border text-[11px] font-bold whitespace-nowrap ${badge.cls}`}
                            >
                              {formatAgeGroupLabel(std.ageGroup)} · {std.focusProfile?.difficultyTier || 'intermediate'}
                            </span>
                            <div className="text-[11px] text-[#60705E]">{badge.label}</div>
                          </div>
                        </td>

                        <td className="p-4">
                          <span className="text-[#243028] font-semibold block">
                            {std.focusProfile?.primaryFocus || std.bestSkill}
                          </span>
                          <span className="text-[11px] text-[#5E6D5C]">
                            {(std.focusProfile?.detectedFocusTags || []).slice(0, 2).join(' · ')}
                          </span>
                        </td>

                        <td className="p-4 text-[#435344] font-medium max-w-xs">
                          {std.customGoalNote || std.improvementArea}
                        </td>

                        <td className="p-4 font-bold text-[#243028] font-mono">
                          {std.stats.listeningComp}%
                        </td>

                        <td className="p-4 text-right">
                          <button
                            onClick={() => {
                              playSound('click');
                              onSelectStudent(std.id);
                              setActiveTeacherTab('student-detail');
                            }}
                            className={`px-3 py-1.5 rounded-xl font-bold text-xs shadow-xs transition-all whitespace-nowrap cursor-pointer ${
                              isSelected
                                ? 'bg-[#3B9B54] text-white'
                                : 'bg-[#EEF3E8] hover:bg-[#E1EBD8] text-[#243028]'
                            }`}
                          >
                            {isSelected ? 'Active View' : 'Load Profile'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. ADD STUDENT PROFILE FORM */}
      {activeTeacherTab === 'add-student' && (
        <form
          onSubmit={handleFormAddStudent}
          className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E2EAD6] shadow-sm max-w-2xl mx-auto space-y-5"
        >
          <div className="border-b border-[#E8EFE0] pb-3">
            <span className="text-xs font-bold text-[#3C6E47] uppercase tracking-wider block">
              Track-Aware Profile Creator
            </span>
            <h2 className="text-xl font-extrabold text-[#243028] font-display mt-0.5">
              Add a New Student to WordWise
            </h2>
            <p className="text-xs text-[#5E6D5C] mt-1">
              Each new student receives an isolated Word Bank, track-matched Spelling Lab tasks, and independent local progress.
            </p>
          </div>

          {studentAddedSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Student profile created with isolated data and track scaffolding!</span>
            </div>
          )}

          {/* Learning Track Selector */}
          <div>
            <label className="text-xs font-bold text-[#243028] block mb-2">
              Learning Track *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setNewStudentTrack('phonics-starter');
                  setNewStudentAge(7);
                  setNewStudentGrade('Grade 2');
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  newStudentTrack === 'phonics-starter'
                    ? 'bg-[#FFF6D6] border-[#E0B94A] ring-2 ring-[#E0B94A]/40'
                    : 'bg-white border-[#DFE8D4] hover:bg-[#F7FAF3]'
                }`}
              >
                <div className="text-xs font-extrabold text-[#243028]">
                  Phonics Starter Track
                </div>
                <p className="text-[11px] text-[#5E6D5C] mt-1">
                  Visual/audio clues, digraph & blend blanks (sh, ch, fr, ee), and shuffled letter-tile assembly.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setNewStudentTrack('retrieval-writer');
                  setNewStudentAge(9);
                  setNewStudentGrade('Grade 4');
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  newStudentTrack === 'retrieval-writer'
                    ? 'bg-[#E6F4DF] border-[#3B9B54] ring-2 ring-[#3B9B54]/30'
                    : 'bg-white border-[#DFE8D4] hover:bg-[#F7FAF3]'
                }`}
              >
                <div className="text-xs font-extrabold text-[#243028]">
                  Retrieval & Writer Track
                </div>
                <p className="text-[11px] text-[#5E6D5C] mt-1">
                  Meaning-to-word retrieval, 3-step progressive hints, phonetic trap alerts, and recount writing.
                </p>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label className="text-xs font-bold text-[#243028] block mb-1">
                Student Full Name *
              </label>
              <input
                type="text"
                required
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                placeholder="e.g. Tariq Mansoor"
                className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white font-bold focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#243028] block mb-1">Age Band *</label>
              <select
                value={newStudentAgeGroup}
                onChange={(e) => {
                  const grp = e.target.value as AgeGroup;
                  setNewStudentAgeGroup(grp);
                  const opt = AGE_GROUP_OPTIONS.find((o) => o.id === grp);
                  if (opt) {
                    setNewStudentAge(opt.defaultAge);
                    setNewStudentGrade(opt.defaultGrade);
                  }
                }}
                className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white font-bold focus:outline-none"
              >
                {AGE_GROUP_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-bold text-[#243028] block mb-1">Age *</label>
                <input
                  type="number"
                  required
                  min={3}
                  max={99}
                  value={newStudentAge}
                  onChange={(e) => setNewStudentAge(Number(e.target.value))}
                  className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#243028] block mb-1">Grade / Level</label>
                <input
                  type="text"
                  value={newStudentGrade}
                  onChange={(e) => setNewStudentGrade(e.target.value)}
                  placeholder="Grade 4"
                  className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white font-bold focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#243028] block mb-1">
              Best Skill (Student's Strength) *
            </label>
            <input
              type="text"
              required
              value={newStudentBestSkill}
              onChange={(e) => setNewStudentBestSkill(e.target.value)}
              placeholder="e.g. Strong expressive speaking and vocabulary recall"
              className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#243028] block mb-1">
              Improvement Target (Where they struggle) *
            </label>
            <input
              type="text"
              required
              value={newStudentImprovement}
              onChange={(e) => setNewStudentImprovement(e.target.value)}
              placeholder="e.g. Irregular past verbs or sh/ch consonant blends"
              className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#243028] block mb-1">
              Personalized Learning Goal *
            </label>
            <textarea
              rows={2}
              required
              value={newStudentGoal}
              onChange={(e) => setNewStudentGoal(e.target.value)}
              placeholder="e.g. Master 15 irregular past verbs and write 5-sentence stories"
              className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white focus:outline-none focus:ring-2 focus:ring-[#3B9B54] leading-relaxed"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setActiveTeacherTab('roster')}
              className="px-4 py-2 rounded-xl text-xs font-bold text-[#5E6D5C] hover:bg-[#EEF3E8] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
            >
              Save & Auto-Customize with WordWise
            </button>
          </div>
        </form>
      )}

      {/* 3. STUDENT DETAIL / DEEP PROFILE VIEW */}
      {activeTeacherTab === 'student-detail' && (
        <div className="space-y-6">
          <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E2EAD6] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="text-5xl">{currentStudent.avatar}</span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                      getTrackBadge(currentStudent.track).cls
                    }`}
                  >
                    {formatAgeGroupLabel(currentStudent.ageGroup)} · {currentStudent.focusProfile?.difficultyTier}
                  </span>
                  <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full">
                    {currentStudent.focusProfile?.primaryFocus}
                  </span>
                  <span className="text-xs text-[#6B7A69] font-medium">
                    Age {currentStudent.age} · {currentStudent.grade}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-[#243028] font-display mt-1">
                  {currentStudent.name}
                </h2>
                <p className="text-xs text-[#5E6D5C]">
                  Target Clinic: {currentStudent.improvementArea}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onOpenSetupWizard && (
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    onOpenSetupWizard('edit', currentStudent.id);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] border border-[#D4E0C5] text-[#243028] font-bold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#3B9B54]" />
                  <span>Edit Age & Goal</span>
                </button>
              )}
              <button
                onClick={() => {
                  playSound('success');
                  setIsTargetSaved(true);
                  setTimeout(() => setIsTargetSaved(false), 2500);
                }}
                className="px-4 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white font-bold text-xs shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isTargetSaved ? 'Directives Saved' : 'Save Directives'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#FFFDF8] rounded-3xl p-6 border border-[#E2EAD6] shadow-sm space-y-4">
              <h3 className="font-extrabold text-[#243028] text-sm font-display flex items-center gap-2">
                <Target className="w-4 h-4 text-[#3B9B54]" />
                <span>Customized Pedagogical Profile</span>
              </h3>

              <div className="space-y-3 text-xs">
                {currentStudent.customGoalNote && (
                  <div className="p-4 bg-[#F3F7EE] rounded-2xl border border-[#DCE6CE]">
                    <strong className="text-[#223026] block font-bold mb-1">
                      Main Goal Note ({formatAgeGroupLabel(currentStudent.ageGroup)}):
                    </strong>
                    <p className="text-[#3C4E3E] font-medium">“{currentStudent.customGoalNote}”</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(currentStudent.focusProfile?.detectedFocusTags || []).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white border border-[#DCE6CE] text-[10px] font-bold text-[#2F6E3F]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <strong className="text-emerald-900 block font-bold mb-1">
                    Best Skill (Strength):
                  </strong>
                  <p className="text-emerald-800 font-medium">{currentStudent.bestSkill}</p>
                </div>

                <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                  <strong className="text-rose-900 block font-bold mb-1">
                    Identified Improvement Target:
                  </strong>
                  <p className="text-rose-800 font-medium">{currentStudent.improvementArea}</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <strong className="text-blue-900 block font-bold mb-1">
                    Student's Learning Goal:
                  </strong>
                  <p className="text-blue-900 font-medium">{currentStudent.goal}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#FFFDF8] rounded-3xl p-6 border border-[#E2EAD6] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-extrabold text-[#243028] text-sm font-display">
                    Adaptive WordWise Scaffolding
                  </h3>
                  <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                    {currentStudent.focusProfile?.difficultyTier || 'intermediate'} tier
                  </span>
                </div>
                <p className="text-xs text-[#5E6D5C] mb-4 leading-relaxed">
                  {currentStudent.focusProfile?.sharedPatternSummary ||
                    (currentStudent.track === 'phonics-starter'
                      ? `${currentStudent.name} sees multi-letter digraph/blend blanks, visual/audio prompts, and shuffled tile assembly first in Spelling Lab.`
                      : `${currentStudent.name} starts in Word Retrieval & Full-Word Spelling with progressive 3-step hints and phonetic trap alerts.`)}
                </p>

                <label className="text-xs font-bold text-[#243028] block mb-1.5">
                  Teacher Specific Directive (Editable):
                </label>
                <textarea
                  rows={4}
                  value={customTarget}
                  onChange={(e) => setCustomTarget(e.target.value)}
                  className="w-full text-xs p-3.5 rounded-2xl border border-[#D8E2CE] bg-white focus:outline-none focus:ring-2 focus:ring-[#3B9B54] leading-relaxed"
                />
              </div>

              <div className="mt-4 p-3 bg-[#F3F7EE] rounded-2xl text-[11px] text-[#4E5E4F]">
                <strong>Isolation Active:</strong> Edits and new words saved while viewing {currentStudent.name.split(' ')[0]} stay scoped to their profile.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. WRITING EVALUATION VIEW (Dynamic submission rendering) */}
      {activeTeacherTab === 'submission-review' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#243028] font-display">
                Reviewing Manuscript: "{submission.title}"
              </h2>
              <p className="text-xs text-[#5E6D5C]">
                Author: {submission.studentName} · Submitted {submission.submittedAt} · {submission.wordCount} words
              </p>
            </div>

            <button
              onClick={handleSaveReview}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isSavedReview ? 'Evaluation Published' : 'Publish Rubric & Note'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#FFFDF8] rounded-3xl p-6 border border-[#E2EAD6] shadow-sm space-y-4">
              <span className="text-xs font-bold text-[#6B7A69] uppercase tracking-wider block">
                {submission.studentName.split(' ')[0]}'s Draft with Issue Highlights
              </span>

              {renderDynamicHighlightedSubmission()}

              <div className="pt-2 space-y-2">
                <span className="text-xs font-bold text-[#243028] block">
                  Detected Issue Summary ({submission.detectedIssues.length} items):
                </span>
                {submission.detectedIssues.length === 0 ? (
                  <p className="text-xs text-[#6B7A69] bg-[#F4F8EE] p-3 rounded-2xl">
                    No spelling or grammar flags detected in this draft.
                  </p>
                ) : (
                  submission.detectedIssues.map((issue) => (
                    <div
                      key={issue.id}
                      className="p-3 bg-[#F8FAF4] rounded-2xl border border-[#E2EAD6] flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-[#243028] font-mono">
                          "{issue.token}" → "{issue.suggestedCorrection}"
                        </span>
                        <p className="text-[#5E6D5C] text-[11px] mt-0.5">{issue.teacherAnalysis}</p>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#E7EFE0] text-[#243028] uppercase">
                        {issue.type}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FFFDF8] rounded-3xl p-6 border border-[#E2EAD6] shadow-sm space-y-4">
              <h3 className="font-extrabold text-[#243028] text-sm font-display">
                Teacher Rubric & Feedback
              </h3>

              <div>
                <label className="text-xs font-bold text-[#4A594B] block mb-1">
                  Proficiency Assessment:
                </label>
                <select
                  value={teacherGrade}
                  onChange={(e) => setTeacherGrade(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white font-semibold focus:outline-none"
                >
                  <option>Exemplary (Exceeds Grade Expectations)</option>
                  <option>Proficient (Meets Benchmark)</option>
                  <option>Proficient (Phonics Starter)</option>
                  <option>Satisfactory + (High expression, needs spelling clinic)</option>
                  <option>Developing (Requires teacher-guided intervention)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#4A594B] block mb-1">
                  Direct Encouraging Note to {submission.studentName.split(' ')[0]}:
                </label>
                <textarea
                  rows={6}
                  value={teacherNote}
                  onChange={(e) => setTeacherNote(e.target.value)}
                  placeholder="Type constructive advice..."
                  className="w-full text-xs p-3.5 rounded-2xl border border-[#D8E2CE] bg-white focus:outline-none leading-relaxed font-sans"
                />
              </div>

              <div className="p-3 bg-[#ECF6E7] rounded-2xl border border-[#C6E0BC] text-[11px] text-[#235B30] leading-relaxed">
                <strong>Instructional Tip:</strong> Celebrate the student's ideas first before targeting their specific track goals.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. LESSON BUILDER VIEW */}
      {activeTeacherTab === 'lesson-builder' && (
        <form
          onSubmit={handlePublishLesson}
          className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E2EAD6] shadow-sm space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E8EFE0]">
            <div>
              <h2 className="text-lg font-extrabold text-[#243028] font-display">
                Create & Publish Picture Storybook Lesson
              </h2>
              <p className="text-xs text-[#5E6D5C]">
                Builds multi-page synchronized audio reading scenes and assigns them to the chosen learner track
              </p>
            </div>
            {isPublished && (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Published to Storybook Shelf!
              </span>
            )}
          </div>

          <div>
            <label className="text-xs font-bold text-[#243028] block mb-1.5">
              Target Age Groups
            </label>
            <div className="flex flex-wrap gap-2">
              {AGE_GROUP_OPTIONS.map((opt) => {
                const checked = lessonAgeGroups.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setLessonAgeGroups((prev) =>
                        prev.includes(opt.id)
                          ? prev.filter((g) => g !== opt.id)
                          : [...prev, opt.id]
                      );
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      checked
                        ? 'bg-[#EAF6E5] border-[#3B9B54] text-[#225E2E]'
                        : 'bg-white border-[#D8E2CE] text-[#5E6D5C]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label className="text-xs font-bold text-[#243028] block mb-1">Target Track</label>
              <select
                value={lessonTargetTrack}
                onChange={(e) => setLessonTargetTrack(e.target.value as LearnerTrack | 'all')}
                className="w-full text-xs font-bold p-3 rounded-xl border border-[#D8E2CE] bg-white"
              >
                <option value="all">All Learners</option>
                <option value="phonics-starter">Phonics Starter (Dasher)</option>
                <option value="retrieval-writer">Retrieval & Writer (Nayyira)</option>
              </select>
            </div>

            <div className="sm:col-span-1">
              <label className="text-xs font-bold text-[#243028] block mb-1">Theme</label>
              <select
                value={lessonTheme}
                onChange={(e) => setLessonTheme(e.target.value)}
                className="w-full text-xs font-bold p-3 rounded-xl border border-[#D8E2CE] bg-white"
              >
                <option value="Nature">Nature</option>
                <option value="Places">Places</option>
                <option value="Animals">Animals</option>
                <option value="Daily Routines">Daily Routines</option>
                <option value="School & Learning">School & Learning</option>
              </select>
            </div>

            <div className="sm:col-span-1">
              <label className="text-xs font-bold text-[#243028] block mb-1">
                Target Words (comma-separated)
              </label>
              <input
                type="text"
                value={targetWords}
                onChange={(e) => setTargetWords(e.target.value)}
                className="w-full text-xs font-semibold p-3 rounded-xl border border-[#D8E2CE] bg-white focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#243028] block mb-1">Storybook Title</label>
            <input
              type="text"
              value={lessonTitle}
              onChange={(e) => setLessonTitle(e.target.value)}
              className="w-full text-sm font-bold p-3 rounded-xl border border-[#D8E2CE] bg-white focus:outline-none focus:ring-2 focus:ring-[#3B9B54]"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#243028] block mb-1">
                Page 1 Text (Scene 1) *
              </label>
              <textarea
                rows={4}
                value={lessonPassage}
                onChange={(e) => setLessonPassage(e.target.value)}
                className="w-full text-sm p-3.5 rounded-2xl border border-[#D8E2CE] bg-white focus:outline-none focus:ring-2 focus:ring-[#3B9B54] leading-relaxed"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#243028] block mb-1">
                Page 2 Text (Scene 2, optional)
              </label>
              <textarea
                rows={4}
                value={lessonPageTwoText}
                onChange={(e) => setLessonPageTwoText(e.target.value)}
                className="w-full text-sm p-3.5 rounded-2xl border border-[#D8E2CE] bg-white focus:outline-none focus:ring-2 focus:ring-[#3B9B54] leading-relaxed"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
            >
              Publish Interactive Storybook
            </button>
          </div>
        </form>
      )}

      {/* 6. CURATED WEB BOOKS & EXTERNAL LIBRARY BUILDER */}
      {activeTeacherTab === 'web-books' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleAddBookSubmit}
            className="lg:col-span-6 bg-[#FFFDF8] rounded-3xl p-6 border border-[#E2EAD6] shadow-sm space-y-4"
          >
            <div className="border-b border-[#E8EFE0] pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-[#243028] font-display">
                  Add Curated Web Book / Read-Aloud Link
                </h2>
                <p className="text-xs text-[#5E6D5C]">
                  Appears in the student's Curated Web Books shelf with Word Bank saving & Post-Reading Check
                </p>
              </div>
              {bookSavedBanner && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Added!
                </span>
              )}
            </div>

            <div>
              <label className="text-xs font-bold text-[#243028] block mb-1">Book Title *</label>
              <input
                type="text"
                required
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="e.g. Little Frog's Big Pond Adventure"
                className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white font-semibold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#243028] block mb-1">Source / Publisher</label>
                <input
                  type="text"
                  value={bookSourceName}
                  onChange={(e) => setBookSourceName(e.target.value)}
                  placeholder="e.g. StoryWeaver / Unite for Literacy"
                  className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#243028] block mb-1">Target Track</label>
                <select
                  value={bookTrack}
                  onChange={(e) => setBookTrack(e.target.value as 'all' | LearnerTrack)}
                  className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white font-semibold"
                >
                  <option value="all">All Learners</option>
                  <option value="phonics-starter">Phonics Starter</option>
                  <option value="retrieval-writer">Retrieval & Writer</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#243028] block mb-1.5">
                Target Age Groups
              </label>
              <div className="flex flex-wrap gap-1.5">
                {AGE_GROUP_OPTIONS.map((opt) => {
                  const checked = bookAgeGroups.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setBookAgeGroups((prev) =>
                          prev.includes(opt.id)
                            ? prev.filter((g) => g !== opt.id)
                            : [...prev, opt.id]
                        );
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        checked
                          ? 'bg-[#EAF6E5] border-[#3B9B54] text-[#225E2E]'
                          : 'bg-white border-[#D8E2CE] text-[#5E6D5C]'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#243028] block mb-1">External Book URL *</label>
              <input
                type="url"
                required
                value={bookUrl}
                onChange={(e) => setBookUrl(e.target.value)}
                placeholder="https://storyweaver.org.in/..."
                className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#243028] block mb-1">
                Cover Image URL (optional)
              </label>
              <input
                type="url"
                value={bookCoverImage}
                onChange={(e) => setBookCoverImage(e.target.value)}
                placeholder="https://.../cover.jpg"
                className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#243028] block mb-1">
                Companion Target Words (comma-separated) *
              </label>
              <input
                type="text"
                required
                value={bookTargetWords}
                onChange={(e) => setBookTargetWords(e.target.value)}
                placeholder="e.g. pond, green, splash, together"
                className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#243028] block mb-1">
                Post-Reading Recall / Writing Prompt *
              </label>
              <textarea
                rows={2}
                required
                value={bookPostPrompt}
                onChange={(e) => setBookPostPrompt(e.target.value)}
                placeholder="e.g. Write 2 sentences describing where the frog jumped."
                className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#243028] block mb-1">
                Short Teacher Note (optional)
              </label>
              <input
                type="text"
                value={bookDescription}
                onChange={(e) => setBookDescription(e.target.value)}
                placeholder="Why this book fits the student's reading level"
                className="w-full text-xs p-3 rounded-xl border border-[#D8E2CE] bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              Add Book to Student Library Shelf
            </button>
          </form>

          {/* Existing Curated Web Books Shelf Preview */}
          <div className="lg:col-span-6 bg-[#FFFDF8] rounded-3xl p-6 border border-[#E2EAD6] shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8EFE0] pb-3">
              <h3 className="text-sm font-extrabold text-[#243028] font-display flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#3B9B54]" />
                <span>Active External Library Shelf ({externalBooks.length})</span>
              </h3>
            </div>

            <div className="space-y-3">
              {externalBooks.map((book) => {
                const badge = getTrackBadge(book.targetTrack);
                return (
                  <div
                    key={book.id}
                    className="p-4 rounded-2xl bg-[#F8FAF4] border border-[#E2EAD6] space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-bold mb-1 ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                        <h4 className="text-xs font-extrabold text-[#243028]">{book.title}</h4>
                        <p className="text-[11px] text-[#6B7A69]">
                          {book.sourceName || 'Web Library'} · Words: {book.targetWords.join(', ')}
                        </p>
                      </div>
                      <a
                        href={book.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1.5 rounded-xl bg-white border border-[#D8E2CE] text-[#243028] hover:bg-[#EAF1E4] text-[11px] font-bold flex items-center gap-1 shrink-0"
                      >
                        <span>Open</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-[11px] text-[#4A594B] bg-white px-3 py-2 rounded-xl border border-[#E8EFE0]">
                      <strong>Post-Reading Check:</strong> {book.postReadingPrompt}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 7. OPEN WORD & FLASHCARD LIBRARY BROWSER */}
      {activeTeacherTab === 'word-library' && (
        <div className="space-y-4">
          <div className="bg-[#FFFDF8] rounded-3xl p-5 sm:p-6 border border-[#E2EAD6] shadow-xs space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-[#243028] font-display">
                  Open Vocabulary & Flashcard Library ({wordBank.length} Words)
                </h2>
                <p className="text-xs text-[#5E6D5C]">
                  Browse all themes freely without restriction, add custom words to any category, or launch Word Cards & Flashcards directly.
                </p>
              </div>

              {onOpenLearnerView && (
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      onOpenLearnerView('word-explorer', libTheme);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] border border-[#D4E0C5] text-xs font-bold text-[#243028] cursor-pointer"
                  >
                    Open Word Cards ({libTheme})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      onOpenLearnerView('flashcards', libTheme);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold cursor-pointer"
                  >
                    Open Flashcards ({libTheme})
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <select
                value={libTheme}
                onChange={(e) => {
                  playSound('click');
                  setLibTheme(e.target.value as 'All' | WordTheme);
                }}
                className="bg-[#F2F6EC] text-[#243028] text-xs font-bold px-3 py-2 rounded-xl border border-[#DFE8D4]"
              >
                {WORD_THEME_OPTIONS.map((opt) => {
                  const count = wordBank.filter((w) => doesWordMatchTheme(w, opt.value)).length;
                  return (
                    <option key={opt.value} value={opt.value}>
                      {opt.shortLabel} ({count})
                    </option>
                  );
                })}
              </select>

              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#7A8879]" />
                <input
                  type="text"
                  value={libSearch}
                  onChange={(e) => setLibSearch(e.target.value)}
                  placeholder="Search vocabulary across themes..."
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#D8E2CE] bg-white text-xs"
                />
              </div>

              {onAddNewWordCustom && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!libNewWord.trim() || libAdding) return;
                    setLibAdding(true);
                    try {
                      await onAddNewWordCustom(
                        libNewWord.trim(),
                        libTheme === 'All' ? undefined : libTheme
                      );
                      setLibNewWord('');
                    } finally {
                      setLibAdding(false);
                    }
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={libNewWord}
                    onChange={(e) => setLibNewWord(e.target.value)}
                    placeholder={`Add word${libTheme !== 'All' ? ` to ${libTheme}` : ''}...`}
                    className="px-3 py-2 rounded-xl border border-[#D8E2CE] bg-white text-xs w-44"
                  />
                  <button
                    type="submit"
                    disabled={libAdding || !libNewWord.trim()}
                    className="px-3.5 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{libAdding ? 'Adding...' : 'Add'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Student Module Books Curriculum Shelf (Dasher 3-7 & Runner 7-11) */}
          <div className="bg-[#FFFDF8] rounded-3xl p-5 border border-[#E2EAD6] shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-[#243028] font-display">
                  Student Module Books Curriculum
                </h3>
                <p className="text-xs text-[#5E6D5C]">
                  Structured coursebooks integrated with Word Cards, Flashcards, Spelling Lab, Storybooks, and Dialogues.
                </p>
              </div>
              {onOpenLearnerView && (
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    onOpenLearnerView('flashcards', 'Sports');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#EAF6E5] hover:bg-[#DCF0D4] border border-[#C6E1BE] text-xs font-bold text-[#225E2E] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Launch Dasher Unit 5: Sports
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {STUDENT_MODULE_BOOKS.map((book) => (
                <div
                  key={book.id}
                  className="rounded-2xl p-4 bg-[#F7FAF3] border border-[#E2EAD6] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#3B9B54]">
                        {book.seriesName}
                      </span>
                      <h4 className="text-sm font-extrabold text-[#243028] font-display">
                        {book.bookTitle}
                      </h4>
                    </div>
                    <span className="text-[11px] font-semibold text-[#5E6D5C]">
                      {book.ageRangeLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#5E6D5C] leading-relaxed">{book.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {book.units.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        disabled={u.status !== 'active' || !u.theme || !onOpenLearnerView}
                        onClick={() => {
                          if (u.theme && onOpenLearnerView) {
                            playSound('click');
                            onOpenLearnerView('flashcards', u.theme);
                          }
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                          u.status === 'active'
                            ? 'bg-white border-[#3B9B54] text-[#225E2E] hover:bg-[#EAF6E5] cursor-pointer'
                            : 'bg-[#EEF3E8]/70 border-[#DDE6D2] text-[#7D8C7B] cursor-default'
                        }`}
                        title={u.summary}
                      >
                        U{u.unitNumber}: {u.title}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {wordBank
              .filter((w) => {
                if (!doesWordMatchTheme(w, libTheme)) return false;
                if (!libSearch.trim()) return true;
                const q = libSearch.trim().toLowerCase();
                return (
                  w.word.toLowerCase().includes(q) ||
                  w.meaning.toLowerCase().includes(q) ||
                  (w.meaningId || '').toLowerCase().includes(q)
                );
              })
              .map((w) => (
                <div
                  key={w.id}
                  className="bg-[#FFFDF8] rounded-2xl p-3.5 border border-[#E2EAD6] flex items-center gap-3"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-black/5">
                    <FlashcardVisual word={w.word} theme={w.theme} pos={w.pos} imageUrl={w.imageUrl} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-[#243028] font-display capitalize truncate">
                        {w.word}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakWordWithAccent(w.word, 'US')}
                        className="p-1.5 rounded-lg bg-[#F2F6EC] hover:bg-[#E1EFE0] text-[#2E6F3E] shrink-0 cursor-pointer"
                        title={`Hear ${w.word}`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-[11px] font-semibold text-[#3B9B54] truncate">
                      {w.theme} · {w.status}
                    </div>
                    {w.meaningId && (
                      <div className="text-[11px] font-bold text-[#243028] truncate">
                        ID: {w.meaningId}
                      </div>
                    )}
                    <p className="text-[11px] text-[#5E6D5C] line-clamp-2 mt-0.5">
                      {w.shortMeaning || w.meaning}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

function MetricCard({
  title,
  val,
  subtitle,
  color,
}: {
  title: string;
  val: string;
  subtitle: string;
  color: string;
}) {
  return (
    <div className="bg-[#FFFDF8] rounded-3xl p-5 border border-[#E2EAD6] shadow-sm">
      <span className="text-[10px] uppercase font-bold text-[#6B7A69] tracking-wider block">
        {title}
      </span>
      <span className={`text-2xl font-black font-display mt-0.5 block ${color}`}>{val}</span>
      <span className="text-xs text-[#5E6D5C] font-medium">{subtitle}</span>
    </div>
  );
}
