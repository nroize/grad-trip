export type AudioMood = 'map' | 'flight' | 'train' | 'hike' | 'food' | 'tech' | 'harbour';

// D Major Pentatonic frequencies spanning 2.5 octaves (classic Chinese guzheng tuning)
const PENTATONIC = [
  293.66, // D4
  329.63, // E4
  369.99, // F#4
  440.00, // A4
  493.88, // B4
  587.33, // D5
  659.25, // E5
  739.99, // F#5
  880.00, // A5
  987.77, // B5
];

// Graceful repeating guzheng melodic cells (indices into PENTATONIC)
const PHRASES: number[][] = [
  [0, 2, 3, 5, 4, 3, 2, 0],
  [3, 5, 6, 8, 7, 5, 4, 3],
  [5, 4, 3, 2, 3, 5, 6, 5],
  [0, 3, 5, 7, 6, 5, 3, 2],
];

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private reverb: ConvolverNode | null = null;
  private noiseBuf: AudioBuffer | null = null;

  private activeSfxNodes: AudioNode[] = [];
  private activeTimers: number[] = [];
  private musicTimer: number | null = null;

  private mood: AudioMood = 'map';
  private muted = false;
  private started = false;
  private phraseIdx = 0;
  private noteIdx = 0;

  public start(): void {
    if (this.started) {
      if (this.ctx?.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.72;
    this.masterGain.connect(this.ctx.destination);

    // Build warm 2.4s algorithmic hall reverb
    this.reverb = this.ctx.createConvolver();
    this.reverb.buffer = this.createImpulseResponse(this.ctx, 2.4, 2.8);
    const revWet = this.ctx.createGain();
    revWet.gain.value = 0.34;
    this.reverb.connect(revWet);
    revWet.connect(this.masterGain);

    // Music bus -> dry + reverb
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.24;
    this.musicGain.connect(this.masterGain);
    this.musicGain.connect(this.reverb);

    // SFX bus -> master + light reverb
    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = 0.42;
    this.sfxBus.connect(this.masterGain);

    // Pre-generate 4s stereo pink-ish noise buffer
    this.noiseBuf = this.createPinkNoise(this.ctx, 4.0);

    this.started = true;
    this.startTraditionalMusic();
    this.applyMood(this.mood);
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(mute ? 0 : 0.72, now, 0.08);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public isStarted(): boolean {
    return this.started;
  }

  public setMood(nextMood: AudioMood): void {
    const changed = nextMood !== this.mood;
    this.mood = nextMood;
    if (!this.started) return;
    if (changed) {
      this.playTransitionChime(nextMood === 'map' ? 880 : 587.33);
      this.applyMood(nextMood);
    }
  }

  public playTransitionChime(freq = 659.25): void {
    if (!this.ctx || !this.musicGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.003, now + 0.5);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 1.1);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 1.2);
  }

  // ==================== CONTINUOUS TRADITIONAL CHINESE MUSIC ====================
  private startTraditionalMusic(): void {
    const scheduleNext = () => {
      if (!this.ctx || !this.musicGain) return;
      const phrase = PHRASES[this.phraseIdx % PHRASES.length];
      const idx = phrase[this.noteIdx % phrase.length];
      const freq = PENTATONIC[idx];

      // Pluck main guzheng note + occasional octave grace note or dizi swell
      this.pluckGuzheng(freq, 0.22 + Math.random() * 0.08, this.noteIdx === 0);
      if (this.noteIdx === 0) {
        this.pluckGuzheng(freq * 0.5, 0.16, false); // resonant bass string drone
      }
      if (this.noteIdx === 4 && Math.random() > 0.35) {
        this.playDiziSwell(PENTATONIC[Math.min(PENTATONIC.length - 1, idx + 2)]);
      }

      this.noteIdx++;
      if (this.noteIdx >= phrase.length) {
        this.noteIdx = 0;
        this.phraseIdx = (this.phraseIdx + 1) % PHRASES.length;
      }

      // Expressive organic rubato tempo (650ms – 1150ms between plucks)
      const pause = this.noteIdx === 0 ? 1250 : 620 + Math.random() * 380;
      this.musicTimer = window.setTimeout(scheduleNext, pause);
    };
    scheduleNext();
  }

  private pluckGuzheng(freq: number, vol: number, bend: boolean): void {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    // Classic subtle Chinese string pitch-slide (huayin) on phrase openers
    if (bend) {
      osc1.frequency.setValueAtTime(freq * 0.96, now);
      osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.14);
      osc2.frequency.setValueAtTime(freq * 2 * 0.96, now);
      osc2.frequency.exponentialRampToValueAtTime(freq * 2, now + 0.14);
    } else {
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now);
    }

    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(Math.min(4800, freq * 6.5), now);
    filt.frequency.exponentialRampToValueAtTime(Math.max(520, freq * 1.6), now + 1.4);

    const o2Gain = this.ctx.createGain();
    o2Gain.gain.value = 0.25;

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 2.4);

    osc1.connect(filt);
    osc2.connect(o2Gain);
    o2Gain.connect(filt);
    filt.connect(g);
    g.connect(this.musicGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.5);
    osc2.stop(now + 2.5);
  }

  private playDiziSwell(freq: number): void {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const vib = this.ctx.createOscillator();
    const vibG = this.ctx.createGain();
    const g = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    vib.frequency.value = 5.2;
    vibG.gain.value = freq * 0.008;
    vib.connect(vibG);
    vibG.connect(osc.frequency);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.075, now + 0.9);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 2.9);

    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    vib.start(now);
    osc.stop(now + 3.0);
    vib.stop(now + 3.0);
  }

  // ==================== SCENE-REACTIVE AMBIENT SOUNDSCAPES ====================
  private clearSfx(): void {
    for (const id of this.activeTimers) window.clearInterval(id);
    this.activeTimers = [];
    for (const node of this.activeSfxNodes) {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // already stopped
      }
    }
    this.activeSfxNodes = [];
  }

  private createLoopingNoise(filterType: BiquadFilterType, freq: number, q: number, gainVal: number): { src: AudioBufferSourceNode; filt: BiquadFilterNode; g: GainNode } | null {
    if (!this.ctx || !this.noiseBuf || !this.sfxBus) return null;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;

    const filt = this.ctx.createBiquadFilter();
    filt.type = filterType;
    filt.frequency.value = freq;
    filt.Q.value = q;

    const g = this.ctx.createGain();
    const now = this.ctx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + 0.9);

    src.connect(filt);
    filt.connect(g);
    g.connect(this.sfxBus);
    src.start(now);
    this.activeSfxNodes.push(src, filt, g);
    return { src, filt, g };
  }

  private applyMood(mood: AudioMood): void {
    this.clearSfx();
    if (!this.ctx || !this.sfxBus) return;

    if (mood === 'train') {
      // 1. Continuous high-speed aerodynamic whoosh
      const wind = this.createLoopingNoise('bandpass', 540, 0.9, 0.22);
      this.createLoopingNoise('lowpass', 170, 0.7, 0.28);

      // Modulate whoosh gently for passing viaduct pylons
      if (wind) {
        const lfo = this.ctx.createOscillator();
        const lfoG = this.ctx.createGain();
        lfo.frequency.value = 1.65;
        lfoG.gain.value = 210;
        lfo.connect(lfoG);
        lfoG.connect(wind.filt.frequency);
        lfo.start();
        this.activeSfxNodes.push(lfo, lfoG);
      }

      // 2. Classic rhythmic rail click-clack (double-tap da-dum ... da-dum) + pylon whoosh
      let step = 0;
      const timer = window.setInterval(() => {
        if (!this.ctx || !this.sfxBus || this.muted) return;
        this.triggerRailClick(0, 1.0);
        this.triggerRailClick(0.115, 0.72);
        if (step % 3 === 0) {
          this.triggerPylonWhoosh();
        }
        step++;
      }, 640);
      this.activeTimers.push(timer);
    } else if (mood === 'flight') {
      // Smooth widebody cabin & high-altitude wind rush
      this.createLoopingNoise('lowpass', 260, 0.6, 0.34);
      this.createLoopingNoise('bandpass', 780, 0.7, 0.08);
      const hum = this.ctx.createOscillator();
      const humG = this.ctx.createGain();
      hum.type = 'sine';
      hum.frequency.value = 92;
      humG.gain.value = 0.055;
      hum.connect(humG);
      humG.connect(this.sfxBus);
      hum.start();
      this.activeSfxNodes.push(hum, humG);
    } else if (mood === 'hike') {
      // Alpine mountain breeze + woodland birdsong chirps
      const breeze = this.createLoopingNoise('bandpass', 420, 1.4, 0.16);
      if (breeze) {
        const lfo = this.ctx.createOscillator();
        const lfoG = this.ctx.createGain();
        lfo.frequency.value = 0.18;
        lfoG.gain.value = 180;
        lfo.connect(lfoG);
        lfoG.connect(breeze.filt.frequency);
        lfo.start();
        this.activeSfxNodes.push(lfo, lfoG);
      }
      const birdTimer = window.setInterval(() => {
        if (!this.ctx || !this.sfxBus || this.muted) return;
        if (Math.random() < 0.65) this.triggerBirdChirp();
      }, 2400);
      this.activeTimers.push(birdTimer);
    } else if (mood === 'food') {
      // Cozy restaurant murmur + ceramic clinks + soft wok sizzle
      const chatter = this.createLoopingNoise('bandpass', 620, 1.2, 0.14);
      if (chatter) {
        const lfo = this.ctx.createOscillator();
        const lfoG = this.ctx.createGain();
        lfo.frequency.value = 0.7;
        lfoG.gain.value = 140;
        lfo.connect(lfoG);
        lfoG.connect(chatter.filt.frequency);
        lfo.start();
        this.activeSfxNodes.push(lfo, lfoG);
      }
      const diningTimer = window.setInterval(() => {
        if (!this.ctx || !this.sfxBus || this.muted) return;
        const r = Math.random();
        if (r < 0.48) this.triggerCeramicClink();
        else if (r < 0.80) this.triggerWokSizzle();
      }, 1500);
      this.activeTimers.push(diningTimer);
    } else if (mood === 'tech') {
      // Soft Shenzhen skyline hum + hexacopter drone propeller whir
      this.createLoopingNoise('bandpass', 320, 0.8, 0.12);
      const rotor = this.ctx.createOscillator();
      const rotorF = this.ctx.createBiquadFilter();
      const rotorG = this.ctx.createGain();
      rotor.type = 'sawtooth';
      rotor.frequency.value = 148;
      rotorF.type = 'bandpass';
      rotorF.frequency.value = 340;
      rotorF.Q.value = 3.0;
      rotorG.gain.value = 0.045;

      const lfo = this.ctx.createOscillator();
      const lfoG = this.ctx.createGain();
      lfo.frequency.value = 0.45;
      lfoG.gain.value = 12;
      lfo.connect(lfoG);
      lfoG.connect(rotor.frequency);

      rotor.connect(rotorF);
      rotorF.connect(rotorG);
      rotorG.connect(this.sfxBus);
      rotor.start();
      lfo.start();
      this.activeSfxNodes.push(rotor, rotorF, rotorG, lfo, lfoG);
    } else if (mood === 'harbour') {
      // Gentle lapping harbour waves + occasional distant warm ferry horn
      const waves = this.createLoopingNoise('lowpass', 360, 0.9, 0.22);
      if (waves) {
        const lfo = this.ctx.createOscillator();
        const lfoG = this.ctx.createGain();
        lfo.frequency.value = 0.22;
        lfoG.gain.value = 160;
        lfo.connect(lfoG);
        lfoG.connect(waves.filt.frequency);
        lfo.start();
        this.activeSfxNodes.push(lfo, lfoG);
      }
      const hornTimer = window.setInterval(() => {
        if (!this.ctx || !this.sfxBus || this.muted) return;
        if (Math.random() < 0.45) this.triggerFerryHorn();
      }, 6500);
      this.activeTimers.push(hornTimer);
    }
  }

  private triggerRailClick(delaySec: number, amp: number): void {
    if (!this.ctx || !this.noiseBuf || !this.sfxBus) return;
    const t = this.ctx.currentTime + delaySec;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = 1150;
    filt.Q.value = 2.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.24 * amp, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.065);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.sfxBus);
    src.start(t, Math.random() * 2.0, 0.08);
  }

  private triggerPylonWhoosh(): void {
    if (!this.ctx || !this.noiseBuf || !this.sfxBus) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(900, t);
    filt.frequency.exponentialRampToValueAtTime(220, t + 0.34);
    filt.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.36);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.sfxBus);
    src.start(t, Math.random() * 2.0, 0.4);
  }

  private triggerBirdChirp(): void {
    if (!this.ctx || !this.sfxBus) return;
    const base = 2400 + Math.random() * 1400;
    const chirps = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < chirps; i++) {
      const t = this.ctx.currentTime + i * 0.13;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.exponentialRampToValueAtTime(base * 1.28, t + 0.045);
      osc.frequency.exponentialRampToValueAtTime(base * 0.94, t + 0.095);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.045, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0004, t + 0.105);
      osc.connect(g);
      if (this.reverb) g.connect(this.reverb);
      else g.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + 0.12);
    }
  }

  private triggerCeramicClink(): void {
    if (!this.ctx || !this.sfxBus) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 2850 + Math.random() * 1200;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.06, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0004, t + 0.16);
    osc.connect(g);
    if (this.reverb) g.connect(this.reverb);
    else g.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + 0.18);
  }

  private triggerWokSizzle(): void {
    if (!this.ctx || !this.noiseBuf || !this.sfxBus) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'highpass';
    filt.frequency.value = 3400;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0005, t);
    g.gain.linearRampToValueAtTime(0.065, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.85);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.sfxBus);
    src.start(t, Math.random() * 2.0, 0.9);
  }

  private triggerFerryHorn(): void {
    if (!this.ctx || !this.sfxBus) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 118;
    filt.type = 'lowpass';
    filt.frequency.value = 280;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.055, t + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0004, t + 2.4);
    osc.connect(filt);
    filt.connect(g);
    if (this.reverb) g.connect(this.reverb);
    else g.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + 2.5);
  }

  private createPinkNoise(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
        b6 = white * 0.115926;
      }
    }
    return buf;
  }

  private createImpulseResponse(ctx: AudioContext, duration: number, decay: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * duration);
    const buf = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return buf;
  }
}

export const soundEngine = new SoundEngine();
