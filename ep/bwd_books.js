// Daily B&W sensory #58 (bw/THEMES.md #57): Book Friends – friendly book things, white on black: a big open book whose page turns
// slowly from right to left (a smiling face on the cover edge), a bookworm wiggling out of a round hole in a dotted book, an owl
// with round reading glasses reading a tiny book (blinks, the little page flips), a stack of striped/dotted/checked books with a
// sleepy cat breathing on top, a tall ribbon bookmark with a swaying tassel, a pop-up book where a castle tower with a flag slowly
// rises out of the pages and folds back, a reading lamp with a glowing cone over a teddy bear reading, the letters A B C floating
// out of an open book in a gentle arc, a globe with a face turning on its stand, and a little bookshelf where one book slides out
// and a mouse peeks from the gap. Background: twinkling stars + a few soft dots in the corners.
// Outro: a closed book with a sleepy face under a crescent moon, a bookmark tucked in. All figures are new drawings.
// Periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { TAU, WH, BK, dot, line, eye, smile, per } = L;

const P = L.P;
const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const sm = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const seg = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const box = (a, b, w, h, r = 6, lw = 5, col = WH) => { C.rr(a, b, w, h, r); fill(col); outline(lw, col === WH ? BK : WH); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const face = (cx, cy, s, t, ph = 0, sleepy = false) => {
  if (sleepy) { sleepyEye(cx - 13 * s, cy, 6 * s, 3.5 * s); sleepyEye(cx + 13 * s, cy, 6 * s, 3.5 * s); }
  else { eye(cx - 13 * s, cy, 6 * s, t, ph); eye(cx + 13 * s, cy, 6 * s, t, ph + .2); }
  smile(cx, cy + 8 * s, 8 * s, 3.5 * s); cheek(cx - 24 * s, cy + 9 * s, 5 * s); cheek(cx + 24 * s, cy + 9 * s, 5 * s);
};
const starP = (cx, cy, r, col = WH, rot = 0, q = .48) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rr = i % 2 ? r * q : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); fill(col); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
const ground = (w, y = 112, lw = 5) => { x.beginPath(); x.moveTo(-w, y); x.quadraticCurveTo(0, y - 10, w, y); line(lw); };
const textLines = (a, b, w, n, gap = 16, lw = 4, col = BK) => { for (let i = 0; i < n; i++) { x.beginPath(); x.moveTo(a, b + i * gap); x.lineTo(a + w * (i === n - 1 ? .6 : 1), b + i * gap); line(lw, col); } };

// 1. a big open book; a page turns slowly from right to left
function openBook(t) {
  const u = cyc(t, 20), k = sm(seg(u, .2, .7));
  ground(190, 130);
  // the two halves of the book
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(0, 90); x.quadraticCurveTo(d * 80, 70, d * 170, 90); x.lineTo(d * 170, -70); x.quadraticCurveTo(d * 80, -90, 0, -70); x.closePath(); fill(); outline(6);
    textLines(d > 0 ? 24 : -146, -50, 120, 5, 22, 5); });
  // the turning page: its width = cos of the turn angle
  const w = Math.cos(k * Math.PI) * 166;
  x.beginPath(); x.moveTo(0, 86); x.quadraticCurveTo(w * .5, 66 - 30 * Math.sin(k * Math.PI), w, 86 - 10 * Math.sin(k * Math.PI)); x.lineTo(w, -74 - 10 * Math.sin(k * Math.PI)); x.quadraticCurveTo(w * .5, -94 - 30 * Math.sin(k * Math.PI), 0, -70); x.closePath(); fill(); outline(5);
  if (Math.abs(w) > 60) { x.save(); x.globalAlpha *= Math.min(1, (Math.abs(w) - 60) / 60); face(w * .5, 0, 1.1, t, .4); x.restore(); }
  x.beginPath(); x.moveTo(0, -70); x.lineTo(0, 90); line(6, BK);
}
// 2. a bookworm wiggles out of a round hole in a dotted book
function bookworm(t) {
  const u = cyc(t, 20), up = sm(seg(u, .15, .35)) - sm(seg(u, .75, .9));
  ground(180, 130);
  box(-150, -10, 300, 130, 10, 6); x.save(); C.rr(-150, -10, 300, 130, 10); x.clip();
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) dot(-130 + c * 33 + (r % 2) * 16, 10 + r * 32, 7, BK); x.restore();
  box(-160, 104, 320, 18, 6, 5);
  x.beginPath(); x.ellipse(40, 30, 34, 30, 0, 0, TAU); fill(BK); outline(5, WH);
  // the worm: segments rising from the hole
  x.save(); x.beginPath(); x.rect(-200, -220, 400, 250); x.clip();
  const n = 6; for (let i = n - 1; i >= 0; i--) { const yy = 60 - up * (40 + i * 24), xx = 40 + Math.sin(TAU * cyc(t, 40) + i * .7) * 10 * up; disc(xx, yy, 22 - i * .5, 5); x.beginPath(); x.arc(xx, yy, 14, .4, 2.7); line(3, BK); }
  const hy = 60 - up * (40 + 5 * 24), hx = 40 + Math.sin(TAU * cyc(t, 40) + 3.5) * 10 * up; disc(hx, hy - 20, 28, 5); face(hx, hy - 24, .9, t, .3);
  x.restore();
}
// 3. an owl with round reading glasses reads a tiny book; the little page flips
function owl(t) {
  const u = cyc(t, 20), flip = sm(seg(u, .5, .6)) - sm(seg(u, .9, 1));
  ground(150, 140);
  x.beginPath(); x.moveTo(0, -150); x.bezierCurveTo(120, -150, 120, 130, 0, 130); x.bezierCurveTo(-120, 130, -120, -150, 0, -150); x.closePath(); fill(); outline(6);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 40, -136); x.lineTo(d * 62, -176); x.lineTo(d * 76, -120); x.closePath(); fill(); outline(5); });
  // belly feathers pattern
  for (let r = 0; r < 3; r++) for (let c = -2; c <= 2; c++) { x.beginPath(); x.arc(c * 26 + (r % 2) * 13, 10 + r * 24, 10, .2, Math.PI - .2); line(4, BK); }
  // glasses + eyes
  [-1, 1].forEach(d => { x.beginPath(); x.arc(d * 34, -80, 28, 0, TAU); outline(6); eye(d * 34, -80, 12, t, .5); });
  x.beginPath(); x.moveTo(-8, -82); x.lineTo(8, -82); line(5, BK);
  x.beginPath(); x.moveTo(-10, -48); x.lineTo(10, -48); x.lineTo(0, -30); x.closePath(); fill(BK);
  // tiny book held in the wings
  x.save(); x.translate(0, 82);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(0, 26); x.lineTo(d * 64, 32); x.lineTo(d * 64, -26); x.lineTo(0, -30); x.closePath(); fill(); outline(5); textLines(d > 0 ? 10 : -54, -14, 44, 3, 12, 3); });
  const w = Math.cos(flip * Math.PI) * 62; x.beginPath(); x.moveTo(0, 26); x.lineTo(w, 30); x.lineTo(w, -28); x.lineTo(0, -30); x.closePath(); fill(); outline(4);
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 78, 0, 22, 34, d * .4, 0, TAU); fill(); outline(5); });
  x.restore();
}
// 4. a stack of patterned books with a sleepy cat breathing on top
function stack(t) {
  ground(190, 140);
  const B = [[-140, 96, 280, 'stripes'], [-120, 52, 250, 'dots'], [-150, 8, 290, 'check'], [-110, -36, 230, 'plain']];
  B.forEach(([a, b, w, p]) => { box(a, b, w, 44, 6, 5); x.save(); C.rr(a + 30, b + 6, w - 60, 32, 4); x.clip();
    if (p === 'stripes') for (let s = 0; s < 14; s++) { x.beginPath(); x.moveTo(a + s * 22, b); x.lineTo(a + s * 22 + 20, b + 44); line(6, BK); }
    if (p === 'dots') for (let s = 0; s < 12; s++) dot(a + 40 + s * 18, b + 22, 5, BK);
    if (p === 'check') for (let s = 0; s < 16; s++) if (s % 2) { x.fillStyle = BK; x.fillRect(a + 30 + s * 16, b + 6, 16, 16); x.fillRect(a + 30 + (s - 1) * 16, b + 22, 16, 16); }
    x.restore(); x.beginPath(); x.moveTo(a + 30, b + 4); x.lineTo(a + 30, b + 40); x.moveTo(a + w - 30, b + 4); x.lineTo(a + w - 30, b + 40); line(4, BK); });
  // the cat, curled up, breathing slowly
  const br = 1 + .04 * per(t, 40);
  x.save(); x.translate(0, -40); x.scale(br, 1 / br);
  x.beginPath(); x.ellipse(0, -36, 96, 40, 0, 0, TAU); fill(); outline(6);
  for (let s = 0; s < 4; s++) { x.beginPath(); x.arc(-30 + s * 22, -64, 14, .5, 2.6); line(4, BK); }
  x.beginPath(); x.moveTo(80, -20); x.quadraticCurveTo(120, -10, 100, 10); line(14); x.beginPath(); x.moveTo(80, -20); x.quadraticCurveTo(120, -10, 100, 10); line(5, BK);
  disc(-70, -48, 34, 6); [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-70 + d * 10, -76); x.lineTo(-70 + d * 28, -96); x.lineTo(-70 + d * 32, -62); x.closePath(); fill(); outline(5); });
  sleepyEye(-82, -48, 7, 4); sleepyEye(-58, -48, 7, 4); dot(-70, -38, 3.5, BK); smile(-70, -34, 6, 3);
  x.restore();
  zzz(t, -20, -118);
}
// 5. a tall ribbon bookmark with a swaying tassel
function bookmark(t) {
  const sw = per(t, 30) * .1;
  ground(140, 150);
  box(-120, 100, 240, 40, 6, 5); x.save(); C.rr(-120, 100, 240, 40, 6); x.clip(); for (let s = 0; s < 12; s++) dot(-110 + s * 20, 120, 5, BK); x.restore();
  x.save(); x.translate(0, 100); x.rotate(sw);
  x.beginPath(); x.moveTo(-40, 0); x.lineTo(-40, -200); x.lineTo(40, -200); x.lineTo(40, 0); x.lineTo(0, -30); x.closePath(); fill(); outline(6);
  for (let s = 0; s < 5; s++) { x.beginPath(); x.moveTo(-40, -176 + s * 30); x.lineTo(40, -156 + s * 30); line(6, BK); }
  disc(0, -110, 26, 5); face(0, -114, .8, t, .7);
  x.restore();
  // tassel swinging from the top
  x.save(); x.translate(0, 100); x.rotate(sw); x.translate(0, -200); x.rotate(-sw * 3 + per(t, 40) * .25);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -40); line(5); disc(0, -44, 10, 4);
  for (let s = -3; s <= 3; s++) { x.beginPath(); x.moveTo(0, -52); x.lineTo(s * 6, -90); line(4); }
  x.restore();
}
// 6. a pop-up book: a castle tower with a flag rises out of the pages and folds back
function popup(t) {
  const u = cyc(t, 20), k = sm(seg(u, .15, .45)) - sm(seg(u, .75, .95));
  ground(200, 130);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(0, 110); x.lineTo(d * 180, 96); x.lineTo(d * 180, 40); x.lineTo(0, 54); x.closePath(); fill(); outline(6); });
  x.beginPath(); x.moveTo(0, 54); x.lineTo(0, 110); line(5, BK);
  if (k > .02) { x.save(); x.translate(0, 56); x.scale(1, k);
    box(-50, -160, 100, 160, 4, 5); for (let s = 0; s < 3; s++) box(-50 + s * 38, -182, 24, 26, 2, 5);
    x.save(); C.rr(-50, -160, 100, 160, 4); x.clip(); for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { x.beginPath(); x.rect(-50 + c * 28 + (r % 2) * 14, -160 + r * 28, 28, 28); line(3, BK); } x.restore();
    box(-20, -60, 40, 60, 18, 5, BK);
    x.beginPath(); x.arc(0, -110, 16, 0, TAU); fill(BK);
    x.beginPath(); x.moveTo(0, -182); x.lineTo(0, -230); line(5);
    const wv = per(t, 60) * 8; x.beginPath(); x.moveTo(0, -230); x.quadraticCurveTo(24, -222 + wv, 48, -224); x.lineTo(46, -200); x.quadraticCurveTo(24, -200 + wv, 0, -206); x.closePath(); fill(); outline(4);
    x.restore();
    if (k > .8) { x.save(); x.globalAlpha *= (k - .8) / .2; face(0, 56 - 110 * k, .9, t, .9); x.restore(); } }
}
// 7. a reading lamp with a glowing cone over a teddy bear reading
function lamp(t) {
  ground(190, 140);
  x.beginPath(); x.moveTo(150, 140); x.lineTo(150, -80); x.quadraticCurveTo(150, -150, 70, -150); line(10); x.beginPath(); x.ellipse(150, 136, 40, 10, 0, 0, TAU); fill(); outline(4);
  x.beginPath(); x.moveTo(40, -170); x.lineTo(100, -170); x.lineTo(118, -120); x.lineTo(22, -120); x.closePath(); fill(); outline(5);
  // glow cone (soft stripes)
  const g = .5 + .15 * per(t, 30); x.save(); x.globalAlpha *= g;
  for (let s = 0; s < 6; s++) { x.beginPath(); x.moveTo(30 + s * 16, -120); x.lineTo(-120 + s * 50, 100); line(3); } x.restore();
  // teddy reading
  x.save(); x.translate(-30, 30);
  [-1, 1].forEach(d => disc(d * 36, -66, 16, 5)); disc(0, -30, 48, 6); x.beginPath(); x.ellipse(0, 66, 60, 50, 0, 0, TAU); fill(); outline(6);
  x.beginPath(); x.ellipse(0, -16, 18, 13, 0, 0, TAU); outline(4); dot(0, -22, 5, BK);
  eye(-16, -40, 5, t, 1.2); eye(16, -40, 5, t, 1.4); smile(0, -12, 7, 3.5);
  const pf = Math.sin(TAU * cyc(t, 30)) * .1;
  [-1, 1].forEach(d => { x.save(); x.rotate(d * pf); x.beginPath(); x.moveTo(0, 74); x.lineTo(d * 66, 64); x.lineTo(d * 66, 20); x.lineTo(0, 30); x.closePath(); fill(); outline(5); textLines(d > 0 ? 10 : -56, 38, 44, 2, 12, 3); x.restore(); });
  x.restore();
}
// 8. the letters A B C float out of an open book in a gentle arc
function letters(t) {
  ground(190, 140);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(0, 120); x.quadraticCurveTo(d * 70, 104, d * 150, 120); x.lineTo(d * 150, 50); x.quadraticCurveTo(d * 70, 34, 0, 50); x.closePath(); fill(); outline(6); textLines(d > 0 ? 24 : -126, 66, 100, 3, 16, 4); });
  x.beginPath(); x.moveTo(0, 50); x.lineTo(0, 120); line(5, BK);
  ['A', 'B', 'C'].forEach((ch, i) => { const k = cyc(t + i * 2, 40);   // 2 s apart = a third of the 6-s float, so the letters never overlap
    const a = Math.PI * (1 - k), px = Math.cos(a) * 140, py = 40 - Math.sin(a) * 170, al = Math.sin(Math.PI * k);
    x.save(); x.globalAlpha *= al; x.translate(px, py); x.rotate(per(t + i * 20, 60) * .15);
    x.font = C.FONT(90); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 10; x.strokeStyle = BK; x.strokeText(ch, 0, 0); x.fillStyle = WH; x.fillText(ch, 0, 0);
    x.restore(); });
}
// 9. a globe with a face turning slowly on its stand
function globe(t) {
  ground(150, 140);
  x.beginPath(); x.moveTo(-60, 136); x.lineTo(60, 136); x.lineTo(30, 110); x.lineTo(-30, 110); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(0, 110); x.lineTo(0, 86); line(10);
  x.beginPath(); x.arc(0, -30, 128, Math.PI * .55, Math.PI * 1.45); line(10); x.beginPath(); x.arc(0, -30, 128, Math.PI * .55, Math.PI * 1.45); line(4, BK);
  disc(0, -30, 110, 6);
  x.save(); x.beginPath(); x.arc(0, -30, 107, 0, TAU); x.clip();
  const off = cyc(t, 10) * 220;
  for (let s = -2; s < 3; s++) { const cx = s * 110 + off - 110; x.beginPath(); x.ellipse(cx, -60, 36, 26, .4, 0, TAU); fill(BK); x.beginPath(); x.ellipse(cx + 40, 10, 24, 34, -.3, 0, TAU); fill(BK); x.beginPath(); x.ellipse(cx - 30, 40, 14, 10, 0, 0, TAU); fill(BK); }
  for (let r = -2; r <= 2; r++) { x.beginPath(); x.ellipse(0, -30 + r * 40, 110, 6, 0, 0, TAU); line(2, BK); }
  x.restore();
  disc(0, -20, 40, 5); face(0, -24, 1.1, t, .2);
}
// 10. a little bookshelf: one book slides out and a mouse peeks out of the gap
function shelf(t) {
  const u = cyc(t, 20), out = sm(seg(u, .15, .3)) - sm(seg(u, .7, .85)), pk = sm(seg(u, .3, .4)) - sm(seg(u, .6, .7));
  ground(190, 140);
  box(-170, -120, 340, 250, 8, 6); box(-156, -106, 312, 222, 4, 5, BK);
  x.beginPath(); x.moveTo(-156, 8); x.lineTo(156, 8); line(10);
  const books = [[-150, 44, 100, 'stripes'], [-104, 36, 110, 'dots'], [-66, 48, 96, 'plain'], [-16, 40, 104, 'zig'], [26, 30, 90, 'dots'], [58, 46, 110, 'stripes'], [106, 44, 100, 'plain']];
  [0, 1].forEach((base, row) => books.forEach(([a, w, h, p], i) => {
    if (row === 1 && i === 3) return;
    const hh = h * .9, yb = row ? 112 : 4;
    box(a, yb - hh + 2, w - 4, hh, 4, 4); x.save(); C.rr(a, yb - hh + 2, w - 4, hh, 4); x.clip();
    if (p === 'stripes') for (let s = 0; s < 5; s++) { x.beginPath(); x.moveTo(a, yb - hh + 20 + s * 18); x.lineTo(a + w, yb - hh + 20 + s * 18); line(5, BK); }
    if (p === 'dots') for (let s = 0; s < 4; s++) dot(a + w / 2 - 2, yb - hh + 22 + s * 20, 5, BK);
    if (p === 'zig') { x.beginPath(); for (let s = 0; s < 6; s++) x.lineTo(a + (s % 2 ? w - 12 : 8), yb - hh + 14 + s * 16); line(4, BK); }
    x.restore(); }));
  // the gap in the bottom row with the mouse
  x.save(); x.beginPath(); x.rect(-16, 10, 36, 104); x.clip();
  x.translate(2, 112 - 50 * pk); [-1, 1].forEach(d => disc(d * 12, -34, 8, 3)); disc(0, -16, 16, 3); eye(-5, -20, 3, t, .2); eye(5, -20, 3, t, .4); dot(0, -12, 2.5, BK);
  x.restore();
  // the sliding book (comes out towards us = it gets wider and lower)
  const [a, w, h] = books[3], hh = h * .9;
  x.save(); x.translate(a + w / 2, 110); x.scale(1 + out * .25, 1 + out * .25); x.translate(-w / 2, out * 30);
  box(0, -hh + 2, w - 4, hh, 4, 4); x.beginPath(); for (let s = 0; s < 6; s++) x.lineTo(s % 2 ? w - 12 : 8, -hh + 14 + s * 16); line(4, BK);
  x.restore();
  if (out > .5) { x.save(); x.globalAlpha *= (out - .5) * 2; face(130, -150, .8, t, 1); x.restore(); }
}

// background: twinkling stars + a few soft dots in the corners
const TDY = +(process.env.THUMBDY || 0);
function bg(t) {
  [[70, 140], [150, 230], [56, 340], [900, 140], [820, 220], [910, 340], [250, 110], [710, 110]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 6 + k * 5); x.restore(); });
  if (TDY) return;
  x.save(); x.globalAlpha *= .45; [[46, 46, 10], [96, 30, 5], [914, 44, 9], [870, 70, 5], [60, 494, 8], [904, 488, 9]].forEach(([a, b, r], i) => { const k = .7 + .3 * per(t + i * 11, 8); dot(a, b, r * k); }); x.restore();
}
// outro: a closed book with a sleepy face under the moon, a bookmark tucked in
function sleepyEnd(t) {
  crescent(200, -170, 36); fill(); sleepyEye(182, -170, 5, 3);
  [[-260, -150], [-190, -196], [300, -120], [360, -40]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  ground(200, 130);
  x.beginPath(); x.moveTo(20, -60); x.lineTo(20, -110); x.lineTo(50, -110); x.lineTo(50, -60); fill(); outline(4);
  box(-150, -70, 300, 190, 10, 6); box(-150, 90, 300, 30, 6, 5);
  for (let s = 0; s < 6; s++) { x.beginPath(); x.moveTo(-140, 96 + s * 4); x.lineTo(140, 96 + s * 4); line(1.5, BK); }
  x.save(); C.rr(-150, -70, 300, 160, 10); x.clip(); for (let s = 0; s < 6; s++) { x.beginPath(); x.moveTo(-150, -70 + s * 34); x.lineTo(150, -50 + s * 34); line(4, BK); } x.restore();
  disc(0, 8, 54, 5); face(0, 4, 1.6, t, 0, true);
  zzz(t, 110, -120, 2);
}
const up = f => t => { x.translate(0, -6 + TDY); f(t); };
L.scene({
  seed: 5858,
  figs: [[up(t => { x.translate(0, 0); openBook(t); }), .82, 'sway'], [up(t => { x.translate(0, 20); bookworm(t); }), .82, 'sway'], [up(t => { x.translate(0, 10); owl(t); }), .76, 'sway'],
         [up(t => { x.translate(0, 0); stack(t); }), .8, 'sway'], [up(t => { x.translate(0, 16); bookmark(t); }), .76, 'sway'], [up(t => { x.translate(0, 30); popup(t); }), .74, 'sway'],
         [up(t => { x.translate(0, 0); lamp(t); }), .8, 'sway'], [up(t => { x.translate(0, 0); letters(t); }), .8, 'sway'], [up(t => { x.translate(0, 0); globe(t); }), .8, 'sway'],
         [up(t => { x.translate(0, 0); shelf(t); }), .8, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.45,
});
