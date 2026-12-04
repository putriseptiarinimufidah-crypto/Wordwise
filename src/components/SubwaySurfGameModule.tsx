import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  AgeGroup,
  DifficultyTier,
  EnglishAccent,
  SpellingTask,
  WordTheme,
} from '../types';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import {
  speakWordWithAccent,
  stopSpeech,
  getGlobalAccent,
  setGlobalAccent,
} from '../utils/audio';
import { subwayAudio } from '../utils/subwayAudio';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Music,
  Shield,
  Magnet,
  Heart,
  Trophy,
  Coins,
  Zap,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Globe2,
  Sparkles,
  Flame,
} from 'lucide-react';

interface SubwaySurfGameModuleProps {
  tasks: SpellingTask[];
  difficultyTier?: DifficultyTier;
  ageGroup?: AgeGroup;
  primaryFocus?: string;
  studentName?: string;
  onScoreSuccess: (points: number) => void;
  onRecordError: (word: string, studentAttempt: string, rule: string) => void;
}

type GameMode = 'word-tiles' | 'missing-letter' | 'mixed';
type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

type EntityKind =
  | 'barrier'
  | 'overhead'
  | 'train'
  | 'coin'
  | 'letter-tile'
  | 'gate'
  | 'powerup-shield'
  | 'powerup-magnet';

interface TrackEntity {
  id: number;
  kind: EntityKind;
  lane: number; // 0, 1, 2 (for 'gate', gateOptions holds all 3 lanes)
  z: number; // 1.15 (far horizon) -> 0 (player) -> -0.15 (passed)
  lengthZ?: number; // For long subway trains
  letter?: string;
  isTargetLetter?: boolean;
  trainColor?: string;
  gateOptions?: { letter: string; isCorrect: boolean }[];
  collected?: boolean;
  hit?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface FloatingBanner {
  id: number;
  text: string;
  subtext?: string;
  x: number;
  y: number;
  color: string;
  life: number;
  maxLife: number;
}

const THEME_OPTIONS: {
  value: 'All' | WordTheme;
  label: string;
  sessionTag?: string;
}[] = [
  { value: 'All', label: 'All Vocabulary (Full Mix)' },
  { value: 'Sports', label: 'Dasher 5 · Unit 5: Sports', sessionTag: 'Dasher 5 · Unit 5: Sports' },
  { value: 'Action Verbs', label: 'Action Verbs' },
  { value: 'Present Continuous', label: 'Present Continuous (-ing)' },
  { value: 'Daily Expressions', label: 'Daily Expressions' },
  { value: 'People & Relationships', label: 'Session 1 · People', sessionTag: 'Session 1' },
  { value: 'Daily Routines', label: 'Session 2 · Routines', sessionTag: 'Session 2' },
  { value: 'Home & Household', label: 'Session 3 · Home', sessionTag: 'Session 3' },
  { value: 'Food & Drinks', label: 'Session 4 · Food', sessionTag: 'Session 4' },
  { value: 'School & Learning', label: 'Session 5 · School', sessionTag: 'Session 5' },
  { value: 'Feelings & Emotions', label: 'Session 6 · Feelings', sessionTag: 'Session 6' },
  { value: 'Places & Transportation', label: 'Session 7 · Places', sessionTag: 'Session 7' },
  { value: 'Weather & Nature', label: 'Session 8 · Weather', sessionTag: 'Session 8' },
  { value: 'Hobbies & Activities', label: 'Session 9 · Hobbies', sessionTag: 'Session 9' },
  { value: 'Health & Body', label: 'Session 10 · Health', sessionTag: 'Session 10' },
  { value: 'Grammar Power Words', label: 'Grammar Power Words', sessionTag: 'Grammar Power Words' },
  { value: 'Places', label: 'Classic · Places' },
  { value: 'Animals', label: 'Classic · Animals' },
  { value: 'Nature', label: 'Classic · Nature' },
  { value: 'Emotions & Actions', label: 'Classic · Emotions' },
  { value: 'Family & Friends', label: 'Classic · Family' },
  { value: 'Food & Daily Life', label: 'Classic · Food' },
];

const TRAIN_PALETTES = ['#2563EB', '#DC2626', '#059669', '#D97706', '#7C3AED'];
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const HIGH_SCORE_STORAGE_KEY = 'wordwise_subway_highscore_v1';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getLetterCandidatesForTask(task: SpellingTask): {
  cleanLetters: string;
  missingIdxInWord: number;
  missingLetter: string;
  maskedWord: string;
} {
  const upper = task.word.toUpperCase().trim();
  const cleanLetters = upper.replace(/[^A-Z]/g, '');

  // Ensure missing index points to a real A-Z letter
  let mIdx = task.missingIndex;
  if (
    mIdx < 0 ||
    mIdx >= upper.length ||
    !/[A-Z]/.test(upper[mIdx])
  ) {
    const vowelIdx = upper.search(/[AEIOU]/);
    mIdx = vowelIdx >= 0 ? vowelIdx : Math.max(0, upper.search(/[A-Z]/));
  }
  const missingLetter = upper[mIdx] || cleanLetters[0] || 'A';
  const maskedWord =
    upper.slice(0, mIdx) + '_' + upper.slice(mIdx + 1);

  return { cleanLetters, missingIdxInWord: mIdx, missingLetter, maskedWord };
}

function pickDecoyLetters(target: string, count: number): string[] {
  const t = target.toUpperCase();
  const vowelGroup = ['A', 'E', 'I', 'O', 'U'];
  const commonConsonants = ['R', 'S', 'T', 'L', 'N', 'C', 'D', 'M', 'P', 'B'];
  const pool = vowelGroup.includes(t)
    ? [...vowelGroup, ...commonConsonants]
    : [...commonConsonants, ...ALPHABET.split('')];

  const decoys: string[] = [];
  for (const ch of shuffleArray(pool)) {
    if (ch !== t && !decoys.includes(ch)) {
      decoys.push(ch);
      if (decoys.length >= count) break;
    }
  }
  return decoys;
}

export const SubwaySurfGameModule: React.FC<SubwaySurfGameModuleProps> = ({
  tasks,
  difficultyTier = 'intermediate',
  ageGroup,
  primaryFocus,
  studentName,
  onScoreSuccess,
  onRecordError,
}) => {
  const isEarlyTier = difficultyTier === 'early';
  const baseSpeed = isEarlyTier ? 0.48 : 0.56;
  const recommendedMode: GameMode = isEarlyTier
    ? 'missing-letter'
    : difficultyTier === 'advanced'
    ? 'mixed'
    : 'word-tiles';

  const [selectedTheme, setSelectedTheme] = useState<'All' | WordTheme>('All');
  const [selectedMode, setSelectedMode] = useState<GameMode>(recommendedMode);
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [activeAccent, setActiveAccentState] = useState<EnglishAccent>(getGlobalAccent());
  const [musicMuted, setMusicMuted] = useState(false);
  const [sfxMuted, setSfxMuted] = useState(false);

  useEffect(() => {
    setSelectedMode(recommendedMode);
  }, [recommendedMode, studentName]);

  // React HUD snapshot states synced cleanly from simulation
  const [hud, setHud] = useState({
    score: 0,
    coins: 0,
    distance: 0,
    hearts: 3,
    combo: 0,
    wordsCompleted: 0,
    correctHits: 0,
    wrongHits: 0,
    shieldActive: false,
    magnetTimer: 0,
    speedMultiplier: 1.0,
  });

  const [activeWordInfo, setActiveWordInfo] = useState<{
    task: SpellingTask;
    roundMode: 'word-tiles' | 'missing-letter';
    cleanLetters: string;
    collectedCount: number;
    maskedWord: string;
    missingLetter: string;
    solvedMissing: boolean;
  } | null>(null);

  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(HIGH_SCORE_STORAGE_KEY);
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const filteredTasks = useMemo(() => {
    const matched = tasks.filter((t) => {
      if (selectedTheme === 'All') return true;
      if (t.theme === selectedTheme || t.legacyTheme === selectedTheme) return true;
      const meta = THEME_OPTIONS.find((opt) => opt.value === selectedTheme);
      if (meta?.sessionTag && t.sessions?.includes(meta.sessionTag)) return true;
      return false;
    });
    return matched.length > 0 ? matched : tasks;
  }, [tasks, selectedTheme]);

  // Canvas & Mutable 60fps Game Engine Ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const engineRef = useRef({
    deck: [] as SpellingTask[],
    deckCursor: 0,
    roundMode: 'word-tiles' as 'word-tiles' | 'missing-letter',
    currentTask: null as SpellingTask | null,
    cleanLetters: '',
    collectedCount: 0,
    maskedWord: '',
    missingLetter: 'A',
    solvedMissing: false,

    // Player physics
    targetLane: 1, // 0, 1, 2
    laneFloat: 1, // smooth interpolation
    jumpY: 0, // 0 = ground, >0 = airborne
    jumpVel: 0,
    rollTimer: 0,
    invulnTimer: 0,
    stumbleShake: 0,
    shieldActive: false,
    magnetTimer: 0,

    // Run telemetry
    score: 0,
    coins: 0,
    distance: 0,
    hearts: 3,
    combo: 0,
    wordsCompleted: 0,
    correctHits: 0,
    wrongHits: 0,
    speed: 0.56, // z-units per second
    elapsed: 0,

    // Spawners
    nextEntityId: 1,
    obstacleCooldown: 0.9,
    coinCooldown: 0.45,
    letterCooldown: 0.75,
    gateCooldown: 2.3,
    powerupCooldown: 9.5,
    entities: [] as TrackEntity[],
    particles: [] as Particle[],
    banners: [] as FloatingBanner[],
    lastHudSync: 0,
  });

  const speakCurrentWord = useCallback(
    (wordText: string) => {
      subwayAudio.duckMusicForSpeech(1150);
      speakWordWithAccent(wordText.toLowerCase(), activeAccent, false);
    },
    [activeAccent]
  );

  const loadWordAtCursor = useCallback(
    (announce: boolean) => {
      const st = engineRef.current;
      if (st.deck.length === 0) return;

      const task = st.deck[st.deckCursor % st.deck.length];
      st.deckCursor += 1;
      if (st.deckCursor >= st.deck.length) {
        st.deck = shuffleArray(st.deck);
        st.deckCursor = 0;
      }

      const info = getLetterCandidatesForTask(task);
      const nextMode: 'word-tiles' | 'missing-letter' =
        selectedMode === 'mixed'
          ? st.wordsCompleted % 2 === 0
            ? 'word-tiles'
            : 'missing-letter'
          : selectedMode;

      st.roundMode = nextMode;
      st.currentTask = task;
      st.cleanLetters = info.cleanLetters;
      st.collectedCount = 0;
      st.maskedWord = info.maskedWord;
      st.missingLetter = info.missingLetter;
      st.solvedMissing = false;
      st.letterCooldown = 0.45;
      st.gateCooldown = 1.9;

      // Clear stale letter tiles / gates from previous word so there's zero confusion
      st.entities = st.entities.filter(
        (e) => e.kind !== 'letter-tile' && e.kind !== 'gate'
      );

      setActiveWordInfo({
        task,
        roundMode: nextMode,
        cleanLetters: info.cleanLetters,
        collectedCount: 0,
        maskedWord: info.maskedWord,
        missingLetter: info.missingLetter,
        solvedMissing: false,
      });

      if (announce) {
        speakCurrentWord(task.word);
      }
    },
    [selectedMode, speakCurrentWord]
  );

  const startNewGame = useCallback(() => {
    const st = engineRef.current;
    st.deck = shuffleArray(filteredTasks);
    st.deckCursor = 0;

    st.targetLane = 1;
    st.laneFloat = 1;
    st.jumpY = 0;
    st.jumpVel = 0;
    st.rollTimer = 0;
    st.invulnTimer = 0;
    st.stumbleShake = 0;
    st.shieldActive = false;
    st.magnetTimer = 0;

    st.score = 0;
    st.coins = 0;
    st.distance = 0;
    st.hearts = 3;
    st.combo = 0;
    st.wordsCompleted = 0;
    st.correctHits = 0;
    st.wrongHits = 0;
    st.speed = baseSpeed;
    st.elapsed = 0;

    st.obstacleCooldown = isEarlyTier ? 1.1 : 0.85;
    st.coinCooldown = 0.35;
    st.letterCooldown = 0.55;
    st.gateCooldown = 2.0;
    st.powerupCooldown = 8.0;
    st.entities = [];
    st.particles = [];
    st.banners = [];
    st.lastHudSync = 0;

    setHud({
      score: 0,
      coins: 0,
      distance: 0,
      hearts: 3,
      combo: 0,
      wordsCompleted: 0,
      correctHits: 0,
      wrongHits: 0,
      shieldActive: false,
      magnetTimer: 0,
      speedMultiplier: isEarlyTier ? 0.85 : 1.0,
    });

    subwayAudio.setMusicMuted(musicMuted);
    subwayAudio.setSfxMuted(sfxMuted);
    subwayAudio.setSpeedFactor(isEarlyTier ? 0.85 : 1.0);
    subwayAudio.playSfx('whistle');
    subwayAudio.startMusic();

    loadWordAtCursor(true);
    setGameState('PLAYING');
  }, [filteredTasks, loadWordAtCursor, musicMuted, sfxMuted, baseSpeed, isEarlyTier]);

  const togglePause = useCallback(() => {
    setGameState((prev) => {
      if (prev === 'PLAYING') {
        subwayAudio.pauseMusic();
        return 'PAUSED';
      }
      if (prev === 'PAUSED') {
        subwayAudio.resumeMusic();
        return 'PLAYING';
      }
      return prev;
    });
  }, []);

  // Player Actions
  const moveLeft = useCallback(() => {
    if (gameState !== 'PLAYING') return;
    const st = engineRef.current;
    if (st.targetLane > 0) {
      st.targetLane -= 1;
      subwayAudio.playSfx('swipe');
    }
  }, [gameState]);

  const moveRight = useCallback(() => {
    if (gameState !== 'PLAYING') return;
    const st = engineRef.current;
    if (st.targetLane < 2) {
      st.targetLane += 1;
      subwayAudio.playSfx('swipe');
    }
  }, [gameState]);

  const triggerJump = useCallback(() => {
    if (gameState !== 'PLAYING') return;
    const st = engineRef.current;
    if (st.jumpY <= 0.02) {
      st.jumpVel = 3.55;
      st.rollTimer = 0;
      subwayAudio.playSfx('jump');
    }
  }, [gameState]);

  const triggerRoll = useCallback(() => {
    if (gameState !== 'PLAYING') return;
    const st = engineRef.current;
    if (st.jumpY > 0.05) {
      // Fast-fall slam into roll (just like real Subway Surfers!)
      st.jumpVel = -5.2;
    }
    st.rollTimer = 0.65;
    subwayAudio.playSfx('roll');
  }, [gameState]);

  // Keyboard bindings
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        if (gameState === 'PLAYING') {
          e.preventDefault();
          moveLeft();
        }
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        if (gameState === 'PLAYING') {
          e.preventDefault();
          moveRight();
        }
      } else if (
        e.key === 'ArrowUp' ||
        e.key === 'w' ||
        e.key === 'W' ||
        e.key === ' '
      ) {
        if (gameState === 'PLAYING') {
          e.preventDefault();
          triggerJump();
        }
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        if (gameState === 'PLAYING') {
          e.preventDefault();
          triggerRoll();
        }
      } else if (e.key === 'p' || e.key === 'P') {
        if (gameState === 'PLAYING' || gameState === 'PAUSED') {
          e.preventDefault();
          togglePause();
        }
      } else if (e.key === 'h' || e.key === 'H') {
        if (gameState === 'PLAYING' && engineRef.current.currentTask) {
          e.preventDefault();
          speakCurrentWord(engineRef.current.currentTask.word);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, moveLeft, moveRight, triggerJump, triggerRoll, togglePause, speakCurrentWord]);

  // Clean up audio & speech on unmount
  useEffect(() => {
    return () => {
      subwayAudio.stopMusic();
      stopSpeech();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Main 60fps Canvas Loop (runs when PLAYING, renders static frame when PAUSED/TITLE_MENU)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastTimestamp = performance.now();

    const spawnParticles = (
      x: number,
      y: number,
      color: string,
      count: number = 14
    ) => {
      const st = engineRef.current;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 75 + Math.random() * 170;
        st.particles.push({
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 60,
          life: 0.45 + Math.random() * 0.25,
          maxLife: 0.65,
          color,
          size: 3 + Math.random() * 4,
        });
      }
    };

    const addBanner = (
      text: string,
      color: string,
      x: number,
      y: number,
      subtext?: string
    ) => {
      const st = engineRef.current;
      st.banners.push({
        id: st.nextEntityId++,
        text,
        subtext,
        x,
        y,
        color,
        life: 1.05,
        maxLife: 1.05,
      });
    };

    const isLaneBlockedNearHorizon = (lane: number, zTarget: number = 1.08): boolean => {
      const st = engineRef.current;
      return st.entities.some((e) => {
        if (e.kind === 'gate') return Math.abs(e.z - zTarget) < 0.34;
        if (e.lane !== lane) return false;
        const endZ = e.z + (e.lengthZ || 0.08);
        return e.z - 0.14 < zTarget && endZ + 0.14 > zTarget;
      });
    };

    const stepSimulation = (dt: number, W: number, H: number) => {
      const st = engineRef.current;
      st.elapsed += dt;

      // Speed increases gradually as words & distance grow (gentler curve for early 3-6 tier)
      const maxSpeed = isEarlyTier ? 0.72 : 0.92;
      const targetSpeed = Math.min(maxSpeed, baseSpeed + st.wordsCompleted * (isEarlyTier ? 0.015 : 0.025) + st.distance * 0.00025);
      st.speed += (targetSpeed - st.speed) * Math.min(1, dt * 2);
      subwayAudio.setSpeedFactor(st.speed / 0.56);

      st.distance += dt * (st.speed * 32);
      st.score += dt * 12;

      // Smooth lane swipe interpolation
      st.laneFloat += (st.targetLane - st.laneFloat) * Math.min(1, dt * 16);

      // Jump physics
      if (st.jumpY > 0 || st.jumpVel !== 0) {
        st.jumpY += st.jumpVel * dt;
        st.jumpVel -= 10.8 * dt;
        if (st.jumpY <= 0) {
          st.jumpY = 0;
          st.jumpVel = 0;
        }
      }

      // Timers
      if (st.rollTimer > 0) st.rollTimer = Math.max(0, st.rollTimer - dt);
      if (st.invulnTimer > 0) st.invulnTimer = Math.max(0, st.invulnTimer - dt);
      if (st.stumbleShake > 0) st.stumbleShake = Math.max(0, st.stumbleShake - dt);
      if (st.magnetTimer > 0) st.magnetTimer = Math.max(0, st.magnetTimer - dt);

      // Projection helpers for particle coordinates
      const horizonY = H * 0.28;
      const groundY = H * 0.9;
      const trackSpread = W * 0.24;
      const project = (laneF: number, zVal: number) => {
        const s = 0.24 / (0.24 + Math.max(-0.08, zVal));
        return {
          scale: s,
          x: W / 2 + (laneF - 1) * trackSpread * s,
          y: horizonY + (groundY - horizonY) * s,
        };
      };

      // --- SPAWNERS ---
      st.obstacleCooldown -= dt;
      if (st.obstacleCooldown <= 0) {
        // Leave clear space right before/during a Missing Letter gate
        const gateImminent = st.roundMode === 'missing-letter' && st.gateCooldown < 0.65;
        if (!gateImminent) {
          const lane = Math.floor(Math.random() * 3);
          const otherBlocked = [0, 1, 2].filter(
            (l) => l !== lane && isLaneBlockedNearHorizon(l, 1.08)
          );
          // Never block all 3 lanes simultaneously!
          if (otherBlocked.length < 2 && !isLaneBlockedNearHorizon(lane, 1.08)) {
            const roll = Math.random();
            if (roll < 0.36) {
              st.entities.push({
                id: st.nextEntityId++,
                kind: 'train',
                lane,
                z: 1.15,
                lengthZ: 0.34,
                trainColor: TRAIN_PALETTES[Math.floor(Math.random() * TRAIN_PALETTES.length)],
              });
            } else if (roll < 0.68) {
              st.entities.push({
                id: st.nextEntityId++,
                kind: 'barrier',
                lane,
                z: 1.12,
              });
            } else {
              st.entities.push({
                id: st.nextEntityId++,
                kind: 'overhead',
                lane,
                z: 1.12,
              });
            }
          }
        }
        st.obstacleCooldown = Math.max(0.55, 1.15 - (st.speed - 0.56) * 0.8 + Math.random() * 0.35);
      }

      // Coin trails on open lanes
      st.coinCooldown -= dt;
      if (st.coinCooldown <= 0) {
        const safeLanes = [0, 1, 2].filter((l) => !isLaneBlockedNearHorizon(l, 1.08));
        if (safeLanes.length > 0) {
          const lane = safeLanes[Math.floor(Math.random() * safeLanes.length)];
          const count = 3 + Math.floor(Math.random() * 2);
          for (let i = 0; i < count; i++) {
            st.entities.push({
              id: st.nextEntityId++,
              kind: 'coin',
              lane,
              z: 1.08 + i * 0.075,
            });
          }
        }
        st.coinCooldown = 1.25 + Math.random() * 0.6;
      }

      // Power-ups (Hoverboard Shield / Coin Magnet)
      st.powerupCooldown -= dt;
      if (st.powerupCooldown <= 0) {
        const safeLanes = [0, 1, 2].filter((l) => !isLaneBlockedNearHorizon(l, 1.1));
        if (safeLanes.length > 0) {
          const lane = safeLanes[Math.floor(Math.random() * safeLanes.length)];
          st.entities.push({
            id: st.nextEntityId++,
            kind: Math.random() < 0.52 ? 'powerup-shield' : 'powerup-magnet',
            lane,
            z: 1.12,
          });
        }
        st.powerupCooldown = 10 + Math.random() * 6;
      }

      // Gameplay Spawners: Word Tiles OR Missing Letter 3-Lane Gate
      if (st.roundMode === 'word-tiles' && st.currentTask) {
        st.letterCooldown -= dt;
        const targetChar = st.cleanLetters[st.collectedCount];
        const hasTargetOnTrack = st.entities.some(
          (e) => e.kind === 'letter-tile' && e.isTargetLetter && !e.collected && e.z > -0.02
        );
        if (st.letterCooldown <= 0 && targetChar && !hasTargetOnTrack) {
          const safeLanes = [0, 1, 2].filter((l) => !isLaneBlockedNearHorizon(l, 1.08));
          const candidateLanes = safeLanes.length > 0 ? safeLanes : [0, 1, 2];
          const targetLane = candidateLanes[Math.floor(Math.random() * candidateLanes.length)];

          st.entities.push({
            id: st.nextEntityId++,
            kind: 'letter-tile',
            lane: targetLane,
            z: 1.1,
            letter: targetChar,
            isTargetLetter: true,
          });

          // Spawn 1 decoy letter in another open lane to keep attention sharp
          const otherSafe = candidateLanes.filter((l) => l !== targetLane);
          if (otherSafe.length > 0 && Math.random() < 0.78) {
            const decoyLane = otherSafe[Math.floor(Math.random() * otherSafe.length)];
            const [decoyChar] = pickDecoyLetters(targetChar, 1);
            st.entities.push({
              id: st.nextEntityId++,
              kind: 'letter-tile',
              lane: decoyLane,
              z: 1.1,
              letter: decoyChar,
              isTargetLetter: false,
            });
          }

          st.letterCooldown = 0.75;
        }
      } else if (st.roundMode === 'missing-letter' && st.currentTask && !st.solvedMissing) {
        st.gateCooldown -= dt;
        const hasGateOnTrack = st.entities.some((e) => e.kind === 'gate' && !e.hit);
        if (st.gateCooldown <= 0 && !hasGateOnTrack) {
          const correctLane = Math.floor(Math.random() * 3);
          const decoys = pickDecoyLetters(st.missingLetter, 2);
          let dIdx = 0;
          const gateOptions = [0, 1, 2].map((laneIdx) => {
            if (laneIdx === correctLane) {
              return { letter: st.missingLetter, isCorrect: true };
            }
            return { letter: decoys[dIdx++] || 'X', isCorrect: false };
          });

          st.entities.push({
            id: st.nextEntityId++,
            kind: 'gate',
            lane: 1,
            z: 1.12,
            gateOptions,
          });
          st.gateCooldown = 2.6;
        }
      }

      // --- ADVANCE ENTITIES & COLLISIONS ---
      const playerPos = project(st.laneFloat, 0);
      const playerCenterY = playerPos.y - 36 - st.jumpY * 95;

      for (const ent of st.entities) {
        ent.z -= st.speed * dt;

        // Coin Magnet pull
        if (ent.kind === 'coin' && !ent.collected && st.magnetTimer > 0 && ent.z < 0.52 && ent.z > -0.04) {
          ent.lane += (st.laneFloat - ent.lane) * Math.min(1, dt * 11);
        }

        const inSameLane = Math.abs(ent.lane - st.laneFloat) < 0.42;

        // Collectibles
        if (
          (ent.kind === 'coin' ||
            ent.kind === 'letter-tile' ||
            ent.kind === 'powerup-shield' ||
            ent.kind === 'powerup-magnet') &&
          !ent.collected &&
          ent.z <= 0.07 &&
          ent.z >= -0.07 &&
          inSameLane
        ) {
          ent.collected = true;
          const pt = project(ent.lane, 0);

          if (ent.kind === 'coin') {
            st.coins += 1;
            st.score += 10 + st.combo * 2;
            subwayAudio.playSfx('coin');
            spawnParticles(pt.x, pt.y - 30, '#FACC15', 8);
          } else if (ent.kind === 'powerup-shield') {
            st.shieldActive = true;
            st.score += 25;
            subwayAudio.playSfx('powerup');
            spawnParticles(pt.x, pt.y - 40, '#22D3EE', 16);
            addBanner('HOVERBOARD SHIELD!', '#22D3EE', pt.x, pt.y - 90, 'Blocks 1 crash');
          } else if (ent.kind === 'powerup-magnet') {
            st.magnetTimer = 8.0;
            st.score += 25;
            subwayAudio.playSfx('powerup');
            spawnParticles(pt.x, pt.y - 40, '#EC4899', 16);
            addBanner('COIN MAGNET!', '#F472B6', pt.x, pt.y - 90, '8s Auto-Collect');
          } else if (ent.kind === 'letter-tile' && st.currentTask) {
            if (ent.isTargetLetter) {
              subwayAudio.playSfx('tile', st.collectedCount);
              st.collectedCount += 1;
              st.correctHits += 1;
              st.combo += 1;
              st.score += 30 + st.combo * 5;
              spawnParticles(pt.x, pt.y - 45, '#34D399', 16);

              if (st.collectedCount >= st.cleanLetters.length) {
                // Completed the whole word!
                st.wordsCompleted += 1;
                const bonus = 60 + st.combo * 5;
                st.score += bonus;
                subwayAudio.playSfx('wordComplete');
                spawnParticles(W / 2, H * 0.48, '#FBBF24', 28);
                addBanner(
                  `${st.currentTask.word.toUpperCase()}!`,
                  '#34D399',
                  W / 2,
                  H * 0.4,
                  `+${bonus} pts · Word Complete!`
                );
                onScoreSuccess(15);
                loadWordAtCursor(true);
              } else {
                setActiveWordInfo((prev) =>
                  prev
                    ? { ...prev, collectedCount: st.collectedCount }
                    : prev
                );
              }
            } else {
              // Hit a decoy letter tile
              st.combo = 0;
              st.wrongHits += 1;
              subwayAudio.playSfx('wrong');
              spawnParticles(pt.x, pt.y - 40, '#F87171', 12);
              const expected = st.cleanLetters[st.collectedCount] || '?';
              addBanner(
                `Watch out! Need "${expected}"`,
                '#F87171',
                pt.x,
                pt.y - 85
              );
              onRecordError(
                st.currentTask.word,
                ent.letter || '?',
                st.currentTask.phonicsRule
              );
            }
          }
        }

        // Missing Letter 3-Lane Gate Collision
        if (ent.kind === 'gate' && !ent.hit && ent.z <= 0.04 && ent.z >= -0.07 && ent.gateOptions) {
          ent.hit = true;
          const chosenLane = Math.max(0, Math.min(2, Math.round(st.laneFloat)));
          const chosenOpt = ent.gateOptions[chosenLane];
          if (chosenOpt && st.currentTask) {
            if (chosenOpt.isCorrect) {
              st.solvedMissing = true;
              st.wordsCompleted += 1;
              st.correctHits += 1;
              st.combo += 1;
              const bonus = 85 + st.combo * 10;
              st.score += bonus;
              subwayAudio.playSfx('wordComplete');
              spawnParticles(playerPos.x, playerCenterY, '#34D399', 26);
              addBanner(
                `${st.currentTask.word.toUpperCase()}!`,
                '#34D399',
                W / 2,
                H * 0.4,
                `Correct "${chosenOpt.letter}" · +${bonus} pts`
              );
              onScoreSuccess(20);
              loadWordAtCursor(true);
            } else {
              st.combo = 0;
              st.wrongHits += 1;
              st.stumbleShake = 0.25;
              subwayAudio.playSfx('wrong');
              spawnParticles(playerPos.x, playerCenterY, '#FB7185', 16);
              addBanner(
                `Missed! Answer: "${st.missingLetter}"`,
                '#FB7185',
                W / 2,
                H * 0.42,
                st.currentTask.word.toUpperCase()
              );
              onRecordError(
                st.currentTask.word,
                chosenOpt.letter,
                st.currentTask.phonicsRule
              );
              // Advance to next word smoothly after a short beat
              loadWordAtCursor(true);
            }
          }
        }

        // Physical Obstacles Collision
        if (
          (ent.kind === 'barrier' || ent.kind === 'overhead' || ent.kind === 'train') &&
          !ent.hit &&
          inSameLane
        ) {
          const zStart = ent.z;
          const zEnd = ent.z + (ent.lengthZ || 0.05);
          const overlapsZ = zStart <= 0.05 && zEnd >= -0.03;
          if (overlapsZ) {
            let dodged = false;
            if (ent.kind === 'barrier' && st.jumpY > 0.38) dodged = true;
            if (ent.kind === 'overhead' && (st.rollTimer > 0.05 || st.jumpY < -0.1)) dodged = true;

            if (!dodged) {
              ent.hit = true;
              if (st.invulnTimer > 0) {
                // Grace period
              } else if (st.shieldActive) {
                st.shieldActive = false;
                st.invulnTimer = 1.25;
                st.stumbleShake = 0.28;
                subwayAudio.playSfx('shieldBreak');
                spawnParticles(playerPos.x, playerCenterY, '#22D3EE', 22);
                addBanner('HOVERBOARD SAVED YOU!', '#22D3EE', W / 2, H * 0.45);
              } else {
                st.hearts -= 1;
                st.combo = 0;
                st.invulnTimer = 1.6;
                st.stumbleShake = 0.4;
                subwayAudio.playSfx('crash');
                spawnParticles(playerPos.x, playerCenterY, '#EF4444', 24);
                addBanner(
                  st.hearts > 0 ? 'WATCH OUT! -1 HEART' : 'WIPEOUT!',
                  '#EF4444',
                  W / 2,
                  H * 0.44
                );

                if (st.hearts <= 0) {
                  subwayAudio.stopMusic();
                  const finalScore = Math.round(st.score);
                  setBestScore((prev) => {
                    const next = Math.max(prev, finalScore);
                    try {
                      localStorage.setItem(HIGH_SCORE_STORAGE_KEY, String(next));
                    } catch {}
                    return next;
                  });
                  setGameState('GAME_OVER');
                }
              }
            }
          }
        }
      }

      // Prune passed entities
      st.entities = st.entities.filter(
        (e) => e.z + (e.lengthZ || 0) > -0.18 && !e.collected
      );

      // Update particles
      for (const p of st.particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 340 * dt;
        p.life -= dt;
      }
      st.particles = st.particles.filter((p) => p.life > 0);

      // Update banners
      for (const b of st.banners) {
        b.y -= 28 * dt;
        b.life -= dt;
      }
      st.banners = st.banners.filter((b) => b.life > 0);

      // Throttled React HUD sync (~12fps)
      if (st.elapsed - st.lastHudSync > 0.08 || st.hearts <= 0) {
        st.lastHudSync = st.elapsed;
        setHud({
          score: Math.round(st.score),
          coins: st.coins,
          distance: Math.round(st.distance),
          hearts: st.hearts,
          combo: st.combo,
          wordsCompleted: st.wordsCompleted,
          correctHits: st.correctHits,
          wrongHits: st.wrongHits,
          shieldActive: st.shieldActive,
          magnetTimer: Math.ceil(st.magnetTimer),
          speedMultiplier: Number((st.speed / 0.56).toFixed(1)),
        });
      }
    };

    const drawScene = (W: number, H: number) => {
      const st = engineRef.current;
      ctx.save();

      // Screen shake on hit
      if (st.stumbleShake > 0) {
        const mag = st.stumbleShake * 18;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      const horizonY = H * 0.28;
      const groundY = H * 0.9;
      const trackSpread = W * 0.24;

      const project = (laneF: number, zVal: number) => {
        const s = 0.24 / (0.24 + Math.max(-0.08, zVal));
        return {
          scale: s,
          x: W / 2 + (laneF - 1) * trackSpread * s,
          y: horizonY + (groundY - horizonY) * s,
        };
      };

      // 1. Vibrant Sunset-to-Neon City Sky
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, '#0F172A');
      skyGrad.addColorStop(0.55, '#1E1B4B');
      skyGrad.addColorStop(1, '#F97316');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, horizonY + 4);

      // Sun glow at horizon
      const sunGrad = ctx.createRadialGradient(W / 2, horizonY, 8, W / 2, horizonY, W * 0.26);
      sunGrad.addColorStop(0, 'rgba(253, 224, 71, 0.72)');
      sunGrad.addColorStop(0.45, 'rgba(249, 115, 22, 0.35)');
      sunGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, W, horizonY + 4);

      // City Skyline Silhouettes
      const buildings = [
        { x: 0.04, w: 0.08, h: 0.14 },
        { x: 0.13, w: 0.07, h: 0.19 },
        { x: 0.22, w: 0.09, h: 0.11 },
        { x: 0.33, w: 0.06, h: 0.16 },
        { x: 0.61, w: 0.07, h: 0.15 },
        { x: 0.70, w: 0.08, h: 0.20 },
        { x: 0.80, w: 0.07, h: 0.13 },
        { x: 0.89, w: 0.09, h: 0.17 },
      ];
      ctx.fillStyle = '#0F172A';
      buildings.forEach((b) => {
        ctx.fillRect(b.x * W, horizonY - b.h * H, b.w * W, b.h * H + 2);
      });

      // 2. Ground & Track Bed
      const groundGrad = ctx.createLinearGradient(0, horizonY, 0, H);
      groundGrad.addColorStop(0, '#1E293B');
      groundGrad.addColorStop(0.3, '#334155');
      groundGrad.addColorStop(1, '#0F172A');
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, horizonY, W, H - horizonY);

      // Main 3-lane track trapezoid gravel base
      const leftFar = project(-0.68, 1.15);
      const rightFar = project(2.68, 1.15);
      const leftNear = project(-0.68, -0.06);
      const rightNear = project(2.68, -0.06);

      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.moveTo(leftFar.x, leftFar.y);
      ctx.lineTo(rightFar.x, rightFar.y);
      ctx.lineTo(rightNear.x, rightNear.y);
      ctx.lineTo(leftNear.x, leftNear.y);
      ctx.closePath();
      ctx.fill();

      // Colorful side curbs
      const drawSideWall = (laneEdge: number, colorA: string, colorB: string) => {
        const farP = project(laneEdge, 1.15);
        const nearP = project(laneEdge, -0.06);
        const wallGrad = ctx.createLinearGradient(0, farP.y, 0, nearP.y);
        wallGrad.addColorStop(0, colorA);
        wallGrad.addColorStop(1, colorB);
        ctx.strokeStyle = wallGrad;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(farP.x, farP.y);
        ctx.lineTo(nearP.x, nearP.y);
        ctx.stroke();
      };
      drawSideWall(-0.68, '#F59E0B', '#38BDF8');
      drawSideWall(2.68, '#F59E0B', '#38BDF8');

      // Animated scrolling wooden railway sleepers across each lane
      const tieSpacing = 0.08;
      const tieOffset = (st.elapsed * st.speed) % tieSpacing;
      for (let z = 1.12 - tieOffset; z > -0.05; z -= tieSpacing) {
        for (let lane = 0; lane < 3; lane++) {
          const pL = project(lane - 0.34, z);
          const pR = project(lane + 0.34, z);
          ctx.strokeStyle = `rgba(148, 163, 184, ${Math.min(0.45, pL.scale * 0.5)})`;
          ctx.lineWidth = Math.max(1.5, pL.scale * 6);
          ctx.beginPath();
          ctx.moveTo(pL.x, pL.y);
          ctx.lineTo(pR.x, pR.y);
          ctx.stroke();
        }
      }

      // Steel Rails + Active Player Lane Highlight
      for (let lane = 0; lane < 3; lane++) {
        // Subtle neon highlight on active target lane
        if (lane === st.targetLane) {
          const fl = project(lane - 0.42, 1.12);
          const fr = project(lane + 0.42, 1.12);
          const nl = project(lane - 0.42, -0.05);
          const nr = project(lane + 0.42, -0.05);
          ctx.fillStyle = st.shieldActive
            ? 'rgba(34, 211, 238, 0.14)'
            : 'rgba(59, 130, 246, 0.13)';
          ctx.beginPath();
          ctx.moveTo(fl.x, fl.y);
          ctx.lineTo(fr.x, fr.y);
          ctx.lineTo(nr.x, nr.y);
          ctx.lineTo(nl.x, nl.y);
          ctx.closePath();
          ctx.fill();
        }

        // Two steel rails per lane
        [-0.26, 0.26].forEach((offset) => {
          const rFar = project(lane + offset, 1.15);
          const rNear = project(lane + offset, -0.06);
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(rFar.x, rFar.y);
          ctx.lineTo(rNear.x, rNear.y);
          ctx.stroke();
        });
      }

      // Passing Overhead Trackside Gantry Arches for intense speed sensation
      const gantrySpacing = 0.55;
      const gantryOffset = (st.elapsed * st.speed) % gantrySpacing;
      for (let z = 1.1 - gantryOffset; z > 0.02; z -= gantrySpacing) {
        const gL = project(-0.82, z);
        const gR = project(2.82, z);
        const archH = 190 * gL.scale;
        ctx.strokeStyle = `rgba(100, 116, 139, ${Math.min(0.6, gL.scale * 0.7)})`;
        ctx.lineWidth = Math.max(2, gL.scale * 7);
        ctx.beginPath();
        ctx.moveTo(gL.x, gL.y);
        ctx.lineTo(gL.x, gL.y - archH);
        ctx.lineTo(gR.x, gR.y - archH);
        ctx.lineTo(gR.x, gR.y);
        ctx.stroke();
      }

      // 3. Draw Entities Sorted Back-to-Front (painter's algorithm)
      const sortedEntities = [...st.entities].sort((a, b) => b.z - a.z);

      for (const ent of sortedEntities) {
        if (ent.z > 1.14 || ent.z < -0.14) continue;
        const p = project(ent.lane, ent.z);
        const s = p.scale;

        if (ent.kind === 'train') {
          const len = ent.lengthZ || 0.34;
          const pFar = project(ent.lane, ent.z + len);
          const nearW = 148 * s;
          const nearH = 135 * s;
          const farW = 148 * pFar.scale;
          const farH = 135 * pFar.scale;

          // Train side/roof body connecting far -> near
          ctx.fillStyle = '#0F172A';
          ctx.beginPath();
          ctx.moveTo(pFar.x - farW / 2, pFar.y - farH);
          ctx.lineTo(pFar.x + farW / 2, pFar.y - farH);
          ctx.lineTo(p.x + nearW / 2, p.y - nearH);
          ctx.lineTo(p.x - nearW / 2, p.y - nearH);
          ctx.closePath();
          ctx.fill();

          // Roof accent stripe
          ctx.fillStyle = ent.trainColor || '#2563EB';
          ctx.beginPath();
          ctx.moveTo(pFar.x - farW * 0.35, pFar.y - farH);
          ctx.lineTo(pFar.x + farW * 0.35, pFar.y - farH);
          ctx.lineTo(p.x + nearW * 0.35, p.y - nearH);
          ctx.lineTo(p.x - nearW * 0.35, p.y - nearH);
          ctx.closePath();
          ctx.fill();

          // Front face of the subway car
          const fx = p.x - nearW / 2;
          const fy = p.y - nearH;
          ctx.fillStyle = ent.trainColor || '#2563EB';
          ctx.beginPath();
          ctx.roundRect(fx, fy, nearW, nearH, 10 * s);
          ctx.fill();

          // Front windshield
          ctx.fillStyle = '#0F172A';
          ctx.beginPath();
          ctx.roundRect(
            fx + nearW * 0.12,
            fy + nearH * 0.14,
            nearW * 0.76,
            nearH * 0.36,
            5 * s
          );
          ctx.fill();

          // Glowing headlights
          ctx.fillStyle = '#FEF08A';
          ctx.beginPath();
          ctx.arc(fx + nearW * 0.22, p.y - nearH * 0.24, Math.max(2, 9 * s), 0, Math.PI * 2);
          ctx.arc(fx + nearW * 0.78, p.y - nearH * 0.24, Math.max(2, 9 * s), 0, Math.PI * 2);
          ctx.fill();

          // Warning bumper stripe
          ctx.fillStyle = '#FACC15';
          ctx.fillRect(fx + 4 * s, p.y - 14 * s, nearW - 8 * s, 9 * s);
        } else if (ent.kind === 'barrier') {
          const bw = 136 * s;
          const bh = 46 * s;
          // Posts
          ctx.fillStyle = '#475569';
          ctx.fillRect(p.x - bw * 0.42, p.y - bh, 10 * s, bh);
          ctx.fillRect(p.x + bw * 0.42 - 10 * s, p.y - bh, 10 * s, bh);
          // Hazard top bar (JUMP!)
          ctx.fillStyle = '#FACC15';
          ctx.beginPath();
          ctx.roundRect(p.x - bw / 2, p.y - bh, bw, 22 * s, 5 * s);
          ctx.fill();
          ctx.fillStyle = '#DC2626';
          for (let sx = -bw * 0.4; sx < bw * 0.4; sx += 24 * s) {
            ctx.fillRect(p.x + sx, p.y - bh, 11 * s, 22 * s);
          }
          if (s > 0.32) {
            ctx.fillStyle = '#FFFFFF';
            ctx.font = `800 ${Math.max(10, Math.round(13 * s))}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText('JUMP ↑', p.x, p.y - bh - 6 * s);
          }
        } else if (ent.kind === 'overhead') {
          const ow = 144 * s;
          const pillarH = 122 * s;
          // Side supports
          ctx.fillStyle = '#64748B';
          ctx.fillRect(p.x - ow / 2, p.y - pillarH, 10 * s, pillarH);
          ctx.fillRect(p.x + ow / 2 - 10 * s, p.y - pillarH, 10 * s, pillarH);
          // Hanging overhead beam (ROLL UNDER!)
          ctx.fillStyle = '#EF4444';
          ctx.beginPath();
          ctx.roundRect(p.x - ow / 2, p.y - pillarH, ow, 52 * s, 6 * s);
          ctx.fill();
          ctx.strokeStyle = '#FCA5A5';
          ctx.lineWidth = Math.max(1, 2 * s);
          ctx.stroke();

          if (s > 0.3) {
            ctx.fillStyle = '#FFFFFF';
            ctx.font = `900 ${Math.max(10, Math.round(16 * s))}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('SLIDE ↓', p.x, p.y - pillarH + 26 * s);
          }
        } else if (ent.kind === 'coin') {
          const spin = Math.abs(Math.cos(st.elapsed * 7 + ent.id));
          const r = 17 * s;
          const cy = p.y - 34 * s + Math.sin(st.elapsed * 5 + ent.id) * 4 * s;
          // Ground shadow
          ctx.fillStyle = 'rgba(0,0,0,0.28)';
          ctx.beginPath();
          ctx.ellipse(p.x, p.y - 2 * s, r * 0.85, r * 0.3, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#FACC15';
          ctx.beginPath();
          ctx.ellipse(p.x, cy, Math.max(3 * s, r * spin), r, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FEF08A';
          ctx.lineWidth = Math.max(1, 2.5 * s);
          ctx.stroke();
        } else if (ent.kind === 'powerup-shield' || ent.kind === 'powerup-magnet') {
          const isShield = ent.kind === 'powerup-shield';
          const cy = p.y - 44 * s + Math.sin(st.elapsed * 5) * 6 * s;
          const r = 24 * s;
          ctx.fillStyle = isShield ? 'rgba(34, 211, 238, 0.28)' : 'rgba(244, 114, 182, 0.28)';
          ctx.beginPath();
          ctx.arc(p.x, cy, r * 1.35, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isShield ? '#06B6D4' : '#EC4899';
          ctx.beginPath();
          ctx.arc(p.x, cy, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = Math.max(1.5, 3 * s);
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.font = `900 ${Math.max(11, Math.round(18 * s))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(isShield ? '⚡' : '🧲', p.x, cy);
        } else if (ent.kind === 'letter-tile') {
          const size = 58 * s;
          const cy = p.y - 48 * s + Math.sin(st.elapsed * 5 + ent.id) * 5 * s;

          // Glow halo behind tile
          ctx.fillStyle = ent.isTargetLetter
            ? 'rgba(16, 185, 129, 0.34)'
            : 'rgba(244, 63, 94, 0.22)';
          ctx.beginPath();
          ctx.arc(p.x, cy, size * 0.78, 0, Math.PI * 2);
          ctx.fill();

          // Tile card
          ctx.fillStyle = ent.isTargetLetter ? '#10B981' : '#334155';
          ctx.beginPath();
          ctx.roundRect(p.x - size / 2, cy - size / 2, size, size, 12 * s);
          ctx.fill();

          ctx.strokeStyle = ent.isTargetLetter ? '#A7F3D0' : '#FDA4AF';
          ctx.lineWidth = Math.max(1.5, 3.5 * s);
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.font = `900 ${Math.max(14, Math.round(30 * s))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(ent.letter || '?', p.x, cy + 1 * s);
        } else if (ent.kind === 'gate' && ent.gateOptions) {
          // 3-Lane Missing Letter Portal Wall
          ent.gateOptions.forEach((opt, laneIdx) => {
            const gp = project(laneIdx, ent.z);
            const gw = 128 * gp.scale;
            const gh = 112 * gp.scale;
            const gx = gp.x - gw / 2;
            const gy = gp.y - gh;

            // Arch frame
            ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
            ctx.beginPath();
            ctx.roundRect(gx, gy, gw, gh, 12 * gp.scale);
            ctx.fill();

            ctx.strokeStyle = '#F59E0B';
            ctx.lineWidth = Math.max(2, 4 * gp.scale);
            ctx.stroke();

            // Glowing letter badge inside arch
            const badgeR = 30 * gp.scale;
            ctx.fillStyle = '#F59E0B';
            ctx.beginPath();
            ctx.arc(gp.x, gy + gh * 0.48, badgeR, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0F172A';
            ctx.font = `900 ${Math.max(13, Math.round(30 * gp.scale))}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(opt.letter, gp.x, gy + gh * 0.48);
          });
        }
      }

      // 4. Draw Player Runner / Hoverboard Skater
      const pPos = project(st.laneFloat, 0);
      const laneTilt = (st.targetLane - st.laneFloat) * 0.28;
      const isRolling = st.rollTimer > 0;
      const isFlashing = st.invulnTimer > 0 && Math.floor(st.elapsed * 16) % 2 === 0;
      const stride = Math.sin(st.elapsed * 16);

      // Ground shadow
      const shadowScale = Math.max(0.42, 1 - st.jumpY * 0.55);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.beginPath();
      ctx.ellipse(pPos.x, pPos.y + 4, 30 * shadowScale, 10 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      if (!isFlashing) {
        const py = pPos.y - st.jumpY * 115;
        ctx.save();
        ctx.translate(pPos.x, py);
        ctx.rotate(laneTilt);

        // Active Hoverboard underneath feet!
        if (st.shieldActive) {
          ctx.fillStyle = '#06B6D4';
          ctx.beginPath();
          ctx.roundRect(-34, -10, 68, 12, 6);
          ctx.fill();
          ctx.strokeStyle = '#A5F3FC';
          ctx.lineWidth = 2;
          ctx.stroke();
          // Cyan thruster glow
          ctx.fillStyle = 'rgba(34, 211, 238, 0.55)';
          ctx.beginPath();
          ctx.ellipse(0, 6, 26, 6, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        if (isRolling) {
          // Compact skate-roll silhouette
          ctx.fillStyle = '#3B82F6';
          ctx.beginPath();
          ctx.arc(0, -24, 22, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FACC15';
          ctx.beginPath();
          ctx.arc(4, -30, 12, Math.PI, 0);
          ctx.fill();
        } else {
          // Animated Running Legs
          ctx.strokeStyle = '#1E3A8A';
          ctx.lineWidth = 10;
          ctx.lineCap = 'round';
          // Left leg
          ctx.beginPath();
          ctx.moveTo(-8, -32);
          ctx.lineTo(-10 + stride * 9, -6);
          ctx.stroke();
          // Right leg
          ctx.beginPath();
          ctx.moveTo(8, -32);
          ctx.lineTo(10 - stride * 9, -6);
          ctx.stroke();

          // Sneakers
          ctx.fillStyle = '#F97316';
          ctx.beginPath();
          ctx.roundRect(-17 + stride * 9, -9, 15, 8, 4);
          ctx.roundRect(2 - stride * 9, -9, 15, 8, 4);
          ctx.fill();

          // Jacket / Hoodie Torso
          ctx.fillStyle = '#2563EB';
          ctx.beginPath();
          ctx.roundRect(-18, -72, 36, 42, 10);
          ctx.fill();

          // Backpack
          ctx.fillStyle = '#F59E0B';
          ctx.beginPath();
          ctx.roundRect(-14, -66, 28, 28, 7);
          ctx.fill();

          // Swinging Arms
          ctx.strokeStyle = '#60A5FA';
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(-19, -62);
          ctx.lineTo(-26, -38 - stride * 10);
          ctx.moveTo(19, -62);
          ctx.lineTo(26, -38 + stride * 10);
          ctx.stroke();

          // Head & Street Cap
          ctx.fillStyle = '#FDE68A';
          ctx.beginPath();
          ctx.arc(0, -86, 15, 0, Math.PI * 2);
          ctx.fill();

          // Red Baseball Cap
          ctx.fillStyle = '#EF4444';
          ctx.beginPath();
          ctx.arc(0, -90, 15, Math.PI, 0);
          ctx.fill();
          ctx.fillRect(-16, -91, 32, 5);
        }

        ctx.restore();
      }

      // 5. Particles
      for (const pt of st.particles) {
        const alpha = Math.max(0, pt.life / pt.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 6. Floating Score / Feedback Popups
      for (const b of st.banners) {
        const alpha = Math.min(1, (b.life / b.maxLife) * 1.4);
        ctx.globalAlpha = alpha;
        ctx.textAlign = 'center';
        ctx.font = '900 22px sans-serif';
        ctx.fillStyle = '#0F172A';
        ctx.fillText(b.text, b.x + 2, b.y + 2);
        ctx.fillStyle = b.color;
        ctx.fillText(b.text, b.x, b.y);
        if (b.subtext) {
          ctx.font = '700 13px sans-serif';
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(b.subtext, b.x, b.y + 20);
        }
      }
      ctx.globalAlpha = 1;

      ctx.restore();
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
      lastTimestamp = now;

      // Resize canvas cleanly to crisp logical dimensions
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(320, Math.round(rect.width));
      const targetH = Math.max(340, Math.round(rect.height));

      if (canvas.width !== targetW * dpr || canvas.height !== targetH * dpr) {
        canvas.width = targetW * dpr;
        canvas.height = targetH * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (gameState === 'PLAYING') {
        stepSimulation(dt, targetW, targetH);
      }
      drawScene(targetW, targetH);

      rafRef.current = requestAnimationFrame(renderFrame);
    };

    rafRef.current = requestAnimationFrame(renderFrame);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [gameState, loadWordAtCursor, onScoreSuccess, onRecordError]);

  const handleToggleMusic = () => {
    const next = !musicMuted;
    setMusicMuted(next);
    subwayAudio.setMusicMuted(next);
  };

  const handleToggleSfx = () => {
    const next = !sfxMuted;
    setSfxMuted(next);
    subwayAudio.setSfxMuted(next);
  };

  const handleToggleAccent = () => {
    const next: EnglishAccent = activeAccent === 'US' ? 'UK' : 'US';
    setActiveAccentState(next);
    setGlobalAccent(next);
  };

  // Touch Swipe handlers on Canvas
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) < 22 && Math.abs(dy) < 22) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) moveLeft();
      else moveRight();
    } else {
      if (dy < 0) triggerJump();
      else triggerRoll();
    }
  };

  // Render target word tiles strip for active HUD
  const renderWordTargetHeader = () => {
    if (!activeWordInfo) return null;
    const { task, roundMode, cleanLetters, collectedCount, maskedWord } = activeWordInfo;

    if (roundMode === 'missing-letter') {
      return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/95 text-white px-4 py-3 rounded-2xl border border-slate-700 shadow-md">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-black text-[11px] uppercase tracking-wider">
              Missing Letter Gate
            </span>
            <div className="flex items-center gap-1.5 font-mono text-2xl sm:text-3xl font-black tracking-widest">
              {maskedWord.split('').map((ch, idx) => (
                <span
                  key={idx}
                  className={
                    ch === '_'
                      ? 'inline-flex items-center justify-center w-9 h-10 rounded-xl bg-amber-400 text-slate-950 shadow-inner'
                      : ch === ' '
                      ? 'w-3'
                      : 'text-white'
                  }
                >
                  {ch === '_' ? '?' : ch}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-300 font-medium max-w-xs truncate">
              {task.meaning || task.hint}
            </span>
            <button
              onClick={() => speakCurrentWord(task.word)}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Hear Word</span>
            </button>
          </div>
        </div>
      );
    }

    // Word Tiles Mode: render word characters cleanly preserving spaces
    let letterSeqIndex = 0;
    return (
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/95 text-white px-4 py-3 rounded-2xl border border-slate-700 shadow-md">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 font-black text-[11px] uppercase tracking-wider">
            Collect Tiles
          </span>
          <div className="flex flex-wrap items-center gap-1">
            {task.word.toUpperCase().split('').map((ch, idx) => {
              if (!/[A-Z]/.test(ch)) {
                return ch === ' ' ? <span key={idx} className="w-2.5" /> : null;
              }
              const mySeq = letterSeqIndex++;
              const isCollected = mySeq < collectedCount;
              const isNext = mySeq === collectedCount;
              return (
                <span
                  key={idx}
                  className={`inline-flex items-center justify-center w-8 h-9 rounded-lg font-mono text-base font-black transition-all ${
                    isCollected
                      ? 'bg-emerald-500 text-slate-950 shadow-sm scale-105'
                      : isNext
                      ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-200'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {isCollected ? ch : isNext ? cleanLetters[mySeq] : '_'}
                </span>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="text-slate-300 font-medium max-w-xs truncate">
            {task.meaning || task.hint}
          </span>
          <button
            onClick={() => speakCurrentWord(task.word)}
            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Hear ({activeAccent})</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Compact Game Top Setup & Audio Controls */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display tracking-tight">
              Subway Word Dash
            </h2>
            <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-lg">
              Best {bestScore.toLocaleString()}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Dodge trains, jump barriers, and sprint into Word Tiles or Missing Letter gates across {filteredTasks.length} theme words.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Theme Picker */}
          <select
            value={selectedTheme}
            onChange={(e) => setSelectedTheme(e.target.value as 'All' | WordTheme)}
            disabled={gameState === 'PLAYING'}
            className="bg-slate-100 text-slate-800 text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 focus:outline-none disabled:opacity-60"
          >
            {THEME_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Mode Selector */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200">
            {[
              { id: 'word-tiles', label: 'Word Tiles' },
              { id: 'missing-letter', label: 'Missing Letter' },
              { id: 'mixed', label: 'Arcade Mix' },
            ].map((m) => (
              <button
                key={m.id}
                disabled={gameState === 'PLAYING'}
                onClick={() => setSelectedMode(m.id as GameMode)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all disabled:opacity-60 ${
                  selectedMode === m.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Accent & Audio Toggles */}
          <button
            onClick={handleToggleAccent}
            className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 flex items-center gap-1.5"
            title="Switch US / UK pronunciation"
          >
            <Globe2 className="w-3.5 h-3.5 text-blue-600" />
            <span>{activeAccent}</span>
          </button>

          <button
            onClick={handleToggleMusic}
            className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors ${
              musicMuted
                ? 'bg-slate-100 text-slate-400 border-slate-200'
                : 'bg-indigo-50 text-indigo-700 border-indigo-200'
            }`}
            title="Toggle Subway Backsound Music"
          >
            <Music className="w-3.5 h-3.5" />
            <span>{musicMuted ? 'Music Off' : 'Music On'}</span>
          </button>

          <button
            onClick={handleToggleSfx}
            className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors ${
              sfxMuted
                ? 'bg-slate-100 text-slate-400 border-slate-200'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}
            title="Toggle Game Sound Effects"
          >
            {sfxMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{sfxMuted ? 'SFX Off' : 'SFX On'}</span>
          </button>
        </div>
      </div>

      {/* Live Target Word / Missing Letter Header (Active during run) */}
      {gameState !== 'TITLE_MENU' && renderWordTargetHeader()}

      {/* Main 3D Subway Runner Arena */}
      <div className="relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-xl">
        {/* Top In-Canvas HUD Bar */}
        {gameState !== 'TITLE_MENU' && (
          <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
              <div className="px-3 py-1.5 rounded-xl bg-slate-900/85 backdrop-blur-sm border border-slate-700 text-white text-xs font-mono tabular-nums font-bold flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span>{hud.score.toLocaleString()}</span>
              </div>

              <div className="px-3 py-1.5 rounded-xl bg-slate-900/85 backdrop-blur-sm border border-slate-700 text-amber-300 text-xs font-mono tabular-nums font-bold flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span>{hud.coins}</span>
              </div>

              <div className="px-3 py-1.5 rounded-xl bg-slate-900/85 backdrop-blur-sm border border-slate-700 text-emerald-300 text-xs font-mono tabular-nums font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>{hud.wordsCompleted} Words</span>
              </div>

              {hud.combo > 1 && (
                <div className="px-2.5 py-1.5 rounded-xl bg-orange-500/90 text-white text-xs font-mono tabular-nums font-black flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" />
                  <span>{hud.combo}x</span>
                </div>
              )}

              {hud.shieldActive && (
                <div className="px-2.5 py-1.5 rounded-xl bg-cyan-500/90 text-slate-950 text-xs font-extrabold flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Board</span>
                </div>
              )}

              {hud.magnetTimer > 0 && (
                <div className="px-2.5 py-1.5 rounded-xl bg-pink-500/90 text-white text-xs font-mono tabular-nums font-extrabold flex items-center gap-1">
                  <Magnet className="w-3.5 h-3.5" />
                  <span>{hud.magnetTimer}s</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 pointer-events-auto">
              {/* Hearts */}
              <div className="px-2.5 py-1.5 rounded-xl bg-slate-900/85 backdrop-blur-sm border border-slate-700 flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <Heart
                    key={i}
                    className={`w-4 h-4 transition-all ${
                      i < hud.hearts
                        ? 'fill-rose-500 text-rose-500'
                        : 'text-slate-600'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={togglePause}
                className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white border border-slate-700 text-xs font-bold flex items-center gap-1"
              >
                {gameState === 'PAUSED' ? (
                  <>
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* 60fps Game Viewport Canvas */}
        <canvas
          ref={canvasRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="w-full h-[430px] sm:h-[490px] block select-none touch-none cursor-pointer"
        />

        {/* TITLE MENU OVERLAY */}
        {gameState === 'TITLE_MENU' && (
          <div className="absolute inset-0 z-30 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="max-w-lg w-full bg-slate-900/95 border border-slate-700 rounded-3xl p-6 sm:p-7 text-center text-white shadow-2xl space-y-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest flex-wrap justify-center">
                  <Zap className="w-4 h-4" />
                  <span>{selectedTheme} · {filteredTasks.length} Words Ready</span>
                </div>
                {(ageGroup || primaryFocus) && (
                  <div className="text-xs font-semibold text-emerald-300">
                    {ageGroup ? formatAgeGroupLabel(ageGroup) : ''}
                    {ageGroup && primaryFocus ? ' · ' : ''}
                    {primaryFocus || ''}
                    {isEarlyTier ? ' · Gentle 0.85x Pace' : ''}
                  </div>
                )}
                <h3 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
                  Ready to Surf the Rails?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {selectedMode === 'word-tiles'
                    ? 'Collect glowing letter tiles in exact spelling order while dodging subway trains and barriers.'
                    : selectedMode === 'missing-letter'
                    ? 'Sprint down the tracks and steer through the Missing Letter archway matching each vocabulary clue.'
                    : 'Alternate between Word Tiles Rush and Missing Letter Gates while collecting coins and power-ups.'}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 text-left text-[11px] bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
                <div>
                  <strong className="text-amber-300 block">← / → or A / D</strong>
                  <span className="text-slate-300">Switch 3 lanes</span>
                </div>
                <div>
                  <strong className="text-emerald-300 block">↑ / Space</strong>
                  <span className="text-slate-300">Jump barriers</span>
                </div>
                <div>
                  <strong className="text-cyan-300 block">↓ or S</strong>
                  <span className="text-slate-300">Slide under signs</span>
                </div>
              </div>

              <button
                onClick={startNewGame}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-base shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5 fill-slate-950" />
                <span>Start Subway Dash!</span>
              </button>
            </div>
          </div>
        )}

        {/* PAUSED OVERLAY */}
        {gameState === 'PAUSED' && (
          <div className="absolute inset-0 z-30 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="max-w-sm w-full bg-slate-900 border border-slate-700 rounded-3xl p-6 text-center text-white space-y-4 shadow-2xl">
              <h3 className="text-2xl font-extrabold font-display">Run Paused</h3>
              <p className="text-xs text-slate-400">
                Current word:{' '}
                <strong className="text-white">
                  {activeWordInfo?.task.word.toUpperCase()}
                </strong>
              </p>
              <div className="flex flex-col gap-2.5">
                <button
                  onClick={togglePause}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-sm"
                >
                  Resume Sprint
                </button>
                <button
                  onClick={startNewGame}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold text-xs text-slate-200"
                >
                  Restart Run
                </button>
              </div>
            </div>
          </div>
        )}

        {/* GAME OVER SUMMARY OVERLAY */}
        {gameState === 'GAME_OVER' && (
          <div className="absolute inset-0 z-30 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-slate-900 border border-slate-700 rounded-3xl p-6 text-center text-white space-y-5 shadow-2xl">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                  Run Complete
                </span>
                <h3 className="text-2xl font-extrabold font-display mt-1">
                  Awesome Subway Sprint!
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="bg-slate-800/90 p-3 rounded-2xl border border-slate-700">
                  <span className="text-[11px] text-slate-400 block">Final Score</span>
                  <strong className="text-xl font-mono tabular-nums text-amber-400">
                    {hud.score.toLocaleString()}
                  </strong>
                </div>
                <div className="bg-slate-800/90 p-3 rounded-2xl border border-slate-700">
                  <span className="text-[11px] text-slate-400 block">Words Mastered</span>
                  <strong className="text-xl font-mono tabular-nums text-emerald-400">
                    {hud.wordsCompleted}
                  </strong>
                </div>
                <div className="bg-slate-800/90 p-3 rounded-2xl border border-slate-700">
                  <span className="text-[11px] text-slate-400 block">Coins Collected</span>
                  <strong className="text-lg font-mono tabular-nums text-yellow-300">
                    {hud.coins}
                  </strong>
                </div>
                <div className="bg-slate-800/90 p-3 rounded-2xl border border-slate-700">
                  <span className="text-[11px] text-slate-400 block">Best Score</span>
                  <strong className="text-lg font-mono tabular-nums text-cyan-300">
                    {bestScore.toLocaleString()}
                  </strong>
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  onClick={startNewGame}
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
                <button
                  onClick={() => setGameState('TITLE_MENU')}
                  className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                >
                  Change Theme
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Responsive Touch / Mouse Arcade Controls Bar */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={moveLeft}
            disabled={gameState !== 'PLAYING'}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Left</span>
          </button>
          <button
            onClick={triggerJump}
            disabled={gameState !== 'PLAYING'}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 transition-all"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Jump</span>
          </button>
          <button
            onClick={triggerRoll}
            disabled={gameState !== 'PLAYING'}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 transition-all"
          >
            <ArrowDown className="w-4 h-4" />
            <span>Slide</span>
          </button>
          <button
            onClick={moveRight}
            disabled={gameState !== 'PLAYING'}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 transition-all"
          >
            <span>Right</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Speed <strong className="font-mono tabular-nums text-slate-800">{hud.speedMultiplier}x</strong>
          <span className="mx-2 text-slate-300">·</span>
          <span>Swipe canvas or use Arrow / WASD keys · Press H to hear word</span>
        </div>
      </div>
    </div>
  );
};
