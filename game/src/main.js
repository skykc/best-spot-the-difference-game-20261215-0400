// Pasar Malam Ledger — entry point. Wires the state, renderer, lens and
// HUD together, runs the frame loop, and offers ?demo= scenes so the
// screenshots are real renders of this exact game mid-hunt.

import { GameState } from './game-state.js';
import { drawScene, drawFoundMarker, drawHintRing, drawWrongMark } from './scene-renderer.js';
import { drawHud, drawFoundLog, drawFooter, drawIntro, drawComplete, drawPaused, LAYOUT } from './hud-log.js';
import { InputLens } from './input-lens.js';
import { soundFound, soundWrong, soundHint, soundComplete, soundClick, toggleMute, muted } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = new GameState();
const wrongMarks = []; // {side, lx, ly, at}
const floaters = [];   // {x, y, text, at, colour}
let clock = 0;

function beginSet(idx) {
  state.startSet(idx);
  state.screen = 'hunt';
  wrongMarks.length = 0;
  floaters.length = 0;
}

function press(x, y, viaKeyboard = false) {
  if (state.screen === 'intro') { soundClick(); beginSet(0); return; }
  if (state.screen === 'complete') { soundClick(); beginSet(state.setIdx + 1); return; }
  if (state.screen === 'final') {
    state.score = 0; state.totalFound = 0; state.unlocked = 1;
    soundClick(); beginSet(0); return;
  }
  if (state.paused) return;
  const hit = lens.panelAt(x, y);
  if (!hit) return;
  const result = state.guess(hit.lx, hit.ly);
  if (result.ok) {
    soundFound(state.streak);
    floaters.push({
      x, y: y - 34, at: clock, colour: '#ffd23f',
      text: `+${result.gained}${state.multiplier > 1 ? `  ×${state.multiplier}` : ''}`,
    });
    if (result.done) soundComplete();
  } else {
    soundWrong();
    wrongMarks.push({ side: hit.side, lx: hit.lx, ly: hit.ly, at: clock });
    floaters.push({ x, y: y - 30, at: clock, colour: '#ff7b72', text: '−5s' });
  }
}

const lens = new InputLens(canvas, {
  onPress: press,
  onHint() {
    const d = state.useHint();
    if (d) { soundHint(); floaters.push({ x: 640, y: 96, at: clock, colour: '#5eead4', text: 'hint −10s' }); }
  },
  onPause() { if (state.screen === 'hunt') state.paused = !state.paused; },
  onRestart() { if (state.screen === 'hunt' || state.screen === 'complete') beginSet(state.setIdx); },
  onMute() { toggleMute(); },
  onSet(idx) { if (idx < state.unlocked) beginSet(idx); },
});

function drawPanel(side, origin) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(origin.x, origin.y, LAYOUT.panelW, LAYOUT.panelH, 14);
  ctx.clip();
  ctx.translate(origin.x, origin.y);
  drawScene(ctx, state.set, state.diffs, side);
  // Found markers in both panels, numbered in the order found.
  for (const d of state.diffs) {
    const order = state.found.get(d.id);
    if (!order) continue;
    const o = state.set.objects[d.obj];
    const mx = side === 'altered' ? o.x + d.dx : o.x;
    const my = side === 'altered' ? o.y + d.dy : o.y;
    drawFoundMarker(ctx, mx, my, order, Math.max(0, 1 - (clock % 2)) * 0.4);
  }
  if (state.hintDiff) {
    const o = state.set.objects[state.hintDiff.obj];
    const hx = side === 'altered' ? o.x + state.hintDiff.dx : o.x;
    const hy = side === 'altered' ? o.y + state.hintDiff.dy : o.y;
    drawHintRing(ctx, hx, hy, clock);
  }
  for (const w of wrongMarks) {
    if (w.side === side) drawWrongMark(ctx, w.lx, w.ly, clock - w.at);
  }
  ctx.restore();
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(origin.x, origin.y, LAYOUT.panelW, LAYOUT.panelH, 14);
  ctx.stroke();
}

function drawFloaters() {
  ctx.font = 'bold 22px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const f of floaters) {
    const age = clock - f.at;
    if (age > 1.4) continue;
    ctx.globalAlpha = 1 - age / 1.4;
    ctx.fillStyle = f.colour;
    ctx.fillText(f.text, f.x, f.y - age * 34);
  }
  ctx.globalAlpha = 1;
}

function frame(now) {
  const dt = Math.min(0.05, (now - (frame.last || now)) / 1000);
  frame.last = now;
  clock += dt;
  state.tick(dt);
  // Night-market backdrop behind everything.
  const g = ctx.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, '#171233'); g.addColorStop(0.6, '#241743'); g.addColorStop(1, '#120d22');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 720);
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = `rgba(255,240,200,${0.25 + ((i * 37) % 10) / 18})`;
    ctx.fillRect((i * 173) % 1280, (i * 61) % 96, 2, 2);
  }
  drawHud(ctx, state, muted);
  drawPanel('original', LAYOUT.left);
  drawPanel('altered', LAYOUT.right);
  drawFoundLog(ctx, state);
  drawFooter(ctx);
  lens.drawMagnifier(ctx, state);
  drawFloaters();
  if (state.screen === 'intro') drawIntro(ctx, state);
  if (state.screen === 'complete') drawComplete(ctx, state, false);
  if (state.screen === 'final') drawComplete(ctx, state, true);
  if (state.paused && state.screen === 'hunt') drawPaused(ctx);
  requestAnimationFrame(frame);
}

// Demo scenes for screenshots: the real game, pre-played to a moment.
function applyDemo(name) {
  const findFirst = (n) => {
    for (let i = 0; i < n; i++) {
      const d = state.diffs[i];
      const o = state.set.objects[d.obj];
      state.elapsed += 4;
      state.guess(o.x, o.y);
    }
  };
  if (name === 'cover') {
    state.unlocked = 4; beginSet(2);
    findFirst(7);
    state.streak = 5; state.lastFindAt = state.elapsed;
    state.score = 1750; state.timeLeft = 212;
    lens.x = 322; lens.y = 330; lens.inside = false;
  } else if (name === 'early') {
    beginSet(0);
    findFirst(1);
    state.timeLeft = 281;
    const o = state.set.objects[state.diffs[3].obj];
    lens.x = LAYOUT.right.x + o.x; lens.y = LAYOUT.right.y + o.y; lens.inside = true;
  } else if (name === 'dense') {
    state.unlocked = 4; beginSet(3);
    findFirst(5);
    state.streak = 3; state.lastFindAt = state.elapsed;
    state.score = 2900; state.timeLeft = 196;
  } else if (name === 'complete') {
    state.unlocked = 4; beginSet(1);
    state.score = 900;
    findFirst(state.diffs.length);
    state.elapsed = 132; state.clicks = 14; state.wrong = 2;
  } else if (name === 'intro') {
    state.screen = 'intro';
  }
}

const demo = new URLSearchParams(location.search).get('demo');
if (demo) applyDemo(demo);
requestAnimationFrame(frame);
