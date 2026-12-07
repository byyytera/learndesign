let audioCtx: AudioContext | null = null;

export type StudioToneKind = 'click' | 'tab' | 'success' | 'complete' | 'error';

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function scheduleNote(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine',
  endFreq?: number
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration * 0.85);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playStudioTone(
  enabled: boolean,
  kind: StudioToneKind = 'click'
): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    switch (kind) {
      case 'success':
        // Bright, pleasant ascending major triad arpeggio (C5 -> E5 -> G5)
        scheduleNote(ctx, 523.25, 0, 0.16, 0.045, 'triangle');
        scheduleNote(ctx, 659.25, 0.07, 0.18, 0.045, 'triangle');
        scheduleNote(ctx, 783.99, 0.14, 0.28, 0.05, 'sine');
        break;

      case 'complete':
        // Warm celebratory studio resolution (G5 -> B5 -> D6 -> G6 shimmer)
        scheduleNote(ctx, 587.33, 0, 0.14, 0.04, 'triangle');
        scheduleNote(ctx, 739.99, 0.07, 0.16, 0.04, 'triangle');
        scheduleNote(ctx, 880.0, 0.14, 0.2, 0.045, 'sine');
        scheduleNote(ctx, 1174.66, 0.21, 0.34, 0.045, 'sine');
        break;

      case 'error':
        // Gentle, unmistakable descending muted cue (E4 -> C4-soft, non-harsh)
        scheduleNote(ctx, 311.13, 0, 0.15, 0.045, 'triangle', 277.18);
        scheduleNote(ctx, 246.94, 0.11, 0.26, 0.05, 'sine', 207.65);
        break;

      case 'tab':
        scheduleNote(ctx, 440, 0, 0.075, 0.028, 'sine');
        break;

      case 'click':
      default:
        scheduleNote(ctx, 360, 0, 0.06, 0.025, 'sine');
        break;
    }
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}
