// A small toy-xylophone made with Web Audio. No sound files needed.

const SEMITONES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11, "C'": 12 };
const LOW_C = 523.25; // One octave above middle C: clear on a phone speaker.

// Each partial: pitch multiple, loudness, seconds to fade.
// Metal bars ring with these uneven multiples, which is what makes them "ting".
const PARTIALS = [
  [1, 0.6, 1.5],
  [2.76, 0.16, 0.5],
  [5.4, 0.07, 0.18],
];

let ctx = null;
let out = null;

function setup() {
  if (ctx) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  // Asks iOS to play even when the silent switch is on (where supported).
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
  } catch { /* older iPhones: the install page says to turn silent mode off */ }

  ctx = new AudioCtx();

  // One note is loud enough next to a real xylophone, and many fingers at
  // once are turned down instead of getting louder.
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -9;
  limiter.knee.value = 6;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.2;

  // A soft ceiling: whatever happens above, the sound can never distort harshly.
  const ceiling = ctx.createWaveShaper();
  ceiling.curve = Float32Array.from({ length: 2049 }, (_, i) => 0.85 * Math.tanh((i / 1024 - 1) * 4));

  const quarter = ctx.createGain(); // the curve above covers -4 to 4
  quarter.gain.value = 0.25;

  out = ctx.createGain();
  out.gain.value = 0.7;
  out.connect(limiter);
  limiter.connect(quarter);
  quarter.connect(ceiling);
  ceiling.connect(ctx.destination);
}

// Must be called from a touch. iOS also pauses audio when the phone is locked,
// so this runs on every touch, not only the first.
export function wakeAudio() {
  setup();
  if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
}

// Pausing when the app is hidden avoids an iOS bug where sound stays silent
// after coming back. The next touch wakes it again.
export function sleepAudio() {
  if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
}

export function playNote(note, { volume = 1, delay = 0 } = {}) {
  if (!ctx) return;
  const start = ctx.currentTime + delay + 0.005;
  const base = LOW_C * 2 ** (SEMITONES[note] / 12);

  for (const [multiple, loudness, fade] of PARTIALS) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = base * multiple;
    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(loudness * volume, start + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, start + fade);
    osc.connect(env);
    env.connect(out);
    osc.start(start);
    osc.stop(start + fade + 0.05);
  }
}

// A little run of notes, used for the present and the celebration.
export function playRun(notes, gap = 0.11, volume = 0.7) {
  notes.forEach((note, i) => playNote(note, { volume, delay: i * gap }));
}
