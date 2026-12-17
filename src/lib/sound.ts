/**
 * Lightweight Web Audio API sound synthesizer for kid-friendly UI feedback.
 * No external audio assets required; safely no-ops during SSR or when muted.
 */

let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === "suspended") {
    void sharedAudioContext.resume();
  }
  return sharedAudioContext;
}

export function playTone(
  frequency: number,
  durationSeconds = 0.14,
  type: OscillatorType = "sine",
  volume = 0.12
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSeconds);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSeconds + 0.02);
}

export function playPopSound(): void {
  playTone(520, 0.09, "triangle", 0.11);
}

export function playSuccessChime(): void {
  playTone(523.25, 0.14, "sine", 0.12);
  setTimeout(() => playTone(659.25, 0.14, "sine", 0.12), 75);
  setTimeout(() => playTone(783.99, 0.22, "triangle", 0.13), 150);
}

export function playGentleOops(): void {
  playTone(260, 0.16, "sine", 0.08);
  setTimeout(() => playTone(210, 0.18, "sine", 0.07), 90);
}

