// The frame around the hunt: title bar with the big differences-left
// counter, timer, score and streak; panel labels; the keeper's running
// found-log under the panels; and the scale footer printed on every frame.

import { TOTAL_DIFFERENCES, TOTAL_OBJECTS } from './scene-data.js';
import { formatTime } from './game-state.js';

export const FOOTER =
  `4 named sets · ${TOTAL_DIFFERENCES} differences · ${TOTAL_OBJECTS} stall objects · ` +
  '6 difference kinds · streak ×3 · hint −10s · wrong click −5s';

export const LAYOUT = {
  left: { x: 24, y: 104 },
  right: { x: 660, y: 104 },
  panelW: 596, panelH: 452,
};

function pill(ctx, x, y, w, label, value, accent = '#ffd23f') {
  ctx.fillStyle = 'rgba(16,12,28,0.82)';
  ctx.beginPath(); ctx.roundRect(x, y, w, 52, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(255,210,63,0.4)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#cbb8e8'; ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + 14);
  ctx.fillStyle = accent; ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText(value, x + w / 2, y + 37);
}

export function drawHud(ctx, state, muted) {
  // Title block, left.
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe9b0'; ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('Pasar Malam Ledger', 26, 34);
  ctx.fillStyle = '#cbb8e8'; ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText(`Set ${state.set.id} of 4 — ${state.set.name}: ${state.set.tagline}`, 27, 66);
  // The counter the whole game turns on.
  pill(ctx, 512, 14, 256, 'DIFFERENCES LEFT', String(state.left), '#ffd23f');
  pill(ctx, 780, 14, 112, 'TIME', formatTime(state.timeLeft), state.timeLeft < 45 ? '#ff7b72' : '#a7f3d0');
  pill(ctx, 904, 14, 112, 'SCORE', String(state.score));
  const streakText = state.multiplier > 1 ? `×${state.multiplier} STREAK ${state.streak}` : `streak ${state.streak}`;
  pill(ctx, 1028, 14, 150, 'COMBO', streakText, state.multiplier > 1 ? '#ffbe0b' : '#cbb8e8');
  pill(ctx, 1190, 14, 66, 'HINTS', String(state.hintsLeft), '#5eead4');
  // Panel labels.
  ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9b0';
  ctx.fillText('ORIGINAL STALL', LAYOUT.left.x + LAYOUT.panelW / 2, 92);
  ctx.fillStyle = '#ffb3a7';
  ctx.fillText(`WITH ${state.diffs.length} DIFFERENCES`, LAYOUT.right.x + LAYOUT.panelW / 2, 92);
  if (muted) {
    ctx.fillStyle = '#ff7b72'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'right';
    ctx.fillText('MUTED (M)', 1254, 82);
  }
}

export function drawFoundLog(ctx, state) {
  const y = 568;
  ctx.fillStyle = 'rgba(16,12,28,0.85)';
  ctx.beginPath(); ctx.roundRect(24, y, 1232, 66, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(255,210,63,0.35)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(`Found so far (${state.found.size}/${state.diffs.length}):`, 42, y + 20);
  ctx.fillStyle = '#f3e9d2'; ctx.font = 'italic 14.5px Georgia, serif';
  const entries = state.foundLog.length
    ? state.foundLog.map((log, i) => `${i + 1}. ${log}`).join('  ·  ')
    : 'nothing yet — click anything that changed between the two stalls…';
  // Wrap the log over two lines by words, keeping the newest entries.
  const words = entries.split(' ');
  const lines = [''];
  for (const w of words) {
    if (ctx.measureText(lines[lines.length - 1] + ' ' + w).width > 1190) lines.push(w);
    else lines[lines.length - 1] += (lines[lines.length - 1] ? ' ' : '') + w;
  }
  const shown = lines.slice(-2);
  ctx.fillText(shown[0], 42, y + 41);
  if (shown[1]) ctx.fillText(shown[1], 42, y + 59);
  // Controls reminder at the right of the log strip.
  ctx.textAlign = 'right'; ctx.fillStyle = '#9d8fc0'; ctx.font = '13px Georgia, serif';
  ctx.fillText('click either panel · H hint · P pause · R restart · 1–4 sets · arrows + Enter', 1240, y + 20);
}

export function drawFooter(ctx) {
  ctx.fillStyle = '#120d22'; ctx.fillRect(0, 684, 1280, 36);
  ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 16.5px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(FOOTER, 640, 703);
}

function overlay(ctx) {
  ctx.fillStyle = 'rgba(10,7,20,0.78)'; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#1d1733';
  ctx.beginPath(); ctx.roundRect(290, 96, 700, 500, 22); ctx.fill();
  ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2.6; ctx.stroke();
}

export function drawIntro(ctx, state) {
  overlay(ctx);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe9b0'; ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('Pasar Malam Ledger', 640, 158);
  ctx.fillStyle = '#cbb8e8'; ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText('52 differences hiding in 4 named night-market sets', 640, 198);
  ctx.fillStyle = '#f3e9d2'; ctx.font = '17.5px Georgia, serif';
  const story = [
    'The keeper swears nothing moved while she poured the tea.',
    'The ledger disagrees: lanterns vanished, jars changed colour,',
    'and the ginger cat is not where anyone left it.',
    '',
    'Click a change in either panel. Fast finds build a ×3 streak.',
    'Wrong click −5s · Hint (H) −10s · Hover for the magnifier.',
    'Keyboard: arrows move the lens, Enter guesses, P pauses.',
  ];
  story.forEach((line, i) => ctx.fillText(line, 640, 246 + i * 27));
  // Set list with counts.
  ctx.font = 'bold 17px Georgia, serif';
  ['1 Lantern Row — 10', '2 Spice & Silk — 12', '3 Tea House Corner — 14', '4 Midnight Closing — 16']
    .forEach((s, i) => {
      ctx.fillStyle = i < state.unlocked ? '#a7f3d0' : '#6f6390';
      ctx.fillText(s, 640, 452 + i * 26);
    });
  ctx.fillStyle = '#ffd23f';
  ctx.beginPath(); ctx.roundRect(520, 548, 240, 40, 20); ctx.fill();
  ctx.fillStyle = '#4a2f00'; ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('▶  Start the hunt', 640, 569);
}

export function drawComplete(ctx, state, final) {
  overlay(ctx);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe9b0'; ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(final ? 'The ledger balances!' : `${state.set.name} — cleared!`, 640, 170);
  ctx.font = '54px Georgia, serif'; ctx.fillStyle = '#ffd23f';
  ctx.fillText('★'.repeat(state.stars) + '☆'.repeat(3 - state.stars), 640, 232);
  ctx.fillStyle = '#f3e9d2'; ctx.font = '20px Georgia, serif';
  const rows = final ? [
    `All 52 differences found across the 4 sets`,
    `Final score ${state.score} · best streak ${state.bestStreak}`,
    `Last set: ${formatTime(state.elapsed)} · accuracy ${state.accuracy}%`,
    'The keeper owes you a free teh panas.',
  ] : [
    `${state.diffs.length} differences found in ${formatTime(state.elapsed)}`,
    `Accuracy ${state.accuracy}% · best streak ${state.bestStreak}`,
    `Set score ${state.setScore} · total ${state.score}`,
    `Next: Set ${state.set.id + 1} — more stalls, more secrets.`,
  ];
  rows.forEach((line, i) => ctx.fillText(line, 640, 300 + i * 38));
  ctx.fillStyle = '#ffd23f';
  ctx.beginPath(); ctx.roundRect(500, 500, 280, 44, 22); ctx.fill();
  ctx.fillStyle = '#4a2f00'; ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(final ? '▶  Play again (Enter)' : '▶  Next set (Enter)', 640, 523);
}

export function drawPaused(ctx) {
  ctx.fillStyle = 'rgba(10,7,20,0.6)'; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#ffe9b0'; ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('Paused — the tea is getting cold', 640, 340);
  ctx.fillStyle = '#cbb8e8'; ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText('Press P to keep hunting', 640, 392);
}
