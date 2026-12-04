import { EnglishAccent } from '../types';

// Web Audio API Synthesizer & Speech Engine with Educational Encouragement Voices

export function playSound(type: 'success' | 'hint' | 'click' | 'correct' | 'wrong' | 'pop') {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'success' || type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.18); // C6
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'hint') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.2);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'pop') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(700, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.05);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    }
  } catch (err) {
    // Non-blocking in restricted audio contexts
  }
}

export type AudioEngineMode = 'auto' | 'api' | 'browser';
export type WordAudioEngineMode = 'hybrid' | 'speech' | 'api';

// Global active accent preference ('US' | 'UK') & audio engine mode
let currentGlobalAccent: EnglishAccent = 'US';
let currentAudioEngineMode: AudioEngineMode = 'auto';
// Word Bank & Spelling Lab default to 'hybrid' (Studio Human Voice + persistent IndexedDB cache + natural SpeechSynthesis fallback)
let currentWordAudioEngineMode: WordAudioEngineMode = 'hybrid';

export function setGlobalAccent(accent: EnglishAccent) {
  currentGlobalAccent = accent;
}

export function getGlobalAccent(): EnglishAccent {
  return currentGlobalAccent;
}

export function setAudioEngineMode(mode: AudioEngineMode) {
  currentAudioEngineMode = mode;
}

export function getAudioEngineMode(): AudioEngineMode {
  return currentAudioEngineMode;
}

export function setWordAudioEngineMode(mode: WordAudioEngineMode) {
  currentWordAudioEngineMode = mode;
}

export function getWordAudioEngineMode(): WordAudioEngineMode {
  return currentWordAudioEngineMode;
}

// Preferred user-selected SpeechSynthesis voice per accent (optional override)
const preferredVoiceNames: { US: string | null; UK: string | null } = {
  US: null,
  UK: null,
};

export function setPreferredVoiceName(accent: EnglishAccent, voiceName: string | null) {
  preferredVoiceNames[accent] = voiceName;
  voiceCache[accent] = null;
}

export function getPreferredVoiceName(accent: EnglishAccent): string | null {
  return preferredVoiceNames[accent];
}

// Cached voices per accent
const voiceCache: { US: SpeechSynthesisVoice | null; UK: SpeechSynthesisVoice | null } = {
  US: null,
  UK: null,
};

// Novelty, concatenative, or legacy robotic voice names to avoid when selecting human-like SpeechSynthesis voices
const ROBOTIC_VOICE_KEYWORDS = [
  'espeak',
  'mbrola',
  'festival',
  'speech dispatcher',
  'pico',
  'svox',
  'flite',
  'robot',
  'albert',
  'bad news',
  'bahh',
  'bells',
  'boing',
  'bubbles',
  'cellos',
  'deranged',
  'fred',
  'good news',
  'hysterical',
  'pipe organ',
  'organ',
  'trinoids',
  'whisper',
  'zarvox',
  'junior',
  'kathy',
  'ralph',
  'compact',
  'eloquence',
  'novelty',
  'jester',
  'wobble',
  'superstar',
  'rocko',
  'reed',
  'shelley',
  'sandy',
  'grandpa',
  'grandma',
  'eddy',
  'flo'
];

// Legacy desktop SAPI5 voices that sound metallic/robotic unless backed by Online/Natural neural synthesis
const LEGACY_SAPI_KEYWORDS = [
  'microsoft david',
  'microsoft mark',
  'microsoft zira',
  'microsoft hazel',
  'microsoft george',
  'microsoft susan',
  'microsoft linda',
  'microsoft richard',
  'microsoft heera',
  'microsoft ravi',
  'microsoft sean',
  'microsoft james',
  'microsoft catherine',
  'chrome os us',
  'chrome os uk',
  'android speech'
];

const HUMAN_US_VOICES = [
  'aria online',
  'jenny online',
  'ava online',
  'andrew online',
  'emma online',
  'guy online',
  'steffan online',
  'google us english',
  'aria',
  'jenny',
  'ava',
  'samantha',
  'allison',
  'andrew',
  'steffan',
  'davis',
  'nicky',
  'evan',
  'zoe',
  'joanna',
  'matthew',
  'salli',
  'kendra',
  'kimberly',
  'ivy',
  'joey',
  'justin'
];

const HUMAN_UK_VOICES = [
  'sonia online',
  'libby online',
  'ryan online',
  'maisie online',
  'google uk english female',
  'google uk english male',
  'google uk english',
  'sonia',
  'libby',
  'ryan',
  'maisie',
  'daniel',
  'serena',
  'kate',
  'oliver',
  'arthur',
  'martha',
  'amy',
  'brian',
  'fiona'
];

export function isVoiceNeuralHuman(voice: SpeechSynthesisVoice): boolean {
  const n = voice.name.toLowerCase();
  return (
    n.includes('natural') ||
    n.includes('neural') ||
    n.includes('online') ||
    n.includes('google') ||
    n.includes('enhanced') ||
    n.includes('premium') ||
    n.includes('siri') ||
    n.includes('wavenet') ||
    n.includes('studio') ||
    !voice.localService
  );
}

export function isRoboticVoice(voice: SpeechSynthesisVoice): boolean {
  const nameLower = voice.name.toLowerCase();
  if (ROBOTIC_VOICE_KEYWORDS.some((bad) => nameLower.includes(bad))) {
    return true;
  }
  const hasNeuralTag =
    nameLower.includes('natural') ||
    nameLower.includes('neural') ||
    nameLower.includes('online');
  if (!hasNeuralTag && LEGACY_SAPI_KEYWORDS.some((legacy) => nameLower.includes(legacy))) {
    return true;
  }
  return false;
}

export function scoreHumanVoice(voice: SpeechSynthesisVoice, accent: EnglishAccent): number {
  const nameLower = voice.name.toLowerCase();
  const langLower = voice.lang.toLowerCase().replace('_', '-');

  if (!langLower.startsWith('en')) return -1000;

  if (ROBOTIC_VOICE_KEYWORDS.some((bad) => nameLower.includes(bad))) {
    return -800;
  }

  const hasNeuralTag =
    nameLower.includes('natural') ||
    nameLower.includes('neural') ||
    nameLower.includes('online');

  if (!hasNeuralTag && LEGACY_SAPI_KEYWORDS.some((legacy) => nameLower.includes(legacy))) {
    return -400;
  }

  let score = 0;

  // Regional accent match
  if (accent === 'UK') {
    if (langLower === 'en-gb') score += 90;
    else if (langLower.startsWith('en-gb')) score += 80;
    else if (langLower === 'en-au' || langLower === 'en-ie') score += 20;
    else score -= 35;
  } else {
    if (langLower === 'en-us') score += 90;
    else if (langLower.startsWith('en-us')) score += 80;
    else if (langLower === 'en-ca') score += 25;
    else score -= 35;
  }

  // Neural / Natural / Cloud / Enhanced human voice markers (heavily favored over local robotic voices)
  if (nameLower.includes('natural') || nameLower.includes('neural') || nameLower.includes('online')) {
    score += 260;
  }
  if (nameLower.includes('wavenet') || nameLower.includes('studio') || nameLower.includes('multilingual')) {
    score += 220;
  }
  if (nameLower.includes('google')) {
    score += 210;
  }
  if (nameLower.includes('enhanced') || nameLower.includes('premium') || nameLower.includes('siri')) {
    score += 190;
  }

  // Known natural-sounding human voices
  const preferredList = accent === 'UK' ? HUMAN_UK_VOICES : HUMAN_US_VOICES;
  preferredList.forEach((candidate, idx) => {
    if (nameLower.includes(candidate)) {
      score += 100 - Math.min(idx * 2, 40);
    }
  });

  // Cloud / network voices sound far more natural than local concatenative voices
  if (!voice.localService) {
    score += 75;
  }

  return score;
}

export function getAvailableHumanVoices(accent?: EnglishAccent): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return [];

  const targetAccent = accent || currentGlobalAccent;
  const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const nonRobotic = englishVoices.filter((v) => !isRoboticVoice(v));
  const pool = nonRobotic.length > 0 ? nonRobotic : englishVoices;

  return [...pool].sort((a, b) => scoreHumanVoice(b, targetAccent) - scoreHumanVoice(a, targetAccent));
}

export function hasNeuralBrowserVoice(accent?: EnglishAccent): boolean {
  const chosen = findVoiceForAccent(accent || currentGlobalAccent);
  return Boolean(chosen && isVoiceNeuralHuman(chosen) && !isRoboticVoice(chosen));
}

// Robust human voice finder targeting US (American) and UK (British) accents
export function findVoiceForAccent(accent: EnglishAccent): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const preferredName = preferredVoiceNames[accent];
  if (preferredName) {
    const manual = voices.find((v) => v.name === preferredName);
    if (manual) return manual;
  }

  if (voiceCache[accent] && voices.some((v) => v.name === voiceCache[accent]?.name)) {
    return voiceCache[accent];
  }

  const ranked = voices
    .filter((v) => v.lang.toLowerCase().startsWith('en'))
    .map((v) => ({ voice: v, score: scoreHumanVoice(v, accent) }))
    .sort((a, b) => b.score - a.score);

  if (ranked.length > 0) {
    // Prefer any non-robotic English voice before ever settling on a legacy voice
    const bestClean = ranked.find((r) => !isRoboticVoice(r.voice)) || ranked[0];
    voiceCache[accent] = bestClean.voice;
    return bestClean.voice;
  }

  const nonRoboticFallback = voices.find((v) => !isRoboticVoice(v));
  return nonRoboticFallback || voices[0] || null;
}

export function getActiveHumanVoiceName(accent?: EnglishAccent): string {
  const chosen = findVoiceForAccent(accent || currentGlobalAccent);
  if (!chosen) return 'Default System Voice';
  const qualityTag = isVoiceNeuralHuman(chosen) && !isRoboticVoice(chosen) ? 'Natural' : 'System';
  return `${chosen.name} [${qualityTag}]`;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    voiceCache.US = null;
    voiceCache.UK = null;
    voiceCache.US = findVoiceForAccent('US');
    voiceCache.UK = findVoiceForAccent('UK');
  };
}

let activeUtterance: SpeechSynthesisUtterance | null = null;
let speechSafetyTimer: ReturnType<typeof setTimeout> | null = null;
let sequenceCancelRequested = false;
let activePlaybackSessionId = 0;

function clearSpeechSafetyTimer() {
  if (speechSafetyTimer !== null) {
    clearTimeout(speechSafetyTimer);
    speechSafetyTimer = null;
  }
}

// Format text for natural human cadence and falling declarative intonation (never flat clipped tokens)
function formatNaturalSpeechText(raw: string): string {
  const clean = raw.replace(/[*_#`]/g, '').trim();
  if (!clean) return '';
  // Single word without punctuation gets capitalized + period for natural human stress & release
  if (!clean.includes(' ') && !/[.!?]$/.test(clean)) {
    return `${clean.charAt(0).toUpperCase() + clean.slice(1)}.`;
  }
  return clean;
}

// Browser native Text-to-Speech (TTS) with neural human voice ranking and natural prosody
export function speakText(
  text: string,
  rate: number = 0.98,
  pitch: number = 1.0,
  onEnd?: () => void,
  accent?: EnglishAccent,
  onVoiceUsed?: (voiceName: string) => void,
  onBoundary?: (charIndex: number, charLength: number) => void,
  expectedSessionId?: number
): SpeechSynthesisUtterance | null {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    clearSpeechSafetyTimer();
    const synth = window.speechSynthesis;
    if (synth.paused) {
      synth.resume();
    }

    const wasBusy = synth.speaking || synth.pending;
    if (wasBusy) {
      synth.cancel();
    }

    const formatted = formatNaturalSpeechText(text);
    if (!formatted) {
      onEnd?.();
      return null;
    }

    const sessionAtCall = expectedSessionId ?? activePlaybackSessionId;
    const chosenAccent = accent || currentGlobalAccent;
    const utterance = new SpeechSynthesisUtterance(formatted);
    utterance.rate = Math.max(0.65, Math.min(1.5, rate));
    utterance.pitch = pitch;
    utterance.volume = 1.0;
    utterance.lang = chosenAccent === 'UK' ? 'en-GB' : 'en-US';

    const assignBestVoice = () => {
      const matchedVoice = findVoiceForAccent(chosenAccent);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
        utterance.lang = matchedVoice.lang || utterance.lang;
        // Preserve natural timbre on cloud/neural voices; give local voices subtle conversational warmth
        if (pitch === 1.0 && !isVoiceNeuralHuman(matchedVoice)) {
          utterance.pitch = 1.02;
        }
        onVoiceUsed?.(matchedVoice.name);
      } else {
        onVoiceUsed?.(chosenAccent === 'UK' ? 'British English' : 'American English');
      }
    };

    assignBestVoice();

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearSpeechSafetyTimer();
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      if (sessionAtCall !== activePlaybackSessionId) return;
      onEnd?.();
    };

    utterance.onend = finish;
    utterance.onerror = finish;
    if (onBoundary) {
      utterance.onboundary = (event) => {
        if (sessionAtCall !== activePlaybackSessionId) return;
        if (typeof event.charIndex === 'number') {
          onBoundary(event.charIndex, event.charLength || 0);
        }
      };
    }
    activeUtterance = utterance;

    // Guarantee UI playing states recover even if a browser omits onend
    const maxDurationMs = Math.max(4000, Math.round((formatted.length * 170) / Math.max(0.5, rate)));
    speechSafetyTimer = setTimeout(finish, maxDurationMs);

    const startSpeaking = () => {
      if (sessionAtCall !== activePlaybackSessionId) {
        clearSpeechSafetyTimer();
        if (activeUtterance === utterance) activeUtterance = null;
        return;
      }
      // Re-resolve voice in case browser populated voices asynchronously right after load
      if (!utterance.voice) {
        voiceCache[chosenAccent] = null;
        assignBestVoice();
      }
      try {
        if (synth.paused) synth.resume();
        synth.speak(utterance);
      } catch (e) {
        console.warn('SpeechSynthesis error:', e);
        finish();
      }
    };

    // Short settle delay only when cancelling an in-flight utterance so Chrome never swallows speech
    setTimeout(startSpeaking, wasBusy ? 55 : 15);

    return utterance;
  }

  onEnd?.();
  return null;
}

// Pronounce a single word directly via natural-tuned SpeechSynthesis API
export function speakWordWithSpeechSynthesis(
  word: string,
  accent: EnglishAccent = 'US',
  slow: boolean = false,
  onEnd?: () => void,
  onVoiceUsed?: (voiceName: string) => void
) {
  const clean = word.replace(/[.,!?;:]/g, '').trim();
  if (!clean) {
    onEnd?.();
    return;
  }
  stopSpeech();
  // Natural rates (0.98 normal, 0.80 slow) avoid metallic formant warping
  speakText(clean, slow ? 0.80 : 0.98, 1.0, onEnd, accent, onVoiceUsed);
}

// Pronounce a full example sentence directly via natural-tuned SpeechSynthesis API
export function speakSentenceWithSpeechSynthesis(
  sentence: string,
  accent: EnglishAccent = 'US',
  onEnd?: () => void,
  onVoiceUsed?: (voiceName: string) => void
) {
  const clean = sentence.replace(/[*_#`]/g, '').trim();
  if (!clean) {
    onEnd?.();
    return;
  }
  stopSpeech();
  speakText(clean, 0.97, 1.0, onEnd, accent, onVoiceUsed);
}

// Sequentially pronounce a list of words across any theme (plays Studio Human WAV via cache or API, else natural SpeechSynthesis)
export function speakWordSequenceWithSpeechSynthesis(
  items: { key: string; word: string }[],
  accent: EnglishAccent = 'US',
  onItemStart?: (key: string, word: string, index: number) => void,
  onComplete?: () => void,
  onVoiceUsed?: (voiceName: string) => void
) {
  stopSpeech();
  sequenceCancelRequested = false;
  const sessionId = activePlaybackSessionId;
  if (!items || items.length === 0) {
    onComplete?.();
    return;
  }

  const speakAt = async (idx: number) => {
    if (sequenceCancelRequested || sessionId !== activePlaybackSessionId || idx >= items.length) {
      if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
        onComplete?.();
      }
      return;
    }
    const current = items[idx];
    const clean = current.word.replace(/[.,!?;:]/g, '').trim();
    if (!clean) {
      void speakAt(idx + 1);
      return;
    }

    onItemStart?.(current.key, clean, idx);

    // Use unified Studio Human Voice (cache + API synthesis) unless browser-only mode is explicitly selected
    if (currentWordAudioEngineMode !== 'speech' && currentAudioEngineMode !== 'browser') {
      const studio = await fetchOrGetStudioAudioUrl(clean, { accent });
      if (sequenceCancelRequested || sessionId !== activePlaybackSessionId) return;
      if (studio) {
        onVoiceUsed?.(
          studio.source === 'cache' ? 'Studio Human Voice (Cached)' : 'Studio Human Voice (Live)'
        );
        try {
          const audio = new Audio(studio.audioUrl);
          currentPlayingAudio = audio;
          audio.onended = () => {
            if (currentPlayingAudio === audio) currentPlayingAudio = null;
            if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
              setTimeout(() => {
                if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
                  void speakAt(idx + 1);
                }
              }, 240);
            }
          };
          audio.onerror = () => {
            if (currentPlayingAudio === audio) currentPlayingAudio = null;
            if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
              void speakAt(idx + 1);
            }
          };
          await audio.play();
          return;
        } catch {
          // Fall through cleanly to SpeechSynthesis below
        }
      }
    }

    if (sequenceCancelRequested || sessionId !== activePlaybackSessionId) return;

    speakText(
      clean,
      0.98,
      1.0,
      () => {
        if (sequenceCancelRequested || sessionId !== activePlaybackSessionId) return;
        setTimeout(() => {
          if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
            void speakAt(idx + 1);
          }
        }, 280);
      },
      accent,
      onVoiceUsed,
      undefined,
      sessionId
    );
  };

  void speakAt(0);
}

// Speak single word clearly with specific accent (US vs UK)
// Default 'hybrid' mode uses Studio Human Voice (Gemini TTS + persistent IndexedDB cache) and falls back seamlessly to natural SpeechSynthesis.
export function speakWordWithAccent(
  word: string,
  accent: EnglishAccent = 'US',
  slow: boolean = false,
  onEnd?: () => void,
  onEngine?: (engine: 'api' | 'cache' | 'browser') => void,
  onVoiceUsed?: (voiceName: string) => void
) {
  const clean = word.replace(/[.,!?;:]/g, '').trim();
  if (!clean) {
    onEnd?.();
    return;
  }
  if (currentWordAudioEngineMode === 'speech') {
    onEngine?.('browser');
    speakWordWithSpeechSynthesis(clean, accent, slow, onEnd, onVoiceUsed);
    return;
  }
  void playHumanAudio(clean, {
    accent,
    slow,
    rate: slow ? 0.80 : 0.98,
    onEnd,
    onEngine,
    onVoiceUsed,
  });
}

// Speak full example sentence clearly with specific accent (US vs UK)
export function speakSentenceWithAccent(
  sentence: string,
  accent: EnglishAccent = 'US',
  onEnd?: () => void,
  onEngine?: (engine: 'api' | 'cache' | 'browser') => void,
  onVoiceUsed?: (voiceName: string) => void
) {
  const clean = sentence.replace(/[*_#`]/g, '').trim();
  if (!clean) {
    onEnd?.();
    return;
  }
  if (currentWordAudioEngineMode === 'speech') {
    onEngine?.('browser');
    speakSentenceWithSpeechSynthesis(clean, accent, onEnd, onVoiceUsed);
    return;
  }
  void playHumanAudio(clean, {
    accent,
    rate: 0.97,
    onEnd,
    onEngine,
    onVoiceUsed,
  });
}

// Speak a natural multi-turn human dialogue (2 distinct voices via Studio TTS or contrasting natural SpeechSynthesis voices)
export async function speakDialogueWithHumanVoice(
  lines: { speaker: string; text: string }[],
  accent: EnglishAccent = 'US',
  onLineStart?: (index: number, speaker: string) => void,
  onEnd?: () => void,
  onEngine?: (engine: 'api' | 'cache' | 'browser') => void,
  onVoiceUsed?: (voiceName: string) => void
): Promise<void> {
  const validLines = (lines || []).filter((l) => l && l.text.trim().length > 0);
  if (validLines.length === 0) {
    onEnd?.();
    return;
  }

  stopSpeech();
  sequenceCancelRequested = false;

  const cacheKey = `dlg_${accent}_${validLines.map((l) => `${l.speaker}:${l.text.trim().toLowerCase()}`).join('|')}`;

  // Helper: natural dual-voice SpeechSynthesis sequential dialogue fallback
  const playWithSpeechSynthesisDialogue = () => {
    onEngine?.('browser');
    const available = getAvailableHumanVoices(accent);
    const primaryVoice = findVoiceForAccent(accent) || available[0] || null;
    const secondaryVoice =
      available.find(
        (v) =>
          v.name !== primaryVoice?.name &&
          v.lang.toLowerCase().startsWith(accent === 'UK' ? 'en-gb' : 'en-us')
      ) ||
      available.find((v) => v.name !== primaryVoice?.name) ||
      primaryVoice;

    const firstSpeaker = validLines[0].speaker;

    const speakTurn = (idx: number) => {
      if (sequenceCancelRequested || idx >= validLines.length) {
        onEnd?.();
        return;
      }
      const turn = validLines[idx];
      const isFirstSpeaker = turn.speaker === firstSpeaker;
      onLineStart?.(idx, turn.speaker);

      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        onEnd?.();
        return;
      }

      const synth = window.speechSynthesis;
      if (synth.paused) synth.resume();

      const formatted = formatNaturalSpeechText(turn.text);
      const utterance = new SpeechSynthesisUtterance(formatted);
      const chosenVoice = isFirstSpeaker ? primaryVoice : secondaryVoice;
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang || (accent === 'UK' ? 'en-GB' : 'en-US');
        onVoiceUsed?.(
          primaryVoice && secondaryVoice && primaryVoice.name !== secondaryVoice.name
            ? `${primaryVoice.name} & ${secondaryVoice.name}`
            : chosenVoice.name
        );
      } else {
        utterance.lang = accent === 'UK' ? 'en-GB' : 'en-US';
      }
      utterance.rate = 0.97;
      // Subtle pitch distinction when browser shares a single voice across both speakers
      utterance.pitch =
        primaryVoice && secondaryVoice && primaryVoice.name !== secondaryVoice.name
          ? 1.0
          : isFirstSpeaker
          ? 1.04
          : 0.93;
      utterance.volume = 1.0;

      let done = false;
      const finishTurn = () => {
        if (done) return;
        done = true;
        clearSpeechSafetyTimer();
        activeUtterance = null;
        if (sequenceCancelRequested) return;
        setTimeout(() => {
          if (!sequenceCancelRequested) speakTurn(idx + 1);
        }, 360);
      };

      utterance.onend = finishTurn;
      utterance.onerror = finishTurn;
      activeUtterance = utterance;
      speechSafetyTimer = setTimeout(finishTurn, Math.max(4000, formatted.length * 165));

      try {
        synth.speak(utterance);
      } catch {
        finishTurn();
      }
    };

    speakTurn(0);
  };

  if (currentWordAudioEngineMode === 'speech' || currentAudioEngineMode === 'browser') {
    playWithSpeechSynthesisDialogue();
    return;
  }

  // 1. Check persistent IndexedDB / memory cache for dual-speaker Studio WAV
  const cachedUrl = await getPersistentAudio(cacheKey);
  if (cachedUrl && !sequenceCancelRequested) {
    try {
      const audio = new Audio(cachedUrl);
      currentPlayingAudio = audio;
      optionsStartLine(validLines, onLineStart);
      onEngine?.('cache');
      onVoiceUsed?.('Dual-Speaker Studio Human Dialogue (Cached)');
      audio.onended = () => {
        if (currentPlayingAudio === audio) currentPlayingAudio = null;
        onEnd?.();
      };
      audio.onerror = () => {
        if (currentPlayingAudio === audio) currentPlayingAudio = null;
        if (!sequenceCancelRequested) playWithSpeechSynthesisDialogue();
      };
      await audio.play();
      return;
    } catch {
      // Fall through
    }
  }

  // 2. Respect active 429 cooldown in hybrid/auto mode
  if (Date.now() < ttsCooldownUntil && currentWordAudioEngineMode !== 'api') {
    playWithSpeechSynthesisDialogue();
    return;
  }

  // 3. Generate Studio Dual-Speaker Human Dialogue WAV via /api/ai/synthesize-dialogue
  try {
    const res = await fetch('/api/ai/synthesize-dialogue', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lines: validLines, accent }),
    });

    if (res.status === 429) {
      ttsCooldownUntil = Date.now() + 30000;
      if (!sequenceCancelRequested) playWithSpeechSynthesisDialogue();
      return;
    }

    if (res.ok && !sequenceCancelRequested) {
      const data = await res.json();
      if (data.audioBase64) {
        const audioUrl = `data:audio/wav;base64,${data.audioBase64}`;
        void setPersistentAudio(cacheKey, audioUrl);
        const audio = new Audio(audioUrl);
        currentPlayingAudio = audio;
        optionsStartLine(validLines, onLineStart);
        onEngine?.('api');
        onVoiceUsed?.('Dual-Speaker Studio Human Dialogue (Live)');
        audio.onended = () => {
          if (currentPlayingAudio === audio) currentPlayingAudio = null;
          onEnd?.();
        };
        audio.onerror = () => {
          if (currentPlayingAudio === audio) currentPlayingAudio = null;
          if (!sequenceCancelRequested) playWithSpeechSynthesisDialogue();
        };
        await audio.play();
        return;
      }
    }
  } catch {
    // Fall back gracefully
  }

  if (!sequenceCancelRequested) {
    playWithSpeechSynthesisDialogue();
  }
}

function optionsStartLine(
  lines: { speaker: string; text: string }[],
  onLineStart?: (index: number, speaker: string) => void
) {
  if (!onLineStart || lines.length === 0) return;
  onLineStart(0, lines[0].speaker);
}

// Complete Phonics Reference Map for all 26 Blends & Digraphs
// PhoneticSpoken is crafted to produce authentic phoneme voicing and eliminate letter-naming
export interface PhonicsAnchorItem {
  sound: string;
  phoneticSpoken: string;
  anchorWord: string;
  sampleWords: string[];
  teachingScript: string;
  usVsUkNote?: string;
}

export const PHONICS_ANCHOR_MAP: Record<string, PhonicsAnchorItem> = {
  bl: { sound: 'bl', phoneticSpoken: 'bluh', anchorWord: 'blue', sampleWords: ['blue', 'black', 'blood', 'blew', 'blow', 'block', 'blob'], teachingScript: 'Bluh! Like in blue and black. Bluh, blue!' },
  cl: { sound: 'cl', phoneticSpoken: 'kluh', anchorWord: 'clap', sampleWords: ['clap', 'club', 'clay', 'cloud', 'climb', 'clown', 'class', 'close'], teachingScript: 'Kluh! Like in clap and cloud. Kluh, clap!' },
  fl: { sound: 'fl', phoneticSpoken: 'fluh', anchorWord: 'fly', sampleWords: ['flu', 'fly', 'flag', 'flat', 'flame', 'flood', 'flower', 'floor'], teachingScript: 'Fluh! Like in fly and flag. Fluh, fly!' },
  gl: { sound: 'gl', phoneticSpoken: 'gluh', anchorWord: 'glad', sampleWords: ['glow', 'glad', 'globe', 'glide', 'glove', 'glass'], teachingScript: 'Gluh! Like in glad and glow. Gluh, glad!' },
  pl: { sound: 'pl', phoneticSpoken: 'pluh', anchorWord: 'play', sampleWords: ['play', 'plan', 'plug', 'place', 'plate', 'plant', 'plane', 'plain'], teachingScript: 'Pluh! Like in play and plan. Pluh, play!' },
  br: { sound: 'br', phoneticSpoken: 'bruh', anchorWord: 'brown', sampleWords: ['brown', 'brow', 'broke', 'broom', 'break', 'brake', 'brag', 'bridge'], teachingScript: 'Bruh! Like in brown and broom. Bruh, brown!' },
  cr: { sound: 'cr', phoneticSpoken: 'kruh', anchorWord: 'crow', sampleWords: ['cry', 'crow', 'crab', 'cried', 'crash', 'cross', 'crown', 'crack', 'crumb'], teachingScript: 'Kruh! Like in crow and crab. Kruh, crow!' },
  dr: { sound: 'dr', phoneticSpoken: 'druh', anchorWord: 'draw', sampleWords: ['draw', 'drink', 'drum', 'drop', 'dress', 'drank', 'drove', 'drive'], teachingScript: 'Druh! Like in draw and drum. Druh, draw!' },
  fr: { sound: 'fr', phoneticSpoken: 'fruh', anchorWord: 'fry', sampleWords: ['fry', 'from', 'frog', 'front', 'fresh', 'fruit', 'Friday', 'free'], teachingScript: 'Fruh! Like in fry and frog. Fruh, fry!' },
  gr: { sound: 'gr', phoneticSpoken: 'gruh', anchorWord: 'grow', sampleWords: ['grow', 'grab', 'grew', 'grade', 'grass', 'green', 'grape', 'grown'], teachingScript: 'Gruh! Like in grow and green. Gruh, grow!' },
  pr: { sound: 'pr', phoneticSpoken: 'pruh', anchorWord: 'pray', sampleWords: ['pray', 'prize', 'proud', 'price', 'proof', 'print', 'prove'], teachingScript: 'Pruh! Like in pray and prize. Pruh, pray!' },
  tr: { sound: 'tr', phoneticSpoken: 'truh', anchorWord: 'tree', sampleWords: ['tree', 'train', 'trust', 'trade', 'track', 'try', 'true', 'truck', 'treat'], teachingScript: 'Truh! Like in tree and train. Truh, tree!' },
  sk: { sound: 'sk', phoneticSpoken: 'skuh', anchorWord: 'sky', sampleWords: ['sky', 'skip', 'ask', 'skin', 'skate', 'skill', 'skirt', 'task'], teachingScript: 'Skuh! Like in sky and skip. Skuh, sky!' },
  sl: { sound: 'sl', phoneticSpoken: 'sluh', anchorWord: 'slip', sampleWords: ['slip', 'slide', 'slap', 'slow', 'slam', 'sleep', 'slept', 'slipper', 'slim'], teachingScript: 'Sluh! Like in slip and slide. Sluh, slip!' },
  sp: { sound: 'sp', phoneticSpoken: 'spuh', anchorWord: 'spot', sampleWords: ['spot', 'spill', 'spare', 'spa', 'spam', 'spoke', 'speak', 'speed', 'spoon'], teachingScript: 'Spuh! Like in spot and spoon. Spuh, spot!' },
  st: { sound: 'st', phoneticSpoken: 'stuh', anchorWord: 'stop', sampleWords: ['stop', 'stay', 'stem', 'star', 'start', 'stuff', 'stood', 'store', 'storm', 'stick'], teachingScript: 'Stuh! Like in stop and star. Stuh, stop!' },
  sw: { sound: 'sw', phoneticSpoken: 'swuh', anchorWord: 'swing', sampleWords: ['swing', 'sweet', 'sweat', 'switch', 'swell', 'swallow', 'sweater'], teachingScript: 'Swuh! Like in swing and sweet. Swuh, swing!' },
  spr: { sound: 'spr', phoneticSpoken: 'spruh', anchorWord: 'spring', sampleWords: ['spring', 'spray', 'sprout', 'spread', 'spree'], teachingScript: 'Spruh! Like in spring and spray. Spruh, spring!' },
  scr: { sound: 'scr', phoneticSpoken: 'skruh', anchorWord: 'scrap', sampleWords: ['scrap', 'screw', 'scrub', 'screen', 'scream', 'scratch', 'describe'], teachingScript: 'Skruh! Like in scrap and screen. Skruh, scrap!' },
  str: { sound: 'str', phoneticSpoken: 'struh', anchorWord: 'string', sampleWords: ['string', 'strong', 'street', 'stretch', 'stroke', 'stripe', 'strange', 'struggle'], teachingScript: 'Struh! Like in string and strong. Struh, string!' },
  ch: { sound: 'ch', phoneticSpoken: 'chuh', anchorWord: 'chin and ouch', sampleWords: ['chin', 'chat', 'chop', 'rich', 'ouch', 'chest', 'check'], teachingScript: 'Chuh! Like in chin and ouch. Chuh, chin!' },
  sh: { sound: 'sh', phoneticSpoken: 'shhh', anchorWord: 'ship and push', sampleWords: ['ship', 'shop', 'shed', 'fish', 'dish', 'push', 'shell'], teachingScript: 'Shhh! Like in ship and push. Shhh, ship!' },
  th: { sound: 'th', phoneticSpoken: 'thuh', anchorWord: 'thing', sampleWords: ['thing', 'think', 'thumb', 'thank', 'bath', 'path'], teachingScript: 'Thuh! Like in thing and this. Thuh, thing!' },
  wh: { sound: 'wh', phoneticSpoken: 'wuh', anchorWord: 'when', sampleWords: ['when', 'whip', 'wheel', 'whale', 'white', 'wheat'], teachingScript: 'Wuh! Like in when and wheel. Wuh, when!' },
  ng: { sound: 'ng', phoneticSpoken: 'ing', anchorWord: 'ring', sampleWords: ['ring', 'sing', 'wing', 'king', 'song', 'long'], teachingScript: 'Ing! Like in ring and sing. Ing, ring!' },
  nk: { sound: 'nk', phoneticSpoken: 'ink', anchorWord: 'rink', sampleWords: ['rink', 'sink', 'pink', 'wink', 'bank', 'tank'], teachingScript: 'Ink! Like in rink and pink. Ink, rink!' }
};

// Phoneme sound mapping for isolated vowel & consonant pieces in blending dictation (avoids alphabet names)
export const PHONEME_SOUND_MAP: Record<string, string> = {
  a: 'ah',
  e: 'eh',
  i: 'ih',
  o: 'aw',
  u: 'uh',
  ue: 'ooo',
  ay: 'ay',
  ow: 'ow',
  ee: 'eee',
  y: 'eye',
  b: 'buh',
  c: 'kuh',
  d: 'duh',
  f: 'fuh',
  g: 'guh',
  h: 'huh',
  j: 'juh',
  k: 'kuh',
  l: 'luh',
  m: 'muh',
  n: 'nuh',
  p: 'puh',
  r: 'ruh',
  s: 'sss',
  t: 'tuh',
  v: 'vuh',
  w: 'wuh',
  z: 'zzz'
};

export function getPhonemeSpokenSound(token: string): string {
  const clean = token.toLowerCase().replace(/[\/\[\]]/g, '').trim();
  if (PHONICS_ANCHOR_MAP[clean]) return PHONICS_ANCHOR_MAP[clean].phoneticSpoken;
  if (PHONEME_SOUND_MAP[clean]) return PHONEME_SOUND_MAP[clean];
  return clean;
}

// In-memory + Persistent IndexedDB cache for studio-grade synthesized human WAV audio
const audioCache: Map<string, string> = new Map();
const inFlightStudioRequests: Map<string, Promise<{ audioUrl: string; source: 'cache' | 'api' } | null>> = new Map();
let currentPlayingAudio: HTMLAudioElement | null = null;
let ttsCooldownUntil = 0; // Cooldown timestamp when free tier 3 RPM limit is reached

function clampPlaybackRate(rate?: number, slow?: boolean): number {
  if (typeof rate === 'number' && Number.isFinite(rate)) {
    return Math.max(0.65, Math.min(1.5, rate));
  }
  return slow ? 0.78 : 1.0;
}

const IDB_NAME = 'WordWiseHumanAudioDB';
const IDB_STORE = 'audioClips';

function openAudioDB(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      resolve(null);
      return;
    }
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function getPersistentAudio(key: string): Promise<string | null> {
  const mem = audioCache.get(key);
  if (mem) return mem;

  const db = await openAudioDB();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(key);
      req.onsuccess = () => {
        const val = typeof req.result === 'string' ? req.result : null;
        if (val && audioCache.size < 400) {
          audioCache.set(key, val);
        }
        resolve(val);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function setPersistentAudio(key: string, dataUrl: string): Promise<void> {
  if (audioCache.size < 400) {
    audioCache.set(key, dataUrl);
  }
  const db = await openAudioDB();
  if (!db) return;
  try {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(dataUrl, key);
  } catch {
    // Non-blocking
  }
}

function buildStudioCacheKey(
  text: string,
  options?: { phoneme?: string; isolated?: boolean; teacherTone?: boolean; accent?: EnglishAccent }
): string {
  const accent = options?.accent || currentGlobalAccent;
  const cleanPhoneme = options?.phoneme ? options.phoneme.toLowerCase().replace(/[\/\[\]]/g, '').trim() : '';
  const toneTag = options?.teacherTone ? 'teacher_' : '';
  return `${accent}_${toneTag}${
    cleanPhoneme
      ? `ph_${cleanPhoneme}_${options?.isolated ? 'iso' : 'full'}`
      : `txt_${text.toLowerCase().trim()}`
  }`;
}

// Unified Studio Human Voice fetcher shared across Storybooks (Part 1, Part 2+, Full Story),
// Video Captions, Dialogues, Word Cards, Flashcards, Spelling Lab, Grammar Hub, and Podcasts.
async function fetchOrGetStudioAudioUrl(
  text: string,
  options?: {
    phoneme?: string;
    isolated?: boolean;
    teacherTone?: boolean;
    voice?: string;
    accent?: EnglishAccent;
  }
): Promise<{ audioUrl: string; source: 'cache' | 'api' } | null> {
  const accent = options?.accent || currentGlobalAccent;
  const cacheKey = buildStudioCacheKey(text, { ...options, accent });

  const cachedUrl = await getPersistentAudio(cacheKey);
  if (cachedUrl) {
    return { audioUrl: cachedUrl, source: 'cache' };
  }

  // Respect temporary 429 cooldown only in auto/hybrid mode
  if (currentAudioEngineMode === 'auto' && currentWordAudioEngineMode !== 'api' && Date.now() < ttsCooldownUntil) {
    return null;
  }

  const existingInFlight = inFlightStudioRequests.get(cacheKey);
  if (existingInFlight) {
    return existingInFlight;
  }

  const requestPromise = (async (): Promise<{ audioUrl: string; source: 'cache' | 'api' } | null> => {
    try {
      const res = await fetch('/api/ai/synthesize-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          phoneme: options?.phoneme,
          isolated: options?.isolated,
          teacherTone: options?.teacherTone,
          accent,
          voice: options?.voice || (accent === 'UK' ? 'Puck' : 'Kore'),
          style: options?.teacherTone
            ? accent === 'UK'
              ? 'Warm, patient, encouraging British English teacher explaining grammar rules clearly with expressive phrasing and gentle pauses (UK accent)'
              : 'Warm, patient, encouraging American English teacher explaining grammar rules clearly with expressive phrasing, gentle pauses, and natural General American cadence (US accent)'
            : accent === 'UK'
            ? 'Warm, friendly, natural human British English storyteller and elementary teacher speaking clearly with authentic Received Pronunciation (UK accent)'
            : 'Warm, friendly, natural human American English storyteller and elementary teacher speaking clearly with natural General American cadence (US accent)',
        }),
      });

      if (res.status === 429) {
        ttsCooldownUntil = Date.now() + 30000;
        return null;
      }

      if (res.ok) {
        const data = await res.json();
        if (data.audioBase64) {
          const audioUrl = `data:audio/wav;base64,${data.audioBase64}`;
          void setPersistentAudio(cacheKey, audioUrl);
          return { audioUrl, source: 'api' };
        }
      }
    } catch {
      // Network or server issue: caller falls back gracefully to natural SpeechSynthesis
    }
    return null;
  })();

  inFlightStudioRequests.set(cacheKey, requestPromise);
  try {
    return await requestPromise;
  } finally {
    inFlightStudioRequests.delete(cacheKey);
  }
}

export function stopSpeech() {
  activePlaybackSessionId += 1;
  sequenceCancelRequested = true;
  clearSpeechSafetyTimer();
  activeUtterance = null;
  if (currentPlayingAudio) {
    try {
      currentPlayingAudio.onended = null;
      currentPlayingAudio.onerror = null;
      currentPlayingAudio.ontimeupdate = null;
      currentPlayingAudio.pause();
      currentPlayingAudio.currentTime = 0;
    } catch (e) {}
    currentPlayingAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function pauseHumanAudio() {
  if (currentPlayingAudio && !currentPlayingAudio.paused) {
    try {
      currentPlayingAudio.pause();
    } catch {}
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
    }
  }
}

export function resumeHumanAudio(): boolean {
  if (currentPlayingAudio && currentPlayingAudio.paused && currentPlayingAudio.currentTime > 0 && !currentPlayingAudio.ended) {
    void currentPlayingAudio.play().catch(() => {});
    return true;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
    return true;
  }
  return false;
}

// Unified expressive human passage player shared across Storybooks (Part 1, Part 2+, Full Story),
// Video Captions, Podcasts, Dictation, Grammar Hub, and Writing Studio.
// Consistently synthesizes EVERY segment through Studio Human Voice (Gemini TTS + persistent IndexedDB WAV cache)
// with background next-segment prefetch and session-guarded SpeechSynthesis fallback.
export async function speakHumanPassage(
  text: string,
  options?: {
    accent?: EnglishAccent;
    rate?: number;
    segments?: string[];
    startIndex?: number;
    teacherTone?: boolean;
    preferSingleClip?: boolean;
    onChunk?: (index: number, total: number, segmentText: string) => void;
    onBoundaryChar?: (charIndex: number, chunkIndex: number, segmentText: string) => void;
    onAudioTime?: (currentSec: number, durationSec: number, chunkIndex: number) => void;
    onEnd?: () => void;
    onEngine?: (engine: 'api' | 'cache' | 'browser') => void;
    onVoiceUsed?: (voiceName: string) => void;
  }
): Promise<void> {
  const clean = text.replace(/[*_#`]/g, '').replace(/\s+/g, ' ').trim();
  const explicitSegments = (options?.segments || [])
    .map((s) => s.replace(/[*_#`]/g, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  if (!clean && explicitSegments.length === 0) {
    options?.onEnd?.();
    return;
  }

  const accent = options?.accent || currentGlobalAccent;
  const rate = clampPlaybackRate(options?.rate ?? (options?.teacherTone ? 0.95 : 0.98));
  const pitch = options?.teacherTone ? 1.02 : 1.0;

  const rawSentences =
    explicitSegments.length > 0
      ? explicitSegments
      : clean
          .split(/(?<=[.!?])\s+/)
          .map((s) => s.trim())
          .filter(Boolean);
  const chunks = rawSentences.length > 0 ? rawSentences : [clean];
  const startAt = Math.max(0, Math.min(options?.startIndex ?? 0, chunks.length - 1));

  stopSpeech();
  sequenceCancelRequested = false;
  const sessionId = activePlaybackSessionId;

  const prefetchChunk = (nextIdx: number) => {
    if (
      sequenceCancelRequested ||
      sessionId !== activePlaybackSessionId ||
      nextIdx >= chunks.length ||
      currentWordAudioEngineMode === 'speech' ||
      currentAudioEngineMode === 'browser' ||
      Date.now() < ttsCooldownUntil
    ) {
      return;
    }
    const nextText = chunks[nextIdx];
    if (!nextText || nextText.length > 520) return;
    void fetchOrGetStudioAudioUrl(nextText, {
      accent,
      teacherTone: options?.teacherTone,
    });
  };

  const speakChunkAt = async (idx: number) => {
    if (sequenceCancelRequested || sessionId !== activePlaybackSessionId || idx >= chunks.length) {
      if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
        options?.onEnd?.();
      }
      return;
    }

    const chunk = chunks[idx];
    options?.onChunk?.(idx, chunks.length, chunk);

    const canUseStudioAudio =
      currentWordAudioEngineMode !== 'speech' &&
      currentAudioEngineMode !== 'browser' &&
      chunk.length <= 560;

    if (canUseStudioAudio) {
      const studio = await fetchOrGetStudioAudioUrl(chunk, {
        accent,
        teacherTone: options?.teacherTone,
      });

      if (sequenceCancelRequested || sessionId !== activePlaybackSessionId) {
        return;
      }

      if (studio) {
        try {
          const audio = new Audio(studio.audioUrl);
          audio.playbackRate = rate;
          currentPlayingAudio = audio;
          options?.onEngine?.(studio.source);
          options?.onVoiceUsed?.(
            studio.source === 'cache'
              ? `Studio Human Voice (${accent} · Cached)`
              : `Studio Human Voice (${accent} · Live)`
          );

          audio.ontimeupdate = () => {
            if (sessionId !== activePlaybackSessionId) return;
            if (Number.isFinite(audio.duration) && audio.duration > 0) {
              options?.onAudioTime?.(audio.currentTime, audio.duration, idx);
            }
          };

          audio.onended = () => {
            if (currentPlayingAudio === audio) currentPlayingAudio = null;
            if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
              setTimeout(() => {
                if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
                  void speakChunkAt(idx + 1);
                }
              }, 120);
            }
          };

          audio.onerror = () => {
            if (currentPlayingAudio === audio) currentPlayingAudio = null;
            if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
              void speakChunkAt(idx + 1);
            }
          };

          await audio.play();
          // Warm the very next part while the current part is speaking
          setTimeout(() => prefetchChunk(idx + 1), 350);
          return;
        } catch {
          // Fall through cleanly to hardened SpeechSynthesis
        }
      }
    }

    if (sequenceCancelRequested || sessionId !== activePlaybackSessionId) return;

    // Reset accent voice cache right before browser fallback so a stale/empty voice list never sticks
    voiceCache[accent] = null;
    options?.onEngine?.('browser');
    speakText(
      chunk,
      rate,
      pitch,
      () => {
        if (sequenceCancelRequested || sessionId !== activePlaybackSessionId) return;
        setTimeout(() => {
          if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
            void speakChunkAt(idx + 1);
          }
        }, 140);
      },
      accent,
      options?.onVoiceUsed,
      (charIndex) => {
        if (!sequenceCancelRequested && sessionId === activePlaybackSessionId) {
          options?.onBoundaryChar?.(charIndex, idx, chunk);
        }
      },
      sessionId
    );
  };

  void speakChunkAt(startAt);
}

// Fallback phonetic pronunciation synthesizer using natural-tuned browser SpeechSynthesis engine
function speakPhonicsWithFallback(
  text: string,
  phoneme?: string,
  options?: {
    rate?: number;
    slow?: boolean;
    isolated?: boolean;
    teacherTone?: boolean;
    onEnd?: () => void;
    onEngine?: (engine: 'api' | 'cache' | 'browser') => void;
    onVoiceUsed?: (voiceName: string) => void;
    onBoundary?: (charIndex: number, charLength: number) => void;
    accent?: EnglishAccent;
  },
  expectedSessionId?: number
) {
  const cleanPhoneme = phoneme ? phoneme.toLowerCase().replace(/[\/\[\]]/g, '').trim() : '';
  const item = PHONICS_ANCHOR_MAP[cleanPhoneme];
  const accent = options?.accent || currentGlobalAccent;
  const targetRate = clampPlaybackRate(options?.rate ?? (options?.teacherTone ? 0.95 : 0.98), options?.slow);
  const pitch = options?.teacherTone ? 1.02 : 1.0;

  options?.onEngine?.('browser');

  if (item) {
    // Speak pure phonetic syllable + anchor word (or isolated phoneme only) so SpeechSynthesis never spells letter names
    const spokenText = options?.isolated ? `${item.phoneticSpoken}!` : item.teachingScript;
    speakText(
      spokenText,
      targetRate,
      pitch,
      options?.onEnd,
      accent,
      options?.onVoiceUsed,
      options?.onBoundary,
      expectedSessionId
    );
  } else if (cleanPhoneme && PHONEME_SOUND_MAP[cleanPhoneme]) {
    speakText(
      `${PHONEME_SOUND_MAP[cleanPhoneme]}!`,
      targetRate,
      pitch,
      options?.onEnd,
      accent,
      options?.onVoiceUsed,
      options?.onBoundary,
      expectedSessionId
    );
  } else {
    speakText(
      text,
      targetRate,
      pitch,
      options?.onEnd,
      accent,
      options?.onVoiceUsed,
      options?.onBoundary,
      expectedSessionId
    );
  }
}

// High-fidelity Voice Synthesizer
// Uses Gemini Studio Human Voice Synthesis API with US/UK accent selection, persistent IndexedDB + memory WAV caching,
// and natural-tuned browser SpeechSynthesis fallback
export async function playHumanAudio(
  text: string,
  options?: {
    phoneme?: string;
    isolated?: boolean;
    teacherTone?: boolean;
    voice?: string;
    rate?: number;
    slow?: boolean;
    accent?: EnglishAccent;
    onEnd?: () => void;
    onEngine?: (engine: 'api' | 'cache' | 'browser') => void;
    onVoiceUsed?: (voiceName: string) => void;
    onAudioTime?: (currentSec: number, durationSec: number) => void;
    onBoundary?: (charIndex: number, charLength: number) => void;
  }
): Promise<void> {
  const accent = options?.accent || currentGlobalAccent;
  const targetRate = clampPlaybackRate(options?.rate, options?.slow);

  stopSpeech();
  sequenceCancelRequested = false;
  const sessionId = activePlaybackSessionId;

  // If user explicitly chose Browser SpeechSynthesis mode, run SpeechSynthesis directly
  if (currentAudioEngineMode === 'browser') {
    speakPhonicsWithFallback(text, options?.phoneme, options, sessionId);
    return;
  }

  const studio = await fetchOrGetStudioAudioUrl(text, {
    phoneme: options?.phoneme,
    isolated: options?.isolated,
    teacherTone: options?.teacherTone,
    voice: options?.voice,
    accent,
  });

  if (sequenceCancelRequested || sessionId !== activePlaybackSessionId) {
    return;
  }

  if (studio) {
    try {
      const audio = new Audio(studio.audioUrl);
      audio.playbackRate = targetRate;
      currentPlayingAudio = audio;
      options?.onEngine?.(studio.source);
      options?.onVoiceUsed?.(
        studio.source === 'cache'
          ? `Studio Human Voice (${accent} · Cached)`
          : `Studio Human Voice (${accent} · Live)`
      );
      audio.ontimeupdate = () => {
        if (sessionId !== activePlaybackSessionId) return;
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          options?.onAudioTime?.(audio.currentTime, audio.duration);
        }
      };
      audio.onended = () => {
        if (currentPlayingAudio === audio) currentPlayingAudio = null;
        if (sessionId === activePlaybackSessionId) {
          options?.onEnd?.();
        }
      };
      audio.onerror = () => {
        if (currentPlayingAudio === audio) currentPlayingAudio = null;
        if (sessionId === activePlaybackSessionId) {
          speakPhonicsWithFallback(text, options?.phoneme, options, sessionId);
        }
      };
      await audio.play();
      return;
    } catch (e) {
      console.warn('Playback of Studio audio failed, falling back:', e);
    }
  }

  if (sequenceCancelRequested || sessionId !== activePlaybackSessionId) {
    return;
  }

  // Fallback: Natural-tuned Browser SpeechSynthesis API
  speakPhonicsWithFallback(text, options?.phoneme, options, sessionId);
}

// Pronounce blend or phoneme using proper phonics rules (e.g. "Bluh! Like in blue and black." or "Kruh! Like in crow and crab.")
export function speakPhoneticBlend(
  blendKey: string,
  onEnd?: () => void,
  accent?: EnglishAccent,
  onEngine?: (engine: 'api' | 'cache' | 'browser') => void
) {
  const clean = blendKey.toLowerCase().replace(/[\/\[\]]/g, '').trim();
  const item = PHONICS_ANCHOR_MAP[clean];
  void playHumanAudio(item ? item.teachingScript : clean, {
    phoneme: clean,
    isolated: false,
    onEnd,
    onEngine,
    accent: accent || currentGlobalAccent
  });
}

// Speak isolated phoneme sound without letter-naming or giving away the target word
export function speakPhoneme(
  phoneme: string,
  onEnd?: () => void,
  accent?: EnglishAccent,
  onEngine?: (engine: 'api' | 'cache' | 'browser') => void
) {
  const clean = phoneme.toLowerCase().replace(/[\/\[\]]/g, '').trim();
  const spoken = getPhonemeSpokenSound(clean);
  void playHumanAudio(`${spoken}!`, {
    phoneme: PHONICS_ANCHOR_MAP[clean] ? clean : undefined,
    isolated: true,
    onEnd,
    onEngine,
    accent: accent || currentGlobalAccent
  });
}

// Spoken voice feedback for practice & quiz results routed through unified human voice + persistent WAV cache
export function speakFeedbackSound(isCorrect: boolean) {
  if (isCorrect) {
    playSound('correct');
    const praisePhrases = [
      'Excellent job!',
      'Awesome work! You got it!',
      'Brilliant spelling!',
      'Superstar! That is correct!'
    ];
    const phrase = praisePhrases[Math.floor(Math.random() * praisePhrases.length)];
    void playHumanAudio(phrase, { accent: currentGlobalAccent, rate: 0.99 });
  } else {
    playSound('wrong');
    const retryPhrases = [
      'Almost there! Let us try that again!',
      'Good effort! Give it another try!',
      'Close one! Listen closely and try again!',
      'Keep going! You have got this!'
    ];
    const phrase = retryPhrases[Math.floor(Math.random() * retryPhrases.length)];
    void playHumanAudio(phrase, { accent: currentGlobalAccent, rate: 0.96 });
  }
}

// Expressive spoken teacher feedback helper routed through unified Studio Human Voice
export function speakTeacherFeedback(
  script: string,
  options?: {
    accent?: EnglishAccent;
    onEnd?: () => void;
    onVoiceUsed?: (voiceName: string) => void;
    onEngine?: (engine: 'api' | 'cache' | 'browser') => void;
  }
) {
  const clean = (script || '').trim();
  if (!clean) {
    options?.onEnd?.();
    return;
  }
  void speakHumanPassage(clean, {
    accent: options?.accent || currentGlobalAccent,
    teacherTone: true,
    rate: 0.96,
    onEnd: options?.onEnd,
    onVoiceUsed: options?.onVoiceUsed,
    onEngine: options?.onEngine,
  });
}

// Safe cross-browser SpeechRecognition constructor lookup
export function getSpeechRecognitionConstructor(): (new () => any) | null {
  if (typeof window === 'undefined') return null;
  const win = window as any;
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}





