import React, { useEffect, useState } from 'react';
import { WordTheme } from '../types';
import {
  BookOpen,
  Compass,
  Heart,
  Home,
  MessageCircle,
  Music,
  Sparkles,
  Sun,
  Trophy,
  Utensils,
  Zap,
  Users,
  Activity,
  Globe2,
} from 'lucide-react';

interface FlashcardVisualProps {
  word: string;
  theme?: WordTheme;
  pos?: string;
  imageUrl?: string;
  className?: string;
  showMotionCue?: boolean;
}

const STEM_ALIASES: Record<string, string> = {
  clapping: 'clap',
  jogging: 'jog',
  running: 'run',
  swimming: 'swim',
  sitting: 'sit',
  hopping: 'hop',
  digging: 'dig',
  writing: 'write',
  baking: 'bake',
  making: 'make',
  riding: 'ride a bike',
  'riding a bike': 'ride a bike',
  taking: 'take a bath',
  'taking a bath': 'take a bath',
  'taking a shower': 'take a shower',
  waking: 'wake up',
  'waking up': 'wake up',
  laughed: 'laugh',
  laughing: 'laugh',
  painted: 'paint',
  painting: 'paint',
  drawing: 'draw',
  reading: 'read',
  eating: 'eat',
  drinking: 'drink',
  sleeping: 'sleep',
  walking: 'walk',
  jumping: 'jump',
  washing: 'wash',
  brushing: 'brush',
  cooking: 'cook',
  cleaning: 'clean',
  listening: 'listen',
  helping: 'help',
  sharing: 'share',
  stretching: 'stretch',
  hugging: 'hug',
  building: 'build',
  singing: 'sing',
  dancing: 'dance',
  climbing: 'climb',
  throwing: 'throw',
  catching: 'catch',
  kicking: 'kick',
  hitting: 'hit',
  playing: 'play',
  cycling: 'cycling',
  skiing: 'skiing',
  diving: 'dive',
  scoring: 'goal',
  shooting: 'shoot',
  moving: 'move',
  smiling: 'smile',
  crying: 'cry',
  opening: 'open',
  closing: 'close',
  pushing: 'push',
  pulling: 'pull',
  shouting: 'shout',
  counting: 'count',
  planting: 'plant',
  folding: 'fold',
  cheetah: 'cheetah',
  fishes: 'fish',
  birds: 'bird',
  trees: 'tree',
  flowers: 'flower',
  clouds: 'cloud',
  stars: 'star',
  books: 'book',
  apples: 'apple',
  sandwiches: 'sandwich',
  vegetables: 'vegetable',
  noodles: 'noodles',
};

function normalizeVisualKey(raw: string): { key: string; isMotion: boolean } {
  const clean = raw.toLowerCase().trim();
  const isIng = clean.endsWith('ing') && clean.length > 4;
  if (STEM_ALIASES[clean]) {
    return { key: STEM_ALIASES[clean], isMotion: isIng };
  }
  if (isIng) {
    const base = clean.slice(0, -3);
    if (STEM_ALIASES[base]) return { key: STEM_ALIASES[base], isMotion: true };
    return { key: base, isMotion: true };
  }
  if (clean.endsWith('ed') && clean.length > 4) {
    return { key: clean.slice(0, -2), isMotion: false };
  }
  return { key: clean, isMotion: false };
}

function getBackdropByTheme(theme?: WordTheme): string {
  switch (theme) {
    case 'Action Verbs':
    case 'Present Continuous':
      return '#E8F6EC';
    case 'Food & Drinks':
    case 'Food & Daily Life':
      return '#FFF4DC';
    case 'Animals':
      return '#EAF5DC';
    case 'Weather & Nature':
    case 'Nature':
      return '#E5F4FC';
    case 'Places':
    case 'Places & Transportation':
      return '#EBF1FD';
    case 'Feelings & Emotions':
    case 'Emotions & Actions':
      return '#FCEBF4';
    case 'Home & Household':
    case 'Daily Routines':
      return '#FFF1E3';
    case 'School & Learning':
    case 'Grammar Power Words':
      return '#EFEBFD';
    case 'People & Relationships':
    case 'Family & Friends':
      return '#FFEBF0';
    case 'Hobbies & Activities':
      return '#E6F7F4';
    case 'Sports':
      return '#E3F6EC';
    case 'Health & Body':
      return '#FFEAEF';
    case 'Daily Expressions':
      return '#FFF6D9';
    default:
      return '#EFF6EA';
  }
}

export const FlashcardVisual: React.FC<FlashcardVisualProps> = ({
  word,
  theme,
  pos,
  imageUrl,
  className = 'w-full h-full',
  showMotionCue = false,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageUrl, word]);

  const { key, isMotion } = normalizeVisualKey(word);
  const bg = getBackdropByTheme(theme);
  const displayMotion = showMotionCue || isMotion;

  const trimmedImage = imageUrl?.trim();
  if (trimmedImage && !imgError) {
    return (
      <div
        className={`relative rounded-2xl overflow-hidden bg-white flex items-center justify-center select-none ${className}`}
      >
        <img
          src={trimmedImage}
          alt={word}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  const renderMotionBadge = () =>
    displayMotion ? (
      <g opacity="0.75">
        <path d="M18 22 L28 22" stroke="#3B9B54" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M14 29 L25 29" stroke="#3B9B54" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M92 22 L102 22" stroke="#3B9B54" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M95 29 L106 29" stroke="#3B9B54" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    ) : null;

  const renderScene = (): React.ReactNode => {
    switch (key) {
      // --- ACTION VERBS & ROUTINES ---
      case 'eat':
        return (
          <g>
            <circle cx="60" cy="64" r="30" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
            <circle cx="60" cy="64" r="21" fill="#FDE68A" />
            <circle cx="52" cy="59" r="5" fill="#EF4444" />
            <circle cx="66" cy="61" r="6" fill="#22C55E" />
            <circle cx="59" cy="72" r="5.5" fill="#F97316" />
            {/* Fork & Spoon */}
            <rect x="20" y="42" width="4.5" height="40" rx="2" fill="#64748B" />
            <path d="M17 34 L17 44 M22 34 L22 44 M27 34 L27 44" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="95" y="48" width="4.5" height="34" rx="2" fill="#64748B" />
            <ellipse cx="97.2" cy="40" rx="6" ry="9" fill="#94A3B8" />
          </g>
        );
      case 'drink':
        return (
          <g>
            <path d="M40 36 L45 90 C45.5 93 48 95 51 95 L69 95 C72 95 74.5 93 75 90 L80 36 Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3" />
            <path d="M42.5 55 L45 89 C45.4 91.5 47.5 93 50 93 L70 93 C72.5 93 74.6 91.5 75 89 L77.5 55 Z" fill="#38BDF8" opacity="0.85" />
            <path d="M62 20 L66 18 L57 74" stroke="#F97316" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="54" cy="70" r="3" fill="#FFFFFF" opacity="0.8" />
            <circle cx="66" cy="79" r="2.5" fill="#FFFFFF" opacity="0.8" />
          </g>
        );
      case 'sleep':
        return (
          <g>
            <rect x="18" y="64" width="84" height="24" rx="8" fill="#6366F1" />
            <rect x="18" y="50" width="12" height="44" rx="4" fill="#4338CA" />
            <rect x="92" y="58" width="10" height="36" rx="4" fill="#4338CA" />
            <rect x="31" y="54" width="22" height="12" rx="6" fill="#FFFFFF" />
            <path d="M52 54 L92 54 C96 54 98 58 98 64 L52 64 Z" fill="#A5B4FC" />
            <circle cx="42" cy="48" r="9" fill="#F2B885" />
            <path d="M84 22 C76 24 76 37 85 39 C78 41 70 36 72 28 C73 22 79 19 84 22 Z" fill="#FACC15" />
            <circle cx="66" cy="24" r="2.2" fill="#FACC15" />
            <circle cx="94" cy="30" r="2" fill="#FACC15" />
          </g>
        );
      case 'walk':
      case 'run':
      case 'jog':
        return (
          <g>
            <circle cx="62" cy="28" r="10" fill={key === 'run' ? '#EF4444' : key === 'jog' ? '#3B82F6' : '#22C55E'} />
            <path
              d="M58 40 L52 64 L36 86 M52 64 L72 78 L80 94 M56 46 L76 52 M56 46 L38 56"
              stroke={key === 'run' ? '#EF4444' : key === 'jog' ? '#2563EB' : '#16A34A'}
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {key !== 'walk' && (
              <>
                <line x1="16" y1="48" x2="32" y2="48" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="12" y1="60" x2="28" y2="60" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
              </>
            )}
            <line x1="20" y1="96" x2="100" y2="96" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'jump':
      case 'hop':
        return (
          <g>
            <circle cx="60" cy="24" r="9.5" fill="#F59E0B" />
            <path d="M60 35 L60 56 M60 40 L38 26 M60 40 L82 26 M60 56 L42 74 L36 66 M60 56 L78 74 L84 66" stroke="#F59E0B" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M40 89 Q60 76 80 89" stroke="#3B9B54" strokeWidth="3.5" strokeDasharray="5 5" fill="none" />
            <line x1="24" y1="96" x2="96" y2="96" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'swim':
        return (
          <g>
            {/* Pool lane rope at top */}
            <line x1="16" y1="24" x2="104" y2="24" stroke="#E2E8F0" strokeWidth="3" />
            <circle cx="28" cy="24" r="4" fill="#EF4444" />
            <circle cx="46" cy="24" r="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
            <circle cx="64" cy="24" r="4" fill="#EF4444" />
            <circle cx="82" cy="24" r="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
            <circle cx="96" cy="24" r="4" fill="#EF4444" />
            {/* Swimmer with goggles & freestyle arm */}
            <circle cx="78" cy="50" r="10" fill="#F2B885" />
            <rect x="72" y="45" width="14" height="5" rx="2.5" fill="#0284C7" />
            <path d="M30 62 Q48 50 68 56" stroke="#F97316" strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M56 54 L70 36 L88 42" stroke="#F2B885" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M16 68 Q30 59 44 68 T72 68 T104 68 L104 96 L16 96 Z" fill="#38BDF8" opacity="0.88" />
            <path d="M16 78 Q30 70 44 78 T72 78 T104 78" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'write':
        return (
          <g>
            <rect x="26" y="22" width="54" height="72" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="36" y1="38" x2="68" y2="38" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="36" y1="50" x2="64" y2="50" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M36 64 Q44 58 52 64 T66 64" stroke="#3B82F6" strokeWidth="3" fill="none" strokeLinecap="round" />
            <g transform="translate(78, 34) rotate(32)">
              <rect x="0" y="0" width="11" height="36" rx="3" fill="#FBBF24" />
              <rect x="0" y="0" width="11" height="8" rx="3" fill="#EF4444" />
              <polygon points="0,36 11,36 5.5,46" fill="#FDE68A" />
              <polygon points="3.5,42 7.5,42 5.5,46" fill="#1E293B" />
            </g>
          </g>
        );
      case 'draw':
      case 'paint':
        return (
          <g>
            <path d="M24 58 C24 35 46 22 70 26 C88 29 98 44 92 60 C87 72 74 68 70 77 C66 86 58 94 42 90 C28 87 24 72 24 58 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
            <circle cx="42" cy="46" r="6.5" fill="#EF4444" />
            <circle cx="58" cy="39" r="6.5" fill="#3B82F6" />
            <circle cx="75" cy="44" r="6.5" fill="#22C55E" />
            <circle cx="44" cy="66" r="6" fill="#A855F7" />
            <circle cx="57" cy="76" r="4.5" fill="#FFFDF8" />
            <g transform="translate(76, 56) rotate(-35)">
              <rect x="0" y="14" width="7" height="32" rx="3" fill="#9A5B25" />
              <path d="M-1 14 Q3.5 0 8 14 Z" fill="#EC4899" />
            </g>
          </g>
        );
      case 'read':
      case 'book':
      case 'library':
        return (
          <g>
            <path d="M18 32 Q39 24 60 34 L60 88 Q39 78 18 86 Z" fill="#FFFFFF" stroke="#3B9B54" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M102 32 Q81 24 60 34 L60 88 Q81 78 102 86 Z" fill="#F8FAF4" stroke="#3B9B54" strokeWidth="3.5" strokeLinejoin="round" />
            <line x1="28" y1="46" x2="50" y2="49" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            <line x1="28" y1="57" x2="50" y2="60" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            <line x1="70" y1="49" x2="92" y2="46" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            <line x1="70" y1="60" x2="92" y2="57" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'clap':
        return (
          <g>
            <g transform="translate(26, 42) rotate(-18)">
              <rect x="0" y="16" width="22" height="28" rx="9" fill="#F59E0B" />
              <rect x="3" y="0" width="5" height="20" rx="2.5" fill="#F59E0B" />
              <rect x="10" y="-2" width="5" height="22" rx="2.5" fill="#F59E0B" />
              <rect x="17" y="2" width="5" height="19" rx="2.5" fill="#F59E0B" />
            </g>
            <g transform="translate(70, 36) rotate(18)">
              <rect x="0" y="16" width="22" height="28" rx="9" fill="#FB923C" />
              <rect x="0" y="2" width="5" height="19" rx="2.5" fill="#FB923C" />
              <rect x="7" y="-2" width="5" height="22" rx="2.5" fill="#FB923C" />
              <rect x="14" y="0" width="5" height="20" rx="2.5" fill="#FB923C" />
            </g>
            <path d="M54 22 L60 12 L66 22" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" fill="none" />
            <line x1="40" y1="24" x2="48" y2="30" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="24" x2="72" y2="30" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'take a bath':
        return (
          <g>
            <path d="M20 58 L100 58 L94 84 C93 89 88 92 82 92 L38 92 C32 92 27 89 26 84 Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3.5" />
            <rect x="16" y="52" width="88" height="8" rx="4" fill="#38BDF8" />
            <circle cx="38" cy="48" r="9" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
            <circle cx="54" cy="44" r="11" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
            <circle cx="72" cy="47" r="8" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
            <circle cx="48" cy="28" r="4.5" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
            <circle cx="67" cy="24" r="6" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
          </g>
        );
      case 'take a shower':
        return (
          <g>
            <path d="M24 92 L24 32 C24 22 44 20 52 28" stroke="#64748B" strokeWidth="5" strokeLinecap="round" fill="none" />
            <polygon points="44,28 66,28 70,38 40,38" fill="#94A3B8" />
            {[42, 50, 58, 66].map((x, idx) => (
              <g key={x} stroke="#38BDF8" strokeWidth="3" strokeLinecap="round">
                <line x1={x} y1="46" x2={x - 2} y2="56" />
                <line x1={x + (idx % 2 === 0 ? 2 : -2)} y1="64" x2={x} y2="74" />
                <line x1={x} y1="80" x2={x - 1} y2="89" />
              </g>
            ))}
          </g>
        );
      case 'wake up':
      case 'sunrise':
      case 'morning':
        return (
          <g>
            <path d="M16 82 L104 82" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
            <path d="M34 80 A26 26 0 0 1 86 80 Z" fill="#FACC15" />
            {[
              [60, 26, 60, 40],
              [34, 38, 42, 46],
              [86, 38, 78, 46],
              [22, 62, 32, 66],
              [98, 62, 88, 66],
            ].map(([x1, y1, x2, y2], idx) => (
              <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
            ))}
          </g>
        );
      case 'wash':
        return (
          <g>
            <rect x="28" y="42" width="44" height="28" rx="12" fill="#F472B6" />
            <circle cx="76" cy="36" r="10" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="88" cy="56" r="7" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="36" cy="78" r="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="56" cy="84" r="6" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
          </g>
        );
      case 'brush':
        return (
          <g>
            <g transform="translate(20, 56) rotate(-25)">
              <rect x="0" y="8" width="74" height="10" rx="5" fill="#3B82F6" />
              <rect x="50" y="-4" width="22" height="12" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <path d="M52 -8 Q61 -14 70 -4 Z" fill="#38BDF8" />
            </g>
            <circle cx="84" cy="34" r="5" fill="#BAE6FD" />
            <circle cx="34" cy="36" r="4" fill="#BAE6FD" />
          </g>
        );
      case 'cook':
      case 'soup':
        return (
          <g>
            <rect x="28" y="48" width="64" height="38" rx="10" fill="#EF4444" />
            <rect x="20" y="54" width="10" height="6" rx="3" fill="#64748B" />
            <rect x="90" y="54" width="10" height="6" rx="3" fill="#64748B" />
            <ellipse cx="60" cy="48" rx="32" ry="7" fill="#FDE68A" />
            <path d="M44 34 Q40 26 46 20 M60 32 Q56 24 62 18 M76 34 Q72 26 78 20" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'bake':
      case 'cake':
        return (
          <g>
            <rect x="26" y="52" width="68" height="34" rx="8" fill="#F59E0B" />
            <path d="M26 56 Q37 66 48 56 Q60 66 72 56 Q83 66 94 56 L94 48 L26 48 Z" fill="#F472B6" />
            <rect x="57" y="28" width="6" height="20" rx="2" fill="#3B82F6" />
            <path d="M60 16 C64 21 64 27 60 28 C56 27 56 21 60 16 Z" fill="#FACC15" />
          </g>
        );
      case 'clean':
        return (
          <g>
            <g transform="translate(56, 20) rotate(22)">
              <rect x="6" y="0" width="7" height="44" rx="3.5" fill="#9A5B25" />
              <polygon points="-4,44 23,44 29,72 -10,72" fill="#F59E0B" />
            </g>
            <polygon points="28,36 31,42 37,43 32,47 33,53 28,50 23,53 24,47 19,43 25,42" fill="#38BDF8" />
            <polygon points="88,26 90,30 94,31 91,34 92,38 88,36 84,38 85,34 82,31 86,30" fill="#38BDF8" />
          </g>
        );
      case 'listen':
      case 'music':
        return (
          <g>
            <path d="M28 60 C28 32 92 32 92 60" stroke="#3B82F6" strokeWidth="7" strokeLinecap="round" fill="none" />
            <rect x="20" y="54" width="14" height="28" rx="7" fill="#2563EB" />
            <rect x="86" y="54" width="14" height="28" rx="7" fill="#2563EB" />
            <circle cx="52" cy="70" r="6" fill="#EC4899" />
            <path d="M58 70 L58 46 L72 42 L72 64" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="66" cy="65" r="6" fill="#EC4899" />
          </g>
        );
      case 'sing':
        return (
          <g>
            {/* Joyful singer with handheld microphone and floating music notes */}
            <circle cx="52" cy="36" r="12" fill="#F2B885" />
            <path d="M40 34 C40 22 64 22 64 34 Z" fill="#78350F" />
            <circle cx="48" cy="35" r="1.8" fill="#1E293B" />
            <circle cx="56" cy="35" r="1.8" fill="#1E293B" />
            <circle cx="52" cy="42" r="3" fill="#DB2777" />
            <path d="M36 92 C36 62 68 62 68 92 Z" fill="#EC4899" />
            {/* Microphone */}
            <g transform="translate(68, 44) rotate(22)">
              <rect x="3" y="10" width="6" height="24" rx="3" fill="#334155" />
              <circle cx="6" cy="7" r="7" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            </g>
            {/* Musical notes */}
            <circle cx="86" cy="30" r="4.5" fill="#8B5CF6" />
            <path d="M90 30 L90 14 L100 12 L100 26" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="96" cy="27" r="4" fill="#8B5CF6" />
          </g>
        );
      case 'help':
      case 'share':
      case 'hug':
      case 'friend':
        return (
          <g>
            <circle cx="42" cy="40" r="11" fill="#3B82F6" />
            <path d="M26 78 C26 60 58 60 58 78" fill="#60A5FA" />
            <circle cx="78" cy="40" r="11" fill="#F59E0B" />
            <path d="M62 78 C62 60 94 60 94 78" fill="#FBBF24" />
            <path d="M60 32 C56 24 44 26 48 36 L60 48 L72 36 C76 26 64 24 60 32 Z" fill="#EF4444" />
          </g>
        );
      case 'build':
        return (
          <g>
            <rect x="24" y="66" width="32" height="22" rx="4" fill="#EF4444" />
            <rect x="60" y="66" width="32" height="22" rx="4" fill="#3B82F6" />
            <rect x="42" y="42" width="32" height="22" rx="4" fill="#FACC15" />
            <rect x="47" y="36" width="8" height="6" rx="2" fill="#F59E0B" />
            <rect x="61" y="36" width="8" height="6" rx="2" fill="#F59E0B" />
          </g>
        );
      case 'ride a bike':
      case 'bicycle':
        return (
          <g>
            <circle cx="34" cy="74" r="16" fill="none" stroke="#334155" strokeWidth="5" />
            <circle cx="86" cy="74" r="16" fill="none" stroke="#334155" strokeWidth="5" />
            <path d="M34 74 L54 48 L76 48 L86 74 M54 48 L60 74 L34 74 M72 38 L80 38 L76 48" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        );
      case 'dance':
        return (
          <g>
            <circle cx="60" cy="26" r="10" fill="#EC4899" />
            <path d="M60 37 L56 62 M58 44 L34 32 M58 44 L84 36 M56 62 L40 88 M56 62 L78 82" stroke="#EC4899" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="28" cy="54" r="4" fill="#A855F7" />
            <path d="M32 54 L32 38 L40 36" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'laugh':
      case 'smile':
      case 'happy':
      case 'cheerful':
        return (
          <g>
            <circle cx="60" cy="60" r="34" fill="#FACC15" stroke="#EAB308" strokeWidth="3" />
            <path d="M42 52 Q47 45 52 52" stroke="#713F12" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M68 52 Q73 45 78 52" stroke="#713F12" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M40 64 Q60 86 80 64 Z" fill="#FFFFFF" stroke="#713F12" strokeWidth="3" strokeLinejoin="round" />
          </g>
        );
      case 'open':
      case 'close':
        return (
          <g>
            <rect x="28" y="22" width="64" height="74" rx="4" fill="#E2E8F0" stroke="#64748B" strokeWidth="3" />
            {key === 'open' ? (
              <polygon points="32,26 70,18 70,92 32,92" fill="#9A5B25" />
            ) : (
              <rect x="32" y="26" width="56" height="66" fill="#9A5B25" />
            )}
            <circle cx={key === 'open' ? 62 : 78} cy="60" r="4" fill="#FACC15" />
          </g>
        );
      case 'push':
      case 'pull':
        return (
          <g>
            <rect x={key === 'push' ? 56 : 24} y="44" width="42" height="42" rx="6" fill="#D97706" stroke="#92400E" strokeWidth="3" />
            <path
              d={key === 'push' ? 'M18 65 L48 65 M40 56 L50 65 L40 74' : 'M102 65 L72 65 M82 56 L72 65 L82 74'}
              stroke="#3B82F6"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        );
      case 'plant':
      case 'flower':
        return (
          <g>
            <polygon points="42,66 78,66 72,94 48,94" fill="#EA580C" />
            <line x1="60" y1="66" x2="60" y2="38" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="48" cy="54" rx="10" ry="5" transform="rotate(-24 48 54)" fill="#22C55E" />
            <ellipse cx="72" cy="50" rx="10" ry="5" transform="rotate(24 72 50)" fill="#22C55E" />
            <circle cx="60" cy="24" r="7" fill="#F472B6" />
            <circle cx="50" cy="31" r="7" fill="#F472B6" />
            <circle cx="70" cy="31" r="7" fill="#F472B6" />
            <circle cx="54" cy="40" r="7" fill="#F472B6" />
            <circle cx="66" cy="40" r="7" fill="#F472B6" />
            <circle cx="60" cy="32" r="6" fill="#FACC15" />
          </g>
        );
      case 'dig':
        return (
          <g>
            <path d="M20 88 Q60 68 100 88 Z" fill="#92400E" />
            <g transform="translate(64, 20) rotate(35)">
              <rect x="6" y="0" width="6" height="44" rx="3" fill="#D97706" />
              <path d="M-2 44 L20 44 L9 66 Z" fill="#64748B" />
            </g>
          </g>
        );
      case 'count':
        return (
          <g>
            <rect x="20" y="34" width="24" height="24" rx="6" fill="#3B82F6" />
            <circle cx="32" cy="46" r="4" fill="#FFFFFF" />
            <rect x="48" y="34" width="24" height="24" rx="6" fill="#22C55E" />
            <circle cx="55" cy="42" r="3.5" fill="#FFFFFF" />
            <circle cx="65" cy="50" r="3.5" fill="#FFFFFF" />
            <rect x="76" y="34" width="24" height="24" rx="6" fill="#F59E0B" />
            <circle cx="83" cy="41" r="3" fill="#FFFFFF" />
            <circle cx="88" cy="46" r="3" fill="#FFFFFF" />
            <circle cx="93" cy="51" r="3" fill="#FFFFFF" />
            <rect x="26" y="68" width="68" height="14" rx="7" fill="#E2E8F0" />
          </g>
        );
      case 'fold':
      case 'stretch':
        return (
          <g>
            <polygon points="24,62 60,24 96,62 60,88" fill="#60A5FA" stroke="#2563EB" strokeWidth="3" />
            <line x1="60" y1="24" x2="60" y2="88" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="5 4" />
            <path d="M24 62 L60 52 L96 62" stroke="#1D4ED8" strokeWidth="2.5" fill="none" />
          </g>
        );
      case 'climb':
        return (
          <g>
            {/* Wooden ladder + climber actively climbing up */}
            <line x1="40" y1="16" x2="40" y2="100" stroke="#9A5B25" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="80" y1="16" x2="80" y2="100" stroke="#9A5B25" strokeWidth="5.5" strokeLinecap="round" />
            {[28, 46, 64, 82].map((y) => (
              <line key={y} x1="40" y1={y} x2="80" y2={y} stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />
            ))}
            {/* Person climbing */}
            <circle cx="60" cy="30" r="8.5" fill="#F2B885" />
            <path d="M60 39 L60 66" stroke="#2563EB" strokeWidth="8" strokeLinecap="round" />
            <path d="M58 46 L42 28 M62 46 L78 46" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" />
            <path d="M57 66 L44 82 M63 66 L76 64" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
          </g>
        );
      case 'throw':
        return (
          <g>
            {/* Person throwing a ball in a high arc */}
            <circle cx="34" cy="34" r="9" fill="#F2B885" />
            <path d="M34 45 L34 72 L24 94 M34 72 L46 94" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M34 50 L54 38 L60 28" stroke="#2563EB" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M64 28 Q82 18 92 40" stroke="#3B9B54" strokeWidth="3.5" strokeDasharray="5 4" fill="none" />
            <circle cx="92" cy="46" r="12" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
            <path d="M84 42 Q92 46 100 42" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          </g>
        );
      case 'catch':
        return (
          <g>
            {/* Two open hands reaching up to catch an incoming ball */}
            <path d="M58 14 L58 34" stroke="#3B9B54" strokeWidth="3" strokeDasharray="4 4" strokeLinecap="round" />
            <circle cx="60" cy="44" r="14" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
            <path d="M48 44 L72 44" stroke="#FEF3C7" strokeWidth="2.5" />
            {/* Left & Right catching hands */}
            <path d="M22 86 L36 62 C39 57 46 60 44 67 L40 78 L48 64 C50 61 55 63 53 68 L44 92 Z" fill="#F2B885" stroke="#C27D4B" strokeWidth="2" />
            <path d="M98 86 L84 62 C81 57 74 60 76 67 L80 78 L72 64 C70 61 65 63 67 68 L76 92 Z" fill="#F2B885" stroke="#C27D4B" strokeWidth="2" />
          </g>
        );
      case 'hit':
        return (
          <g>
            {/* Baseball bat striking a ball with impact lines */}
            <g transform="translate(22, 74) rotate(-42)">
              <rect x="0" y="0" width="66" height="12" rx="6" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
            </g>
            <circle cx="82" cy="40" r="12" fill="#FFFFFF" stroke="#EF4444" strokeWidth="3" />
            <path d="M62 32 L68 24 M64 46 L70 54 M96 28 L104 24" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case 'kick':
        return (
          <g>
            {/* Athletic leg & shoe kicking a soccer ball forward */}
            <path d="M28 24 L38 56 L54 70" stroke="#1E293B" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M46 68 L66 76 C70 78 68 85 62 84 L42 78 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <circle cx="86" cy="58" r="15" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <polygon points="86,50 92,55 90,62 82,62 80,55" fill="#1E293B" />
            <line x1="68" y1="54" x2="74" y2="48" stroke="#3B9B54" strokeWidth="3" strokeLinecap="round" />
            <line x1="72" y1="72" x2="80" y2="78" stroke="#3B9B54" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'play':
        return (
          <g>
            {/* Two cheerful friends playing ball together */}
            <circle cx="34" cy="40" r="9.5" fill="#3B82F6" />
            <path d="M34 50 L34 78 L24 94 M34 78 L44 94 M34 56 L48 48" stroke="#2563EB" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="86" cy="40" r="9.5" fill="#F59E0B" />
            <path d="M86 50 L86 78 L76 94 M86 78 L96 94 M86 56 L72 48" stroke="#D97706" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="60" cy="34" r="11" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2.5" />
            <path d="M48 42 Q60 28 72 42" stroke="#3B9B54" strokeWidth="2.5" strokeDasharray="4 3" fill="none" />
          </g>
        );
      case 'ball':
        return (
          <g>
            <circle cx="60" cy="60" r="28" fill="#FFFFFF" stroke="#334155" strokeWidth="3.5" />
            <polygon points="60,44 70,52 66,64 54,64 50,52" fill="#1E293B" />
            <line x1="60" y1="32" x2="60" y2="44" stroke="#1E293B" strokeWidth="3" />
            <line x1="70" y1="52" x2="85" y2="47" stroke="#1E293B" strokeWidth="3" />
            <line x1="50" y1="52" x2="35" y2="47" stroke="#1E293B" strokeWidth="3" />
          </g>
        );
      case 'football':
        return (
          <g>
            <rect x="16" y="76" width="88" height="20" rx="6" fill="#22C55E" />
            <circle cx="60" cy="54" r="27" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
            <polygon points="60,38 70,46 66,58 54,58 50,46" fill="#1E293B" />
            <line x1="60" y1="27" x2="60" y2="38" stroke="#1E293B" strokeWidth="3" />
            <line x1="70" y1="46" x2="85" y2="41" stroke="#1E293B" strokeWidth="3" />
            <line x1="50" y1="46" x2="35" y2="41" stroke="#1E293B" strokeWidth="3" />
            <line x1="54" y1="58" x2="43" y2="73" stroke="#1E293B" strokeWidth="3" />
            <line x1="66" y1="58" x2="77" y2="73" stroke="#1E293B" strokeWidth="3" />
          </g>
        );
      case 'basketball':
        return (
          <g>
            {/* Basketball hoop + orange basketball */}
            <rect x="52" y="18" width="48" height="30" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="3" />
            <rect x="66" y="26" width="20" height="14" fill="none" stroke="#EF4444" strokeWidth="2.5" />
            <line x1="60" y1="48" x2="92" y2="48" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
            <path d="M64 48 L68 68 L84 68 L88 48" stroke="#94A3B8" strokeWidth="2.5" fill="none" />
            <circle cx="42" cy="70" r="22" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
            <line x1="20" y1="70" x2="64" y2="70" stroke="#9A3412" strokeWidth="2.5" />
            <line x1="42" y1="48" x2="42" y2="92" stroke="#9A3412" strokeWidth="2.5" />
            <path d="M27 54 Q40 70 27 86 M57 54 Q44 70 57 86" stroke="#9A3412" strokeWidth="2.5" fill="none" />
          </g>
        );
      case 'cycling':
      case 'ride':
        return (
          <g>
            {/* Cyclist with helmet riding a sport bicycle */}
            <circle cx="34" cy="76" r="15" fill="none" stroke="#334155" strokeWidth="4.5" />
            <circle cx="86" cy="76" r="15" fill="none" stroke="#334155" strokeWidth="4.5" />
            <path d="M34 76 L54 54 L76 54 L86 76 M54 54 L60 76 L34 76" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="62" cy="28" r="8" fill="#F2B885" />
            <path d="M54 27 C54 18 70 18 70 27 Z" fill="#EF4444" />
            <path d="M60 36 L52 52 L60 66" stroke="#2563EB" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M58 42 L74 48" stroke="#2563EB" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="14" y1="60" x2="26" y2="60" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'dive':
      case 'scuba':
        return (
          <g>
            <rect x="14" y="24" width="92" height="76" rx="14" fill="#38BDF8" opacity="0.3" />
            <circle cx="68" cy="46" r="11" fill="#F2B885" />
            <rect x="64" y="42" width="14" height="7" rx="3" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
            <path d="M72 40 L72 24 L80 24" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M30 66 Q48 54 60 54" stroke="#0F172A" strokeWidth="9" strokeLinecap="round" fill="none" />
            <polygon points="18,62 32,62 24,76" fill="#FACC15" />
            <circle cx="82" cy="34" r="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
            <circle cx="88" cy="24" r="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          </g>
        );
      case 'skiing':
        return (
          <g>
            <polygon points="14,96 106,54 106,96" fill="#E0F2FE" />
            <circle cx="54" cy="30" r="8.5" fill="#EF4444" />
            <path d="M52 38 L48 58 L62 66" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <line x1="34" y1="74" x2="82" y2="54" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
            <line x1="60" y1="42" x2="74" y2="66" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'goal':
      case 'shoot':
        return (
          <g>
            {/* Goal frame & net + ball flying into top corner */}
            <path d="M24 88 L24 28 L96 28 L96 88" stroke="#334155" strokeWidth="5" strokeLinejoin="round" fill="none" />
            <line x1="42" y1="28" x2="42" y2="86" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="60" y1="28" x2="60" y2="86" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="78" y1="28" x2="78" y2="86" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="24" y1="48" x2="96" y2="48" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="24" y1="68" x2="96" y2="68" stroke="#CBD5E1" strokeWidth="2" />
            <path d="M22 86 Q44 64 68 48" stroke="#3B9B54" strokeWidth="3.5" strokeDasharray="5 4" fill="none" />
            <circle cx="72" cy="46" r="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <polygon points="72,40 77,44 75,50 69,50 67,44" fill="#1E293B" />
          </g>
        );
      case 'net':
        return (
          <g>
            <line x1="20" y1="24" x2="20" y2="92" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
            <line x1="100" y1="24" x2="100" y2="92" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
            <rect x="22" y="30" width="76" height="34" fill="#FFFFFF" stroke="#475569" strokeWidth="3" />
            {[36, 50, 64, 78, 90].map((x) => (
              <line key={x} x1={x} y1="30" x2={x} y2="64" stroke="#94A3B8" strokeWidth="2" />
            ))}
            {[40, 52].map((y) => (
              <line key={y} x1="22" y1={y} x2="98" y2={y} stroke="#94A3B8" strokeWidth="2" />
            ))}
          </g>
        );
      case 'referee':
        return (
          <g>
            {/* Striped referee jersey + whistle */}
            <path d="M30 40 L44 32 L76 32 L90 40 L82 54 L76 50 L76 90 L44 90 L44 50 L38 54 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <line x1="52" y1="32" x2="52" y2="90" stroke="#1E293B" strokeWidth="4.5" />
            <line x1="68" y1="32" x2="68" y2="90" stroke="#1E293B" strokeWidth="4.5" />
            <circle cx="88" cy="72" r="9" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
            <rect x="74" y="68" width="12" height="6" rx="2" fill="#94A3B8" />
          </g>
        );
      case 'pool':
        return (
          <g>
            <rect x="18" y="30" width="84" height="60" rx="12" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
            <line x1="22" y1="50" x2="98" y2="50" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="8 5" />
            <line x1="22" y1="70" x2="98" y2="70" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="8 5" />
            <path d="M84 20 L84 38 M94 20 L94 38 M84 26 L94 26" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case 'lap':
      case 'speed':
      case 'move':
        return (
          <g>
            <ellipse cx="60" cy="62" rx="40" ry="24" fill="none" stroke="#EA580C" strokeWidth="10" />
            <ellipse cx="60" cy="62" rx="40" ry="24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="6 6" />
            <polygon points="88,24 88,44 104,34" fill="#3B9B54" />
            <line x1="88" y1="24" x2="88" y2="58" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'pole':
        return (
          <g>
            <line x1="48" y1="20" x2="48" y2="96" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
            <polygon points="50,22 92,32 50,42" fill="#EF4444" />
            <ellipse cx="48" cy="96" rx="18" ry="4" fill="#CBD5E1" />
          </g>
        );
      case 'slide':
        return (
          <g>
            <line x1="30" y1="30" x2="30" y2="88" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
            <path d="M30 34 Q54 34 64 62 T96 86" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="58" cy="36" r="7" fill="#3B9B54" />
          </g>
        );
      case 'shout':
        return (
          <g>
            <polygon points="24,52 72,30 72,88 24,66" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" strokeLinejoin="round" />
            <rect x="30" y="68" width="10" height="22" rx="4" fill="#334155" />
            <path d="M84 44 Q94 59 84 74" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M94 36 Q108 59 94 82" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          </g>
        );

      // --- ANIMALS ---
      case 'dolphin':
        return (
          <g>
            <path d="M16 84 Q38 74 60 84 T104 84 L104 96 L16 96 Z" fill="#38BDF8" />
            <path d="M26 70 C36 30 78 28 94 58 C82 58 76 62 72 68 C66 54 44 54 34 72 Z" fill="#0284C7" />
            <polygon points="56,36 66,22 68,38" fill="#0369A1" />
            <circle cx="80" cy="48" r="2.5" fill="#FFFFFF" />
          </g>
        );
      case 'frog':
        return (
          <g>
            <ellipse cx="60" cy="70" rx="30" ry="20" fill="#22C55E" />
            <circle cx="44" cy="46" r="10" fill="#4ADE80" />
            <circle cx="76" cy="46" r="10" fill="#4ADE80" />
            <circle cx="44" cy="46" r="4" fill="#0F172A" />
            <circle cx="76" cy="46" r="4" fill="#0F172A" />
            <path d="M44 68 Q60 80 76 68" stroke="#14532D" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'crab':
        return (
          <g>
            <ellipse cx="60" cy="68" rx="26" ry="18" fill="#EF4444" />
            <circle cx="48" cy="48" r="4.5" fill="#0F172A" />
            <circle cx="72" cy="48" r="4.5" fill="#0F172A" />
            <path d="M34 58 C20 42 26 28 38 36 M86 58 C100 42 94 28 82 36" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M36 78 L22 86 M38 84 L26 94 M84 78 L98 86 M82 84 L94 94" stroke="#B91C1C" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'cheetah':
        return (
          <g>
            <circle cx="60" cy="60" r="28" fill="#FBBF24" />
            <polygon points="34,38 40,22 50,34" fill="#F59E0B" />
            <polygon points="86,38 80,22 70,34" fill="#F59E0B" />
            <circle cx="49" cy="55" r="3.5" fill="#0F172A" />
            <circle cx="71" cy="55" r="3.5" fill="#0F172A" />
            <path d="M49 60 L44 74 M71 60 L76 74" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="55,65 65,65 60,71" fill="#0F172A" />
            <circle cx="42" cy="46" r="2.5" fill="#78350F" />
            <circle cx="78" cy="46" r="2.5" fill="#78350F" />
          </g>
        );
      case 'squirrel':
        return (
          <g>
            <path d="M34 78 C16 64 16 28 42 26 C52 26 54 40 46 52" fill="#D97706" />
            <ellipse cx="64" cy="70" rx="18" ry="20" fill="#B45309" />
            <circle cx="72" cy="44" r="14" fill="#D97706" />
            <circle cx="76" cy="42" r="2.5" fill="#0F172A" />
            <ellipse cx="88" cy="58" rx="6" ry="7" fill="#78350F" />
          </g>
        );
      case 'butterfly':
        return (
          <g>
            <ellipse cx="40" cy="48" rx="18" ry="15" fill="#A855F7" />
            <ellipse cx="80" cy="48" rx="18" ry="15" fill="#A855F7" />
            <ellipse cx="44" cy="72" rx="13" ry="12" fill="#EC4899" />
            <ellipse cx="76" cy="72" rx="13" ry="12" fill="#EC4899" />
            <rect x="57" y="34" width="6" height="48" rx="3" fill="#1E293B" />
            <path d="M58 36 Q48 22 42 24 M62 36 Q72 22 78 24" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'elephant':
        return (
          <g>
            <ellipse cx="32" cy="56" rx="14" ry="22" fill="#94A3B8" />
            <ellipse cx="88" cy="56" rx="14" ry="22" fill="#94A3B8" />
            <circle cx="60" cy="54" r="24" fill="#CBD5E1" />
            <path d="M56 64 C56 84 68 92 78 86" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" fill="none" />
            <circle cx="51" cy="48" r="3" fill="#0F172A" />
            <circle cx="69" cy="48" r="3" fill="#0F172A" />
          </g>
        );
      case 'penguin':
        return (
          <g>
            <ellipse cx="60" cy="62" rx="24" ry="30" fill="#1E293B" />
            <ellipse cx="60" cy="68" rx="16" ry="22" fill="#FFFFFF" />
            <circle cx="52" cy="46" r="3" fill="#0F172A" />
            <circle cx="68" cy="46" r="3" fill="#0F172A" />
            <polygon points="54,53 66,53 60,61" fill="#F59E0B" />
            <ellipse cx="48" cy="92" rx="8" ry="4" fill="#F59E0B" />
            <ellipse cx="72" cy="92" rx="8" ry="4" fill="#F59E0B" />
          </g>
        );
      case 'rabbit':
        return (
          <g>
            <ellipse cx="48" cy="30" rx="7" ry="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
            <ellipse cx="72" cy="30" rx="7" ry="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="60" cy="64" r="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="51" cy="58" r="3" fill="#0F172A" />
            <circle cx="69" cy="58" r="3" fill="#0F172A" />
            <polygon points="56,66 64,66 60,71" fill="#F472B6" />
          </g>
        );
      case 'giraffe':
        return (
          <g>
            <rect x="52" y="42" width="16" height="52" rx="6" fill="#FBBF24" />
            <ellipse cx="60" cy="36" rx="15" ry="12" fill="#F59E0B" />
            <line x1="53" y1="26" x2="50" y2="18" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="67" y1="26" x2="70" y2="18" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="50" cy="18" r="3.5" fill="#92400E" />
            <circle cx="70" cy="18" r="3.5" fill="#92400E" />
            <circle cx="60" cy="62" r="4" fill="#92400E" />
            <circle cx="58" cy="78" r="4.5" fill="#92400E" />
          </g>
        );
      case 'turtle':
        return (
          <g>
            <path d="M28 68 A32 28 0 0 1 92 68 Z" fill="#16A34A" />
            <circle cx="96" cy="62" r="10" fill="#4ADE80" />
            <circle cx="99" cy="60" r="2" fill="#0F172A" />
            <rect x="34" y="68" width="10" height="14" rx="4" fill="#4ADE80" />
            <rect x="74" y="68" width="10" height="14" rx="4" fill="#4ADE80" />
            <polygon points="52,48 68,48 73,60 47,60" fill="#15803D" />
          </g>
        );
      case 'panda':
        return (
          <g>
            <circle cx="38" cy="36" r="10" fill="#0F172A" />
            <circle cx="82" cy="36" r="10" fill="#0F172A" />
            <circle cx="60" cy="62" r="28" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            <ellipse cx="48" cy="56" rx="7" ry="9" transform="rotate(-15 48 56)" fill="#0F172A" />
            <ellipse cx="72" cy="56" rx="7" ry="9" transform="rotate(15 72 56)" fill="#0F172A" />
            <circle cx="48" cy="55" r="2.5" fill="#FFFFFF" />
            <circle cx="72" cy="55" r="2.5" fill="#FFFFFF" />
            <ellipse cx="60" cy="68" rx="5" ry="3.5" fill="#0F172A" />
          </g>
        );
      case 'owl':
        return (
          <g>
            <ellipse cx="60" cy="62" rx="25" ry="30" fill="#92400E" />
            <circle cx="49" cy="50" r="10" fill="#FFFFFF" />
            <circle cx="71" cy="50" r="10" fill="#FFFFFF" />
            <circle cx="49" cy="50" r="4" fill="#0F172A" />
            <circle cx="71" cy="50" r="4" fill="#0F172A" />
            <polygon points="56,57 64,57 60,65" fill="#FACC15" />
            <ellipse cx="60" cy="76" rx="14" ry="12" fill="#FDE68A" />
          </g>
        );
      case 'monkey':
        return (
          <g>
            <circle cx="32" cy="56" r="10" fill="#B45309" />
            <circle cx="88" cy="56" r="10" fill="#B45309" />
            <circle cx="60" cy="58" r="25" fill="#92400E" />
            <ellipse cx="60" cy="66" rx="18" ry="14" fill="#FDE68A" />
            <circle cx="51" cy="50" r="3" fill="#0F172A" />
            <circle cx="69" cy="50" r="3" fill="#0F172A" />
            <path d="M52 68 Q60 76 68 68" stroke="#78350F" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        );

      // --- FOOD & DRINKS ---
      case 'chocolate':
        return (
          <g>
            <rect x="34" y="24" width="52" height="72" rx="6" fill="#78350F" />
            <rect x="40" y="30" width="18" height="16" rx="2" fill="#92400E" />
            <rect x="62" y="30" width="18" height="16" rx="2" fill="#92400E" />
            <rect x="40" y="50" width="18" height="16" rx="2" fill="#92400E" />
            <rect x="62" y="50" width="18" height="16" rx="2" fill="#92400E" />
            <rect x="32" y="64" width="56" height="32" rx="4" fill="#EF4444" />
          </g>
        );
      case 'sandwich':
        return (
          <g>
            <polygon points="24,74 96,74 78,34" fill="#FBBF24" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
            <path d="M26 70 Q42 62 56 70 T94 70" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" fill="none" />
            <line x1="28" y1="76" x2="92" y2="76" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            <rect x="24" y="78" width="72" height="10" rx="4" fill="#F59E0B" />
          </g>
        );
      case 'vegetable':
      case 'tomato':
        return key === 'tomato' ? (
          <g>
            <circle cx="60" cy="64" r="26" fill="#EF4444" />
            <path d="M60 36 L50 28 M60 36 L70 28 M60 36 L60 24" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <polygon points="28,36 74,78 32,88" fill="#F97316" />
            <path d="M28 36 L18 24 M28 36 L34 22 M28 36 L16 36" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
            <circle cx="80" cy="48" r="14" fill="#22C55E" />
            <circle cx="70" cy="42" r="10" fill="#16A34A" />
            <rect x="75" y="60" width="9" height="22" rx="4" fill="#4ADE80" />
          </g>
        );
      case 'strawberry':
        return (
          <g>
            <path d="M36 46 C36 32 84 32 84 46 C84 72 68 92 60 92 C52 92 36 72 36 46 Z" fill="#EF4444" />
            <path d="M46 34 L60 40 L74 34 L66 26 L54 26 Z" fill="#16A34A" />
            {[
              [48, 52], [60, 50], [72, 52], [54, 66], [66, 66], [60, 79],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="2.2" fill="#FDE68A" />
            ))}
          </g>
        );
      case 'pancake':
        return (
          <g>
            <ellipse cx="60" cy="78" rx="34" ry="10" fill="#D97706" />
            <ellipse cx="60" cy="66" rx="32" ry="10" fill="#F59E0B" />
            <ellipse cx="60" cy="54" rx="30" ry="10" fill="#FBBF24" />
            <rect x="52" y="42" width="16" height="8" rx="2" fill="#FEF08A" />
          </g>
        );
      case 'banana':
        return (
          <g>
            <path d="M28 74 C44 86 84 76 90 32 C80 48 60 66 28 74 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
            <rect x="86" y="25" width="6" height="9" rx="2" fill="#78350F" />
          </g>
        );
      case 'noodles':
        return (
          <g>
            <path d="M24 58 L96 58 C94 82 80 92 60 92 C40 92 26 82 24 58 Z" fill="#EF4444" />
            <path d="M36 58 Q44 38 52 58 Q60 36 68 58 Q76 38 84 58" stroke="#FDE047" strokeWidth="4" fill="none" strokeLinecap="round" />
            <line x1="66" y1="22" x2="94" y2="46" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            <line x1="74" y1="18" x2="98" y2="40" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'cheese':
        return (
          <g>
            <polygon points="24,78 96,78 88,42 24,52" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="44" cy="66" r="5" fill="#CA8A04" opacity="0.55" />
            <circle cx="68" cy="60" r="6" fill="#CA8A04" opacity="0.55" />
            <circle cx="80" cy="70" r="3.5" fill="#CA8A04" opacity="0.55" />
          </g>
        );
      case 'watermelon':
        return (
          <g>
            <path d="M22 52 A38 38 0 0 0 98 52 Z" fill="#16A34A" />
            <path d="M28 52 A32 32 0 0 0 92 52 Z" fill="#EF4444" />
            <circle cx="48" cy="62" r="2.3" fill="#0F172A" />
            <circle cx="60" cy="68" r="2.3" fill="#0F172A" />
            <circle cx="72" cy="62" r="2.3" fill="#0F172A" />
          </g>
        );
      case 'apple':
        return (
          <g>
            <circle cx="52" cy="64" r="20" fill="#EF4444" />
            <circle cx="68" cy="64" r="20" fill="#EF4444" />
            <line x1="60" y1="44" x2="62" y2="28" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="70" cy="34" rx="9" ry="4.5" transform="rotate(-20 70 34)" fill="#22C55E" />
          </g>
        );

      // --- NATURE & WEATHER ---
      case 'rainbow':
        return (
          <g>
            <path d="M22 80 A38 38 0 0 1 98 80" stroke="#EF4444" strokeWidth="7" fill="none" />
            <path d="M29 80 A31 31 0 0 1 91 80" stroke="#F59E0B" strokeWidth="7" fill="none" />
            <path d="M36 80 A24 24 0 0 1 84 80" stroke="#22C55E" strokeWidth="7" fill="none" />
            <path d="M43 80 A17 17 0 0 1 77 80" stroke="#3B82F6" strokeWidth="7" fill="none" />
            <circle cx="24" cy="82" r="10" fill="#FFFFFF" />
            <circle cx="96" cy="82" r="10" fill="#FFFFFF" />
          </g>
        );
      case 'waterfall':
      case 'river':
      case 'ocean':
        return (
          <g>
            <path d="M16 44 L54 44 L54 88 L16 88 Z" fill="#64748B" />
            <rect x="44" y="34" width="34" height="54" rx="8" fill="#38BDF8" />
            <line x1="54" y1="42" x2="54" y2="78" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="67" y1="46" x2="67" y2="82" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M16 88 Q40 78 64 88 T104 88 L104 98 L16 98 Z" fill="#0284C7" />
          </g>
        );
      case 'volcano':
        return (
          <g>
            <polygon points="22,92 46,44 74,44 98,92" fill="#78350F" />
            <path d="M46 44 Q60 56 74 44 L66 64 L54 58 Z" fill="#EF4444" />
            <circle cx="54" cy="28" r="6" fill="#94A3B8" />
            <circle cx="68" cy="24" r="8" fill="#CBD5E1" />
            <circle cx="60" cy="36" r="4" fill="#F97316" />
          </g>
        );
      case 'forest':
      case 'tree':
        return (
          <g>
            <rect x="54" y="64" width="12" height="28" rx="3" fill="#92400E" />
            <polygon points="60,20 30,66 90,66" fill="#16A34A" />
            <polygon points="60,34 36,72 84,72" fill="#22C55E" />
          </g>
        );
      case 'thunderstorm':
      case 'lightning':
        return (
          <g>
            <path d="M32 56 C24 56 22 42 34 40 C38 26 60 24 68 34 C82 32 94 46 84 56 Z" fill="#64748B" />
            <polygon points="62,54 48,74 58,74 52,94 74,68 62,68" fill="#FACC15" />
          </g>
        );
      case 'breeze':
      case 'cloud':
        return (
          <g>
            <path d="M22 48 L72 48 C82 48 82 34 72 34 C66 34 64 40 66 42" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M18 64 L88 64 C98 64 98 78 88 78 C82 78 80 72 82 70" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" fill="none" />
          </g>
        );

      // --- PLACES & OBJECTS ---
      case 'bridge':
        return (
          <g>
            <path d="M18 68 Q60 36 102 68" stroke="#EA580C" strokeWidth="6" fill="none" />
            <line x1="18" y1="68" x2="102" y2="68" stroke="#92400E" strokeWidth="6" strokeLinecap="round" />
            <line x1="36" y1="54" x2="36" y2="86" stroke="#EA580C" strokeWidth="5" />
            <line x1="84" y1="54" x2="84" y2="86" stroke="#EA580C" strokeWidth="5" />
            <path d="M16 86 Q40 80 64 86 T104 86" stroke="#38BDF8" strokeWidth="5" fill="none" />
          </g>
        );
      case 'museum':
      case 'school':
      case 'castle':
        return (
          <g>
            <polygon points="60,20 20,44 100,44" fill="#D97706" />
            <rect x="26" y="44" width="68" height="44" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
            <rect x="34" y="50" width="8" height="32" fill="#94A3B8" />
            <rect x="56" y="50" width="8" height="32" fill="#94A3B8" />
            <rect x="78" y="50" width="8" height="32" fill="#94A3B8" />
            <rect x="20" y="88" width="80" height="8" rx="3" fill="#64748B" />
          </g>
        );
      case 'playground':
      case 'park':
        return (
          <g>
            <line x1="28" y1="30" x2="92" y2="30" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
            <line x1="28" y1="30" x2="20" y2="88" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
            <line x1="92" y1="30" x2="100" y2="88" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
            <line x1="48" y1="30" x2="48" y2="70" stroke="#64748B" strokeWidth="3" />
            <line x1="72" y1="30" x2="72" y2="70" stroke="#64748B" strokeWidth="3" />
            <rect x="42" y="70" width="36" height="7" rx="3.5" fill="#FACC15" />
          </g>
        );
      case 'bakery':
      case 'market':
        return (
          <g>
            <rect x="24" y="46" width="72" height="44" rx="4" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
            <path d="M20 46 L28 28 L92 28 L100 46 Z" fill="#EF4444" />
            <rect x="48" y="60" width="24" height="30" rx="3" fill="#92400E" />
          </g>
        );
      case 'harbor':
      case 'ship':
        return (
          <g>
            <polygon points="24,66 96,66 84,84 36,84" fill="#334155" />
            <polygon points="58,24 58,62 84,62" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="2.5" />
            <polygon points="54,30 54,62 34,62" fill="#FDE68A" />
            <path d="M16 88 Q38 80 60 88 T104 88" stroke="#0284C7" strokeWidth="5" fill="none" />
          </g>
        );
      case 'stadium':
        return (
          <g>
            <ellipse cx="60" cy="64" rx="40" ry="22" fill="#22C55E" stroke="#475569" strokeWidth="6" />
            <line x1="60" y1="42" x2="60" y2="86" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="60" cy="64" r="8" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
        );
      default:
        return null;
    }
  };

  const customSvg = renderScene();

  if (customSvg) {
    return (
      <div
        style={{ backgroundColor: bg }}
        className={`relative rounded-2xl overflow-hidden flex items-center justify-center select-none ${className}`}
      >
        <svg viewBox="0 0 120 120" className="w-full h-full p-2" aria-hidden="true">
          {renderMotionBadge()}
          {customSvg}
        </svg>
      </div>
    );
  }

  // Rich semantic fallback using theme-matched Lucide artwork & organic decorative shapes (never renders raw answer text)
  const renderThemeIcon = () => {
    const iconCls = 'w-11 h-11';
    switch (theme) {
      case 'Action Verbs':
      case 'Present Continuous':
        return <Zap className={`${iconCls} text-[#2F8540]`} />;
      case 'Food & Drinks':
      case 'Food & Daily Life':
        return <Utensils className={`${iconCls} text-[#D97706]`} />;
      case 'Weather & Nature':
      case 'Nature':
        return <Sun className={`${iconCls} text-[#0284C7]`} />;
      case 'Feelings & Emotions':
      case 'Emotions & Actions':
        return <Heart className={`${iconCls} text-[#DB2777]`} />;
      case 'Home & Household':
      case 'Daily Routines':
        return <Home className={`${iconCls} text-[#EA580C]`} />;
      case 'School & Learning':
      case 'Grammar Power Words':
        return <BookOpen className={`${iconCls} text-[#6D28D9]`} />;
      case 'Places':
      case 'Places & Transportation':
        return <Compass className={`${iconCls} text-[#2563EB]`} />;
      case 'People & Relationships':
      case 'Family & Friends':
        return <Users className={`${iconCls} text-[#E11D48]`} />;
      case 'Hobbies & Activities':
        return <Music className={`${iconCls} text-[#0D9488]`} />;
      case 'Sports':
        return <Trophy className={`${iconCls} text-[#2E7D42]`} />;
      case 'Health & Body':
        return <Activity className={`${iconCls} text-[#E11D48]`} />;
      case 'Daily Expressions':
        return <MessageCircle className={`${iconCls} text-[#B45309]`} />;
      default:
        if (pos?.includes('verb')) {
          return <Zap className={`${iconCls} text-[#2F8540]`} />;
        }
        return <Globe2 className={`${iconCls} text-[#3B9B54]`} />;
    }
  };

  return (
    <div
      style={{ backgroundColor: bg }}
      className={`relative rounded-2xl overflow-hidden flex flex-col items-center justify-center p-3 select-none ${className}`}
    >
      <div className="relative w-20 h-20 rounded-[22px] bg-white/85 border border-black/5 shadow-xs flex items-center justify-center">
        {renderThemeIcon()}
        <Sparkles className="w-4 h-4 text-[#F59E0B] absolute -top-1.5 -right-1.5" />
      </div>
      {displayMotion && (
        <span className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-[#2E6F3E]">
          Action Cue
        </span>
      )}
    </div>
  );
};
