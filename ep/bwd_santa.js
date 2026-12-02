// Daily B&W sensory #29: Christmas with Santa – friendly white Christmas figures with happy faces on black:
// a round, cheerful Santa (own design: black suit with white fur trim, cloud beard, floppy hat with a swinging pompom) waving one mitten,
// a reindeer with branching antlers, flicking ears and a little jingle bell on its collar, a sleigh with a curly front and a pile of
// presents gliding with a sparkle trail, a present whose lid pops up to let a smiling star peek out, a Christmas tree with twinkling
// baubles and a turning star on top, a holly wreath with a big smiling jingle bell swinging in the middle, a striped stocking swinging
// on its hook with a lollipop bobbing out, a dancing gingerbread man, a rocking candy cane with a bow, and a big bauble swinging on a ribbon.
// Background: twinkling four-point sparkles at the sides and a draped garland with glowing bulbs along the bottom.
// Outro: Santa asleep in his sleigh with his hat drooping, under a crescent moon, z z z.
// All figures are new drawings for this video (own design, no existing characters). Everything periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { per, TAU, WH, BK, dot, ell, line, eye, smile, hash } = L;
const P = L.P;

const sleepyEye = (cx, cy, r, lw = 5) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, BK); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const bOval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, BK, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw, WH); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const face = (cx, cy, s, t, ph) => { eye(cx - 14 * s, cy - 4 * s, 6 * s, t, ph); eye(cx + 14 * s, cy - 4 * s, 6 * s, t, ph + .25);
  smile(cx, cy + 6 * s, 9 * s, 4 * s); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(24 + i * 7); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 24, py - k * 70); x.restore(); } };
const rrect = (x0, y0, w, h, r) => { x.beginPath(); x.roundRect(x0, y0, w, h, r); };
function star5(cx, cy, R, r, rot = 0) {
  x.beginPath();
  for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); }
  x.closePath();
}
// four-point twinkle
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
// round sleigh bell (jingle bell)
function jbell(cx, cy, r, lw = 3.5) {
  x.beginPath(); x.arc(cx, cy - r * 1.05, r * .28, 0, TAU); line(lw * 1.1);
  disc(cx, cy, r, lw);
  x.beginPath(); x.moveTo(cx - r * .5, cy + r * .5); x.lineTo(cx + r * .5, cy + r * .5); line(r * .14, BK);
  dot(cx - r * .5, cy + r * .5, r * .13, BK); dot(cx + r * .5, cy + r * .5, r * .13, BK);
  x.beginPath(); x.moveTo(cx, cy + r * .5); x.lineTo(cx, cy + r * .95); line(r * .1, BK);
  x.beginPath(); x.arc(cx, cy, r * .72, Math.PI * 1.15, Math.PI * 1.45); line(r * .1, BK);
}
function bowKnot(cx, cy, s = 1, lw = 4) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  [[-1, .3], [1, -.3]].forEach(([d, r]) => { x.beginPath(); x.moveTo(0, 0); x.lineTo(d * 10, 34); x.lineTo(d * 26, 30); x.closePath(); fill(); outline(lw); });
  [-1, 1].forEach(d => { oval(d * 22, -4, 22, 13, d * .35, lw); ell(d * 20, -4, 10, 5, BK, d * .35); });
  disc(0, 0, 10, lw);
  x.restore();
}

// ---- Santa (own design: round body, black suit with white fur trim) ----
function beard() {
  [[-38, 2, 20], [-42, 22, 20], [-30, 42, 22], [-10, 54, 22], [10, 54, 22], [30, 42, 22], [42, 22, 20], [38, 2, 20], [0, 32, 32]].forEach(([a, b, r]) => dot(a, b, r));
  [[-30, 40], [0, 56], [30, 40]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 8, .4, Math.PI * 1.2); line(3, BK); });
}
function santaHat(tipSwing, droop = 0) {
  const tx = 72 + tipSwing * 8, ty = -66 + droop + tipSwing * 6;
  x.beginPath(); x.moveTo(-42, -34); x.bezierCurveTo(-38, -104, 24, -120, tx, ty); x.quadraticCurveTo(42, -76, 44, -34); x.closePath(); fill(BK); outline(5, WH);
  disc(tx, ty, 15, 4);
  rrect(-54, -48, 108, 26, 13); fill(); outline(4);
  for (let i = 0; i < 7; i++) dot(-39 + i * 13, -35 + (i % 2 ? 4 : -3), 2.6, BK);
}
function santaHead(t, sleepy = false, droop = 0) {
  beard();
  disc(0, -4, 40);
  if (sleepy) { sleepyEye(-14, -10, 6, 4); sleepyEye(14, -10, 6, 4); } else { eye(-14, -10, 6, t, .3); eye(14, -10, 6, t, .55); }
  cheek(-27, 4, 6); cheek(27, 4, 6);
  oval(-15, 14, 17, 8, -.25, 3.5); oval(15, 14, 17, 8, .25, 3.5);
  disc(0, 4, 8, 3.5);
  smile(0, 23, 8, 4);
  santaHat(sleepy ? 0 : per(t, 30), droop);
}
function arm(rot, mitten = true) {
  x.save(); x.rotate(rot);
  rrect(-15, 0, 30, 70, 15); fill(BK); outline(5, WH);
  rrect(-18, 56, 36, 14, 7); fill(); outline(3.5);
  if (mitten) { oval(-14, 80, 8, 12, -.4, 3.5); disc(0, 86, 16, 3.5); }
  x.restore();
}
// 1. round Santa waving one mitten
function santa(t) {
  x.translate(0, 26);
  bOval(-38, 128, 30, 15); bOval(38, 128, 30, 15);
  x.save(); x.translate(-74, 6); arm(.55); x.restore();
  bOval(0, 50, 90, 82);
  x.save(); x.beginPath(); x.ellipse(0, 50, 87, 79, 0, 0, TAU); x.clip();
  x.fillStyle = WH; x.fillRect(-100, 108, 200, 30); x.fillRect(-11, -40, 22, 150);
  for (let i = 0; i < 9; i++) dot(-80 + i * 20, 108, 7, WH);
  x.fillRect(-100, 36, 200, 22);
  rrect(-19, 30, 38, 34, 6); fill(BK); outline(4, WH); rrect(-8, 39, 16, 16, 3); outline(3, WH);
  x.restore();
  x.beginPath(); x.ellipse(0, 50, 90, 82, 0, 0, TAU); outline(5, WH);
  x.save(); x.translate(72, 2); arm(-2.25 + per(t, 40) * .32); x.restore();
  x.save(); x.translate(0, -76); x.rotate(per(t, 20) * .04); santaHead(t); x.restore();
}
// 2. reindeer with branching antlers, flicking ears and a jingle bell on its collar
function reindeer(t) {
  x.translate(0, 10);
  oval(0, 82, 64, 56);
  x.beginPath(); x.moveTo(-26, 60); x.quadraticCurveTo(0, 74, 26, 60); line(3.5, BK);
  [-30, 30].forEach(lx => { rrect(lx - 12, 96, 24, 52, 11); fill(); outline(4); rrect(lx - 12, 134, 24, 14, 6); fill(BK); });
  x.save(); x.translate(0, -36); x.rotate(per(t, 20) * .06);
  // antlers
  [-1, 1].forEach(d => {
    x.beginPath(); x.moveTo(d * 24, -42); x.quadraticCurveTo(d * 56, -84, d * 48, -128);
    x.moveTo(d * 44, -78); x.lineTo(d * 82, -96); x.moveTo(d * 66, -88); x.lineTo(d * 74, -118);
    x.moveTo(d * 50, -108); x.lineTo(d * 28, -126); line(11);
  });
  // ears
  [-1, 1].forEach((d, i) => { x.save(); x.translate(d * 40, -22); x.rotate(d * (.45 + Math.max(0, per(t + i * 30, 15)) * .3)); oval(d * 18, 0, 22, 10, 0, 4); ell(d * 18, 0, 11, 4, BK); x.restore(); });
  oval(0, -6, 46, 52);
  oval(0, 26, 30, 22, 0, 4);
  ell(0, 14, 12, 9, BK); dot(-4, 11, 3, WH);
  eye(-18, -18, 7, t, 1.1); eye(18, -18, 7, t, 1.35);
  smile(0, 28, 9, 4); cheek(-32, 4, 6); cheek(32, 4, 6);
  x.restore();
  // collar + bell
  rrect(-46, 20, 92, 16, 8); fill(BK); outline(4, WH);
  x.save(); x.translate(0, 34); x.rotate(per(t, 30) * .3); jbell(0, 18, 14, 3); x.restore();
}
// sleigh (side view, facing right), used by fig 3 and the outro
function sleighBody(t, sleepy = false) {
  // runners + struts
  [-80, 40].forEach(a => { x.beginPath(); x.moveTo(a, 44); x.lineTo(a, 70); line(6); });
  x.beginPath(); x.moveTo(-132, 72); x.lineTo(92, 72); x.quadraticCurveTo(132, 72, 132, 48); x.quadraticCurveTo(132, 32, 116, 36); line(7);
  // body
  x.beginPath(); x.moveTo(-126, -60); x.quadraticCurveTo(-110, -74, -102, -56); x.lineTo(-90, -6); x.lineTo(60, -6);
  x.quadraticCurveTo(100, -6, 110, -40); x.lineTo(124, -40); x.quadraticCurveTo(126, 42, 80, 46); x.lineTo(-104, 46);
  x.quadraticCurveTo(-124, 46, -124, 26); x.closePath(); fill(); outline(5);
  x.beginPath(); x.arc(126, -50, 11, Math.PI * .6, Math.PI * 2.4); line(9); x.beginPath(); x.arc(126, -50, 11, Math.PI * .6, Math.PI * 2.4); line(3, BK);
  // swirl decoration + face
  [-1, 1].forEach(d => { x.beginPath(); x.arc(d * 66 - 10, 22, 12, d > 0 ? Math.PI : 0, d > 0 ? Math.PI * 2.6 : Math.PI * 1.6); line(4, BK); });
  if (sleepy) { sleepyEye(-24, 16, 6, 4); sleepyEye(4, 16, 6, 4); smile(-10, 24, 7, 3.5); }
  else face(-10, 20, .9, t, 2.1);
}
function presentPile(t) {
  rrect(-112, -80, 64, 60, 6); fill(); outline(4); x.fillStyle = BK; x.fillRect(-86, -80, 12, 60); x.fillRect(-112, -56, 64, 10);
  rrect(-56, -66, 52, 46, 6); fill(BK); outline(4, WH); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) dot(-46 + i * 16, -52 + j * 18, 4, WH);
  rrect(-92, -118, 50, 40, 6); fill(); outline(4);
  [[-80, -108], [-58, -94], [-80, -88]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a - 6, b); x.lineTo(a + 6, b); line(5, BK); });
  bowKnot(-67, -122, .5, 4);
}
// 3. sleigh with a pile of presents, gliding with a sparkle trail
function sleigh(t) {
  for (let i = 0; i < 6; i++) { const k = (cyc(t, 40) + i / 6) % 1; x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
    sparkle(-150 - k * 60, 40 - Math.sin(i * 2.1) * 30 - k * 10, 6 + 6 * (1 - k)); x.restore(); }
  x.save(); x.translate(per(t, 20) * 14, 30 + per(t, 30) * 6); x.rotate(per(t, 30) * .03); x.scale(1.06, 1.06);
  presentPile(t); sleighBody(t);
  x.restore();
}
// 4. present: the lid pops up and a smiling star peeks out
function present(t) {
  const pop = Math.pow(Math.max(0, Math.sin(TAU * cyc(t, 20))), 2);
  x.save(); x.translate(0, -74 - pop * 92); x.rotate(per(t, 40) * .15);
  star5(0, 0, 38, 17); fill(); outline(4);
  eye(-8, -2, 4, t, 3.3); eye(8, -2, 4, t, 3.5); smile(0, 4, 5, 3);
  x.restore();
  if (pop > .5) for (let i = 0; i < 4; i++) { x.save(); x.globalAlpha *= (pop - .5) * 2; const a = i * TAU / 4 + .6; sparkle(Math.cos(a) * 70, -150 + Math.sin(a) * 50, 9); x.restore(); }
  rrect(-90, -50, 180, 140, 8); fill(); outline(5);
  x.beginPath(); x.moveTo(-90, 62); x.lineTo(90, 62); line(4, BK);
  [[-66, -30], [66, -30], [-70, 26], [70, 26], [-50, 77], [0, 77], [50, 77]].forEach(([a, b]) => dot(a, b, 6, BK));
  face(0, 8, 1.15, t, 3.1);
  x.save(); x.translate(0, -pop * 40); x.rotate(per(t, 20) * .02 * pop);
  rrect(-100, -78, 200, 30, 8); fill(); outline(5); x.fillStyle = BK; x.fillRect(-14, -78, 28, 30);
  bowKnot(0, -86, 1.1, 4.5);
  x.restore();
}
// 5. Christmas tree with twinkling baubles and a turning star on top
function tree(t) {
  x.translate(0, 6);
  x.beginPath(); x.moveTo(-40, 106); x.lineTo(40, 106); x.lineTo(32, 150); x.lineTo(-32, 150); x.closePath(); fill(); outline(5);
  x.fillStyle = BK; x.fillRect(-36, 118, 72, 8);
  const tier = (cy, w, h) => { x.beginPath(); x.moveTo(0, cy - h); x.lineTo(w, cy); const n = 5;
    for (let i = 0; i < n; i++) { const a = w - i * 2 * w / n, b = a - 2 * w / n; x.quadraticCurveTo((a + b) / 2, cy + 16, b, cy); } x.closePath(); fill(); outline(5); };
  tier(110, 124, 90); tier(52, 98, 86); tier(-6, 72, 84);
  // garland dots
  [[-80, 70, 90, 92], [-60, 14, 66, 30]].forEach(([a, b, c, d]) => { for (let i = 0; i <= 10; i++) { const k = i / 10; dot(a + (c - a) * k, b + (d - b) * k + Math.sin(k * Math.PI) * 10, 3, BK); } });
  [[-50, 84], [0, 98], [56, 76], [-90, 102], [92, 104], [-36, 36], [40, 40], [-20, -20], [24, -12]].forEach(([a, b], i) => {
    const on = per(t + i * 7, 20) > 0; disc(a, b, 10, 3.5); if (on) dot(a, b, 6.5, BK); else { dot(a, b, 3, BK); } });
  face(0, 34, .95, t, 4.1);
  x.save(); x.translate(0, -104); x.rotate(per(t, 12) * .25);
  const pl = .5 + .5 * per(t, 40);
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8; x.beginPath(); x.moveTo(Math.cos(a) * 36, Math.sin(a) * 36); x.lineTo(Math.cos(a) * (42 + pl * 10), Math.sin(a) * (42 + pl * 10)); line(4); }
  star5(0, 0, 30, 13); fill(); outline(4);
  x.restore();
}
// 6. holly wreath with a big smiling jingle bell swinging in the middle
function wreath(t) {
  x.translate(0, 12);
  x.beginPath(); x.moveTo(0, -158); x.lineTo(0, -126); line(5); dot(0, -160, 6);
  x.save(); x.translate(0, -158); x.rotate(per(t, 24) * .06); x.translate(0, 158);
  x.beginPath(); x.arc(0, 0, 100, 0, TAU); line(40);
  for (let i = 0; i < 18; i++) { const a = i * TAU / 18 + .1, r = 100 + (i % 2 ? 9 : -9);
    x.save(); x.translate(Math.cos(a) * r, Math.sin(a) * r); x.rotate(a + Math.PI / 2 + (i % 2 ? .5 : -.5));
    x.beginPath(); x.moveTo(-26, 0); x.quadraticCurveTo(-18, -8, -12, -6); x.quadraticCurveTo(-6, -16, 0, -9); x.quadraticCurveTo(6, -16, 12, -6);
    x.quadraticCurveTo(18, -8, 26, 0); x.quadraticCurveTo(18, 8, 12, 6); x.quadraticCurveTo(6, 16, 0, 9); x.quadraticCurveTo(-6, 16, -12, 6); x.quadraticCurveTo(-18, 8, -26, 0); x.closePath();
    fill(); outline(3.5); x.beginPath(); x.moveTo(-20, 0); x.lineTo(20, 0); line(2.5, BK); x.restore(); }
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .45; [[0, 0], [8, 6], [-7, 6]].forEach(([u, v]) => { dot(Math.cos(a) * 100 + u, Math.sin(a) * 100 + v, 6, BK); dot(Math.cos(a) * 100 + u - 2, Math.sin(a) * 100 + v - 2, 1.8, WH); }); }
  // big bell in the middle on a ribbon from the top
  x.save(); x.translate(0, -100); x.rotate(per(t, 30) * .22);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 46); line(5);
  x.translate(0, 100);
  jbell(0, 0, 46, 4.5);
  face(0, -12, .85, t, 5.2);
  x.restore();
  // bow at the bottom with two little bells
  [[-22, 1], [22, -1]].forEach(([bx, d], i) => { x.save(); x.translate(bx, 108); x.rotate(per(t + i * 20, 30) * .25 * d); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 22); line(4); jbell(0, 36, 13, 3); x.restore(); });
  bowKnot(0, 98, .9, 4);
  x.restore();
}
// 7. striped stocking swinging on its hook, a lollipop bobbing out
function stocking(t) {
  x.translate(0, 10);
  dot(0, -164, 7);
  x.save(); x.translate(0, -164); x.rotate(per(t, 24) * .12); x.translate(0, 164);
  x.beginPath(); x.moveTo(-30, -122); x.lineTo(0, -164); x.lineTo(30, -122); line(4);
  // lollipop bobbing
  const bob = Math.abs(Math.sin(TAU * cyc(t, 30))) * 24;
  x.save(); x.translate(18, -150 - bob); x.rotate(.2);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 60); line(7); disc(0, 0, 24, 4);
  x.beginPath(); for (let k = 0; k < 40; k++) { const a = k * .45, r = k * .55; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } line(4, BK);
  x.restore();
  // leg + foot (white with stripes)
  const legPath = () => { x.beginPath(); x.moveTo(-50, -96); x.lineTo(-50, 50); x.quadraticCurveTo(-50, 118, 16, 118); x.lineTo(62, 118); x.quadraticCurveTo(108, 118, 108, 80); x.quadraticCurveTo(108, 40, 64, 40); x.lineTo(50, 40); x.lineTo(50, -96); x.closePath(); };
  legPath(); fill(); outline(5);
  x.save(); legPath(); x.clip();
  for (let i = 0; i < 3; i++) { x.fillStyle = BK; x.fillRect(-60, 18 + i * 26, 130, 11); }
  x.restore();
  x.beginPath(); x.arc(-16, 84, 34, Math.PI * .5, Math.PI * 1.05); line(4, BK);
  x.beginPath(); x.arc(70, 79, 28, -Math.PI * .45, Math.PI * .45); line(4, BK);
  legPath(); outline(5);
  face(0, -38, 1.05, t, 6.3);
  // fluffy cuff (black with white dots + white fluffy edge)
  rrect(-62, -136, 124, 44, 16); fill(BK); outline(5, WH);
  for (let i = 0; i < 7; i++) dot(-48 + i * 16, -98, 8, WH);
  for (let i = 0; i < 5; i++) dot(-40 + i * 20, -122, 3.5, WH);
  x.restore();
}
// 8. dancing gingerbread man
function gingerbread(t) {
  const hop = Math.abs(Math.sin(TAU * cyc(t, 40))) * 12;
  x.translate(0, 10 - hop); x.rotate(per(t, 40) * .06);
  const icing = (y0, w) => { x.beginPath(); for (let i = 0; i <= 6; i++) x.lineTo(-w + i * w / 3, y0 + (i % 2 ? 6 : -6)); line(4, BK); };
  const la = 1.25 + per(t, 40) * .45, ra = -1.25 + per(t + 3, 40) * .45;
  [[-44, la], [44, ra]].forEach(([ax, r]) => { x.save(); x.translate(ax, -22); x.rotate(r); rrect(-18, -6, 36, 84, 18); fill(); x.translate(0, 56); icing(0, 15); x.restore(); });
  [[-28, .12], [28, -.12]].forEach(([lx, r]) => { x.save(); x.translate(lx, 56); x.rotate(r); rrect(-21, -10, 42, 82, 21); fill(); icing(54, 17); x.restore(); });
  rrect(-52, -44, 104, 118, 44); fill();
  dot(0, -86, 50);
  // collar icing + buttons + bow tie
  x.beginPath(); for (let i = 0; i <= 8; i++) x.lineTo(-40 + i * 10, -30 + (i % 2 ? 6 : 0)); line(4, BK);
  [4, 30].forEach(by => { dot(0, by, 8, BK); dot(-2, by - 2, 2.4, WH); });
  // icing swirl on the head
  x.beginPath(); x.arc(0, -86, 40, Math.PI * 1.15, Math.PI * 1.85); line(4, BK);
  eye(-17, -92, 7, t, 7.1); eye(17, -92, 7, t, 7.35);
  x.beginPath(); x.arc(0, -82, 18, .25, Math.PI - .25); line(5, BK);
  cheek(-30, -74, 7); cheek(30, -74, 7);
}
// 9. rocking candy cane with a bow and a round smiling label
function candyCane(t) {
  x.translate(0, 120); x.rotate(per(t, 20) * .1); x.translate(0, -120);
  for (let i = 0; i < 3; i++) { const k = .5 + .5 * per(t + i * 25, 16); x.save(); x.globalAlpha *= k; sparkle([-110, 104, -96][i], [-60, -10, 80][i], 8 + k * 6); x.restore(); }
  const cane = () => { x.beginPath(); x.moveTo(26, 140); x.lineTo(26, -50); x.arc(-16, -50, 42, 0, Math.PI, true); x.lineTo(-58, -20); };
  cane(); x.lineCap = 'round'; x.lineWidth = 44; x.strokeStyle = WH; x.stroke();
  x.save(); cane(); x.setLineDash([20, 22]); x.lineDashOffset = 0; x.lineCap = 'butt'; x.lineWidth = 44; x.strokeStyle = BK; x.stroke();
  x.setLineDash([]); x.restore();
  bowKnot(26, -8, .8, 4);
  disc(26, 62, 38, 5);
  face(26, 62, 1.05, t, 8.2);
}
// 10. big bauble swinging on a ribbon
function bauble(t) {
  x.translate(0, 34);
  x.save(); x.translate(0, -186); x.rotate(per(t, 24) * .14);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 62); line(5);
  bowKnot(0, 0, .6, 4);
  x.beginPath(); x.arc(0, 70, 11, 0, TAU); line(5);
  x.translate(0, 186);
  rrect(-22, -116, 44, 26, 5); fill(); outline(4); [-10, 0, 10].forEach(a => { x.beginPath(); x.moveTo(a, -112); x.lineTo(a, -94); line(3, BK); });
  disc(0, -2, 92);
  x.save(); x.beginPath(); x.arc(0, -2, 89, 0, TAU); x.clip();
  x.beginPath(); for (let i = 0; i <= 12; i++) x.lineTo(-96 + i * 16, -50 + (i % 2 ? 14 : -14)); line(9, BK);
  for (let i = 0; i < 7; i++) dot(-60 + i * 20, 58, 6, BK);
  x.fillStyle = BK; x.fillRect(-100, 74, 200, 8);
  x.restore();
  x.beginPath(); x.arc(0, -2, 76, Math.PI * 1.12, Math.PI * 1.32); line(6, BK);
  face(0, 10, 1.3, t, 9.1);
  x.restore();
  for (let i = 0; i < 4; i++) { const k = .5 + .5 * per(t + i * 17, 14); x.save(); x.globalAlpha *= k; sparkle([-128, 124, -116, 118][i], [-70, -40, 60, 70][i], 7 + k * 7); x.restore(); }
}

function bg(t) {
  // twinkling sparkles at the sides
  for (let i = 0; i < 16; i++) { const tw = .5 + .5 * per(t + i * 13, 10 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (300 + hash(i + 31) * 160), sy = 30 + hash(i + 77) * 380;
    x.save(); x.globalAlpha *= .3 + .7 * tw; if (i % 3 === 0) sparkle(sx, sy, 5 + tw * 4); else dot(sx, sy, 2.2); x.restore(); }
  // draped garland with little bulbs along the bottom
  const sw = (u) => 498 + Math.abs(Math.sin(u * Math.PI * 4)) * -0 + Math.sin((u * 4 % 1) * Math.PI) * 22 + per(t, 12) * 2;
  x.beginPath(); for (let i = 0; i <= 96; i++) { const u = i / 96; x.lineTo(u * 960, sw(u)); } line(3);
  for (let j = 0; j <= 4; j++) { x.save(); x.translate(j * 240, 498); sparkle(0, -2, 9); x.restore(); }
  for (let i = 0; i < 16; i++) { const u = (i + .5) / 16, bx = u * 960, by = sw(u); const on = per(t + i * 9, 20) > -.3;
    x.beginPath(); x.moveTo(bx, by); x.lineTo(bx, by + 6); line(3); ell(bx, by + 13, 5, 8, on ? WH : BK); x.beginPath(); x.ellipse(bx, by + 13, 5, 8, 0, 0, TAU); line(2); }
}

// outro: Santa asleep in his sleigh, hat drooping, under a crescent moon
function sleepyEnd(t) {
  const br = per(t, 8);
  x.save(); x.translate(220, -170); x.beginPath(); x.arc(0, 0, 46, .6, TAU - .6 + .001); x.arc(22, -10, 38, TAU - .9, .9, true); x.closePath(); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  for (let i = 0; i < 3; i++) { const k = .5 + .5 * per(t + i * 30, 10); x.save(); x.globalAlpha *= k; sparkle([-210, -150, 150][i], [-170, -110, -80][i], 6 + k * 5); x.restore(); }
  x.save(); x.translate(0, 60); x.scale(1.3, 1.3);
  presentPile(t);
  // Santa sitting in the seat in front of the presents (body hidden by the sleigh side)
  x.save(); x.translate(22, -36 + br * 2);
  bOval(0, 26, 70, 52);
  x.fillStyle = WH; x.fillRect(-9, -20, 18, 50);
  x.save(); x.translate(0, -66); x.rotate(-.18); x.scale(.86, .86); santaHead(t, true, 26); x.restore();
  x.restore();
  sleighBody(t, true);
  x.restore();
  zzz(t, 110, -150);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -24 + TDY); f(t); };
L.scene({
  seed: 292,
  figs: [[up(santa), .7, 'sway'], [up(reindeer), .78, 'sway'], [up(sleigh), .78, 'sway'], [up(present), .8, 'sway'], [up(tree), .74, 'sway'],
         [up(wreath), .72, 'sway'], [up(stocking), .76, 'sway'], [up(gingerbread), .8, 'sway'], [up(candyCane), .76, 'sway'], [up(bauble), .74, 'float']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
