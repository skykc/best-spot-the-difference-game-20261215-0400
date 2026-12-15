// Every stall object drawn from plain canvas primitives — no images, no
// fonts to load, nothing from the network. Each painter draws one named
// thing a market regular would point at: lantern, spice jar, tea cart, cat.

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function line(ctx, x1, y1, x2, y2, colour, w = 2) {
  ctx.strokeStyle = colour; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

export function drawLantern(ctx, o, pal) {
  const c = pal[o.c];
  line(ctx, o.x, o.y - 30, o.x, o.y - 16, '#2b2118', 2);
  const g = ctx.createRadialGradient(o.x, o.y, 2, o.x, o.y, 26);
  g.addColorStop(0, 'rgba(255,220,150,0.55)'); g.addColorStop(1, 'rgba(255,220,150,0)');
  circle(ctx, o.x, o.y, 26, g);
  ctx.fillStyle = c;
  ctx.beginPath(); ctx.ellipse(o.x, o.y, 15, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1.4;
  for (const dx of [-9, -4.5, 0, 4.5, 9]) {
    ctx.beginPath(); ctx.ellipse(o.x, o.y, Math.max(2, 15 - Math.abs(dx)), 18, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#3a2a18'; ctx.fillRect(o.x - 7, o.y - 21, 14, 5); ctx.fillRect(o.x - 7, o.y + 16, 14, 5);
  line(ctx, o.x, o.y + 21, o.x, o.y + 30, '#e8c872', 2.5);
  circle(ctx, o.x, o.y, 5, 'rgba(255,244,200,0.9)');
}

export function drawSpiceJar(ctx, o, pal) {
  const c = pal[o.c];
  rr(ctx, o.x - 13, o.y - 12, 26, 34, 5); ctx.fillStyle = 'rgba(230,240,245,0.85)'; ctx.fill();
  rr(ctx, o.x - 11, o.y - 2, 22, 22, 4); ctx.fillStyle = c; ctx.fill();
  for (let i = 0; i < 7; i++) circle(ctx, o.x - 8 + (i * 37 + o.seed) % 17, o.y + 2 + (i * 13) % 15, 2.2, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = pal[(o.c + 2) % pal.length]; ctx.fillRect(o.x - 14, o.y - 19, 28, 8);
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(o.x - 9, o.y - 9, 4, 26);
}

export function drawFruitBasket(ctx, o, pal) {
  const fruits = [pal[o.c], pal[(o.c + 1) % pal.length], pal[(o.c + 3) % pal.length]];
  for (let i = 0; i < 6; i++) {
    const fx = o.x - 15 + (i % 3) * 15, fy = o.y - 8 - Math.floor(i / 3) * 11;
    circle(ctx, fx, fy, 9, fruits[i % 3]);
    circle(ctx, fx - 3, fy - 3, 2.6, 'rgba(255,255,255,0.65)');
    line(ctx, fx, fy - 9, fx + 3, fy - 14, '#4a7c3a', 2);
  }
  ctx.fillStyle = '#a9743f';
  ctx.beginPath(); ctx.moveTo(o.x - 22, o.y + 2); ctx.lineTo(o.x + 22, o.y + 2);
  ctx.lineTo(o.x + 15, o.y + 22); ctx.lineTo(o.x - 15, o.y + 22); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,40,15,0.6)'; ctx.lineWidth = 1.6;
  for (const dy of [8, 14, 20]) line(ctx, o.x - 20 + dy / 3, o.y + dy, o.x + 20 - dy / 3, o.y + dy, 'rgba(70,40,15,0.6)', 1.6);
}

export function drawClothBolt(ctx, o, pal) {
  for (let i = 0; i < 3; i++) {
    const y = o.y - 14 + i * 13;
    rr(ctx, o.x - 20, y, 40, 12, 6); ctx.fillStyle = pal[(o.c + i * 2) % pal.length]; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.4;
    for (let x = -14; x <= 14; x += 7) {
      ctx.beginPath(); ctx.arc(o.x + x, y + 6, 3, 0, Math.PI * 2); ctx.stroke();
    }
    circle(ctx, o.x + 19, y + 6, 5, 'rgba(0,0,0,0.25)');
  }
}

export function drawTeaPot(ctx, o, pal) {
  const c = pal[o.c];
  ctx.fillStyle = c;
  ctx.beginPath(); ctx.ellipse(o.x, o.y + 6, 18, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(o.x + 14, o.y); ctx.lineTo(o.x + 27, o.y - 10); ctx.lineTo(o.x + 18, o.y + 8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = c; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(o.x - 19, o.y + 2, 9, Math.PI * 0.5, Math.PI * 1.6); ctx.stroke();
  circle(ctx, o.x, o.y - 9, 6, c); circle(ctx, o.x, o.y - 15, 3.4, '#3a2a18');
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(o.x + 24, o.y - 16);
  ctx.bezierCurveTo(o.x + 18, o.y - 24, o.x + 30, o.y - 28, o.x + 24, o.y - 36); ctx.stroke();
}

export function drawSignBoard(ctx, o, pal) {
  rr(ctx, o.x - 24, o.y - 16, 48, 32, 4); ctx.fillStyle = '#f7ead2'; ctx.fill();
  ctx.strokeStyle = pal[o.c]; ctx.lineWidth = 3.4; ctx.stroke();
  ctx.fillStyle = pal[o.c];
  ctx.font = `bold ${o.word.length > 4 ? 11.5 : 15}px Georgia, serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(o.word, o.x, o.y + 1);
  circle(ctx, o.x - 19, o.y - 11, 2, '#8a6a3f'); circle(ctx, o.x + 19, o.y - 11, 2, '#8a6a3f');
}

export function drawUmbrella(ctx, o, pal) {
  const c = pal[o.c];
  ctx.fillStyle = c;
  ctx.beginPath(); ctx.arc(o.x, o.y + 2, 27, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = pal[(o.c + 3) % pal.length];
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(o.x, o.y + 2);
    ctx.arc(o.x, o.y + 2, 27, Math.PI + i * Math.PI / 2, Math.PI + (i + 0.5) * Math.PI / 2);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(o.x, o.y + 2, 27, Math.PI, 0); ctx.stroke();
  line(ctx, o.x, o.y - 25, o.x, o.y - 31, '#3a2a18', 2.5);
  line(ctx, o.x, o.y + 2, o.x, o.y + 24, '#3a2a18', 3);
  ctx.beginPath(); ctx.arc(o.x + 5, o.y + 24, 5, 0, Math.PI); ctx.strokeStyle = '#3a2a18'; ctx.stroke();
}

export function drawWovenBasket(ctx, o, pal) {
  ctx.fillStyle = '#c08b4e';
  ctx.beginPath(); ctx.moveTo(o.x - 20, o.y - 6); ctx.lineTo(o.x + 20, o.y - 6);
  ctx.lineTo(o.x + 13, o.y + 22); ctx.lineTo(o.x - 13, o.y + 22); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,55,20,0.65)'; ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) line(ctx, o.x + i * 8, o.y - 6, o.x + i * 5.5, o.y + 22, 'rgba(90,55,20,0.65)', 2);
  for (const dy of [2, 10, 18]) line(ctx, o.x - 19 + dy / 2.4, o.y + dy, o.x + 19 - dy / 2.4, o.y + dy, 'rgba(90,55,20,0.65)', 2);
  ctx.strokeStyle = pal[o.c]; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(o.x, o.y - 6, 16, Math.PI, 0); ctx.stroke();
  circle(ctx, o.x - 8, o.y - 12, 6, pal[(o.c + 1) % pal.length]);
  circle(ctx, o.x + 7, o.y - 13, 6, pal[(o.c + 2) % pal.length]);
}

export function drawCakeStand(ctx, o, pal) {
  line(ctx, o.x, o.y + 8, o.x, o.y + 22, '#8a6a3f', 4);
  ctx.fillStyle = '#8a6a3f'; ctx.fillRect(o.x - 12, o.y + 21, 24, 4);
  ctx.fillStyle = '#f7ead2';
  ctx.beginPath(); ctx.ellipse(o.x, o.y + 8, 24, 6, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 4; i++) {
    const cx = o.x - 15 + i * 10;
    rr(ctx, cx - 5, o.y - 6, 10, 13, 3); ctx.fillStyle = pal[(o.c + i) % pal.length]; ctx.fill();
    circle(ctx, cx, o.y - 9, 3.4, '#d1495b');
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(o.x, o.y + 7, 23, Math.PI, 0); ctx.stroke();
}

export function drawBottle(ctx, o, pal) {
  const c = pal[o.c];
  rr(ctx, o.x - 9, o.y - 6, 18, 28, 5); ctx.fillStyle = c; ctx.fill();
  ctx.fillStyle = c; ctx.fillRect(o.x - 4, o.y - 22, 8, 17);
  ctx.fillStyle = '#e8c872'; ctx.fillRect(o.x - 5, o.y - 26, 10, 6);
  rr(ctx, o.x - 7, o.y + 2, 14, 12, 2); ctx.fillStyle = '#f7ead2'; ctx.fill();
  circle(ctx, o.x, o.y + 8, 3.6, pal[(o.c + 2) % pal.length]);
  ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.fillRect(o.x - 6, o.y - 3, 3.4, 22);
}

export function drawFlowerPot(ctx, o, pal) {
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.5;
    const fx = o.x + Math.cos(a) * 17, fy = o.y - 8 + Math.sin(a) * 15;
    line(ctx, o.x, o.y + 4, fx, fy, '#4a7c3a', 2.2);
    for (let p = 0; p < 5; p++) {
      const pa = p / 5 * Math.PI * 2;
      circle(ctx, fx + Math.cos(pa) * 4.6, fy + Math.sin(pa) * 4.6, 3.8, pal[(o.c + i) % pal.length]);
    }
    circle(ctx, fx, fy, 3, '#ffe9b0');
  }
  ctx.fillStyle = '#b45a32';
  ctx.beginPath(); ctx.moveTo(o.x - 13, o.y + 4); ctx.lineTo(o.x + 13, o.y + 4);
  ctx.lineTo(o.x + 9, o.y + 23); ctx.lineTo(o.x - 9, o.y + 23); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#96451f'; ctx.fillRect(o.x - 14, o.y + 1, 28, 6);
}

export function drawOilLamp(ctx, o, pal) {
  const g = ctx.createRadialGradient(o.x, o.y - 8, 2, o.x, o.y - 8, 24);
  g.addColorStop(0, 'rgba(255,205,110,0.6)'); g.addColorStop(1, 'rgba(255,205,110,0)');
  circle(ctx, o.x, o.y - 8, 24, g);
  ctx.fillStyle = pal[o.c];
  ctx.beginPath(); ctx.ellipse(o.x, o.y + 12, 17, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(o.x + 12, o.y + 8); ctx.lineTo(o.x + 26, o.y + 2); ctx.lineTo(o.x + 15, o.y + 15); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffbe0b';
  ctx.beginPath(); ctx.ellipse(o.x, o.y - 8, 5.5, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.ellipse(o.x, o.y - 5, 2.6, 6, 0, 0, Math.PI * 2); ctx.fill();
  line(ctx, o.x, o.y + 3, o.x, o.y + 8, '#3a2a18', 2.5);
}

export function drawChilliString(ctx, o, pal) {
  line(ctx, o.x, o.y - 28, o.x, o.y + 24, '#6e4525', 2);
  for (let i = 0; i < 7; i++) {
    const side = i % 2 ? 1 : -1, cy = o.y - 20 + i * 7;
    ctx.save(); ctx.translate(o.x + side * 7, cy); ctx.rotate(side * 0.7);
    ctx.fillStyle = i % 3 === 2 ? '#7fb069' : pal[o.c];
    ctx.beginPath(); ctx.ellipse(0, 5, 4.2, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    line(ctx, o.x, cy - 4, o.x + side * 7, cy - 2, '#4a7c3a', 1.8);
  }
}

export function drawMortar(ctx, o, pal) {
  ctx.fillStyle = '#5b5b66';
  ctx.beginPath(); ctx.moveTo(o.x - 19, o.y - 2); ctx.lineTo(o.x + 19, o.y - 2);
  ctx.lineTo(o.x + 12, o.y + 20); ctx.lineTo(o.x - 12, o.y + 20); ctx.closePath(); ctx.fill();
  ctx.fillStyle = pal[o.c];
  ctx.beginPath(); ctx.ellipse(o.x, o.y - 3, 18, 5.5, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 6; i++) circle(ctx, o.x - 12 + i * 5, o.y - 4 + (i % 2) * 3, 2, 'rgba(0,0,0,0.3)');
  ctx.save(); ctx.translate(o.x + 9, o.y - 14); ctx.rotate(0.65);
  rr(ctx, -4, -15, 8, 24, 4); ctx.fillStyle = '#8a6a3f'; ctx.fill(); ctx.restore();
  ctx.fillStyle = '#44444e'; ctx.fillRect(o.x - 13, o.y + 20, 26, 4);
}

export function drawFan(ctx, o, pal) {
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    ctx.fillStyle = pal[(o.c + (i % 2) * 2) % pal.length];
    ctx.beginPath(); ctx.moveTo(o.x, o.y + 16);
    ctx.arc(o.x, o.y + 16, 27, a, a + Math.PI / 6); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(58,42,24,0.7)'; ctx.lineWidth = 1.6;
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    line(ctx, o.x, o.y + 16, o.x + Math.cos(a) * 27, o.y + 16 + Math.sin(a) * 27, 'rgba(58,42,24,0.7)', 1.6);
  }
  circle(ctx, o.x, o.y + 16, 4.5, '#e8c872');
  line(ctx, o.x, o.y + 16, o.x + 4, o.y + 27, '#8a6a3f', 3);
}

export function drawKettle(ctx, o, pal) {
  const c = pal[o.c];
  ctx.fillStyle = c;
  ctx.beginPath(); ctx.moveTo(o.x - 16, o.y + 20); ctx.lineTo(o.x - 12, o.y - 8);
  ctx.lineTo(o.x + 12, o.y - 8); ctx.lineTo(o.x + 16, o.y + 20); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(o.x + 11, o.y - 4); ctx.lineTo(o.x + 26, o.y - 16); ctx.lineTo(o.x + 16, o.y + 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(o.x, o.y - 9, 13, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#3a2a18'; ctx.fillRect(o.x - 13, o.y - 12, 26, 5);
  circle(ctx, o.x, o.y - 15, 3.6, '#e8c872');
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(o.x - 9, o.y - 4, 4, 20);
}

export function drawTeaCart(ctx, o, pal) {
  const c = pal[o.c];
  ctx.fillStyle = c; rr(ctx, o.x - 27, o.y - 8, 54, 26, 4); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(o.x - 27, o.y + 8, 54, 10);
  ctx.fillStyle = '#f7ead2'; ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('TEH PANAS', o.x, o.y + 4);
  // Kettle and cups riding on top.
  circle(ctx, o.x - 15, o.y - 17, 9, pal[(o.c + 2) % pal.length]);
  ctx.fillStyle = '#f7ead2';
  for (const dx of [2, 13, 23]) { rr(ctx, o.x + dx - 4, o.y - 17, 8, 8, 2); ctx.fill(); }
  line(ctx, o.x - 24, o.y - 8, o.x - 24, o.y - 26, '#3a2a18', 2.6);
  line(ctx, o.x + 24, o.y - 8, o.x + 24, o.y - 26, '#3a2a18', 2.6);
  ctx.fillStyle = pal[(o.c + 4) % pal.length];
  ctx.beginPath(); ctx.moveTo(o.x - 30, o.y - 26); ctx.lineTo(o.x + 30, o.y - 26);
  ctx.lineTo(o.x + 22, o.y - 36); ctx.lineTo(o.x - 22, o.y - 36); ctx.closePath(); ctx.fill();
  for (const dx of [-17, 17]) {
    circle(ctx, o.x + dx, o.y + 24, 8, '#3a2a18');
    circle(ctx, o.x + dx, o.y + 24, 3.2, '#e8c872');
  }
  line(ctx, o.x + 27, o.y + 2, o.x + 36, o.y - 6, '#3a2a18', 3);
}

export function drawCat(ctx, o, pal) {
  const fur = '#e08a3c', dark = '#b45a1f';
  // Tail curling up behind.
  ctx.strokeStyle = fur; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(o.x + 14, o.y + 16);
  ctx.bezierCurveTo(o.x + 30, o.y + 12, o.x + 28, o.y - 12, o.x + 18, o.y - 18); ctx.stroke();
  ctx.strokeStyle = dark; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(o.x + 26, o.y - 2); ctx.lineTo(o.x + 21, o.y - 5); ctx.stroke();
  // Sitting body and head.
  ctx.fillStyle = fur;
  ctx.beginPath(); ctx.ellipse(o.x, o.y + 10, 16, 14, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, o.x - 4, o.y - 10, 12, fur);
  for (const dx of [-13, 4]) {
    ctx.beginPath(); ctx.moveTo(o.x + dx, o.y - 18); ctx.lineTo(o.x + dx + 4, o.y - 29);
    ctx.lineTo(o.x + dx + 9, o.y - 17); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f2b8c6';
    ctx.beginPath(); ctx.moveTo(o.x + dx + 3, o.y - 19); ctx.lineTo(o.x + dx + 4.5, o.y - 25);
    ctx.lineTo(o.x + dx + 7, o.y - 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = fur;
  }
  // Stripes, collar with bell, face.
  ctx.strokeStyle = dark; ctx.lineWidth = 2.4;
  for (const dy of [4, 11, 18]) {
    ctx.beginPath(); ctx.arc(o.x - 2, o.y + dy, 12, Math.PI * 1.15, Math.PI * 1.6); ctx.stroke();
  }
  ctx.strokeStyle = pal[o.c]; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(o.x - 4, o.y - 2, 10, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  circle(ctx, o.x - 4, o.y + 7, 3.4, '#e8c872');
  circle(ctx, o.x - 9, o.y - 11, 1.9, '#241a10'); circle(ctx, o.x + 1, o.y - 11, 1.9, '#241a10');
  ctx.fillStyle = '#c25e6e';
  ctx.beginPath(); ctx.moveTo(o.x - 6, o.y - 6); ctx.lineTo(o.x - 2, o.y - 6); ctx.lineTo(o.x - 4, o.y - 3); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.2;
  for (const s of [-1, 1]) for (const dy of [-5, -2]) {
    line(ctx, o.x - 4 + s * 6, o.y + dy, o.x - 4 + s * 16, o.y + dy - 1, 'rgba(255,255,255,0.8)', 1.2);
  }
  ctx.fillStyle = fur;
  ctx.beginPath(); ctx.ellipse(o.x - 10, o.y + 23, 7, 3.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(o.x + 4, o.y + 23, 7, 3.6, 0, 0, Math.PI * 2); ctx.fill();
}

const PAINTERS = {
  lantern: drawLantern, spiceJar: drawSpiceJar, fruitBasket: drawFruitBasket,
  clothBolt: drawClothBolt, teaPot: drawTeaPot, signBoard: drawSignBoard,
  umbrella: drawUmbrella, wovenBasket: drawWovenBasket, cakeStand: drawCakeStand,
  bottle: drawBottle, flowerPot: drawFlowerPot, oilLamp: drawOilLamp,
  chilliString: drawChilliString, mortar: drawMortar, fan: drawFan,
  kettle: drawKettle, teaCart: drawTeaCart, cat: drawCat,
};

export function drawStallObject(ctx, o, pal) {
  const paint = PAINTERS[o.kind] || drawLantern;
  ctx.save();
  ctx.translate(o.x, o.y);
  ctx.scale((o.flip ? -1 : 1) * o.s, o.s);
  ctx.translate(-o.x, -o.y);
  paint(ctx, o, pal);
  ctx.restore();
}
