// Lightweight Web Audio API sound effects & optional gentle music-box loop
class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicPlaying = false;
    this.musicTimer = null;
    this.noteIndex = 0;
  }

  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.14, type = 'sine', volume = 0.08, delay = 0) {
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  tap(digit = 0) {
    const scale = [523.25, 554.37, 587.33, 622.25, 659.25, 698.46, 739.99, 783.99, 830.61, 880];
    this.playTone(scale[digit % scale.length], 0.12, 'sine', 0.07);
  }

  error() {
    this.playTone(220, 0.15, 'triangle', 0.09, 0);
    this.playTone(185, 0.22, 'triangle', 0.09, 0.11);
  }

  unlock() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 0.28, 'sine', 0.08, i * 0.075);
    });
  }

  bloom() {
    [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
      this.playTone(f, 0.35, 'sine', 0.055, i * 0.06);
    });
  }

  fire() {
    [293.66, 369.99, 440, 587.33].forEach((f, i) => {
      this.playTone(f, 0.35, 'triangle', 0.06, i * 0.055);
    });
  }

  celebrate() {
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      this.playTone(f, 0.32, 'sine', 0.08, i * 0.065);
    });
  }

  swipe() {
    this.playTone(420, 0.08, 'sine', 0.045, 0);
    this.playTone(560, 0.09, 'sine', 0.04, 0.03);
  }

  click() {
    this.playTone(720, 0.08, 'triangle', 0.07, 0);
    this.playTone(960, 0.12, 'sine', 0.06, 0.04);
  }

  toggleMusic() {
    if (this.musicPlaying) {
      this.stopMusic();
      return false;
    }
    this.startMusic();
    return true;
  }

  startMusic() {
    if (this.musicPlaying || this.muted) return;
    this.ensureCtx();
    this.musicPlaying = true;
    // Gentle romantic music-box arpeggio in C/Fmaj7
    const melody = [
      523.25, 659.25, 783.99, 987.77,
      783.99, 659.25, 587.33, 659.25,
      440.00, 523.25, 659.25, 880.00,
      659.25, 523.25, 493.88, 587.33,
    ];
    const step = () => {
      if (!this.musicPlaying) return;
      if (!this.muted) {
        this.playTone(melody[this.noteIndex % melody.length], 0.55, 'sine', 0.03);
      }
      this.noteIndex += 1;
      this.musicTimer = setTimeout(step, 460);
    };
    step();
  }

  stopMusic() {
    this.musicPlaying = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) {
      this.stopMusic();
    }
  }
}

export const sound = new SoundManager();
