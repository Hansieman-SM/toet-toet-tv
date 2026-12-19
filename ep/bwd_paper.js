// Daily B&W sensory #45 (THEMES #46): Paper Friends – folded and cut-out paper figures with gentle faces, white on black:
// an origami crane slowly flapping, a paper boat on paper waves, an origami fox, a paper fan that opens and closes, a chain of
// paper-doll bears holding hands, an origami frog that hops, a dachshund with an accordion body that stretches, a mouse in a paper
// hat, a pop-up card from which a heart rises, an origami bunny wiggling its ears. Black fold lines give crisp high-contrast shapes.
// Background: hanging strings of paper stars and little folded triangles. Outro: the bunny and the crane asleep under a paper moon.
// All figures are new drawings for this video (own design). Everything periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { per, TAU, WH, BK, dot, ell, line, eye, smile, hash } = L;
const P = L.P;

const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const wv = (t, n) => Math.sin(TAU * n * t / P);        // periodic wave, n whole cycles per loop
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const shape = (pts, lw = 5) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); fill(); outline(lw); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const face = (cx, cy, s, t, ph = 0) => { eye(cx - 13 * s, cy, 6 * s, t, ph); eye(cx + 13 * s, cy, 6 * s, t, ph + .2); smile(cx, cy + 8 * s, 8 * s, 3.5 * s); cheek(cx - 24 * s, cy + 9 * s, 5 * s); cheek(cx + 24 * s, cy + 9 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }

const path = (d, lw = 5) => { x.beginPath(); d(); x.closePath(); fill(); outline(lw); };
const ring = (cx, cy, r, lw, col = WH) => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); line(lw, col); };
const starP = (cx, cy, r, col = WH, rot = 0, q = .48) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rr = i % 2 ? r * q : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); fill(col); };
const heartP = (cx, cy, s, col = WH) => { x.beginPath(); x.moveTo(cx, cy + s); x.bezierCurveTo(cx - s * 1.9, cy - s * .2, cx - s * .9, cy - s * 1.4, cx, cy - s * .45); x.bezierCurveTo(cx + s * .9, cy - s * 1.4, cx + s * 1.9, cy - s * .2, cx, cy + s); x.closePath(); fill(col); };
const box = (a, b, w, h, r = 6, lw = 5) => { C.rr(a, b, w, h, r); fill(); outline(lw); };
const ho = wv;


const fold = (...pts) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); line(4, BK); };
// hatched paper (the shaded side of a fold): thin black lines inside a shape
const hatch = (pts, step = 11, ang = .8, lw = 3) => { x.save(); x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.clip(); x.rotate(ang); for (let k = -320; k < 320; k += step) { x.beginPath(); x.moveTo(-320, k); x.lineTo(320, k); line(lw, BK); } x.restore(); };
const side = (pts, step, ang) => { shape(pts, 5); hatch(pts, step, ang); shapeLine(pts); };
const shapeLine = (pts, lw = 5) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); outline(lw); };
const zface = (cx, cy, s) => { sleepyEye(cx - 13 * s, cy, 6.5 * s, 3.6 * s); sleepyEye(cx + 13 * s, cy, 6.5 * s, 3.6 * s); smile(cx, cy + 8 * s, 6 * s, 3.2 * s); };

// 1. origami crane: wings flap slowly up and down
function crane(t, sleepy = false) {
  const f = sleepy ? -.6 : wv(t, 48), wy = -80 - f * 46;
  side([[0, 20], [62, 14], [128, wy + 34], [84, 40]], 12, .2);                              // far wing
  shape([[30, 62], [92, 0], [168, -78], [112, 62]]); fold([56, 60], [160, -70]);             // tail
  shape([[-26, 66], [-112, 10], [-136, -94], [-84, -66], [-40, 0]]); fold([-40, 56], [-112, -78]);   // neck
  shape([[-146, -112], [-92, -104], [-84, -62], [-130, -60], [-196, -50]]); fold([-130, -60], [-146, -112]); if (sleepy) sleepyEye(-114, -84, 9, 4); else eye(-114, -84, 8.5, t, .4); cheek(-100, -70, 5);   // head + beak
  shape([[-88, 40], [0, -14], [96, 40], [4, 112]]); fold([0, -14], [4, 112]); fold([-88, 40], [4, 66], [96, 40]); hatch([[4, 66], [96, 40], [4, 112]], 11, .5);
  const w = [[-58, 30], [56, 34], [10 + f * 4, wy - 50]]; shape(w); hatch([[6, 32], [56, 34], [10 + f * 4, wy - 50]], 11, -.4); fold([6, 32], [10 + f * 4, wy - 46]); shapeLine(w);
}
// 2. paper boat rocking on three rows of paper waves
function boat(t) {
  x.save(); x.translate(0, wv(t, 30) * 5); x.rotate(wv(t, 24) * .09);
  shape([[0, -112], [-66, 36], [66, 36]]); fold([0, -112], [0, 30]); hatch([[0, -112], [66, 36], [0, 36]], 12, .5); shapeLine([[0, -112], [-66, 36], [66, 36]]);
  shape([[-144, 6], [-92, 92], [92, 92], [144, 6], [48, 40], [0, 18], [-48, 40]]); fold([-48, 40], [-20, 90]); fold([48, 40], [20, 90]); face(0, 58, 1.2, t, .9);
  x.beginPath(); x.moveTo(0, -112); x.lineTo(0, -146); line(5); shape([[0, -148], [40, -136 + wv(t, 48) * 4], [0, -122]], 3.5); x.restore();
  for (let r = 0; r < 3; r++) { const off = (r % 2 ? 1 : -1) * (cyc(t, 20) * 44), y = 92 + r * 22; x.save(); x.beginPath(); x.rect(-176, y - 20, 352, 46); x.clip(); x.beginPath(); x.moveTo(-230, y + 30); for (let k = -6; k <= 6; k++) { x.lineTo(k * 44 - 22 + off, y + 8); x.lineTo(k * 44 + off, y - 14); } x.lineTo(330, y + 30); x.closePath(); fill(); outline(5); x.restore(); }
}
// 3. origami fox: folded head with big ears, the pointed tail swishes
function fox(t) {
  x.save(); x.translate(60, 96); x.rotate(.2 + wv(t, 36) * .2); shape([[0, 10], [36, -70], [112, -104], [92, -20], [40, 34]]); shape([[112, -104], [76, -86], [98, -56]], 4); fold([0, 10], [86, -70]); x.restore();
  shape([[-62, 136], [-34, 34], [34, 34], [78, 136]]); fold([0, 40], [8, 134]); hatch([[0, 34], [34, 34], [78, 136], [8, 136]], 12, -.7); shapeLine([[-62, 136], [-34, 34], [34, 34], [78, 136]]);
  x.save(); x.translate(0, -30); x.rotate(wv(t, 24) * .06); [-1, 1].forEach(d => { shape([[d * 102, -108], [d * 24, -56], [d * 96, -10]]); hatch([[d * 92, -86], [d * 48, -50], [d * 86, -24]], 9, d * .6); });
  shape([[-96, -12], [-30, -58], [30, -58], [96, -12], [0, 84]]); fold([-96, -12], [-12, 18], [0, 84]); fold([96, -12], [12, 18], [0, 84]); fold([-12, 18], [0, -56], [12, 18]);
  eye(-42, -10, 9, t, 1.4); eye(42, -10, 9, t, 1.6); dot(0, 74, 9, BK); cheek(-50, 12, 7); cheek(50, 12, 7); x.restore();
}
// 4. paper fan that opens and closes like a sunrise
function fan(t) {
  const op = .34 + .66 * (.5 - .5 * Math.cos(TAU * cyc(t, 20))), N = 12, R = 196, half = 1.36 * op;
  x.save(); x.translate(0, 112); for (let i = 0; i < N; i++) { const a0 = -Math.PI / 2 - half + i * 2 * half / N, a1 = a0 + 2 * half / N, r1 = R - (i % 2 ? 9 : 0), r2 = R - (i % 2 ? 0 : 9); const p = [[Math.cos(a0) * 34, Math.sin(a0) * 34], [Math.cos(a0) * r1, Math.sin(a0) * r1], [Math.cos(a1) * r2, Math.sin(a1) * r2], [Math.cos(a1) * 34, Math.sin(a1) * 34]]; shape(p, 4); if (i % 2) { x.beginPath(); const m = (a0 + a1) / 2; x.moveTo(Math.cos(m) * 104, Math.sin(m) * 104); x.lineTo(Math.cos(m) * 182, Math.sin(m) * 182); line(Math.max(3, 16 * op), BK); } }
  x.beginPath(); x.arc(0, 0, 96, -Math.PI / 2 - half, -Math.PI / 2 + half); line(5, BK); disc(0, -6, 44); face(0, -10, 1.15, t, 2); [-1, 0, 1].forEach(k => { x.beginPath(); x.moveTo(0, 38); x.quadraticCurveTo(k * 10, 52, k * 16 + wv(t, 40) * 5, 70); line(5); }); x.restore();
}
// 5. chain of paper-doll bears holding hands
function bears(t) {
  [-1, 0, 1].forEach(i => { x.save(); x.translate(i * 112, wv(t + i * 8, 30) * 7 + Math.abs(i) * 6); x.rotate(wv(t + i * 5, 24) * .04);
    [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 22, 14); x.lineTo(d * 58, 0); line(24); disc(d * 26, -82, 15, 4); dot(d * 26, -82, 6, BK); });
    path(() => { x.moveTo(-32, 0); x.lineTo(32, 0); x.quadraticCurveTo(46, 60, 40, 108); x.lineTo(8, 108); x.lineTo(0, 78); x.lineTo(-8, 108); x.lineTo(-40, 108); x.quadraticCurveTo(-46, 60, -32, 0); }, 4);
    disc(0, -44, 46, 4); oval(0, -28, 18, 12, 0, 3); dot(0, -33, 5, BK); eye(-18, -50, 6, t, i + 3); eye(18, -50, 6, t, i + 3); smile(0, -28, 6, 3); if (i === 0) heartP(0, 38, 14, BK); else if (i < 0) starP(0, 38, 15, BK); else { dot(0, 24, 5, BK); dot(0, 42, 5, BK); dot(0, 60, 5, BK); } x.restore(); });
  [-1, 1].forEach(d => { x.save(); x.translate(d * 56, 2 + wv(t + d * 4, 30) * 7); dot(0, 2, 11); x.restore(); });
}
// 6. origami frog: crouches and hops
function frog(t) {
  const u = cyc(t, 40), h = u < .45 ? Math.sin(Math.PI * u / .45) : 0, sq = u > .45 ? Math.max(0, 1 - (u - .45) / .2) * .1 : 0;
  ell(0, 138, 92 - h * 40, 9); ell(0, 138, 84 - h * 40, 5, BK);
  x.save(); x.translate(0, -h * 66 + 8); x.scale(1 + sq, 1 - sq); [-1, 1].forEach(d => { shape([[d * 44, 78], [d * 126, 46 + h * 40], [d * 100, 92 + h * 34], [d * 148, 126 + h * 18], [d * 60, 122]]); fold([d * 50, 92], [d * 120, 58 + h * 38]); shape([[d * 30, 100], [d * 62, 126], [d * 14, 128]], 4); });
  shape([[0, -70], [-84, 30], [-56, 110], [56, 110], [84, 30]]); fold([-84, 30], [0, 56], [84, 30]); fold([0, 56], [0, 108]); hatch([[0, 56], [84, 30], [56, 110], [0, 110]], 12, .6); shapeLine([[0, -70], [-84, 30], [-56, 110], [56, 110], [84, 30]]);
  [-1, 1].forEach(d => { shape([[d * 12, -44], [d * 34, -92], [d * 74, -66], [d * 56, -14]], 4); eye(d * 44, -58, 12, t, 4); }); x.beginPath(); x.arc(0, -10, 28, .3, Math.PI - .3); line(5, BK); cheek(-44, 10, 8); cheek(44, 10, 8); x.restore();
}
// 7. dachshund with an accordion-folded body that stretches and shrinks
function dachs(t) {
  const L2 = 62 + 34 * (.5 - .5 * Math.cos(TAU * cyc(t, 20))), N = 10;
  x.beginPath(); x.moveTo(L2 + 22, 0); x.quadraticCurveTo(L2 + 58, -14, L2 + 64, -62 + wv(t, 80) * 10); line(15);
  [[-L2 - 14, 0], [L2 + 6, 1]].forEach(([a, k]) => [0, 1].forEach(q => box(a - 14 + q * 26, 46, 22, 56, 8, 4)));
  for (let i = 0; i < N; i++) { const a = -L2 + i * 2 * L2 / N, b = a + 2 * L2 / N, up = i % 2 ? 10 : 0, u2 = i % 2 ? 0 : 10; const p = [[a, -32 + up], [b, -32 + u2], [b, 58 - u2], [a, 58 - up]]; shape(p, 4); if (i % 2) hatch(p, 9, 0, 3); shapeLine(p, 4); }
  box(L2 - 4, -34, 40, 94, 16); box(-L2 - 36, -34, 42, 94, 16);
  x.save(); x.translate(-L2 - 46, -62); x.rotate(wv(t, 24) * .07); oval(-40, 14, 44, 22, .1); dot(-66, 2, 9, BK); disc(0, 0, 42); eye(-14, -8, 8, t, 5); x.beginPath(); x.arc(-44, 14, 20, .5, 1.9); line(4, BK); cheek(-4, 16, 7); shape([[4, -34], [44, -26], [52, 44 + wv(t, 48) * 5], [26, 58 + wv(t, 48) * 5], [10, 20]], 5); hatch([[22, -22], [40, -18], [46, 38], [28, 48]], 10, .5); x.restore();
}
// 8. little mouse in a folded paper hat
function mouse(t) {
  x.beginPath(); x.moveTo(48, 118); x.bezierCurveTo(120, 130, 108, 60, 140, 50 + wv(t, 40) * 12); line(9);
  oval(0, 92, 58, 52); oval(0, 100, 34, 36, 0, 4); [-1, 1].forEach(d => { oval(d * 28, 140, 24, 10, 0, 4); oval(d * 40, 78, 11, 22, d * .7, 4); });
  x.save(); x.rotate(wv(t, 24) * .05); [-1, 1].forEach(d => { disc(d * 62, -34, 36); dot(d * 62, -34, 21, BK); }); oval(0, 4, 64, 54); eye(-24, 0, 10, t, 5.4); eye(24, 0, 10, t, 5.6); dot(0, 20, 8, BK); smile(0, 24, 12, 4); cheek(-42, 20, 8); cheek(42, 20, 8); [-1, 1].forEach(d => [0, 1].forEach(k => { x.beginPath(); x.moveTo(d * 30, 24 + k * 8); x.lineTo(d * 58, 20 + k * 14); line(3, BK); }));
  x.translate(0, wv(t, 48) * 3); shape([[-92, -42], [0, -138], [92, -42]]); fold([0, -138], [0, -60]); hatch([[0, -138], [92, -42], [0, -42]], 12, .75); shapeLine([[-92, -42], [0, -138], [92, -42]]); shape([[-104, -34], [-88, -62], [88, -62], [104, -34]]); starP(0, -48, 10, BK); x.restore();
}
// 9. pop-up card: the card opens and a smiling heart rises
function popup(t) {
  const op = .5 - .5 * Math.cos(TAU * cyc(t, 20)), w = 64 + op * 84;
  if (op > .04) { const y = 60 - op * 104; x.save(); x.beginPath(); x.rect(-200, -220, 400, 330 - op * 8); x.clip(); [-1, 1].forEach(d => { for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(d * (12 + k * 10), y + 60); x.lineTo(d * (10 + k * 12), 112); line(3); } });
    x.save(); x.translate(0, y); x.scale(.6 + .4 * op, .6 + .4 * op); heartP(0, 0, 76, BK); heartP(0, 0, 70); face(0, -12, 1.5, t, 3.3); x.restore(); [[-112, -40, 0], [112, -40, 1], [-70, -128, 2], [70, -128, 3]].forEach(([a, b, i]) => { x.save(); x.globalAlpha *= clampK(op * 1.6 - .5); starP(a * (.7 + .3 * op), b + (1 - op) * 60, 13 + 3 * wv(t + i * 9, 40)); x.restore(); }); x.restore(); }
  [-1, 1].forEach(d => { const p = [[0, 72], [d * w, 44 + (1 - op) * 10], [d * w, 136 - op * 6], [0, 152]]; shape(p); for (let k = 1; k <= 3; k++) { x.beginPath(); x.moveTo(d * w * (k * .25), 112 - k * 4); x.lineTo(d * w * (k * .25), 128 - k * 4); line(5, BK); } heartP(d * w * .5, 88, 10, BK); }); fold([0, 72], [0, 152]);
}
const clampK = v => Math.max(0, Math.min(1, v));
// 10. origami bunny: long folded ears wiggle
function bunny(t, sleepy = false) {
  disc(78, 92, 22); shape([[-58, 132], [-20, 20], [48, 26], [84, 96], [70, 132]]); fold([-20, 20], [20, 130]); hatch([[-20, 20], [48, 26], [84, 96], [70, 132], [20, 132]], 13, .35); shapeLine([[-58, 132], [-20, 20], [48, 26], [84, 96], [70, 132]]); shape([[-66, 132], [-44, 104], [-8, 132]], 4); shape([[20, 132], [52, 96], [88, 132]], 4);
  x.save(); x.translate(-18, -8); x.rotate(sleepy ? .12 : wv(t, 24) * .06); [-1, 1].forEach(d => { x.save(); x.translate(d * 24, -38); x.rotate(d * (.16 + (sleepy ? .5 : .12 + wv(t + d * 4, 40) * .12))); shape([[-17, 4], [-24, -66], [0, -128], [24, -66], [17, 4]]); fold([0, -122], [0, 0]); hatch([[3, -110], [18, -64], [12, -6], [3, -6]], 9, d * .5); x.restore(); });
  shape([[-64, -14], [-34, -52], [34, -52], [64, -14], [34, 46], [0, 60], [-34, 46]]); fold([-64, -14], [-22, 20], [0, 60]); fold([64, -14], [22, 20], [0, 60]);
  if (sleepy) { sleepyEye(-26, -14, 9, 4.5); sleepyEye(26, -14, 9, 4.5); } else { eye(-26, -12, 9, t, 2.2); eye(26, -12, 9, t, 2.4); } shape([[-8, 16], [8, 16], [0, 26]], 1); dot(0, 20, 6, BK); smile(0, 26, 8, 3.5); cheek(-42, 6, 7); cheek(42, 6, 7); x.restore();
}

function bg(t) {
  // strings with paper stars and folded triangles on both sides, swaying a little
  [[60, 5], [128, 4], [832, 4], [900, 5]].forEach(([a, n], s) => { const sw = wv(t + s * 17, 16) * 8; x.beginPath(); x.moveTo(a, 0); x.quadraticCurveTo(a + sw * .3, 160, a + sw, 60 + n * 66 - 20); line(2.5);
    for (let k = 0; k < n; k++) { const y = 58 + k * 66 + (s % 2) * 22, px = a + sw * (y / 380), tw = .55 + .45 * (.5 + .5 * per(t + k * 11 + s * 23, 10 + (k % 3) * 2)); x.save(); x.globalAlpha *= tw; x.translate(px, y); x.rotate(wv(t + k * 7 + s * 3, 20) * .25);
      if ((k + s) % 3 === 0) starP(0, 0, 15); else if ((k + s) % 3 === 1) { shape([[-14, -11], [14, -11], [0, 15]], 1); fold([0, -11], [0, 14]); } else { shape([[0, -16], [12, 0], [0, 16], [-12, 0]], 1); fold([-12, 0], [12, 0]); } x.restore(); } });
  x.beginPath(); x.moveTo(0, 520); for (let k = 0; k <= 30; k++) x.lineTo(k * 32, k % 2 ? 508 : 520); line(3);
}
// outro: bunny and crane asleep under a paper moon on a string
function sleepyEnd(t) {
  x.save(); x.translate(232 + wv(t, 16) * 4, -128); x.beginPath(); x.moveTo(0, -40); x.lineTo(0, -150); line(3); dot(0, 0, 46); dot(24, -10, 37, BK); sleepyEye(-26, 2, 7, 3.5); x.restore();
  [[-250, -140], [-190, -200], [60, -190], [140, -40]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  const br = 1 + wv(t, 48) * .02; x.save(); x.translate(-104, 20); x.scale(.92, .92 * br); bunny(t, true); x.restore(); x.save(); x.translate(130, 64); x.scale(.72, .72 * br); crane(t, true); x.restore();
  zzz(t, 8, -20); zzz(t + 30, 150, 0, 2);
}
const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -30 + TDY); f(t); };
L.scene({
  seed: 4646,
  figs: [[up(t => { x.translate(0, 20); crane(t); }), .9, 'sway'], [up(boat), .84, 'sway'], [up(fox), .86, 'sway'], [up(fan), .86, 'sway'], [up(bears), .8, 'sway'],
         [up(frog), .84, 'sway'], [up(t => { x.translate(22, 0); dachs(t); }), .84, 'sway'], [up(mouse), .84, 'sway'], [up(popup), .84, 'sway'], [up(t => { x.translate(0, 22); bunny(t); }), .86, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
