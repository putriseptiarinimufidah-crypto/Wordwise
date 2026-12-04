import React, { useState } from 'react';
import {
  DailyMissionTheme,
  ModuleId,
  StudentProfile,
  WordTheme,
  WritingSubmission,
} from '../types';
import { DAILY_MISSIONS } from '../mockData';
import { STUDENT_MODULE_BOOKS } from '../data/studentModuleBooks';
import { playSound } from '../utils/audio';
import {
  MODULE_DISPLAY_META,
  formatAgeGroupLabel,
} from '../utils/goalAnalyzer';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  SlidersHorizontal,
  Sparkles,
  UserPlus,
} from 'lucide-react';

export type ExploreTarget =
  | { type: 'nav'; nav: ModuleId | 'progress' }
  | { type: 'wordbank'; theme: 'All' | WordTheme; focusSearch?: boolean }
  | { type: 'flashcards'; theme: 'All' | WordTheme }
  | { type: 'teacher' };

interface LandingExploreHubProps {
  student: StudentProfile;
  selectedMission: DailyMissionTheme;
  onSelectMission: (mission: DailyMissionTheme) => void;
  wordCount: number;
  submission: WritingSubmission;
  onNavigate: (target: ExploreTarget) => void;
  onOpenSetup: (mode: 'create' | 'edit') => void;
}

type CategoryFilter = 'all' | 'reading' | 'practice' | 'goals';

interface TileItem {
  id: string;
  label: string;
  subtitle: string;
  category: Exclude<CategoryFilter, 'all'>;
  bgColor: string;
  badge?: { text: string; bg: string };
  target: ExploreTarget;
  renderArt: () => React.ReactNode;
}

export const LandingExploreHub: React.FC<LandingExploreHubProps> = ({
  student,
  selectedMission,
  onSelectMission,
  wordCount,
  submission,
  onNavigate,
  onOpenSetup,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const recommendedModules = (
    student.focusProfile?.recommendedModuleOrder || [
      'word-explorer',
      'spelling-lab',
      'listen-read',
    ]
  ).slice(0, 3);

  const navigateModuleId = (modId: ModuleId) => {
    playSound('click');
    onNavigate({ type: 'nav', nav: modId });
  };

  const tiles: TileItem[] = [
    {
      id: 'storybooks',
      label: 'Storybooks',
      subtitle: 'Storyberries & Video',
      category: 'reading',
      bgColor: '#DCF5D4',
      target: { type: 'nav', nav: 'listen-read' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M16 14 C16 11.8 17.8 10 20 10 L46 10 C48.2 10 50 11.8 50 14 L50 50 C50 52.2 48.2 54 46 54 L20 54 C17.8 54 16 52.2 16 50 Z" fill="#46A758" />
          <path d="M16 14 L22 14 L22 54 L18 54 C16.9 54 16 53.1 16 52 Z" fill="#2F8540" />
          <rect x="20" y="47" width="28" height="5" rx="2" fill="#F4F9F1" />
          <circle cx="35" cy="28" r="8.5" fill="#7AD487" />
          <circle cx="32.2" cy="27" r="1.3" fill="#205E2C" />
          <circle cx="37.8" cy="27" r="1.3" fill="#205E2C" />
          <path d="M32 30.5 Q35 33 38 30.5" stroke="#205E2C" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      ),
    },
    {
      id: 'reading-hub',
      label: 'Reading Hub',
      subtitle: 'Read aloud & AI mic',
      category: 'reading',
      bgColor: '#E1F5E8',
      badge: { text: 'Speak', bg: '#2F8540' },
      target: { type: 'nav', nav: 'reading-hub' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M12 18 C12 15.8 13.8 14 16 14 L30 16 L30 48 L16 46 C13.8 45.7 12 44 12 41.8 Z" fill="#3B9B54" />
          <path d="M52 18 C52 15.8 50.2 14 48 14 L34 16 L34 48 L48 46 C50.2 45.7 52 44 52 41.8 Z" fill="#63C179" />
          <rect x="26" y="21" width="12" height="19" rx="6" fill="#FFFDF8" stroke="#243028" strokeWidth="2.5" />
          <line x1="32" y1="40" x2="32" y2="48" stroke="#243028" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="27" y1="48" x2="37" y2="48" stroke="#243028" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="29" r="2.2" fill="#E11D48" />
        </svg>
      ),
    },
    {
      id: 'word-cards',
      label: 'Word Cards',
      subtitle: `Audio & IPA (${wordCount})`,
      category: 'reading',
      bgColor: '#FFF1BF',
      target: { type: 'wordbank', theme: 'All' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="25" y="13" width="24" height="33" rx="5" transform="rotate(11 37 29)" fill="#2D8CFF" />
          <rect x="14" y="16" width="25" height="34" rx="5" transform="rotate(-7 26 33)" fill="#F9C72E" />
          <line x1="19" y1="27" x2="31" y2="25.5" stroke="#B67C00" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
          <line x1="19.5" y1="33" x2="29" y2="32" stroke="#B67C00" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
        </svg>
      ),
    },
    {
      id: 'writing',
      label: 'Writing',
      subtitle: 'Draft & check',
      category: 'practice',
      bgColor: '#ECE8FF',
      target: { type: 'nav', nav: 'writing-studio' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="20" y="13" width="29" height="38" rx="4.5" fill="#F8FAFF" stroke="#B6C6F5" strokeWidth="2" />
          <circle cx="27" cy="13" r="2.3" fill="#5D76CB" />
          <circle cx="35" cy="13" r="2.3" fill="#5D76CB" />
          <circle cx="43" cy="13" r="2.3" fill="#5D76CB" />
          <line x1="26" y1="24" x2="43" y2="24" stroke="#C5D2F7" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="26" y1="31" x2="41" y2="31" stroke="#C5D2F7" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="26" y1="38" x2="38" y2="38" stroke="#C5D2F7" strokeWidth="2.5" strokeLinecap="round" />
          <g transform="translate(11, 27) rotate(-32)">
            <rect x="0" y="0" width="9" height="19" rx="2" fill="#FBBF24" />
            <rect x="0" y="0" width="9" height="5" rx="2" fill="#EF4444" />
            <polygon points="0,19 9,19 4.5,25" fill="#FDE68A" />
            <polygon points="3,23 6,23 4.5,25" fill="#334155" />
          </g>
        </svg>
      ),
    },
    {
      id: 'phonics',
      label: 'Phonics',
      subtitle: '26 blends',
      category: 'reading',
      bgColor: '#FFF1BF',
      target: { type: 'nav', nav: 'diagraph-blending' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="23" y="12" width="18" height="18" rx="4" fill="#F7BE16" />
          <text x="32" y="25.5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#5E4300" fontFamily="sans-serif">A</text>
          <rect x="13" y="33" width="18" height="18" rx="4" fill="#3B82F6" />
          <text x="22" y="46.5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">B</text>
          <rect x="33" y="33" width="18" height="18" rx="4" fill="#22C55E" />
          <text x="42" y="46.5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">C</text>
        </svg>
      ),
    },
    {
      id: 'dialogues',
      label: 'Dialogues',
      subtitle: '2-voice roleplay',
      category: 'reading',
      bgColor: '#FFE4F0',
      target: { type: 'nav', nav: 'dialogues' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="12" y="15" width="26" height="19" rx="7" fill="#EC4899" />
          <polygon points="18,33 14,40 24,34" fill="#EC4899" />
          <line x1="18" y1="22.5" x2="31" y2="22.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="18" y1="27.5" x2="27" y2="27.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="26" y="29" width="26" height="19" rx="7" fill="#3B82F6" />
          <polygon points="46,47 50,53 40,48" fill="#3B82F6" />
          <line x1="32" y1="36.5" x2="45" y2="36.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="35" y1="41.5" x2="45" y2="41.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'word-dash',
      label: 'Word Dash',
      subtitle: 'Subway game',
      category: 'practice',
      bgColor: '#DCF1FF',
      badge: { text: 'Play', bg: '#F26457' },
      target: { type: 'nav', nav: 'subway-game' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M14 49 L25 18 L39 18 L50 49 Z" fill="#CBD5E1" />
          <path d="M19 49 L27 18 M45 49 L37 18" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="23" y1="30" x2="41" y2="30" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="20" y1="40" x2="44" y2="40" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="21" y="14" width="22" height="22" rx="6" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
          <text x="32" y="29.5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">W</text>
        </svg>
      ),
    },
    {
      id: 'spelling-lab',
      label: 'Spelling',
      subtitle: 'Tiles & clues',
      category: 'practice',
      bgColor: '#FFEAD2',
      target: { type: 'nav', nav: 'spelling-lab' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="14" y="13" width="28" height="38" rx="4" fill="#FFFFFF" stroke="#E5CFC0" strokeWidth="2" />
          <circle cx="21" cy="23" r="2.6" fill="#EF4444" />
          <line x1="27" y1="23" x2="36" y2="23" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="21" cy="32" r="2.6" fill="#22C55E" />
          <line x1="27" y1="32" x2="36" y2="32" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="21" cy="41" r="2.6" fill="#3B82F6" />
          <line x1="27" y1="41" x2="36" y2="41" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <g transform="translate(46, 22) rotate(28)">
            <rect x="0" y="0" width="7" height="21" rx="2" fill="#2563EB" />
            <polygon points="0,21 7,21 3.5,27" fill="#FDE68A" />
          </g>
        </svg>
      ),
    },
    {
      id: 'podcast-dictation',
      label: 'Podcasts',
      subtitle: 'Audio & dictation',
      category: 'reading',
      bgColor: '#E1F5EE',
      badge: { text: 'New', bg: '#2F8540' },
      target: { type: 'nav', nav: 'podcast-dictation' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M19 31 C19 20 45 20 45 31" stroke="#3B82F6" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <circle cx="32" cy="34" r="12" fill="#F2B885" />
          <path d="M21 31 C21 22 43 22 43 31 C40 27 24 27 21 31 Z" fill="#9A6438" />
          <rect x="15" y="28" width="6.5" height="13" rx="3.2" fill="#2563EB" />
          <rect x="42.5" y="28" width="6.5" height="13" rx="3.2" fill="#2563EB" />
          <path d="M27.5 34 Q29 36 30.5 34" stroke="#5A3921" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M33.5 34 Q35 36 36.5 34" stroke="#5A3921" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M29.5 39 Q32 41.5 34.5 39" stroke="#9A4E37" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <circle cx="15" cy="17" r="2.2" fill="#F43F5E" />
          <path d="M17 17 L17 11 L21 12" stroke="#F43F5E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <circle cx="49" cy="18" r="2.2" fill="#F59E0B" />
          <path d="M51 18 L51 12" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'grammar-hub',
      label: 'Grammar Hub',
      subtitle: '13 rules & -ing',
      category: 'reading',
      bgColor: '#E9E4FF',
      target: { type: 'nav', nav: 'grammar-hub' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <circle cx="33" cy="34" r="16" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4" />
          <line x1="33" y1="34" x2="33" y2="24" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="33" y1="34" x2="41" y2="38" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="33" cy="34" r="3" fill="#7C3AED" />
          <polygon points="18,16 20,21 25,21 21,24 22,29 18,26 14,29 15,24 11,21 16,21" fill="#FACC15" />
        </svg>
      ),
    },
    {
      id: 'flashcards',
      label: 'Flashcards',
      subtitle: 'Flip, Match & Wordle',
      category: 'practice',
      bgColor: '#DCF5D4',
      badge: { text: 'Play', bg: '#2F8540' },
      target: { type: 'nav', nav: 'flashcards' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="26" y="13" width="23" height="31" rx="5" transform="rotate(10 37 28)" fill="#2F8540" />
          <rect x="14" y="16" width="25" height="33" rx="5" transform="rotate(-7 26 32)" fill="#FFFFFF" stroke="#46A758" strokeWidth="2.5" />
          <circle cx="26" cy="28" r="5.5" fill="#F59E0B" />
          <path d="M18 41 L24 35 L30 39 L34 36 L36 42 Z" fill="#46A758" />
        </svg>
      ),
    },
    {
      id: 'progress',
      label: 'My Growth',
      subtitle: 'XP & badges',
      category: 'goals',
      bgColor: '#ECE8FF',
      target: { type: 'nav', nav: 'progress' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="16" y="36" width="8" height="14" rx="3" fill="#8B5CF6" />
          <rect x="28" y="27" width="8" height="23" rx="3" fill="#3B82F6" />
          <rect x="40" y="18" width="8" height="32" rx="3" fill="#22C55E" />
          <polygon points="44,9 45.8,12.8 50,13.4 47,16.3 47.7,20.5 44,18.5 40.3,20.5 41,16.3 38,13.4 42.2,12.8" fill="#FACC15" />
        </svg>
      ),
    },
    {
      id: 'teacher-desk',
      label: 'Teacher Desk',
      subtitle: 'Class review',
      category: 'goals',
      bgColor: '#DCF1FF',
      target: { type: 'teacher' },
      renderArt: () => (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          {/* Two friendly study buddies reading together */}
          <ellipse cx="20" cy="19" rx="3.2" ry="7" fill="#38BDF8" />
          <ellipse cx="26" cy="19" rx="3.2" ry="7" fill="#38BDF8" />
          <circle cx="23" cy="29" r="8.5" fill="#38BDF8" />
          <circle cx="20.5" cy="28" r="1.2" fill="#0F172A" />
          <circle cx="25.5" cy="28" r="1.2" fill="#0F172A" />
          <polygon points="36,18 40,24 34,25" fill="#F59E0B" />
          <polygon points="48,18 44,24 50,25" fill="#F59E0B" />
          <circle cx="42" cy="29" r="8.5" fill="#FB923C" />
          <circle cx="39.5" cy="28" r="1.2" fill="#0F172A" />
          <circle cx="44.5" cy="28" r="1.2" fill="#0F172A" />
          <path d="M16 37 L32 40 L48 37 L46 50 L32 52 L18 50 Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="2" strokeLinejoin="round" />
          <line x1="32" y1="40" x2="32" y2="52" stroke="#16A34A" strokeWidth="2" />
        </svg>
      ),
    },
  ];

  const visibleTiles =
    categoryFilter === 'all'
      ? tiles
      : tiles.filter((t) => t.category === categoryFilter);

  const handleTileClick = (tile: TileItem) => {
    playSound('click');
    onNavigate(tile.target);
  };

  const quests = [
    {
      label: `Read "${selectedMission.title}"`,
      xp: '+50 XP',
      done: true,
      action: () => onNavigate({ type: 'nav', nav: 'listen-read' }),
    },
    {
      label: 'Play Word Dash or Spelling Lab',
      xp: '+40 XP',
      done: true,
      action: () => onNavigate({ type: 'nav', nav: 'subway-game' }),
    },
    {
      label: 'Check 3 sentences in Writing',
      xp: '+50 XP',
      done: submission.status === 'Reviewed',
      action: () => onNavigate({ type: 'nav', nav: 'writing-studio' }),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Compact Welcome & Continue Strip */}
      <div className="bg-[#FFFDF8] rounded-2xl px-5 py-4 border border-[#E2EAD6] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#60705E] font-medium">
            <span className="font-semibold text-[#2E6F3E]">
              {formatAgeGroupLabel(student.ageGroup)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{student.focusProfile?.primaryFocus || student.bestSkill}</span>
            <span aria-hidden="true">·</span>
            <span>{student.streakDays}d streak</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums font-semibold text-[#3C6E47]">
              {student.xp.toLocaleString()} XP
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#223026] font-display tracking-tight">
            Hi {student.name.split(' ')[0]}, pick an activity to explore
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Compact Theme Switcher */}
          <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#DFE8D4]">
            {DAILY_MISSIONS.map((m) => {
              const active = m.id === selectedMission.id;
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    playSound('click');
                    onSelectMission(m);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#223026] shadow-xs'
                      : 'text-[#5D6D5B] hover:text-[#223026]'
                  }`}
                >
                  {m.themeName}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => {
              playSound('click');
              onNavigate({ type: 'nav', nav: 'listen-read' });
            }}
            className="px-4 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Continue Story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Adaptive Recommended For You Strip */}
      <section className="bg-[#FFFDF8] rounded-[24px] p-4 sm:p-5 border border-[#DCE6CE] shadow-xs space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2F7D44]">
                <Sparkles className="w-3.5 h-3.5" />
                Recommended For You
              </span>
              <span aria-hidden="true" className="text-[#B6C4AD]">·</span>
              <span className="text-xs font-semibold text-[#223026]">
                {student.focusProfile?.primaryFocus}
              </span>
              <span aria-hidden="true" className="text-[#B6C4AD]">·</span>
              <span className="text-xs font-medium text-[#5A6B5C]">
                {student.focusProfile?.difficultyTier} tier
              </span>
            </div>
            <p className="text-xs text-[#4C5C4E] leading-relaxed">
              {student.focusProfile?.sharedPatternSummary}
            </p>
            <div className="text-[11px] font-medium text-[#60705E]">
              Focus areas:{' '}
              <span className="text-[#243028] font-semibold">
                {(student.focusProfile?.detectedFocusTags || []).join(' · ')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                playSound('click');
                onOpenSetup('edit');
              }}
              className="px-3.5 py-2 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] border border-[#D4E0C5] text-xs font-bold text-[#243028] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#3B9B54]" />
              <span>Edit Age & Goal</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playSound('click');
                onOpenSetup('create');
              }}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#F3F7EE] border border-[#D4E0C5] text-xs font-bold text-[#2D5E38] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>New Learner</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {recommendedModules.map((modId, index) => {
            const meta = MODULE_DISPLAY_META[modId];
            return (
              <button
                key={modId}
                type="button"
                onClick={() => navigateModuleId(modId)}
                style={{ backgroundColor: meta.bgColor }}
                className="text-left rounded-2xl p-4 border border-black/5 hover:-translate-y-0.5 transition-transform flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#3A4A3C]">
                    Priority #{index + 1}
                  </div>
                  <div className="text-sm font-bold text-[#223026] mt-0.5 truncate">
                    {meta.title}
                  </div>
                  <div className="text-xs text-[#4C5C4E] truncate">
                    {meta.subtitle}
                  </div>
                </div>
                <span className="w-8 h-8 rounded-xl bg-white/80 text-[#223026] flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Playful Launcher Card (Inspired by Clean App Grid Reference) */}
      <section className="bg-[#FFFDF8] rounded-[28px] p-5 sm:p-7 border border-[#E2EAD6] shadow-[0_8px_28px_rgba(68,92,58,0.06)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-[#243028] font-display">
            More to Explore
          </h2>

          <div className="flex items-center gap-1 bg-[#F2F6EC] p-1 rounded-xl border border-[#E2EAD6] self-start sm:self-auto">
            {(
              [
                { id: 'all', label: 'All (13)' },
                { id: 'reading', label: 'Reading & Words' },
                { id: 'practice', label: 'Practice & Games' },
                { id: 'goals', label: 'Goals & Class' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  playSound('click');
                  setCategoryFilter(tab.id);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'bg-white text-[#223026] shadow-xs'
                    : 'text-[#60705E] hover:text-[#223026]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Squircle Activity Tiles Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-4 gap-y-6">
          {visibleTiles.map((tile) => (
            <button
              key={tile.id}
              onClick={() => handleTileClick(tile)}
              className="group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9B54] rounded-2xl py-1 cursor-pointer"
            >
              <div
                style={{ backgroundColor: tile.bgColor }}
                className="relative w-20 h-20 sm:w-[86px] sm:h-[86px] rounded-[24px] flex items-center justify-center transition-transform duration-150 group-hover:-translate-y-1 group-active:scale-95 shadow-[inset_0_-2px_0_rgba(0,0,0,0.04)]"
              >
                {tile.badge && (
                  <span
                    style={{ backgroundColor: tile.badge.bg }}
                    className="absolute -top-1.5 -right-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold text-white shadow-xs"
                  >
                    {tile.badge.text}
                  </span>
                )}
                {tile.renderArt()}
              </div>
              <span className="mt-2.5 text-[13px] font-bold text-[#2D382F] group-hover:text-[#2F8540] leading-tight">
                {tile.label}
              </span>
              <span className="text-[11px] text-[#748272] leading-tight mt-0.5">
                {tile.subtitle}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Student Module Books (Dasher 3-7 & Runner 7-11 Extensible Shelf) */}
      <section className="bg-[#FFFDF8] rounded-[24px] p-4 sm:p-5 border border-[#DCE6CE] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold uppercase tracking-wider text-[#2F7D44]">
              Student Module Books
            </span>
            <span aria-hidden="true" className="text-[#B6C4AD]">·</span>
            <span className="font-semibold text-[#243028]">
              {STUDENT_MODULE_BOOKS[0].bookTitle} · Unit 5: Sports
            </span>
            <span aria-hidden="true" className="text-[#B6C4AD]">·</span>
            <span className="text-[#5E6D5C]">
              Ages 3–7 &amp; Runner 7–11 shelf
            </span>
          </div>
          <p className="text-xs text-[#4C5C4E]">
            Practice Unit 5 Sports vocabulary (football, basketball, swimming, cycling, kick, catch) with Indonesian &amp; English flashcards, stories, and missing-letter spelling.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playSound('click');
              onNavigate({ type: 'flashcards', theme: 'Sports' });
            }}
            className="px-3.5 py-2 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sports Flashcards
          </button>
          <button
            type="button"
            onClick={() => {
              playSound('click');
              onNavigate({ type: 'wordbank', theme: 'Sports' });
            }}
            className="px-3.5 py-2 rounded-xl bg-[#F2F6EC] hover:bg-[#E4EFE0] border border-[#D4E0C5] text-[#243028] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sports Word Cards
          </button>
          <button
            type="button"
            onClick={() => {
              playSound('click');
              onNavigate({ type: 'nav', nav: 'spelling-lab' });
            }}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#F3F7EE] border border-[#D4E0C5] text-[#2D5E38] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Spelling Lab
          </button>
        </div>
      </section>

      {/* Compact Daily Checklist & Target Strip */}
      <div className="bg-[#FFFDF8] rounded-2xl px-5 py-3.5 border border-[#E2EAD6] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-xs font-bold text-[#3D4B3E]">Today's Plan:</span>
          {quests.map((q, idx) => (
            <button
              key={idx}
              onClick={() => {
                playSound('click');
                q.action();
              }}
              className="flex items-center gap-1.5 text-xs text-[#455447] hover:text-[#2F8540] transition-colors cursor-pointer"
            >
              {q.done ? (
                <CheckCircle2 className="w-4 h-4 text-[#3B9B54] shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-[#A9B8A3] shrink-0" />
              )}
              <span className={q.done ? 'line-through text-[#7E8C7B]' : 'font-semibold'}>
                {q.label}
              </span>
              <span className="font-mono tabular-nums text-[11px] font-semibold text-[#3C6E47]">
                {q.xp}
              </span>
            </button>
          ))}
        </div>

        <div className="text-xs text-[#5E6D5C] shrink-0">
          Target: <strong className="text-[#243028]">{student.goal}</strong>
        </div>
      </div>
    </div>
  );
};
