// Short, gentle Web Audio API sound effects only — no background music.

class StorybookSoundFX {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.09,
    delay = 0,
    endFreq?: number
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick(): void {
    this.playTone(660, 0.12, 'triangle', 0.06, 0, 880);
  }

  public playCandleOut(): void {
    // Soft air puff + celebratory chime
    this.playTone(480, 0.14, 'sine', 0.05, 0, 260);
    this.playTone(784, 0.22, 'triangle', 0.08, 0.05, 1046);
  }

  public playStarFound(): void {
    this.playTone(659.25, 0.18, 'sine', 0.08, 0);
    this.playTone(880, 0.22, 'sine', 0.08, 0.08);
    this.playTone(1174.66, 0.34, 'triangle', 0.07, 0.16);
  }

  public playGiftOpen(): void {
    this.playTone(523.25, 0.18, 'triangle', 0.08, 0);
    this.playTone(659.25, 0.2, 'triangle', 0.08, 0.07);
    this.playTone(783.99, 0.24, 'triangle', 0.08, 0.14);
    this.playTone(1046.5, 0.36, 'sine', 0.09, 0.21);
  }

  public playStageComplete(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.32, 'triangle', 0.08, idx * 0.08);
    });
  }

  public playGentleError(): void {
    this.playTone(310, 0.18, 'sine', 0.06, 0, 240);
  }

  public playEnvelopeOpen(): void {
    this.playTone(587.33, 0.28, 'sine', 0.07, 0);
    this.playTone(739.99, 0.32, 'sine', 0.07, 0.1);
    this.playTone(880, 0.45, 'triangle', 0.08, 0.2);
  }
}

export const soundFx = new StorybookSoundFX();
