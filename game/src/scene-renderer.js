// Renders one panel of the market: awning, bunting, shelf rows and all
// fifty stall objects. The altered panel applies the ledger's changes —
// an object removed, recoloured, moved, resized, flipped or added —
// while the original panel shows the stall exactly as the keeper left it.

import { PANEL_W, PANEL_H } from './scene-data.js';
import { drawStallObject } from './stall-objects.js';

export function alteredObject(obj, diff, paletteLen) {
  if (!diff) return obj;
  const o = { ...obj };
  if (diff.kind === 'moved') { o.x += diff.dx; o.y += diff.dy; }
  if (diff.kind === 'resized') o.s = obj.s * diff.scaleMul;
  if (diff.kind === 'recoloured') o.c = (obj.c + diff.colourShift) % paletteLen;
  if (diff.kind === 'flipped') o.flip = !obj.flip;
  return o;
}

function drawBackdrop(ctx, set) {
  ctx.fillStyle = set.wall; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // Vertical wall boards in alternating shade.
  for (let x = 0; x < PANEL_W; x += 42) {
    ctx.fillStyle = (x / 42) % 2 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.09)';
    ctx.fillRect(x, 0, 42, PANEL_H);
  }
  // Striped awning with a scalloped hem.
  for (let x = 0, i = 0; x < PANEL_W; x += 37, i++) {
    ctx.fillStyle = i % 2 ? set.awningB : set.awningA;
    ctx.fillRect(x, 0, 37, 44);
    ctx.beginPath(); ctx.arc(x + 18.5, 44, 18.5, 0, Math.PI); ctx.fill();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(0, 0, PANEL_W, 7);
  // Bunting strung under the awning.
  for (let row = 0; row < 2; row++) {
    const y0 = 58 + row * 4, sag = 16 + row * 7;
    ctx.strokeStyle = 'rgba(20,14,8,0.75)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(PANEL_W / 2, y0 + sag * 2, PANEL_W + 6, y0); ctx.stroke();
    for (let i = 0; i < 14; i++) {
      const t = (i + 0.5) / 14;
      const x = -6 + t * (PANEL_W + 12);
      const y = y0 + sag * 2 * 2 * t * (1 - t);
      ctx.fillStyle = set.palette[(i + row * 3) % set.palette.length];
      ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x + 9, y); ctx.lineTo(x, y + 17);
      ctx.closePath(); ctx.fill();
    }
  }
  // Shelf planks under each object row, with brackets.
  for (const ry of [92, 164, 236, 308, 380]) {
    ctx.fillStyle = set.shelf; ctx.fillRect(10, ry + 27, PANEL_W - 20, 8);
    ctx.fillStyle = 'rgba(255,235,190,0.25)'; ctx.fillRect(10, ry + 27, PANEL_W - 20, 2.4);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (let x = 34; x < PANEL_W - 20; x += 116) ctx.fillRect(x, ry + 35, 7, 13);
  }
  // Patterned rug along the bottom and stall posts at the edges.
  ctx.fillStyle = set.rug; ctx.fillRect(0, PANEL_H - 30, PANEL_W, 30);
  ctx.fillStyle = set.glow;
  for (let x = 16; x < PANEL_W; x += 34) {
    ctx.save(); ctx.translate(x, PANEL_H - 15); ctx.rotate(Math.PI / 4);
    ctx.globalAlpha = 0.75; ctx.fillRect(-5, -5, 10, 10); ctx.restore();
  }
  ctx.globalAlpha = 1;
  for (const x of [0, PANEL_W - 13]) {
    ctx.fillStyle = '#4c3018'; ctx.fillRect(x, 0, 13, PANEL_H);
    ctx.fillStyle = 'rgba(255,235,190,0.18)'; ctx.fillRect(x + 2, 0, 3, PANEL_H);
  }
  // String lights glowing between the posts.
  for (let i = 0; i < 12; i++) {
    const x = 30 + i * 49, y = 66 + Math.sin(i * 1.7) * 5;
    const g = ctx.createRadialGradient(x, y, 1, x, y, 13);
    g.addColorStop(0, 'rgba(255,226,160,0.85)'); g.addColorStop(1, 'rgba(255,226,160,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe9b0'; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
  }
}

// Draw the whole scene into panel-local coordinates. Caller sets the
// transform (panel position, lens zoom) before calling.
export function drawScene(ctx, set, diffs, side) {
  drawBackdrop(ctx, set);
  const byObj = new Map(diffs.map((d) => [d.obj, d]));
  for (const obj of set.objects) {
    const diff = byObj.get(obj.id);
    if (side === 'original' && diff && diff.kind === 'added') continue;
    if (side === 'altered' && diff && diff.kind === 'removed') continue;
    const shown = side === 'altered' ? alteredObject(obj, diff, set.palette.length) : obj;
    // Soft shadow where the object meets its shelf.
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(shown.x, shown.y + 26 * shown.s, 20 * shown.s, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    drawStallObject(ctx, shown, set.palette);
  }
}

// Gold numbered ring on a found difference, drawn in both panels.
export function drawFoundMarker(ctx, x, y, number, pulse = 0) {
  const r = 27 + pulse * 3;
  ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 4;
  ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 5;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffd23f';
  ctx.beginPath(); ctx.arc(x + r * 0.72, y - r * 0.72, 11.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7a4d00'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#4a2f00';
  ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(number), x + r * 0.72, y - r * 0.72 + 0.5);
}

export function drawHintRing(ctx, x, y, t) {
  const r = 30 + Math.sin(t * 6) * 6;
  ctx.strokeStyle = 'rgba(94,234,212,0.95)'; ctx.lineWidth = 4;
  ctx.setLineDash([9, 7]); ctx.lineDashOffset = -t * 40;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
}

export function drawWrongMark(ctx, x, y, age) {
  const a = Math.max(0, 1 - age / 0.9);
  ctx.strokeStyle = `rgba(239,68,68,${a})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
  ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13);
  ctx.stroke();
}
