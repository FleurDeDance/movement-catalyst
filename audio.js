/* ==========================================================================
   Movement Catalyst — Harmonic Studio Audio Engine (audio.js)
   Fleur de Dance Studio • Zero-Dependency Web Audio API
   - Warm acoustic marimba/bell harmonics tailored to each of the 5 Laban lenses
   - Tactile Contrast Flip arpeggio, subtle Lock click, & Phase Complete chord
   - iOS / Safari safe synchronous ensureContext() + async readyContext()
   - Ironclad stopAllAudio() for Fleur de Dance exit cutoff compliance
   ========================================================================== */

(() => {
  "use strict";

  const LENS_PROFILES = {
    body: {
      // Warm grounded terracotta fifth (D4 + A4)
      freqs: [293.66, 440.0, 587.33],
      gains: [0.11, 0.065, 0.025],
      decay: 0.95,
      filterStart: 1200,
      filterEnd: 420
    },
    effort: {
      // Crisp dynamic amber strike (E4 + B4 + E5)
      freqs: [329.63, 493.88, 659.25],
      gains: [0.1, 0.06, 0.032],
      decay: 0.68,
      filterStart: 2200,
      filterEnd: 680
    },
    shape: {
      // Sculptural resonant jade triad (C4 + G4 + D5)
      freqs: [261.63, 392.0, 587.33],
      gains: [0.095, 0.06, 0.032],
      decay: 1.05,
      filterStart: 1650,
      filterEnd: 560
    },
    space: {
      // Expansive airy sapphire chord (F4 + C5 + G5)
      freqs: [349.23, 523.25, 783.99],
      gains: [0.085, 0.055, 0.028],
      decay: 1.15,
      filterStart: 2400,
      filterEnd: 820
    },
    catalyst: {
      // Shimmering amethyst overtone (A4 + E5 + B5)
      freqs: [440.0, 659.25, 987.77],
      gains: [0.08, 0.05, 0.026],
      decay: 1.1,
      filterStart: 2600,
      filterEnd: 900
    }
  };

  class CatalystAudioEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    setEnabled(val) {
      this.enabled = Boolean(val);
      if (!this.enabled) this.stopAllAudio();
    }

    ensureContext() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!this.ctx) this.ctx = new AudioCtx();
        if (this.ctx.state === "suspended" || this.ctx.state === "interrupted") {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx;
      } catch {
        return null;
      }
    }

    async readyContext() {
      const ctx = this.ensureContext();
      if (!ctx) return null;
      if (ctx.state === "suspended" || ctx.state === "interrupted") {
        try {
          await ctx.resume();
        } catch {
          return null;
        }
      }
      return ctx.state === "running" ? ctx : null;
    }

    async playLensTone(lensId = "effort", volumeScale = 1) {
      if (!this.enabled) return;
      const ctx = await this.readyContext();
      if (!ctx) return;

      const prof = LENS_PROFILES[lensId] || LENS_PROFILES.effort;
      const now = ctx.currentTime;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(prof.filterStart, now);
      filter.frequency.exponentialRampToValueAtTime(prof.filterEnd, now + prof.decay);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(volumeScale, now + 0.015);
      master.gain.exponentialRampToValueAtTime(0.0001, now + prof.decay);

      filter.connect(master);
      master.connect(ctx.destination);

      prof.freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * 0.997, now + prof.decay);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(prof.gains[i], now + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, now + prof.decay * (1 - i * 0.14));

        osc.connect(g);
        g.connect(filter);
        osc.start(now);
        osc.stop(now + prof.decay + 0.05);
      });
    }

    async playFlip() {
      if (!this.enabled) return;
      const ctx = await this.readyContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const notes = [
        { offset: 0, freq: 392.0 },
        { offset: 0.075, freq: 523.25 }
      ];
      notes.forEach(({ offset, freq }) => {
        const start = now + offset;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.075, start + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.46);
      });
    }

    async playLock() {
      if (!this.enabled) return;
      const ctx = await this.readyContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.06);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.045, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    }

    async playPhaseChord() {
      if (!this.enabled) return;
      const ctx = await this.readyContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      [293.66, 440.0, 587.33, 739.99].forEach((freq, idx) => {
        const start = now + idx * 0.055;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.065, start + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 1.15);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 1.2);
      });
    }

    stopAllAudio() {
      if (this.ctx) {
        try {
          this.ctx.suspend().catch(() => {});
        } catch {
          // Ignore
        }
      }
    }
  }

  window.CatalystAudio = new CatalystAudioEngine();
})();
