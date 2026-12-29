let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.14
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClickSound(enabled: boolean) {
  if (!enabled) return;
  playTone(540, 0, 0.08, 'sine', 0.1);
}

export function playPopSound(enabled: boolean, pitchIndex = 0) {
  if (!enabled) return;
  const notes = [440, 494, 523, 587, 659];
  const freq = notes[pitchIndex % notes.length];
  playTone(freq, 0, 0.11, 'triangle', 0.14);
}

export function playRemoveSound(enabled: boolean) {
  if (!enabled) return;
  playTone(360, 0, 0.09, 'sine', 0.1);
  playTone(280, 0.05, 0.09, 'sine', 0.08);
}

export function playWrongSound(enabled: boolean) {
  if (!enabled) return;
  playTone(300, 0, 0.16, 'triangle', 0.13);
  playTone(230, 0.14, 0.22, 'triangle', 0.12);
}

function playApplauseBurst(ctx: AudioContext, startOffset: number) {
  const sampleRate = ctx.sampleRate;
  const duration = 0.7;
  const bufferSize = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
  const data = buffer.getChannelData(0);

  // Soft rhythmic claps using filtered short noise bursts
  const clapCenters = [0.04, 0.14, 0.22, 0.31, 0.4, 0.5, 0.59];
  for (let i = 0; i < bufferSize; i++) {
    const t = i / sampleRate;
    let env = 0;
    for (const c of clapCenters) {
      const dt = t - c;
      if (dt >= 0 && dt < 0.07) {
        env += Math.exp(-dt * 55) * 0.45;
      }
    }
    data[i] = (Math.random() * 2 - 1) * Math.min(env, 1);
  }

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1400;
  filter.Q.value = 0.9;

  const gain = ctx.createGain();
  gain.gain.value = 0.11;

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(ctx.currentTime + startOffset);
}

export function playSuccessSound(enabled: boolean) {
  if (!enabled) return;
  // Joyful ascending chime
  playTone(523.25, 0, 0.16, 'triangle', 0.14);
  playTone(659.25, 0.11, 0.16, 'triangle', 0.14);
  playTone(783.99, 0.22, 0.18, 'triangle', 0.15);
  playTone(1046.5, 0.33, 0.38, 'triangle', 0.16);
  const ctx = getAudioContext();
  if (ctx) {
    playApplauseBurst(ctx, 0.18);
  }
}

export function playVictoryFanfare(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0, 0.14, 'triangle', 0.14);
  playTone(523.25, 0.15, 0.14, 'triangle', 0.14);
  playTone(659.25, 0.3, 0.18, 'triangle', 0.15);
  playTone(783.99, 0.48, 0.24, 'triangle', 0.15);
  playTone(1046.5, 0.72, 0.55, 'triangle', 0.18);
  const ctx = getAudioContext();
  if (ctx) {
    playApplauseBurst(ctx, 0.45);
  }
}
