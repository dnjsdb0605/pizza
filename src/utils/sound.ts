class SoundManager {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    startOffset = 0,
    endFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playCut() {
    this.playTone(520, 0.09, 'triangle', 0.14, 0, 290);
    this.playTone(760, 0.07, 'sine', 0.08, 0.04, 620);
  }

  public playSliceSelect(selected: boolean) {
    if (selected) {
      this.playTone(440, 0.11, 'sine', 0.15, 0, 660);
    } else {
      this.playTone(480, 0.1, 'sine', 0.11, 0, 320);
    }
  }

  public playSuccess() {
    // Cheerful C-E-G-C arpeggio + coin sparkle
    this.playTone(523.25, 0.14, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.16, 0.09);
    this.playTone(783.99, 0.16, 'triangle', 0.16, 0.18);
    this.playTone(1046.5, 0.28, 'sine', 0.18, 0.27);
    this.playTone(1567.98, 0.22, 'sine', 0.1, 0.36);
  }

  public playGentleWrong() {
    // Friendly soft descending double tone — encouraging, never harsh
    this.playTone(392, 0.18, 'sine', 0.13, 0, 349);
    this.playTone(330, 0.24, 'sine', 0.12, 0.16, 294);
  }

  public playStageComplete() {
    const notes = [523.25, 659.25, 783.99, 659.25, 1046.5];
    const times = [0, 0.11, 0.22, 0.34, 0.45];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.42 : 0.14, 'triangle', 0.16, times[idx]);
    });
  }
}

export const sound = new SoundManager();
