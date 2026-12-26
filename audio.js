/**
 * QUBBA & GEOMETRY — Web Audio API Period Instrument Synthesizer
 * Synthesizes historically inspired Islamic modal music (Maqamat & Ragas)
 * with authentic microtonal tunings, chamber reverb acoustics, and rhythmic cycles.
 * 100% offline procedural synthesis — zero external audio dependencies.
 */

class ArchitecturalAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.reverbGain = null;
    this.analyser = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = 0.65;
    this.currentMonument = null;
    this.phraseStyle = 'taqsim'; // 'taqsim' (free improvisatory) | 'rhythmic' (with frame drum)
    this.schedulerTimer = null;
    this.stepIndex = 0;
    this.activeDroneNodes = [];
    this.reverbCache = new Map();
    this.bufferCache = new Map();
    this.activeSource = null;
    this.activeTrackGain = null;
    this.fallbackAudioEl = null;
    this.studioPercTimer = null;
    this.studioPercStep = 0;
    this.audioMode = 'synth'; // 'studio' | 'synth'
    this.playToken = 0;
    this.onStateChange = null;
    this.onNoteEvent = null;

    // Microtonal scales expressed in cents above tonic
    this.scales = {
      rast:     [0, 200, 355, 500, 700, 900, 1055, 1200, 1400],
      saba:     [0, 155, 300, 410, 700, 800, 1000, 1200, 1355],
      bayati:   [0, 150, 300, 500, 700, 800, 1000, 1200, 1350],
      hijaz:    [0, 110, 405, 500, 700, 810, 1005, 1200, 1310],
      nahawand: [0, 200, 300, 500, 700, 800, 1100, 1200, 1400],
      segah:    [0, 155, 450, 550, 700, 855, 1055, 1200, 1355],
      bhairav:  [0, 105, 395, 500, 700, 805, 1095, 1200, 1305],
      yaman:    [0, 200, 400, 600, 700, 900, 1100, 1200, 1400],
      darbari:  [0, 200, 315, 500, 700, 815, 1000, 1200, 1400]
    };

    // Monument-specific base pitch & acoustic reverb duration (seconds)
    this.acoustics = {
      'dome-of-the-rock':    { root: 146.83, reverb: 3.4, damp: 0.45, inst: 'oud',      perc: null },
      'qubbat-al-sulaibiya': { root: 174.61, reverb: 2.6, damp: 0.55, inst: 'ney',      perc: null },
      'samanid-mausoleum':   { root: 164.81, reverb: 2.0, damp: 0.62, inst: 'tanbur',   perc: 'daf_soft' },
      'dome-of-soltaniyeh':  { root: 146.83, reverb: 4.8, damp: 0.35, inst: 'qanun',    perc: null },
      'shah-rukn-e-alam':    { root: 138.59, reverb: 3.1, damp: 0.48, inst: 'rabab',    perc: 'daf_soft' },
      'sultan-hassan':       { root: 155.56, reverb: 4.2, damp: 0.40, inst: 'qanun',    perc: 'daf' },
      'gur-e-amir':          { root: 146.83, reverb: 3.6, damp: 0.42, inst: 'setar',    perc: null },
      'sultan-qaitbay':      { root: 164.81, reverb: 2.8, damp: 0.50, inst: 'oud',      perc: 'riqq' },
      'turbe-hurrem-sultan': { root: 146.83, reverb: 3.5, damp: 0.44, inst: 'ney',      perc: 'kudum' },
      'humayuns-tomb':       { root: 130.81, reverb: 3.8, damp: 0.40, inst: 'rabab',    perc: null },
      'itimad-ud-daulah':    { root: 146.83, reverb: 2.9, damp: 0.52, inst: 'sarangi',  perc: null },
      'taj-mahal':           { root: 130.81, reverb: 5.5, damp: 0.32, inst: 'sitar',    perc: 'tabla' }
    };

    // Composed melodic motifs (scale degree, relative beat length, velocity)
    this.motifs = {
      rast:     [[0,1.5,.7],[1,1,.6],[2,1.5,.8],[3,1,.7],[4,2.2,.85],[3,1,.6],[2,1.5,.75],[1,1,.55],[0,2.5,.8],[4,1.2,.7],[5,1,.75],[6,1.5,.8],[7,2.4,.9],[6,1,.65],[4,2,.75],[2,1.5,.6],[0,3,.8]],
      saba:     [[0,2,.7],[1,1.5,.75],[2,1.5,.8],[3,2.5,.9],[2,1.2,.7],[1,1.8,.65],[3,1.4,.85],[4,2.2,.8],[3,1.6,.8],[2,1.4,.7],[1,1.8,.6],[0,3.2,.75]],
      bayati:   [[0,1.2,.75],[1,1,.7],[2,1.2,.8],[3,1.6,.85],[2,1,.65],[1,1,.7],[3,1,.8],[4,1.8,.9],[5,1,.75],[4,1.2,.8],[3,1.2,.7],[2,1,.65],[1,1.4,.7],[0,2.6,.8]],
      hijaz:    [[0,1.2,.8],[1,0.9,.65],[2,1.8,.9],[3,1.2,.75],[4,2,.9],[5,1,.7],[4,1.2,.8],[3,1,.7],[2,1.5,.85],[1,1,.65],[0,2.4,.8],[4,1,.75],[6,1.2,.8],[7,2.2,.9],[6,1,.7],[4,1.4,.75],[2,1.4,.8],[1,0.9,.65],[0,3,.85]],
      nahawand: [[0,1,.8],[2,1,.75],[3,1.2,.8],[4,1.8,.9],[5,1,.75],[4,1,.7],[6,1.4,.85],[7,2,.9],[6,1,.75],[5,1,.7],[4,1.5,.8],[3,1,.65],[2,1.2,.7],[1,1,.65],[0,2.8,.85]],
      segah:    [[0,1.5,.8],[1,1,.65],[2,1.8,.9],[3,1.2,.75],[4,2,.85],[3,1,.65],[2,1.5,.8],[4,1,.75],[5,1.2,.7],[4,1.5,.8],[2,1.2,.75],[0,2.8,.85]],
      bhairav:  [[0,2,.8],[1,1.4,.75],[2,1.6,.85],[3,1.2,.7],[4,2.4,.9],[5,1.4,.75],[4,1.5,.8],[3,1.2,.7],[2,1.8,.8],[1,1.5,.75],[0,3,.85]],
      yaman:    [[6,1.2,.65],[0,1.8,.8],[1,1,.7],[2,1.4,.85],[3,1.2,.75],[4,2,.9],[5,1,.75],[6,1.4,.85],[7,2.2,.9],[6,1,.7],[4,1.5,.8],[3,1.2,.75],[2,1.4,.8],[1,1,.65],[0,2.8,.85]],
      darbari:  [[0,2.4,.85],[1,1.2,.7],[2,2.2,.8],[3,1.5,.75],[4,2.6,.95],[5,1.4,.7],[4,2,.8],[2,2,.8],[1,1.4,.65],[0,3.2,.85],[4,1.4,.75],[6,1.6,.8],[7,2.8,.9],[6,1.4,.7],[5,1.4,.7],[4,2.2,.8],[0,3,.85]]
    };
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume;

      this.reverbGain = this.ctx.createGain();
      this.reverbGain.gain.value = 0.42;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.84;

      // Soft master limiter/compressor to prevent clipping
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 4;

      this.masterGain.connect(comp);
      comp.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
      this.reverbGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  getImpulse(seconds, damp) {
    const key = `${seconds.toFixed(1)}-${damp.toFixed(2)}`;
    if (this.reverbCache.has(key)) return this.reverbCache.get(key);
    const rate = this.ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 2.35);
        const white = Math.random() * 2 - 1;
        lp = lp * (1 - damp) + white * damp;
        data[i] = lp * env * 0.85;
      }
    }
    this.reverbCache.set(key, buf);
    return buf;
  }

  setupReverbForMonument(monumentId) {
    const spec = this.acoustics[monumentId] || { reverb: 3.0, damp: 0.45 };
    if (this.reverbNode) {
      try { this.reverbNode.disconnect(); } catch (_) {}
    }
    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = this.getImpulse(spec.reverb, spec.damp);
    this.reverbNode.connect(this.reverbGain);
  }

  centsToFreq(root, cents) {
    return root * Math.pow(2, cents / 1200);
  }

  stopDrone() {
    this.activeDroneNodes.forEach(({ gain, oscs }) => {
      try {
        const now = this.ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0.0001, now, 0.25);
        setTimeout(() => {
          oscs.forEach(o => { try { o.stop(); o.disconnect(); } catch (_) {} });
          try { gain.disconnect(); } catch (_) {}
        }, 900);
      } catch (_) {}
    });
    this.activeDroneNodes = [];
  }

  startDrone(root, inst) {
    this.stopDrone();
    const now = this.ctx.currentTime;
    const droneGain = this.ctx.createGain();
    droneGain.gain.setValueAtTime(0.0001, now);
    const level = inst === 'sitar' ? 0.085 : inst === 'ney' ? 0.055 : 0.05;
    droneGain.gain.setTargetAtTime(level, now, 0.7);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = inst === 'sitar' ? 1100 : 520;
    lp.Q.value = 1.6;

    // Gentle LFO breathing shimmer on drone filter
    const lfo = this.ctx.createOscillator();
    const lfoAmt = this.ctx.createGain();
    lfo.frequency.value = 0.19;
    lfoAmt.gain.value = 160;
    lfo.connect(lfoAmt);
    lfoAmt.connect(lp.frequency);
    lfo.start(now);

    const ratios = [0.5, 0.74915, 1.0]; // Low root, low fifth, root (Tanpura-style)
    const oscs = [lfo];
    ratios.forEach((r, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = inst === 'sitar' ? 'sawtooth' : 'triangle';
      osc.frequency.value = root * r * (idx === 2 ? 1.0015 : 1);
      const g = this.ctx.createGain();
      g.gain.value = idx === 0 ? 0.55 : idx === 1 ? 0.35 : 0.28;
      osc.connect(g);
      g.connect(lp);
      osc.start(now);
      oscs.push(osc);
    });

    lp.connect(droneGain);
    droneGain.connect(this.masterGain);
    if (this.reverbNode) droneGain.connect(this.reverbNode);
    this.activeDroneNodes.push({ gain: droneGain, oscs });
  }

  // Synthesize a single melodic note tailored to the era's instrument
  playNote(freq, dur, vel, inst) {
    const now = this.ctx.currentTime;
    const out = this.ctx.createGain();
    out.gain.value = vel;
    out.connect(this.masterGain);
    if (this.reverbNode) {
      const wet = this.ctx.createGain();
      wet.gain.value = inst === 'ney' || inst === 'sarangi' ? 0.78 : 0.58;
      out.connect(wet);
      wet.connect(this.reverbNode);
    }

    if (inst === 'oud' || inst === 'tanbur' || inst === 'setar' || inst === 'rabab') {
      // Plucked wooden lute with resonant body filtering & dual course detune
      const detuneAmt = inst === 'setar' ? 2.5 : inst === 'oud' ? 4.5 : 3.5;
      const bodyFreq = inst === 'rabab' ? 210 : inst === 'oud' ? 280 : inst === 'tanbur' ? 360 : 520;
      const cutoffStart = inst === 'setar' ? 3400 : inst === 'tanbur' ? 2800 : inst === 'rabab' ? 1600 : 2200;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoffStart, now);
      filter.frequency.exponentialRampToValueAtTime(340, now + Math.max(0.55, dur * 1.1));
      filter.Q.value = inst === 'setar' ? 3.2 : 1.9;

      const body = this.ctx.createBiquadFilter();
      body.type = 'peaking';
      body.frequency.value = bodyFreq;
      body.gain.value = 6.5;
      body.Q.value = 2.0;

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.32, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.85, dur * 1.45));

      [-detuneAmt, detuneAmt].forEach((d, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = idx === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(freq * (inst === 'rabab' ? 1.012 : 1), now);
        if (inst === 'rabab') osc.frequency.exponentialRampToValueAtTime(freq, now + 0.09);
        osc.detune.value = d;
        osc.connect(filter);
        osc.start(now);
        osc.stop(now + Math.max(0.9, dur * 1.5));
      });

      // Subtle plectrum pluck transient
      this.playNoiseBurst(0.022, inst === 'setar' ? 3200 : 1400, 0.14, out);

      filter.connect(body);
      body.connect(env);
      env.connect(out);
    } else if (inst === 'qanun') {
      // Shimmering trapezoidal zither — crisp dual/triple pluck
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.24, now + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(1.2, dur * 1.8));

      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 240;

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(5200, now);
      lp.frequency.exponentialRampToValueAtTime(900, now + 1.4);

      [0, 5.5, -5.5].forEach((det, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = idx === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.value = freq * (idx === 2 ? 2 : 1); // subtle octave harmonic
        osc.detune.value = det;
        const g = this.ctx.createGain();
        g.gain.value = idx === 2 ? 0.22 : 0.45;
        osc.connect(g);
        g.connect(hp);
        osc.start(now);
        osc.stop(now + Math.max(1.25, dur * 1.85));
      });

      hp.connect(lp);
      lp.connect(env);
      env.connect(out);
    } else if (inst === 'ney') {
      // Breathy end-blown reed flute with air noise & gentle pitch scoop
      const total = Math.max(0.95, dur * 1.35);
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.28, now + 0.22);
      env.gain.setValueAtTime(0.26, now + total * 0.65);
      env.gain.exponentialRampToValueAtTime(0.0008, now + total);

      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 1.985, now); // octave air overtone reed warmth
      osc.frequency.exponentialRampToValueAtTime(freq * 2, now + 0.14);

      const osc2 = this.ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);
      const g2 = this.ctx.createGain();
      g2.gain.value = 0.22;

      // Gentle vibrato
      const vib = this.ctx.createOscillator();
      const vibG = this.ctx.createGain();
      vib.frequency.value = 4.6;
      vibG.gain.value = 5.5;
      vib.connect(vibG);
      vibG.connect(osc.frequency);
      vibG.connect(osc2.frequency);
      vib.start(now);
      vib.stop(now + total);

      // Breath noise channel
      const noiseBuf = this.makeNoiseBuffer(total);
      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq * 2;
      bp.Q.value = 7.5;
      const nGain = this.ctx.createGain();
      nGain.gain.value = 0.28;

      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(env);
      noise.start(now);

      osc.connect(env);
      osc2.connect(g2);
      g2.connect(env);
      env.connect(out);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + total);
      osc2.stop(now + total);
    } else if (inst === 'sarangi') {
      // Expressive bowed spike fiddle (vocal formant filter + slow bow swell)
      const total = Math.max(1.1, dur * 1.4);
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.24, now + 0.26);
      env.gain.setValueAtTime(0.21, now + total * 0.72);
      env.gain.exponentialRampToValueAtTime(0.0008, now + total);

      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq * 1.94, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 2, now + 0.18);

      const vib = this.ctx.createOscillator();
      const vibG = this.ctx.createGain();
      vib.frequency.value = 5.2;
      vibG.gain.value = 8;
      vib.connect(vibG);
      vibG.connect(osc.frequency);
      vib.start(now);
      vib.stop(now + total);

      const f1 = this.ctx.createBiquadFilter();
      f1.type = 'bandpass';
      f1.frequency.value = 680;
      f1.Q.value = 2.4;

      const f2 = this.ctx.createBiquadFilter();
      f2.type = 'peaking';
      f2.frequency.value = 1480;
      f2.gain.value = 7;

      osc.connect(f1);
      f1.connect(f2);
      f2.connect(env);
      env.connect(out);
      osc.start(now);
      osc.stop(now + total);
    } else if (inst === 'sitar') {
      // Sitar with gentle jawari metallic shimmer + gliding meend
      const total = Math.max(1.25, dur * 1.75);
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.26, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0008, now + total);

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(4600, now);
      lp.frequency.exponentialRampToValueAtTime(750, now + total * 0.9);
      lp.Q.value = 4.2; // iconic buzzing resonance

      const body = this.ctx.createBiquadFilter();
      body.type = 'peaking';
      body.frequency.value = 1950;
      body.gain.value = 5.5;
      body.Q.value = 3.0;

      const osc1 = this.ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(freq * 1.98, now);
      osc1.frequency.exponentialRampToValueAtTime(freq * 2, now + 0.14);

      const osc2 = this.ctx.createOscillator();
      osc2.type = 'sawtooth';
      osc2.frequency.value = freq * 4;
      const g2 = this.ctx.createGain();
      g2.gain.value = 0.18;

      this.playNoiseBurst(0.018, 4100, 0.12, out);

      osc1.connect(lp);
      osc2.connect(g2);
      g2.connect(lp);
      lp.connect(body);
      body.connect(env);
      env.connect(out);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + total);
      osc2.stop(now + total);
    }
  }

  playPercussion(kind, isAccent) {
    if (!kind || !this.ctx) return;
    const now = this.ctx.currentTime;
    const out = this.ctx.createGain();
    out.gain.value = isAccent ? 0.28 : 0.16;
    out.connect(this.masterGain);

    if (kind === 'daf' || kind === 'daf_soft' || kind === 'kudum' || kind === 'tabla') {
      if (isAccent) {
        // Warm Dum / Baya bass stroke
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        const base = kind === 'tabla' ? 92 : kind === 'kudum' ? 108 : 78;
        osc.frequency.setValueAtTime(base * 1.9, now);
        osc.frequency.exponentialRampToValueAtTime(base, now + 0.11);
        const env = this.ctx.createGain();
        env.gain.setValueAtTime(0.001, now);
        env.gain.linearRampToValueAtTime(kind === 'daf_soft' ? 0.42 : 0.65, now + 0.008);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.connect(env);
        env.connect(out);
        osc.start(now);
        osc.stop(now + 0.38);
      } else {
        // Tek / crisp rim stroke
        this.playNoiseBurst(0.045, kind === 'tabla' ? 1850 : 1200, 0.28, out);
      }
    } else if (kind === 'riqq') {
      if (isAccent) {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(165, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.08);
        const env = this.ctx.createGain();
        env.gain.setValueAtTime(0.45, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(env);
        env.connect(out);
        osc.start(now);
        osc.stop(now + 0.24);
      }
      // Brass cymbal jingles shimmer
      this.playNoiseBurst(0.075, 6800, isAccent ? 0.22 : 0.14, out);
    }
  }

  makeNoiseBuffer(duration) {
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * duration));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  playNoiseBurst(duration, freq, gainAmt, dest) {
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.makeNoiseBuffer(duration);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq;
    bp.Q.value = 2.4;
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(gainAmt, now);
    env.gain.exponentialRampToValueAtTime(0.0005, now + duration);
    src.connect(bp);
    bp.connect(env);
    env.connect(dest);
    src.start(now);
  }

  // Soft geometric hover chime when user touches a node on the semicircle (only if audio unlocked)
  playHoverTick(index) {
    if (!this.ctx || this.ctx.state !== 'running' || this.isMuted) return;
    const now = this.ctx.currentTime;
    const pentatonic = [0, 200, 355, 500, 700, 900, 1055, 1200];
    const cents = pentatonic[index % pentatonic.length];
    const freq = this.centsToFreq(392, cents);
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.025, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  playMonument(monument) {
    if (!monument) return;
    this.ensureContext();
    this.stop();
    const token = ++this.playToken;
    this.currentMonument = monument;
    this.isPlaying = true;
    this.stepIndex = 0;

    const audioFile = monument.instrument && monument.instrument.audioFile;
    if (audioFile) {
      this.audioMode = 'studio';
      this.playStudioTrack(monument, audioFile, token);
      this.emitState();
      return;
    }

    this.startProceduralSynth(monument);
    this.emitState();
  }

  playHtmlAudioFallback(monument, audioFile, token, spec) {
    try {
      const el = new Audio(audioFile);
      el.loop = true;
      el.volume = this.isMuted ? 0 : this.volume;
      this.fallbackAudioEl = el;
      this.audioMode = 'studio';
      const p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (token !== this.playToken || !this.isPlaying) {
            el.pause();
            el.src = '';
            return;
          }
          this.syncStudioPercussion();
          this.emitState();
        }).catch((err) => {
          if (token !== this.playToken || !this.isPlaying) return;
          if (err && err.name === 'NotAllowedError') {
            // Autoplay blocked (not a missing file) — stay in studio mode and pause cleanly
            this.isPlaying = false;
            this.emitState();
            return;
          }
          this.fallbackAudioEl = null;
          this.startProceduralSynth(monument, spec);
          this.emitState();
        });
      } else {
        this.syncStudioPercussion();
      }
      return true;
    } catch (_) {
      this.fallbackAudioEl = null;
      return false;
    }
  }

  async playStudioTrack(monument, audioFile, token) {
    const spec = this.acoustics[monument.id] || { root: 146.83, reverb: 3.2, damp: 0.45, inst: 'oud', perc: null };
    // When opened directly via file://, skip fetch() (blocked by CORS) so el.play() stays inside the user gesture!
    if (typeof location !== 'undefined' && location.protocol === 'file:') {
      if (!this.playHtmlAudioFallback(monument, audioFile, token, spec)) {
        this.startProceduralSynth(monument, spec);
        this.emitState();
      }
      return;
    }

    try {
      let buffer = this.bufferCache.get(audioFile);
      if (!buffer) {
        const res = await fetch(audioFile);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const arrayBuf = await res.arrayBuffer();
        buffer = await this.ctx.decodeAudioData(arrayBuf);
        this.bufferCache.set(audioFile, buffer);
      }
      if (token !== this.playToken || !this.isPlaying) return;

      this.setupReverbForMonument(monument.id);
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const trackGain = this.ctx.createGain();
      const now = this.ctx.currentTime;
      trackGain.gain.setValueAtTime(0.0001, now);
      trackGain.gain.linearRampToValueAtTime(0.95, now + 0.45);

      source.connect(trackGain);
      trackGain.connect(this.masterGain);
      if (this.reverbNode) {
        const wet = this.ctx.createGain();
        wet.gain.value = 0.12;
        trackGain.connect(wet);
        wet.connect(this.reverbNode);
      }

      source.start(0);
      this.activeSource = source;
      this.activeTrackGain = trackGain;
      this.audioMode = 'studio';
      this.syncStudioPercussion();
      this.emitState();
      return;
    } catch (_) {
      if (token !== this.playToken || !this.isPlaying) return;
      if (!this.playHtmlAudioFallback(monument, audioFile, token, spec)) {
        this.startProceduralSynth(monument, spec);
        this.emitState();
      }
    }
  }

  startProceduralSynth(monument, specOverride) {
    this.audioMode = 'synth';
    const spec = specOverride || this.acoustics[monument.id] || { root: 146.83, reverb: 3.2, damp: 0.45, inst: 'oud', perc: null };
    this.setupReverbForMonument(monument.id);
    this.startDrone(spec.root, spec.inst);

    const scale = this.scales[monument.instrument.modeKey] || this.scales.hijaz;
    const motif = this.motifs[monument.instrument.modeKey] || this.motifs.hijaz;
    const beatSec = 60 / (monument.instrument.tempo || 82);

    const scheduleNext = () => {
      if (!this.isPlaying || this.audioMode !== 'synth' || this.currentMonument?.id !== monument.id) return;
      const [deg, len, vel] = motif[this.stepIndex % motif.length];
      const cents = scale[deg % scale.length];
      const freq = this.centsToFreq(spec.root, cents);

      // Humanize subtle timing & dynamics in taqsim mode
      const styleFactor = this.phraseStyle === 'taqsim' ? (0.94 + Math.random() * 0.18) : 0.88;
      const noteDur = len * beatSec * styleFactor;

      this.playNote(freq, noteDur, vel, spec.inst);
      if (this.phraseStyle === 'rhythmic') {
        const percType = spec.perc || 'daf_soft';
        this.playPercussion(percType, this.stepIndex % 4 === 0 || this.stepIndex % 4 === 3);
      } else if (spec.perc && this.stepIndex % 4 === 0) {
        this.playPercussion(spec.perc, true);
      }

      if (this.onNoteEvent) {
        this.onNoteEvent({ degree: deg, freq, step: this.stepIndex % motif.length, total: motif.length });
      }

      this.stepIndex++;
      // Brief breath pause at end of phrase
      const breath = (this.stepIndex % motif.length === 0) ? 450 : 0;
      this.schedulerTimer = setTimeout(scheduleNext, noteDur * 1000 + breath);
    };

    scheduleNext();
  }

  stopStudioPercussion() {
    if (this.studioPercTimer) {
      clearTimeout(this.studioPercTimer);
      this.studioPercTimer = null;
    }
  }

  syncStudioPercussion() {
    this.stopStudioPercussion();
    if (!this.isPlaying || this.audioMode !== 'studio' || this.phraseStyle !== 'rhythmic' || !this.currentMonument) {
      return;
    }
    const monument = this.currentMonument;
    const spec = this.acoustics[monument.id] || { perc: 'daf_soft' };
    const percType = spec.perc || 'daf_soft';
    const beatMs = (60 / (monument.instrument.tempo || 82)) * 1000;
    this.studioPercStep = 0;

    const tick = () => {
      if (!this.isPlaying || this.audioMode !== 'studio' || this.phraseStyle !== 'rhythmic' || this.currentMonument?.id !== monument.id) {
        return;
      }
      const step = this.studioPercStep % 4;
      const isAccent = step === 0 || step === 3;
      this.playPercussion(percType, isAccent);
      this.studioPercStep++;
      this.studioPercTimer = setTimeout(tick, beatMs);
    };

    tick();
  }

  togglePlay(monument) {
    if (this.isPlaying && (!monument || monument.id === this.currentMonument?.id)) {
      this.stop();
    } else {
      this.playMonument(monument || this.currentMonument);
    }
  }

  setPhraseStyle(style) {
    this.phraseStyle = style;
    this.syncStudioPercussion();
    this.emitState();
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
    if (this.fallbackAudioEl && !this.isMuted) {
      this.fallbackAudioEl.volume = this.volume;
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime, 0.05);
    }
    if (this.fallbackAudioEl) {
      this.fallbackAudioEl.volume = this.isMuted ? 0 : this.volume;
    }
    this.emitState();
  }

  stop() {
    this.isPlaying = false;
    this.playToken++;
    if (this.schedulerTimer) {
      clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.stopStudioPercussion();

    if (this.activeSource) {
      const src = this.activeSource;
      const gain = this.activeTrackGain;
      this.activeSource = null;
      this.activeTrackGain = null;
      try {
        const now = this.ctx.currentTime;
        if (gain) {
          gain.gain.cancelScheduledValues(now);
          gain.gain.setTargetAtTime(0.0001, now, 0.08);
        }
        setTimeout(() => {
          try { src.stop(); src.disconnect(); } catch (_) {}
          try { gain && gain.disconnect(); } catch (_) {}
        }, 380);
      } catch (_) {}
    }

    if (this.fallbackAudioEl) {
      try {
        this.fallbackAudioEl.pause();
        this.fallbackAudioEl.currentTime = 0;
        this.fallbackAudioEl.src = '';
      } catch (_) {}
      this.fallbackAudioEl = null;
    }

    if (this.ctx) this.stopDrone();
    this.emitState();
  }

  getFrequencyData() {
    if (!this.analyser) return null;
    const arr = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(arr);

    // If playing through HTML5 <audio> fallback (file:// CORS), animate gentle musical spectrum
    if (this.isPlaying && this.fallbackAudioEl && !this.fallbackAudioEl.paused && !this.isMuted) {
      let peak = 0;
      for (let i = 0; i < arr.length; i++) if (arr[i] > peak) peak = arr[i];
      if (peak < 8) {
        const t = performance.now() * 0.0022;
        const lvl = Math.max(0.25, this.volume);
        for (let i = 0; i < arr.length; i++) {
          const shape = Math.max(0.08, 1 - i / (arr.length * 0.85));
          const wave = 0.55 + 0.35 * Math.sin(t + i * 0.28) + 0.2 * Math.sin(t * 2.1 - i * 0.17);
          arr[i] = Math.min(255, Math.floor(shape * wave * 165 * lvl));
        }
      }
    }
    return arr;
  }

  emitState() {
    if (this.onStateChange) {
      this.onStateChange({
        isPlaying: this.isPlaying,
        isMuted: this.isMuted,
        phraseStyle: this.phraseStyle,
        audioMode: this.audioMode,
        monument: this.currentMonument
      });
    }
  }
}

window.audioEngine = new ArchitecturalAudioEngine();
