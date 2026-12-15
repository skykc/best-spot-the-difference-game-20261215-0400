// Tiny WebAudio blips, synthesised on the spot — no audio files.
// A found difference chimes up the scale with the streak; a wrong click
// thuds; the hint rings like a stall bell. M mutes everything.

let ctx = null;
export let muted = false;

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.12, when = 0) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

export function toggleMute() { muted = !muted; return muted; }
export function soundFound(streak) {
  const base = 523 * Math.pow(2, Math.min(streak, 8) / 12);
  tone(base, 0.16, 'triangle', 0.14);
  tone(base * 1.5, 0.22, 'triangle', 0.12, 0.07);
}
export function soundWrong() { tone(140, 0.2, 'square', 0.07); tone(105, 0.26, 'square', 0.06, 0.05); }
export function soundHint() { tone(1568, 0.3, 'sine', 0.1); tone(2093, 0.4, 'sine', 0.07, 0.09); }
export function soundComplete() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.34, 'triangle', 0.13, i * 0.12));
}
export function soundClick() { tone(880, 0.07, 'triangle', 0.06); }
