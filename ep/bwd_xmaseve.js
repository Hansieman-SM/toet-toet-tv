// Daily B&W sensory #30: Christmas Eve Sleep – quiet white Christmas-Eve figures with sleepy, happy faces on black:
// a big round full moon with a smiling face while a tiny sleigh-and-reindeer silhouette flies across it, a brick chimney on a snowy
// roof puffing slow smoke curls, a sleepy owl on a snowy branch slowly tilting its head, a window with a candle whose flame flickers,
// two smiling bells swinging together under a bow with little sound arcs, a stack of three presents with a kitten curled up asleep on
// top (breathing, z z z), a glass of milk with a plate of cookies left out for Santa (one cookie has a bite), a letter to Santa
// floating down with its flap opening and a heart seal, a little mouse asleep in a slipper under a patched blanket, and a folded
// paper star lantern swinging on its cord with pulsing light rays.
// Background: slowly falling snow + tiny stars at the sides, snowy rooftops with a few lit windows along the bottom.
// Outro: the kitten and the mouse asleep together on the presents under a crescent moon, z z z.
// All figures are new drawings for this video (own design, no existing characters). Everything periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { per, TAU, WH, BK, dot, ell, line, eye, smile, hash } = L;
const P = L.P;

const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const rrect = (x0, y0, w, h, r) => { x.beginPath(); x.roundRect(x0, y0, w, h, r); };
const face = (cx, cy, s, t, ph) => { eye(cx - 14 * s, cy - 4 * s, 6 * s, t, ph); eye(cx + 14 * s, cy - 4 * s, 6 * s, t, ph + .25);
  smile(cx, cy + 6 * s, 9 * s, 4 * s); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const sleepFace = (cx, cy, s, col = BK) => { sleepyEye(cx - 14 * s, cy - 4 * s, 6 * s, 4 * s, col); sleepyEye(cx + 14 * s, cy - 4 * s, 6 * s, 4 * s, col);
  x.beginPath(); x.arc(cx, cy + 8 * s, 5 * s, .2, Math.PI - .2); line(3.5 * s, col); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(24 + i * 7); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 24, py - k * 70); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function star5(cx, cy, R, r, rot = 0) {
  x.beginPath();
  for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); }
  x.closePath();
}
const twinkles = (t, pts, base = 7) => pts.forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, base + k * 6); x.restore(); });

// 1. big full moon with a face; a tiny sleigh + reindeer silhouette flies across it
function moonSleigh(t) {
  disc(0, 0, 120, 6);
  [[-50, -55, 16], [55, 40, 12], [-30, 60, 9], [70, -40, 8]].forEach(([a, b, r]) => { x.save(); x.globalAlpha *= .25; dot(a, b, r, BK); x.restore(); });
  eye(-38, -18, 9, t, .2); eye(38, -18, 9, t, .45); smile(0, 4, 18, 6); cheek(-62, 6, 9); cheek(62, 6, 9);
  // silhouette crossing the lower half of the moon, left -> right, once per 20 s (clipped to the moon disc)
  const k = cyc(t, 12), sx = -190 + k * 380, sy = 58 - Math.sin(k * Math.PI) * 22;
  x.save(); x.beginPath(); x.arc(0, 0, 114, 0, TAU); x.clip();
  x.save(); x.translate(sx, sy); x.rotate(-.08);
  // sleigh
  x.beginPath(); x.moveTo(-30, 0); x.lineTo(14, 0); x.quadraticCurveTo(22, -2, 22, -14); x.lineTo(-24, -14); x.quadraticCurveTo(-34, -12, -30, 0); fill(BK);
  x.beginPath(); x.moveTo(-36, 8); x.lineTo(20, 8); x.quadraticCurveTo(30, 8, 30, -2); line(3, BK);
  dot(-18, -20, 7, BK); dot(-6, -22, 6, BK);
  // reins + reindeer
  x.beginPath(); x.moveTo(22, -10); x.lineTo(52, -14); line(1.6, BK);
  ell(64, -14, 13, 7, BK); dot(77, -24, 5, BK);
  [[56, -8, 50, 2], [60, -8, 58, 2], [70, -8, 72, 2], [73, -8, 79, 0]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); line(2.4, BK); });
  x.beginPath(); x.moveTo(77, -28); x.lineTo(74, -38); x.moveTo(75, -34); x.lineTo(70, -38); x.moveTo(79, -28); x.lineTo(84, -38); line(2, BK);
  x.restore(); x.restore();
  twinkles(t, [[-160, -90], [165, -60], [150, 100]]);
}
// 2. brick chimney on a snowy roof puffing slow smoke curls
function chimney(t) {
  x.translate(0, 40);
  // roof slope with snow
  x.beginPath(); x.moveTo(-160, 120); x.lineTo(160, 60); x.lineTo(160, 130); x.lineTo(-160, 130); x.closePath(); fill(); outline(5);
  for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(-160, 120 - i * 0 + 0); }
  [[-120, 112], [-60, 101], [0, 89], [60, 78], [120, 66]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b + 22, 10, Math.PI, 0); line(3, BK); });
  // chimney
  rrect(-62, -40, 124, 150, 6); fill(); outline(5);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { const bx = -56 + c * 40 + (r % 2 ? 20 : 0), by = -32 + r * 28; if (bx > 40) continue; x.beginPath(); x.roundRect(bx, by, 34, 22, 3); outline(3); }
  // snow cap
  x.beginPath(); x.moveTo(-76, -40); x.quadraticCurveTo(-80, -64, -50, -62); x.quadraticCurveTo(-20, -76, 10, -64); x.quadraticCurveTo(46, -74, 76, -54); x.quadraticCurveTo(84, -40, 74, -36); x.lineTo(-76, -36); x.closePath(); fill(); outline(5);
  // face on the chimney (white plate so it reads)
  rrect(-44, 10, 88, 62, 26); fill(); outline(4);
  face(0, 42, 1.05, t, .7);
  // smoke curls rising (periodic)
  for (let i = 0; i < 4; i++) {
    const k = cyc(t + i * 15, 16 * 4) ; const yy = -84 - k * 130, xx = Math.sin(k * 5 + i) * 18 + k * 30, r = 14 + k * 18;
    x.save(); x.globalAlpha *= Math.sin(Math.PI * k) * .95;
    x.beginPath(); x.arc(xx, yy, r, 0, TAU); line(5);
    x.beginPath(); x.arc(xx + r * .3, yy - r * .1, r * .45, Math.PI * .8, Math.PI * 2.1); line(4);
    x.restore();
  }
}
// 3. sleepy owl on a snowy branch, slowly tilting its head
function owl(t) {
  x.translate(0, 10);
  // branch
  x.beginPath(); x.moveTo(-170, 118); x.quadraticCurveTo(0, 104, 170, 124); line(18);
  x.beginPath(); x.moveTo(110, 120); x.lineTo(150, 92); line(9);
  [[-120, 104], [-40, 96], [60, 98], [140, 106]].forEach(([a, b]) => { ell(a, b, 26, 9); });
  // body
  oval(0, 30, 74, 88);
  x.save(); x.beginPath(); x.ellipse(0, 30, 71, 85, 0, 0, TAU); x.clip();
  for (let r = 0; r < 4; r++) for (let c = -2; c <= 2; c++) { x.beginPath(); x.arc(c * 22 + (r % 2 ? 11 : 0), 30 + r * 20, 8, .2, Math.PI - .2); line(3.5, BK); }
  x.restore();
  // wings
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 66, 36, 20, 54, d * .12, 0, TAU); fill(); outline(5); });
  // feet
  [-22, 22].forEach(a => { for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(a, 108); x.lineTo(a + k * 8, 120); line(5); } });
  // head
  x.save(); x.translate(0, -56); x.rotate(per(t, 12) * .16);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 30, -40); x.lineTo(d * 58, -76); x.lineTo(d * 60, -30); x.closePath(); fill(); outline(5); });
  oval(0, 0, 70, 56);
  [-1, 1].forEach(d => { disc(d * 28, -4, 25, 4); });
  const open = per(t, 8) > .55;   // now and then the owl opens its sleepy eyes
  [-1, 1].forEach((d, i) => { if (open) eye(d * 28, -4, 10, t, i * .3 + 3); else sleepyEye(d * 28, -6, 11, 5); });
  x.beginPath(); x.moveTo(-9, 18); x.lineTo(9, 18); x.lineTo(0, 32); x.closePath(); fill(BK);
  cheek(-46, 20, 7); cheek(46, 20, 7);
  x.restore();
}
// 4. window with a candle on the sill; the flame flickers
function candleWindow(t) {
  // frame
  rrect(-130, -140, 260, 260, 16); fill(); outline(5);
  rrect(-112, -122, 224, 224, 8); fill(BK);
  x.beginPath(); x.moveTo(0, -122); x.lineTo(0, 102); x.moveTo(-112, -10); x.lineTo(112, -10); line(10);
  // snow on the outer sill + little curtains
  rrect(-150, 112, 300, 26, 10); fill(); outline(4);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 112, -122); x.quadraticCurveTo(d * 70, -60, d * 98, 20); x.lineTo(d * 112, 20); x.closePath(); fill(); outline(4);
    for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(d * (110 - i * 6), -112 + i * 4); x.quadraticCurveTo(d * (82 - i * 4), -60, d * (104 - i * 2), 10); line(2.5, BK); } });
  // candle with a face
  const fl = per(t, 50) * .5 + per(t, 77) * .5;
  x.save(); x.translate(0, 32);
  ell(0, 70, 48, 10); x.beginPath(); x.ellipse(0, 70, 48, 10, 0, 0, TAU); outline(3);
  rrect(-26, -10, 52, 80, 10); fill(); outline(4);
  x.beginPath(); x.moveTo(-26, 4); x.quadraticCurveTo(-18, 18, -12, 2); line(3, BK);
  sleepFace(0, 34, .85);
  x.beginPath(); x.moveTo(0, -10); x.lineTo(0, -22); line(3);
  // glow + flame
  for (let i = 3; i > 0; i--) { x.save(); x.globalAlpha *= .1 * (1 + .3 * fl); dot(0, -42, 26 + i * 10); x.restore(); }
  x.save(); x.translate(0, -22); x.rotate(fl * .12); x.scale(1, 1 + fl * .1);
  x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-16, -10, -10, -36, 0, -52); x.bezierCurveTo(10, -36, 16, -10, 0, 0); fill();
  x.beginPath(); x.moveTo(0, -4); x.bezierCurveTo(-7, -10, -5, -22, 0, -30); x.bezierCurveTo(5, -22, 7, -10, 0, -4); fill(BK);
  x.restore();
  x.restore();
}
// 5. two smiling bells swinging together under a bow, with soft sound arcs
function bells(t) {
  x.translate(0, -10);
  const sw = per(t, 20);
  const bell = (d) => {
    x.beginPath(); x.moveTo(d * 8, -76); x.lineTo(d * 62, -40); line(5);
    x.save(); x.translate(d * 62, -44); x.rotate(-d * .12 + sw * .16);
    x.beginPath(); x.arc(0, 8, 9, Math.PI, 0); line(5);
    x.beginPath(); x.moveTo(-30, 30); x.bezierCurveTo(-30, -4, 30, -4, 30, 30); x.bezierCurveTo(32, 80, 44, 112, 62, 136); x.quadraticCurveTo(0, 156, -62, 136); x.bezierCurveTo(-44, 112, -32, 80, -30, 30); x.closePath(); fill(); outline(5);
    x.beginPath(); x.moveTo(-54, 122); x.quadraticCurveTo(0, 140, 54, 122); line(4, BK);
    dot(sw * 6, 154, 15); x.beginPath(); x.arc(sw * 6, 154, 15, 0, TAU); outline(4);
    face(0, 74, .9, t, d > 0 ? 1.6 : 1.1);
    x.restore();
  };
  bell(-1); bell(1);
  // holly-free ribbon bow on top
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 30, -80, 30, 17, d * .3, 0, TAU); fill(); outline(5); ell(d * 28, -80, 13, 6, BK, d * .3); });
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 6, -72); x.lineTo(d * 26, -30); x.lineTo(d * 42, -38); x.closePath(); fill(); outline(4); });
  disc(0, -78, 13, 4);
  // sound arcs when the bells swing out
  const a = Math.abs(sw);
  [-1, 1].forEach(d => { for (let i = 0; i < 2; i++) { x.save(); x.globalAlpha *= a * (1 - i * .35); x.beginPath(); x.arc(d * 60, 60, 120 + i * 22, d > 0 ? -.45 : Math.PI - .25, d > 0 ? .25 : Math.PI + .45); line(4); x.restore(); } });
}
// presents pile (used by figure 6 and the outro)
function presents(t) {
  const box = (bx, by, w, h, stripes) => {
    rrect(bx - w / 2, by - h, w, h, 6); fill(); outline(5);
    if (stripes) { x.save(); x.beginPath(); x.rect(bx - w / 2, by - h, w, h); x.clip(); for (let i = -6; i < 8; i++) { x.beginPath(); x.moveTo(bx - w / 2 + i * 22, by); x.lineTo(bx - w / 2 + i * 22 + h, by - h); line(5, BK); } x.restore(); rrect(bx - w / 2, by - h, w, h, 6); outline(5); }
    else for (let i = 0; i < 6; i++) dot(bx - w / 2 + 18 + (i % 3) * (w - 36) / 2, by - h + 18 + Math.floor(i / 3) * (h - 36), 5, BK);
    x.fillStyle = BK; x.fillRect(bx - 7, by - h, 14, h); x.fillRect(bx - w / 2, by - h / 2 - 7, w, 14);
    x.fillStyle = WH; x.fillRect(bx - 3, by - h + 3, 6, h - 6); x.fillRect(bx - w / 2 + 3, by - h / 2 - 3, w - 6, 6);
  };
  box(0, 130, 230, 90, true);
  box(-10, 40, 170, 70, false);
  box(0, -30, 110, 56, true);
}
function kitten(t, tail = true) {
  const br = per(t, 20) * 3;
  // curled body
  oval(0, -4 - br * .5, 66, 34 + br * .4);
  if (tail) { x.beginPath(); x.moveTo(58, 0); x.quadraticCurveTo(84, 6 + per(t, 15) * 4, 70, 24); x.quadraticCurveTo(30, 34, -10, 26); line(16); x.beginPath(); x.moveTo(58, 0); x.quadraticCurveTo(84, 6 + per(t, 15) * 4, 70, 24); x.quadraticCurveTo(30, 34, -10, 26); line(10, WH); }
  // head resting on paws
  x.save(); x.translate(-44, -16);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 12, -22); x.lineTo(d * 30, -46); x.lineTo(d * 36, -14); x.closePath(); fill(); outline(4); });
  oval(0, -6, 36, 28, 0, 4);
  sleepyEye(-13, -8, 6, 3.5); sleepyEye(13, -8, 6, 3.5);
  x.beginPath(); x.moveTo(-3, 2); x.lineTo(3, 2); x.lineTo(0, 6); x.closePath(); fill(BK);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 18, 4); x.lineTo(d * 44, 0); x.moveTo(d * 18, 8); x.lineTo(d * 44, 10); line(2, BK); });
  oval(-14, 20, 14, 8, 0, 3.5); oval(14, 20, 14, 8, 0, 3.5);
  x.restore();
}
// 6. three stacked presents with a kitten asleep on top
function presentKitten(t) {
  x.translate(0, 10);
  presents(t);
  x.save(); x.translate(10, -64); kitten(t); x.restore();
  zzz(t, 70, -110);
}
// 7. glass of milk and a plate of cookies left out for Santa
function milkCookies(t) {
  x.translate(0, 30);
  // plate
  ell(40, 112, 120, 26); x.beginPath(); x.ellipse(40, 112, 120, 26, 0, 0, TAU); outline(5); x.beginPath(); x.ellipse(40, 110, 92, 16, 0, 0, TAU); line(3, BK);
  // cookies (stacked), the top one with a bite, crumbs that hop now and then
  const cookie = (cx, cy, r, bite, ph) => {
    x.save(); x.beginPath(); x.arc(cx, cy, r, 0, TAU); fill(); outline(4);
    if (bite) [[.78, -.62, .3], [.95, -.3, .24], [.5, -.86, .24]].forEach(([a, b, q]) => dot(cx + a * r, cy + b * r, q * r, BK));
    x.restore();
    if (bite) [[-.62, -.3], [-.5, .5], [.15, .68], [.6, .35], [-.15, -.66]].forEach(([a, b]) => dot(cx + a * r, cy + b * r, 4.5, BK));
    else for (let i = 0; i < 6; i++) { const a = hash(i + ph) * TAU, q = hash(i + ph + 9) * r * .65; dot(cx + Math.cos(a) * q, cy + Math.sin(a) * q, 5, BK); }
  };
  [[118, 104], [118, 94], [118, 84]].forEach(([a, b], i) => { x.beginPath(); x.ellipse(a, b, 40, 10, 0, 0, TAU); fill(); outline(4); for (let j = 0; j < 4; j++) dot(a - 24 + j * 16, b - 1, 3.5, BK); });
  x.save(); x.translate(40, 52); x.rotate(-.12 + per(t, 12) * .05); cookie(0, 0, 50, true, 21);
  face(-4, 2, .78, t, 2.3); x.restore();
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 20, 30), h = Math.sin(Math.PI * Math.min(1, k * 3)) * 18; if (k < .34) dot(84 + i * 10, 108 - h, 3.5); }
  // glass of milk with a face and a straw
  x.save(); x.translate(-70, 0);
  x.beginPath(); x.moveTo(-44, -100); x.lineTo(44, -100); x.lineTo(36, 110); x.quadraticCurveTo(0, 120, -36, 110); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-41, -64); x.quadraticCurveTo(0, -56 + per(t, 15) * 3, 41, -64); line(4, BK);
  x.beginPath(); x.moveTo(14, -64); x.lineTo(30, -140); x.lineTo(52, -150); line(9); x.beginPath(); x.moveTo(14, -64); x.lineTo(30, -140); x.lineTo(52, -150); line(3, BK);
  face(0, 14, 1.15, t, .9);
  x.restore();
}
// 8. letter to Santa floating down, flap opening, heart seal
function letter(t) {
  const k = per(t, 16);
  x.rotate(k * .08);
  rrect(-140, -86, 280, 176, 12); fill(); outline(5);
  x.beginPath(); x.moveTo(-140, 90); x.lineTo(0, -4); x.lineTo(140, 90); line(4, BK);
  // opening flap (scales from closed (down) to half open (up))
  const op = .5 + .5 * per(t, 10);
  x.save(); x.translate(0, -86); x.scale(1, lerpF(1, -.7, op));
  x.beginPath(); x.moveTo(-138, 0); x.lineTo(0, 100); x.lineTo(138, 0); x.closePath(); fill(); outline(5);
  x.restore();
  // a little card peeks out when open
  if (op > .5) { x.save(); x.globalAlpha *= Math.min(1, (op - .5) * 3); rrect(-70, -86 - (op - .5) * 80, 140, 40, 6); fill(); outline(4); star5(0, -66 - (op - .5) * 80, 14, 6); fill(BK); x.restore(); }
  // heart seal with a face
  x.save(); x.translate(0, 26);
  x.beginPath(); x.moveTo(0, 30); x.bezierCurveTo(-56, -6, -34, -48, 0, -24); x.bezierCurveTo(34, -48, 56, -6, 0, 30); fill(); outline(5);
  eye(-12, -8, 5, t, 3.3); eye(12, -8, 5, t, 3.55); smile(0, 0, 7, 3.5);
  x.restore();
  // stamp
  rrect(84, -66, 40, 46, 4); fill(); outline(4); star5(104, -43, 12, 5); fill(BK);
  twinkles(t, [[-170, -110], [175, 100]], 6);
}
const lerpF = (a, b, k) => a + (b - a) * k;
// 9. little mouse asleep in a slipper under a patched blanket
function mouseSlipper(t, scale = 1) {
  const br = per(t, 20);
  // slipper
  x.beginPath(); x.moveTo(-150, 60); x.quadraticCurveTo(-160, 120, -100, 124); x.lineTo(120, 124); x.quadraticCurveTo(170, 120, 160, 70); x.quadraticCurveTo(150, 30, 90, 30); x.lineTo(-120, 30); x.quadraticCurveTo(-150, 30, -150, 60); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-148, 100); x.quadraticCurveTo(0, 112, 158, 98); line(4, BK);
  // pompom on the toe
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; dot(132 + Math.cos(a) * 18, 40 + Math.sin(a) * 18, 12); }
  disc(132, 40, 16, 3);
  // mouse head on a tiny pillow
  ell(-96, 26, 44, 18); x.beginPath(); x.ellipse(-96, 26, 44, 18, 0, 0, TAU); outline(4);
  x.save(); x.translate(-82, -4 + br * 2);
  [-1, 1].forEach(d => { disc(d * 30, -30, 24, 4); ell(d * 30, -30, 12, 13, BK); });
  oval(0, 0, 38, 30, 0, 4);
  x.beginPath(); x.ellipse(36, 6, 16, 12, 0, 0, TAU); fill(); outline(4); dot(50, 4, 6, BK);
  sleepyEye(-10, -4, 7, 4); sleepyEye(16, -4, 7, 4);
  [1].forEach(d => { x.beginPath(); x.moveTo(40, 14); x.lineTo(68, 12); x.moveTo(40, 18); x.lineTo(66, 24); line(2, BK); });
  cheek(-18, 10, 5);
  // night cap
  x.beginPath(); x.moveTo(-34, -14); x.quadraticCurveTo(-30, -60, -70, -52 + br * 3); x.quadraticCurveTo(-60, -40, -46, -36); x.lineWidth = 0.001;
  x.beginPath(); x.moveTo(-30, -22); x.quadraticCurveTo(-8, -50, 14, -26); x.quadraticCurveTo(-30, -40, -66, -6 + br * 3); x.closePath(); fill(BK); outline(4, WH);
  for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(-22 - i * 12, -24 + i * 3); x.lineTo(-14 - i * 12, -34 + i * 5); line(3); }
  disc(-66, -6 + br * 3, 9, 3);
  x.restore();
  // patched blanket over the body
  x.save(); x.translate(0, br * 1.5);
  x.beginPath(); x.moveTo(-60, 32); x.quadraticCurveTo(10, 4, 110, 22); x.lineTo(124, 70); x.quadraticCurveTo(20, 84, -66, 70); x.closePath(); fill(); outline(5);
  [[-30, 30], [20, 26], [70, 32]].forEach(([a, b], i) => { x.beginPath(); x.roundRect(a - 18, b + 4, 36, 30, 4); i % 2 ? fill(BK) : outline(3); if (!(i % 2)) { x.setLineDash([5, 4]); x.beginPath(); x.roundRect(a - 12, b + 10, 24, 18, 3); line(2, BK); x.setLineDash([]); } });
  x.restore();
  // tail curling out
  x.beginPath(); x.moveTo(118, 60); x.bezierCurveTo(160, 0, 120, -40, 150, -60 + per(t, 15) * 6); line(5);
  zzz(t, -30, -70);
}
// 10. folded paper star lantern swinging on its cord, light rays pulsing
function paperStar(t) {
  const sw = per(t, 20) * .14;
  x.translate(0, -190); x.rotate(sw);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 96); line(4);
  x.translate(0, 210);
  // rays
  const pu = .5 + .5 * per(t, 24);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + Math.PI / 12; x.save(); x.globalAlpha *= .4 + .6 * pu; x.beginPath(); x.moveTo(Math.cos(a) * 128, Math.sin(a) * 128); x.lineTo(Math.cos(a) * (146 + pu * 18), Math.sin(a) * (146 + pu * 18)); line(5); x.restore(); }
  star5(0, 0, 118, 56, 0); fill(); outline(5);
  // folded facets
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 110, Math.sin(a) * 110); line(2.5, BK); }
  // little tassel at the bottom point
  x.save(); x.translate(0, 0);
  disc(0, 6, 40, 4);
  face(0, 8, .95, t, 4.4);
  x.restore();
  for (let i = 0; i < 2; i++) { const a = Math.PI * .3 + i * Math.PI * .4; x.beginPath(); x.moveTo(Math.cos(a) * 46, 46); }
  x.beginPath(); x.moveTo(-34, 92); for (let i = 0; i < 5; i++) { x.moveTo(-6 + i * 3, 70); x.lineTo(-10 + i * 5, 100); } line(3);
}

function bg(t) {
  // tiny stars + slowly falling snow at the sides (periodic)
  for (let i = 0; i < 14; i++) { const tw = .5 + .5 * per(t + i * 11, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (310 + hash(i + 41) * 150), sy = 26 + hash(i + 87) * 220;
    x.save(); x.globalAlpha *= .3 + .7 * tw; if (i % 4 === 0) sparkle(sx, sy, 5 + tw * 3); else dot(sx, sy, 2); x.restore(); }
  for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1, k = cyc(t + hash(i + 3) * P, 4 + (i % 3));
    const sx = 480 + side * (300 + hash(i + 13) * 170) + Math.sin(k * TAU * 3 + i) * 10, sy = -10 + k * 450;
    x.save(); x.globalAlpha *= Math.min(1, (1 - k) * 4) * .8; dot(sx, sy, 2 + hash(i + 5) * 2.5); x.restore(); }
  // snowy rooftops along the bottom (white outlines), some windows lit
  const roofs = [[30, 74, 30], [150, 92, 40], [270, 70, 28], [400, 88, 36], [560, 80, 32], [690, 94, 40], [810, 72, 30], [930, 70, 30]];
  roofs.forEach(([rx, w, h], i) => {
    const base = 540, top = base - 36 - h;
    x.beginPath(); x.moveTo(rx - w / 2, base); x.lineTo(rx - w / 2, top + h * .6); x.lineTo(rx, top); x.lineTo(rx + w / 2, top + h * .6); x.lineTo(rx + w / 2, base); fill(BK); line(3);
    x.beginPath(); x.moveTo(rx - w / 2 - 4, top + h * .6 + 2); x.lineTo(rx, top - 3); x.lineTo(rx + w / 2 + 4, top + h * .6 + 2); line(7);
    const on = per(t + i * 23, 6) > -.2;
    x.beginPath(); x.roundRect(rx - 9, top + h * .6 + 14, 18, 18, 3); if (on) fill(); line(2.5);
  });
}

// outro: the kitten and the mouse asleep together on the presents under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(230, -170); x.beginPath(); x.arc(0, 0, 46, .6, TAU - .6 + .001); x.arc(22, -10, 38, TAU - .9, .9, true); x.closePath(); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  twinkles(t, [[-220, -170], [-160, -110], [160, -70]], 6);
  x.save(); x.translate(0, 70); x.scale(.95, .95);
  presents(t);
  x.save(); x.translate(-30, -64); kitten(t, true); x.restore();
  // mouse curled next to the kitten
  x.save(); x.translate(64, -66 + per(t, 20) * 1.5);
  oval(0, 0, 26, 18, 0, 4);
  [-1, 1].forEach(d => { disc(-14 + d * 12, -20, 11, 3); ell(-14 + d * 12, -20, 5, 6, BK); });
  sleepyEye(-20, -2, 4, 3); sleepyEye(-8, -2, 4, 3); dot(-30, 2, 3, BK);
  x.beginPath(); x.moveTo(24, 6); x.quadraticCurveTo(44, 10, 36, -10); line(4);
  x.restore();
  x.restore();
  zzz(t, 40, -60);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -24 + TDY); f(t); };
L.scene({
  seed: 303,
  figs: [[up(moonSleigh), .78, 'sway'], [up(chimney), .74, 'sway'], [up(owl), .76, 'sway'], [up(candleWindow), .72, 'sway'], [up(bells), .74, 'sway'],
         [up(presentKitten), .74, 'sway'], [up(milkCookies), .76, 'sway'], [up(letter), .74, 'float'], [up(mouseSlipper), .8, 'sway'], [up(paperStar), .72, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
