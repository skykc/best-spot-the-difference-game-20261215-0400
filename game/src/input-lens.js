// Mouse and keyboard share one lens: hover to magnify the stall under
// the cursor, click either panel to guess, or drive the lens with the
// arrow keys and press Enter. H hints, P pauses, R restarts the set,
// 1–4 jump between unlocked sets, M mutes.

import { LAYOUT } from './hud-log.js';
import { drawScene } from './scene-renderer.js';

export class InputLens {
  constructor(canvas, hooks) {
    this.canvas = canvas;
    this.hooks = hooks;
    this.x = 640; this.y = 330;
    this.inside = false;
    this.keyboard = false;
    canvas.addEventListener('pointermove', (e) => {
      const p = this.toGame(e);
      this.x = p.x; this.y = p.y; this.inside = true; this.keyboard = false;
    });
    canvas.addEventListener('pointerleave', () => { this.inside = false; });
    canvas.addEventListener('pointerdown', (e) => {
      const p = this.toGame(e);
      this.x = p.x; this.y = p.y;
      hooks.onPress(p.x, p.y);
    });
    window.addEventListener('keydown', (e) => this.onKey(e));
  }

  toGame(e) {
    const r = this.canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (1280 / r.width),
      y: (e.clientY - r.top) * (720 / r.height),
    };
  }

  // Which panel is under a point, and where inside it (panel-local).
  panelAt(x, y) {
    for (const [side, origin] of [['original', LAYOUT.left], ['altered', LAYOUT.right]]) {
      const lx = x - origin.x, ly = y - origin.y;
      if (lx >= 0 && lx < LAYOUT.panelW && ly >= 0 && ly < LAYOUT.panelH) {
        return { side, lx, ly, origin };
      }
    }
    return null;
  }

  onKey(e) {
    const step = e.shiftKey ? 42 : 16;
    const moves = {
      ArrowLeft: [-step, 0], ArrowRight: [step, 0],
      ArrowUp: [0, -step], ArrowDown: [0, step],
    };
    if (moves[e.key]) {
      e.preventDefault();
      this.keyboard = true; this.inside = true;
      this.x = Math.min(1256, Math.max(24, this.x + moves[e.key][0]));
      this.y = Math.min(556, Math.max(104, this.y + moves[e.key][1]));
      return;
    }
    const k = e.key.toLowerCase();
    if (k === 'enter' || k === ' ') { e.preventDefault(); this.hooks.onPress(this.x, this.y, true); }
    else if (k === 'h') this.hooks.onHint();
    else if (k === 'p') this.hooks.onPause();
    else if (k === 'r') this.hooks.onRestart();
    else if (k === 'm') this.hooks.onMute();
    else if (['1', '2', '3', '4'].includes(k)) this.hooks.onSet(Number(k) - 1);
  }

  // The magnifier: redraw the panel under the lens at 1.9× inside a
  // brass-rimmed circle, so small jars and collars are easy to inspect.
  drawMagnifier(ctx, state) {
    if (!this.inside || state.screen !== 'hunt' || state.paused) return;
    const hit = this.panelAt(this.x, this.y);
    if (!hit) return;
    const R = 92, zoom = 1.9;
    ctx.save();
    ctx.beginPath(); ctx.arc(this.x, this.y, R, 0, Math.PI * 2); ctx.clip();
    ctx.translate(this.x, this.y);
    ctx.scale(zoom, zoom);
    ctx.translate(-hit.lx, -hit.ly);
    drawScene(ctx, state.set, state.diffs, hit.side);
    ctx.restore();
    ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(this.x, this.y, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,233,176,0.85)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(this.x, this.y, R - 5, 0, Math.PI * 2); ctx.stroke();
    // Handle angled down-right, and a fine crosshair at the centre.
    ctx.strokeStyle = '#8a5a24'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(this.x + R * 0.72, this.y + R * 0.72);
    ctx.lineTo(this.x + R * 0.72 + 42, this.y + R * 0.72 + 42);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,210,63,0.9)'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(this.x - 12, this.y); ctx.lineTo(this.x + 12, this.y);
    ctx.moveTo(this.x, this.y - 12); ctx.lineTo(this.x, this.y + 12);
    ctx.stroke();
    if (this.keyboard) {
      ctx.fillStyle = '#5eead4'; ctx.font = 'bold 13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('ENTER = guess here', this.x, this.y - R - 14);
    }
  }
}
