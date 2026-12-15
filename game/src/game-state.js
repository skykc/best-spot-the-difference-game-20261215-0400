// Score, timer, streak and progress for one evening at the market.
// Fast finds build a streak multiplier (x2, then x3); a wrong click or a
// hint costs seconds off the clock, never points already earned.

import { SETS } from './scene-data.js';
import { DIFFERENCES } from './differences.js';

export const WRONG_CLICK_SECONDS = 5;
export const HINT_SECONDS = 10;
export const SET_SECONDS = 300;

export class GameState {
  constructor() {
    this.screen = 'intro'; // intro | hunt | complete | final
    this.unlocked = 1;
    this.score = 0;
    this.totalFound = 0;
    this.startSet(0);
  }

  startSet(idx) {
    this.setIdx = idx;
    this.set = SETS[idx];
    this.diffs = DIFFERENCES[idx];
    this.found = new Map(); // diff id -> order found (1-based)
    this.foundLog = [];
    this.timeLeft = SET_SECONDS;
    this.elapsed = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.lastFindAt = -99;
    this.hintsLeft = this.set.hints;
    this.hintDiff = null;
    this.hintUntil = 0;
    this.clicks = 0;
    this.wrong = 0;
    this.paused = false;
    this.setScore = 0;
  }

  get left() { return this.diffs.length - this.found.size; }
  get multiplier() { return this.streak >= 4 ? 3 : this.streak >= 2 ? 2 : 1; }
  get accuracy() { return this.clicks ? Math.round(100 * (this.clicks - this.wrong) / this.clicks) : 100; }
  get stars() { return this.accuracy >= 90 && this.elapsed < 150 ? 3 : this.accuracy >= 70 ? 2 : 1; }

  tick(dt) {
    if (this.screen !== 'hunt' || this.paused) return;
    this.elapsed += dt;
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    if (this.elapsed - this.lastFindAt > 9) this.streak = 0;
    if (this.hintDiff && this.elapsed > this.hintUntil) this.hintDiff = null;
  }

  // A click at panel-local (x, y): nearest unfound difference within
  // reach counts, checking both its original and its altered position.
  guess(x, y) {
    this.clicks++;
    let best = null, bestD = 40;
    for (const d of this.diffs) {
      if (this.found.has(d.id)) continue;
      const o = this.set.objects[d.obj];
      for (const [px, py] of [[o.x, o.y], [o.x + d.dx, o.y + d.dy]]) {
        const dist = Math.hypot(px - x, py - y);
        if (dist < bestD) { bestD = dist; best = d; }
      }
    }
    if (!best) {
      this.wrong++;
      this.streak = 0;
      this.timeLeft = Math.max(0, this.timeLeft - WRONG_CLICK_SECONDS);
      return { ok: false };
    }
    this.streak = this.elapsed - this.lastFindAt <= 9 ? this.streak + 1 : 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    this.lastFindAt = this.elapsed;
    const gained = 100 * this.multiplier;
    this.score += gained;
    this.setScore += gained;
    this.totalFound++;
    this.found.set(best.id, this.found.size + 1);
    this.foundLog.push(best.log);
    if (this.hintDiff === best) this.hintDiff = null;
    const done = this.left === 0;
    if (done) {
      const bonus = Math.round(this.timeLeft) * 2;
      this.score += bonus;
      this.setScore += bonus;
      this.unlocked = Math.max(this.unlocked, Math.min(4, this.setIdx + 2));
      this.screen = this.setIdx === 3 ? 'final' : 'complete';
    }
    return { ok: true, diff: best, gained, done };
  }

  useHint() {
    if (this.hintsLeft <= 0 || this.screen !== 'hunt') return null;
    const rest = this.diffs.filter((d) => !this.found.has(d.id));
    if (!rest.length) return null;
    this.hintsLeft--;
    this.timeLeft = Math.max(0, this.timeLeft - HINT_SECONDS);
    this.hintDiff = rest[Math.floor(Math.random() * rest.length)];
    this.hintUntil = this.elapsed + 4;
    return this.hintDiff;
  }
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
