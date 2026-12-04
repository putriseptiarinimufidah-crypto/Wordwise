// Dedicated Web Audio API Sound Effects & Upbeat Subway Chase Backsound Engine

export type RunnerSfxType =
  | 'whistle'
  | 'swipe'
  | 'jump'
  | 'roll'
  | 'coin'
  | 'tile'
  | 'wrong'
  | 'crash'
  | 'shieldBreak'
  | 'powerup'
  | 'wordComplete';

class SubwayAudioEngine {
  private ctx: AudioContext | null = null;
  private musicMasterGain: GainNode | null = null;
  private sfxMasterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private isPlaying = false;
  private isPaused = false;
  private musicMuted = false;
  private sfxMuted = false;

  private bpm = 138;
  private currentStep = 0;
  private nextNoteTime = 0;
  private schedulerTimer: ReturnType<typeof setInterval> | null = null;
  private duckTimeout: ReturnType<typeof setTimeout> | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
      this.musicMasterGain = this.ctx.createGain();
      this.sfxMasterGain = this.ctx.createGain();

      this.musicMasterGain.gain.value = this.musicMuted ? 0 : 0.32;
      this.sfxMasterGain.gain.value = this.sfxMuted ? 0 : 0.72;

      this.musicMasterGain.connect(this.ctx.destination);
      this.sfxMasterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const bufferSize = ctx.sampleRate * 0.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public setMusicMuted(muted: boolean) {
    this.musicMuted = muted;
    if (this.musicMasterGain && this.ctx) {
      this.musicMasterGain.gain.setTargetAtTime(muted ? 0 : 0.32, this.ctx.currentTime, 0.03);
    }
  }

  public setSfxMuted(muted: boolean) {
    this.sfxMuted = muted;
    if (this.sfxMasterGain && this.ctx) {
      this.sfxMasterGain.gain.setTargetAtTime(muted ? 0 : 0.72, this.ctx.currentTime, 0.02);
    }
  }

  public setSpeedFactor(factor: number) {
    // Scales tempo gently between 138 and 154 BPM as the runner accelerates
    const clamped = Math.max(1, Math.min(1.6, factor));
    this.bpm = Math.round(138 + (clamped - 1) * 26);
  }

  // Briefly duck music when a word pronunciation plays so the student hears the word crisply
  public duckMusicForSpeech(durationMs: number = 1100) {
    if (!this.musicMasterGain || !this.ctx || this.musicMuted) return;
    if (this.duckTimeout) clearTimeout(this.duckTimeout);
    this.musicMasterGain.gain.setTargetAtTime(0.11, this.ctx.currentTime, 0.04);
    this.duckTimeout = setTimeout(() => {
      if (this.musicMasterGain && this.ctx && !this.musicMuted) {
        this.musicMasterGain.gain.setTargetAtTime(0.32, this.ctx.currentTime, 0.12);
      }
    }, durationMs);
  }

  public startMusic() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.stopMusic();
    this.isPlaying = true;
    this.isPaused = false;
    this.currentStep = 0;
    this.nextNoteTime = ctx.currentTime + 0.05;

    this.schedulerTimer = setInterval(() => {
      this.scheduleAhead();
    }, 25);
  }

  public pauseMusic() {
    this.isPaused = true;
    if (this.musicMasterGain && this.ctx) {
      this.musicMasterGain.gain.setTargetAtTime(0.05, this.ctx.currentTime, 0.05);
    }
  }

  public resumeMusic() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.isPaused = false;
    if (this.musicMasterGain) {
      this.musicMasterGain.gain.setTargetAtTime(this.musicMuted ? 0 : 0.32, ctx.currentTime, 0.05);
    }
    this.nextNoteTime = ctx.currentTime + 0.04;
  }

  public stopMusic() {
    this.isPlaying = false;
    this.isPaused = false;
    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.duckTimeout) {
      clearTimeout(this.duckTimeout);
      this.duckTimeout = null;
    }
  }

  private scheduleAhead() {
    if (!this.isPlaying || this.isPaused || !this.ctx) return;

    const lookahead = 0.12;
    const secondsPer16th = 60 / this.bpm / 4;

    while (this.nextNoteTime < this.ctx.currentTime + lookahead) {
      this.scheduleStep(this.currentStep, this.nextNoteTime);
      this.nextNoteTime += secondsPer16th;
      this.currentStep = (this.currentStep + 1) % 64; // 4-bar upbeat loop
    }
  }

  private scheduleStep(step: number, time: number) {
    if (!this.ctx || !this.musicMasterGain) return;
    const stepInBar = step % 16;
    const bar = Math.floor(step / 16); // 0..3

    // 1. Driving 4-on-the-floor Kick (with subtle syncopated push on step 14 in bar 1 & 3)
    if (stepInBar % 4 === 0 || ((bar === 1 || bar === 3) && stepInBar === 14)) {
      this.triggerKick(time, stepInBar % 4 === 0 ? 0.55 : 0.35);
    }

    // 2. Crisp Snare / Clap on beats 2 & 4 (steps 4 & 12)
    if (stepInBar === 4 || stepInBar === 12) {
      this.triggerSnare(time, 0.32);
    }

    // 3. Energetic Hi-Hat groove (open hat on off-beats, light ticks on 16ths)
    if (stepInBar % 4 === 2) {
      this.triggerHiHat(time, true, 0.16);
    } else if (stepInBar % 2 === 0) {
      this.triggerHiHat(time, false, 0.08);
    }

    // 4. Funky Subway Synth Bassline (E minor -> C major -> D major -> B minor/D)
    // Frequencies: E2=82.41, G2=98.00, A2=110.00, B2=123.47, C2=65.41, D2=73.42, E3=164.81, C3=130.81, D3=146.83
    const barRoots = [82.41, 65.41, 73.42, 98.0]; // Em, C, D, G
    const root = barRoots[bar];
    const bassPattern = [1, 0, 1, 0, 0, 2, 1, 0, 1, 0, 1.5, 0, 2, 0, 1.5, 0];
    const mult = bassPattern[stepInBar];
    if (mult > 0) {
      this.triggerBass(time, root * mult, 0.12, 0.28);
    }

    // 5. Catchy Urban Surf Lead Hook (bright electro-pop melody)
    const leadMelodyBar0: (number | null)[] = [
      659.25, null, 783.99, null, 987.77, null, 783.99, 880.0,
      null, 659.25, 587.33, null, 659.25, null, null, null,
    ];
    const leadMelodyBar1: (number | null)[] = [
      523.25, null, 659.25, null, 783.99, null, 659.25, 783.99,
      null, 880.0, 783.99, null, 659.25, null, null, null,
    ];
    const leadMelodyBar2: (number | null)[] = [
      587.33, null, 739.99, null, 880.0, null, 739.99, 880.0,
      null, 987.77, 880.0, null, 739.99, null, null, null,
    ];
    const leadMelodyBar3: (number | null)[] = [
      783.99, null, 987.77, null, 1174.66, null, 987.77, 880.0,
      783.99, null, 659.25, null, 783.99, null, 987.77, null,
    ];
    const leadBars = [leadMelodyBar0, leadMelodyBar1, leadMelodyBar2, leadMelodyBar3];
    const leadNote = leadBars[bar][stepInBar];
    if (leadNote) {
      this.triggerLead(time, leadNote, 0.11, 0.14);
    }
  }

  private triggerKick(time: number, vol: number) {
    if (!this.ctx || !this.musicMasterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.12);
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.16);
    osc.connect(gain);
    gain.connect(this.musicMasterGain);
    osc.start(time);
    osc.stop(time + 0.17);
  }

  private triggerSnare(time: number, vol: number) {
    if (!this.ctx || !this.musicMasterGain || !this.noiseBuffer) return;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1200, time);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(vol, time);
    nGain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.musicMasterGain);
    noise.start(time);
    noise.stop(time + 0.15);

    // Body snap
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(210, time);
    osc.frequency.exponentialRampToValueAtTime(100, time + 0.08);
    oGain.gain.setValueAtTime(vol * 0.7, time);
    oGain.gain.exponentialRampToValueAtTime(0.001, time + 0.09);
    osc.connect(oGain);
    oGain.connect(this.musicMasterGain);
    osc.start(time);
    osc.stop(time + 0.1);
  }

  private triggerHiHat(time: number, open: boolean, vol: number) {
    if (!this.ctx || !this.musicMasterGain || !this.noiseBuffer) return;
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(7000, time);
    const gain = this.ctx.createGain();
    const dur = open ? 0.09 : 0.035;
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicMasterGain);
    noise.start(time);
    noise.stop(time + dur + 0.01);
  }

  private triggerBass(time: number, freq: number, dur: number, vol: number) {
    if (!this.ctx || !this.musicMasterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, time);
    filter.frequency.exponentialRampToValueAtTime(260, time + dur);

    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur + 0.03);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicMasterGain);

    osc.start(time);
    osc.stop(time + dur + 0.04);
  }

  private triggerLead(time: number, freq: number, dur: number, vol: number) {
    if (!this.ctx || !this.musicMasterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicMasterGain);

    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  public playSfx(type: RunnerSfxType, pitchStep: number = 0) {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxMasterGain) return;
    const now = ctx.currentTime;

    if (type === 'whistle') {
      // Iconic subway guard start whistle!
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(2650, now);
      osc.frequency.setValueAtTime(2820, now + 0.11);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(34, now);
      lfoGain.gain.setValueAtTime(110, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.02);
      gain.gain.setValueAtTime(0.22, now + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

      osc.connect(gain);
      gain.connect(this.sfxMasterGain);
      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.4);
      lfo.stop(now + 0.4);
      return;
    }

    if (type === 'swipe') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.075);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      osc.connect(gain);
      gain.connect(this.sfxMasterGain);
      osc.start(now);
      osc.stop(now + 0.09);
      return;
    }

    if (type === 'jump') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.14);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(this.sfxMasterGain);
      osc.start(now);
      osc.stop(now + 0.17);
      return;
    }

    if (type === 'roll') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.13);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(this.sfxMasterGain);
      osc.start(now);
      osc.stop(now + 0.15);
      return;
    }

    if (type === 'coin') {
      // Crisp bright B5 -> E6 coin pickup
      const notes = [987.77, 1318.51];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.045;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.22, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        osc.connect(gain);
        gain.connect(this.sfxMasterGain!);
        osc.start(t);
        osc.stop(t + 0.17);
      });
      return;
    }

    if (type === 'tile') {
      // Ascending harmonic chime per collected letter tile!
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
      const baseFreq = scale[pitchStep % scale.length];
      [baseFreq, baseFreq * 1.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.04;
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.24, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(gain);
        gain.connect(this.sfxMasterGain!);
        osc.start(t);
        osc.stop(t + 0.23);
      });
      return;
    }

    if (type === 'powerup') {
      const arpeggio = [523.25, 659.25, 783.99, 1046.5];
      arpeggio.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.05;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.24, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        osc.connect(gain);
        gain.connect(this.sfxMasterGain!);
        osc.start(t);
        osc.stop(t + 0.22);
      });
      return;
    }

    if (type === 'wordComplete') {
      const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      fanfare.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.065;
        osc.type = idx === fanfare.length - 1 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.26, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + (idx === fanfare.length - 1 ? 0.45 : 0.22));
        osc.connect(gain);
        gain.connect(this.sfxMasterGain!);
        osc.start(t);
        osc.stop(t + 0.48);
      });
      return;
    }

    if (type === 'shieldBreak') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.24);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(gain);
      gain.connect(this.sfxMasterGain);
      osc.start(now);
      osc.stop(now + 0.27);
      return;
    }

    if (type === 'wrong') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(135, now + 0.22);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(this.sfxMasterGain);
      osc.start(now);
      osc.stop(now + 0.25);
      return;
    }

    if (type === 'crash') {
      // Sub impact thud + noise burst
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + 0.28);
      gain.gain.setValueAtTime(0.42, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(this.sfxMasterGain);
      osc.start(now);
      osc.stop(now + 0.32);

      if (this.noiseBuffer) {
        const noise = ctx.createBufferSource();
        noise.buffer = this.noiseBuffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, now);
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.28, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.sfxMasterGain);
        noise.start(now);
        noise.stop(now + 0.26);
      }
    }
  }
}

export const subwayAudio = new SubwayAudioEngine();
