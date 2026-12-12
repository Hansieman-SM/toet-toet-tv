// Daily B&W sensory #38 (THEMES #38): Snowy Owl Night – white winter-night friends with gentle faces on black:
// a snowy owl mother with two owlets snuggled on a frosty branch (the owlets take turns to blink and wiggle),
// a little owlet rocking in a crescent-moon swing hung from two threads, a snow hare peeking out of a snow hole (ears up, nose twitching),
// a fox curled up asleep in the snow while a trail of paw prints appears behind it, a pine tree with a softly glowing lantern
// (a little snow slides off a branch now and then), a hedgehog asleep in a leaf mound gently breathing,
// an icicle wind chime swaying with tiny stars, a log cabin with a smoking chimney and a window that lights up,
// a big snow-star snowflake slowly turning with a smiling face in its centre, and a tree trunk with a hollow where an owl peeks out.
// Background: soft falling snow, twinkling stars at the sides, a gentle snowy ground line.
// Outro: the owl family asleep on the branch under a crescent moon, z z z.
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
const box = (x0, y0, w, h, r = 8, lw = 5) => { x.beginPath(); x.roundRect(x0, y0, w, h, r); fill(); outline(lw); };
const face = (cx, cy, s, t, ph) => { eye(cx - 14 * s, cy - 4 * s, 6 * s, t, ph); eye(cx + 14 * s, cy - 4 * s, 6 * s, t, ph + .25);
  smile(cx, cy + 6 * s, 9 * s, 4 * s); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const sleepFace = (cx, cy, s) => { sleepyEye(cx - 14 * s, cy - 4 * s, 7 * s, 4 * s); sleepyEye(cx + 14 * s, cy - 4 * s, 7 * s, 4 * s);
  x.beginPath(); x.arc(cx, cy + 8 * s, 7 * s, .3, Math.PI - .3); line(4 * s, BK); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
function puff(px, py, r) { [[0, 0, 1], [-r * .8, r * .2, .7], [r * .8, r * .25, .75], [0, -r * .6, .7]].forEach(([a, b, q]) => dot(px + a, py + b, r * q)); }

// owl body helper: round body with feather chevrons, big eye discs, little beak (asleep = closed eyes)
function owlBody(cx, cy, s, t, ph, asleep = false, wig = 0) {
  x.save(); x.translate(cx, cy); x.rotate(wig); x.scale(s, s);
  // ear tufts
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 30, -62); x.lineTo(d * 48, -96); x.lineTo(d * 54, -58); x.closePath(); fill(); outline(5); });
  oval(0, 0, 64, 74, 0, 6);
  // wings
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 54, 14, 20, 46, d * .2, 0, TAU); fill(); outline(5); });
  // chest chevrons
  for (let r = 0; r < 3; r++) for (let c = -1; c <= 1; c++) { if (r === 0 && c !== 0 && false) continue;
    const px = c * 22 + (r % 2) * 11 - 5, py = 22 + r * 16; x.beginPath(); x.moveTo(px - 6, py - 4); x.lineTo(px, py + 2); x.lineTo(px + 6, py - 4); line(3.5, BK); }
  // face disc
  oval(0, -30, 50, 34, 0, 4);
  if (asleep) { sleepyEye(-20, -32, 11, 4.5); sleepyEye(20, -32, 11, 4.5); }
  else { disc(-20, -32, 15, 4); disc(20, -32, 15, 4); eye(-20, -32, 8, t, ph); eye(20, -32, 8, t, ph + .2); }
  x.beginPath(); x.moveTo(-7, -18); x.lineTo(7, -18); x.lineTo(0, -6); x.closePath(); fill(BK);
  cheek(-38, -16, 6); cheek(38, -16, 6);
  // feet
  [-20, 20].forEach(d => { x.beginPath(); for (let k = -1; k <= 1; k++) { x.moveTo(d, 70); x.lineTo(d + k * 8, 82); } line(4, BK); });
  x.restore();
}
function frostyBranch(x0, x1, y) {
  x.beginPath(); x.moveTo(x0, y + 6); x.quadraticCurveTo((x0 + x1) / 2, y - 10, x1, y); line(22); x.beginPath(); x.moveTo(x0, y + 6); x.quadraticCurveTo((x0 + x1) / 2, y - 10, x1, y); line(12, BK);
  // snow on top
  for (let i = 0; i < 9; i++) { const px = x0 + (x1 - x0) * (i + .5) / 9; dot(px, y - 10 + Math.sin(i * 1.7) * 2, 9 + (i % 3) * 2); }
  // twig + frost sparkles
  x.beginPath(); x.moveTo(x1 - 40, y - 2); x.lineTo(x1 - 10, y - 34); line(8); x.beginPath(); x.moveTo(x1 - 40, y - 2); x.lineTo(x1 - 10, y - 34); line(3, BK);
}

// 1. snowy owl mother + two owlets on a frosty branch
function owlFamily(t, asleep = false) {
  frostyBranch(-200, 200, 90);
  const w1 = asleep ? 0 : per(t, 24) * .06, w2 = asleep ? 0 : per(t + 30, 24) * .06;
  owlBody(-112, 34, .56, t, .4, asleep, w1);
  owlBody(112, 34, .56, t, 1.6, asleep, w2);
  owlBody(0, -6, .98, t, 2.8, asleep, asleep ? 0 : per(t, 12) * .025);
}

// 2. little owlet rocking in a crescent-moon swing
function moonSwing(t) {
  const sw = per(t, 20) * .14;
  x.save(); x.translate(0, -170); x.rotate(sw);
  x.beginPath(); x.moveTo(-60, 0); x.lineTo(-112, 266); x.moveTo(60, 0); x.lineTo(112, 266); line(3.5);
  dot(-60, 0, 6); dot(60, 0, 6);
  x.save(); x.translate(0, 260);
  owlBody(10, -22, .7, t, 3.3, false, -sw * .5);
  // crescent lying like a cradle, in front of the owlet
  x.beginPath(); x.arc(0, -40, 120, .35, Math.PI - .35); x.arc(0, -96, 120, Math.PI - .55, .55, true); x.closePath(); fill(); outline(6);
  sleepyEye(-60, 26, 9, 4); smile(-30, 36, 7, 3.5); cheek(-80, 34, 6);
  x.restore();
  x.restore();
  for (let i = 0; i < 3; i++) { const k = .5 + .5 * per(t + i * 21, 12); x.save(); x.globalAlpha *= k; sparkle(-150 + i * 150, -150 + (i % 2) * 40, 6 + k * 5); x.restore(); }
}

// 3. snow hare peeking from a snow hole: ears up and down, nose twitching
function snowHare(t) {
  const k = cyc(t, 20), up = k < .7 ? Math.sin(Math.PI * Math.min(k / .35, 1) / 2) : Math.cos(Math.PI * (k - .7) / .6), tw = Math.sin(t * TAU * 80 / P) * 2;
  const hy = 40 - up * 70;
  // hole + snow mound behind
  x.beginPath(); x.ellipse(0, 100, 190, 60, 0, Math.PI, 0); fill(); outline(6);
  x.save(); x.beginPath(); x.rect(-200, -260, 400, 330); x.clip();
  // ears
  const ea = per(t, 30) * .12;
  [-1, 1].forEach(d => { x.save(); x.translate(d * 26, hy - 60); x.rotate(d * (.18 + ea)); x.beginPath(); x.ellipse(0, -60, 20, 62, 0, 0, TAU); fill(); outline(5);
    x.save(); x.globalAlpha *= .35; ell(0, -58, 9, 44, BK); x.restore(); x.restore(); });
  oval(0, hy, 74, 64, 0, 6);
  eye(-26, hy - 10, 8, t, .9); eye(26, hy - 10, 8, t, 1.15);
  dot(0, hy + 10 + tw * .5, 7 + Math.abs(tw) * .5, BK);
  x.beginPath(); x.moveTo(0, hy + 16); x.lineTo(0, hy + 24); x.arc(-8, hy + 24, 8, 0, Math.PI * .8); x.moveTo(0, hy + 24); x.arc(8, hy + 24, 8, Math.PI, Math.PI * .2, true); line(3.5, BK);
  x.beginPath(); [-1, 1].forEach(s => { x.moveTo(s * 14, hy + 12); x.lineTo(s * 50, hy + 4 + tw); x.moveTo(s * 14, hy + 16); x.lineTo(s * 50, hy + 20 + tw); }); line(2.5, BK);
  cheek(-46, hy + 12, 8); cheek(46, hy + 12, 8);
  x.restore();
  // dark hole rim in front
  x.beginPath(); x.ellipse(0, 72, 92, 22, 0, 0, TAU); fill(BK); outline(5, WH);
  x.save(); x.beginPath(); x.rect(-120, 72, 240, 40); x.clip(); oval(0, 72, 92, 22, 0, 0); x.restore();
  x.beginPath(); x.ellipse(0, 72, 92, 22, 0, 0, TAU); line(5, WH);
  x.beginPath(); x.moveTo(-190, 100); x.lineTo(190, 100); line(6);
}

// 4. fox curled up asleep in the snow, paw prints appearing behind it
function foxCurl(t) {
  const br = .5 + .5 * per(t, 40), k = cyc(t, 12);
  // paw print trail
  for (let i = 0; i < 6; i++) { const a = clampA((k * 8 - i) * 1.2); if (a <= 0) continue;
    const px = -180 + i * 30, py = -110 + i * 22 + (i % 2) * 14; x.save(); x.globalAlpha *= a;
    dot(px, py, 7); [-1, 0, 1].forEach(d => dot(px + d * 7, py - 9 - (d === 0 ? 3 : 0), 3)); x.restore(); }
  x.save(); x.translate(30, 40); x.scale(1 + br * .025, 1 + br * .04);
  // body
  x.beginPath(); x.ellipse(0, 0, 130, 74, 0, 0, TAU); fill(); outline(6);
  // tail wrapped around the front
  x.beginPath(); x.moveTo(110, -10); x.bezierCurveTo(190, 60, 40, 120, -130, 70); x.bezierCurveTo(-40, 60, 100, 70, 90, 10); x.closePath(); fill(); line(6, BK); fill();
  x.beginPath(); x.moveTo(110, -10); x.bezierCurveTo(190, 60, 40, 120, -130, 70); x.bezierCurveTo(-40, 60, 100, 70, 90, 10); x.closePath(); outline(5);
  x.save(); x.beginPath(); x.moveTo(110, -10); x.bezierCurveTo(190, 60, 40, 120, -130, 70); x.bezierCurveTo(-40, 60, 100, 70, 90, 10); x.closePath(); x.clip();
  x.beginPath(); x.ellipse(-120, 72, 40, 30, 0, 0, TAU); fill(BK); x.restore();
  [[-10, 80], [40, 74]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b - 16); x.quadraticCurveTo(a + 8, b, a, b + 14); line(3, BK); });
  // head resting on the tail
  x.save(); x.translate(-60, -10);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 18 - 10, -40); x.lineTo(d * 40 - 10, -84); x.lineTo(d * 52 - 6, -30); x.closePath(); fill(); outline(5);
    x.save(); x.globalAlpha *= .4; x.beginPath(); x.moveTo(d * 22 - 10, -44); x.lineTo(d * 38 - 10, -72); x.lineTo(d * 44 - 8, -38); x.closePath(); fill(BK); x.restore(); });
  oval(-6, -10, 56, 44, 0, 5);
  x.beginPath(); x.moveTo(-52, -18); x.quadraticCurveTo(-110, 6, -108, 18); x.quadraticCurveTo(-60, 32, -20, 22); fill(); outline(4.5);
  dot(-108, 14, 7, BK);
  sleepyEye(-28, -16, 9, 4.5); sleepyEye(10, -16, 9, 4.5); cheek(-44, 4, 6); cheek(26, 2, 6);
  x.restore();
  x.restore();
  zzz(t, 120, -60);
}
const clampA = v => Math.max(0, Math.min(1, v));

// 5. pine tree with a softly glowing lantern; a little snow slides off a branch
function pineLantern(t) {
  const gl = .5 + .5 * per(t, 30);
  box(-16, 110, 32, 40, 4, 4.5);
  [[-60, 150, 30], [-30, 112, -10], [0, 74, -50]].forEach(([y0, w, yy], i) => {
    const hw = 150 - i * 38, top = -40 - i * 60;
    x.beginPath(); x.moveTo(-hw, 120 - i * 64); x.lineTo(0, top - 40); x.lineTo(hw, 120 - i * 64); x.closePath(); fill(); outline(6);
    // snow ledge
    x.beginPath(); x.moveTo(-hw + 12, 112 - i * 64); for (let j = 0; j <= 6; j++) x.quadraticCurveTo(-hw + 12 + (j - .5) * (hw * 2 - 24) / 6, 124 - i * 64, -hw + 12 + j * (hw * 2 - 24) / 6, 112 - i * 64); line(4, BK);
  });
  // star on top
  x.save(); x.translate(0, -204); x.rotate(per(t, 8) * .1); x.beginPath();
  for (let j = 0; j < 10; j++) { const a = j / 10 * TAU - Math.PI / 2, r = j % 2 ? 9 : 22; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); fill(); outline(3.5); x.restore();
  face(0, 76, 1.1, t, .7);
  // lantern hanging on the right branch
  x.save(); x.translate(112, 10); x.rotate(per(t, 16) * .08);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 22); line(3);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; x.save(); x.globalAlpha *= .35 + .65 * gl; x.beginPath(); x.moveTo(Math.cos(a) * 34, 47 + Math.sin(a) * 40); x.lineTo(Math.cos(a) * (44 + gl * 8), 47 + Math.sin(a) * (50 + gl * 8)); line(4); x.restore(); }
  box(-18, 22, 36, 50, 6, 4); x.beginPath(); x.moveTo(-10, 30); x.lineTo(-10, 64); x.moveTo(10, 30); x.lineTo(10, 64); line(3, BK);
  x.beginPath(); x.moveTo(0, 36); x.bezierCurveTo(8, 46, 6, 58, 0, 60); x.bezierCurveTo(-6, 58, -8, 46, 0, 36); fill(BK);
  x.restore();
  // snow puff sliding off the left lowest branch
  const k = cyc(t, 10); if (k > .6) { const z = (k - .6) / .4; x.save(); x.globalAlpha *= 1 - z; puff(-140 - z * 20, 110 + z * 60, 10); x.restore(); }
}

// 6. hedgehog asleep in a leaf mound, gently breathing
function hedgehogMound(t) {
  const br = .5 + .5 * per(t, 36);
  // small leaf mound behind
  x.beginPath(); x.moveTo(-60, 110); x.bezierCurveTo(-40, -40, 200, -40, 210, 110); x.closePath(); fill(); outline(6);
  [[40, 30, .6], [110, 10, -.4], [160, 60, .9], [70, 80, -.2], [140, 95, .3]].forEach(([px, py, a]) => { x.save(); x.translate(px, py); x.rotate(a);
    x.beginPath(); x.ellipse(0, 0, 12, 24, 0, 0, TAU); line(3.5, BK); x.beginPath(); x.moveTo(0, -20); x.lineTo(0, 20); line(2.5, BK); x.restore(); });
  // hedgehog curled in front, breathing: big spiky back, soft round tummy
  x.save(); x.translate(-30, 60); x.scale(1 + br * .03, 1 + br * .05);
  x.beginPath(); const N = 17;
  for (let i = 0; i <= N; i++) { const a = Math.PI * 1.02 + i / N * Math.PI * .98, r = i % 2 ? 1 : 1.32; x.lineTo(Math.cos(a) * 118 * r, 20 + Math.sin(a) * 82 * r); }
  x.lineTo(118, 40); x.lineTo(-118, 40); x.closePath(); fill(); outline(5);
  x.beginPath(); x.ellipse(0, 22, 118, 82, 0, Math.PI, 0); line(3.5, BK);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6 - r; c++) { const px = -62 + c * 30 + r * 15, py = -34 + r * 24;
    x.beginPath(); x.moveTo(px - 7, py + 6); x.lineTo(px, py - 8); x.lineTo(px + 7, py + 6); line(3.5, BK); }
  x.beginPath(); x.ellipse(0, 40, 118, 30, 0, 0, TAU); fill(); outline(5);
  x.restore();
  // face (snout to the left), feet
  x.save(); x.translate(-134, 76);
  x.beginPath(); x.moveTo(40, -46); x.quadraticCurveTo(-20, -40, -64, -4); x.quadraticCurveTo(-20, 26, 44, 24); x.closePath(); fill();
  x.beginPath(); x.moveTo(40, -46); x.quadraticCurveTo(-20, -40, -64, -4); x.quadraticCurveTo(-20, 26, 44, 24); outline(5);
  dot(-60, -4, 10, BK); sleepyEye(-4, -12, 9, 4.5); cheek(-8, 6, 7);
  x.restore();
  [-110, -40].forEach(px => oval(px, 124, 16, 8, 0, 4));
  // a falling leaf
  const k = cyc(t, 8); x.save(); x.globalAlpha *= Math.sin(Math.PI * k); x.translate(150 + Math.sin(k * 8) * 20, -150 + k * 140); x.rotate(k * 6);
  x.beginPath(); x.ellipse(0, 0, 10, 20, 0, 0, TAU); fill(); outline(3); x.beginPath(); x.moveTo(0, -16); x.lineTo(0, 16); line(2, BK); x.restore();
  zzz(t, -60, -60);
}

// 7. icicle wind chime swaying with tiny stars
function icicleChime(t) {
  const sw = per(t, 24) * .1;
  x.save(); x.translate(0, -108); x.rotate(sw);
  x.beginPath(); x.moveTo(0, -40); x.lineTo(0, 0); line(4); dot(0, -44, 8);
  box(-150, -6, 300, 22, 11, 5);
  face(0, 5, .5, t, 2.2);
  [-120, -72, -24, 24, 72, 120].forEach((px, i) => {
    const s = per(t + i * 9, 30) * .15, len = 90 + (i % 3) * 40;
    x.save(); x.translate(px, 16); x.rotate(s);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 30); line(2.5);
    x.beginPath(); x.moveTo(-12, 30); x.lineTo(12, 30); x.lineTo(2, 30 + len); x.lineTo(-2, 30 + len); x.closePath(); fill(); outline(4);
    x.beginPath(); x.moveTo(-4, 40); x.lineTo(-1, 20 + len * .8); line(2.5, BK);
    x.restore();
  });
  // middle star on the longest string
  x.save(); x.translate(0, 28); x.rotate(per(t, 20) * .3);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 110); line(2.5);
  x.translate(0, 140); x.beginPath(); for (let j = 0; j < 10; j++) { const a = j / 10 * TAU - Math.PI / 2, r = j % 2 ? 14 : 32; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); fill(); outline(4);
  eye(-8, -2, 3.5, t, .3); eye(8, -2, 3.5, t, .5); smile(0, 4, 5, 2.5);
  x.restore();
  x.restore();
  for (let i = 0; i < 4; i++) { const k = .5 + .5 * per(t + i * 13, 16); x.save(); x.globalAlpha *= k; sparkle(-170 + i * 113, 150 - (i % 2) * 30, 5 + k * 5); x.restore(); }
}

// 8. log cabin with a smoking chimney and a window that lights up
function cabin(t) {
  const k = cyc(t, 12), lit = k > .3 && k < .8 ? Math.sin(Math.PI * (k - .3) / .5) : 0;
  // chimney + smoke
  box(70, -150, 40, 70, 5, 5);
  for (let i = 0; i < 3; i++) { const q = cyc(t + i * 27, 20); x.save(); x.globalAlpha *= Math.sin(Math.PI * q) * .9; disc(90 + Math.sin(q * 5) * 16 + q * 20, -164 - q * 80, 8 + q * 12, 3); x.restore(); }
  // walls (logs)
  box(-150, -20, 300, 140, 8, 6);
  for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(-150, -20 + i * 28); x.lineTo(150, -20 + i * 28); line(3, BK); }
  [-1, 1].forEach(d => { for (let i = 0; i < 5; i++) disc(d * 154, -6 + i * 28, 9, 3); });
  // roof with snow
  x.beginPath(); x.moveTo(-190, -10); x.lineTo(0, -140); x.lineTo(190, -10); x.closePath(); fill(); outline(6);
  x.beginPath(); x.moveTo(-170, -16); x.lineTo(0, -126); x.lineTo(170, -16); line(4, BK);
  for (let i = 0; i < 6; i++) dot(-160 + i * 64, -12 + (i % 2) * 3, 10);
  // door with a face
  box(18, 20, 76, 100, 30, 5);
  face(56, 60, .8, t, 1.9); dot(82, 86, 4, BK);
  // window
  x.beginPath(); x.roundRect(-118, 6, 96, 76, 8); fill(BK); outline(5, WH);
  x.save(); x.globalAlpha *= .15 + .85 * lit;
  for (let i = 0; i < 2; i++) { x.save(); x.globalAlpha *= .3; dot(-70, 44, 54 + i * 14 + lit * 8); x.restore(); }
  x.beginPath(); x.roundRect(-110, 14, 80, 60, 5); fill(); x.restore();
  x.beginPath(); x.moveTo(-70, 10); x.lineTo(-70, 78); x.moveTo(-114, 44); x.lineTo(-26, 44); line(5, BK);
  x.beginPath(); x.roundRect(-118, 6, 96, 76, 8); outline(5, WH);
  x.beginPath(); x.moveTo(-200, 122); x.lineTo(200, 122); line(6);
}

// 9. big snow-star snowflake slowly turning, smiling face in the centre
function snowStar(t) {
  const r = per(t, 6) * .5;
  x.save(); x.rotate(r);
  for (let a = 0; a < 6; a++) { x.save(); x.rotate(a * TAU / 6);
    x.beginPath(); x.moveTo(0, -60); x.lineTo(0, -160); line(18); x.beginPath(); x.moveTo(0, -60); x.lineTo(0, -160); line(8, BK);
    [[-100, 30], [-136, 22]].forEach(([y, w]) => { x.beginPath(); x.moveTo(0, y); x.lineTo(-w, y - w); x.moveTo(0, y); x.lineTo(w, y - w); line(14); x.beginPath(); x.moveTo(0, y); x.lineTo(-w, y - w); x.moveTo(0, y); x.lineTo(w, y - w); line(5, BK); });
    disc(0, -166, 12, 4);
    x.restore(); }
  x.restore();
  x.beginPath(); for (let j = 0; j < 12; j++) { const a = j / 12 * TAU, q = j % 2 ? 56 : 70; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); fill(); outline(5);
  face(0, 2, 1.3, t, 1.3);
}

// 10. tree trunk with a hollow, an owl peeks out and ducks back in
function treeHollow(t) {
  const k = cyc(t, 20), up = k > .2 && k < .8 ? Math.sin(Math.PI * Math.min((k - .2) / .2, 1) / 2) * Math.min(1, (.8 - k) / .15) : 0;
  // trunk
  x.beginPath(); x.moveTo(-110, 160); x.lineTo(-90, -180); x.lineTo(90, -180); x.lineTo(110, 160); x.closePath(); fill(); outline(6);
  for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(-70 + i * 34, -170 + (i % 2) * 40); x.quadraticCurveTo(-64 + i * 34, -100, -72 + i * 34, -40 + (i % 3) * 20); line(3, BK); }
  // snowy branch stub
  x.beginPath(); x.moveTo(90, 40); x.lineTo(170, 10); line(26); x.beginPath(); x.moveTo(90, 40); x.lineTo(170, 10); line(14, BK); puff(150, -6, 10);
  // hollow
  x.beginPath(); x.ellipse(0, 40, 62, 78, 0, 0, TAU); fill(BK); outline(5, WH);
  x.save(); x.beginPath(); x.ellipse(0, 40, 58, 74, 0, 0, TAU); x.clip();
  // owl inside: eyes visible even when ducked down, rises up
  const oy = 120 - up * 90;
  owlBody(0, oy, .62, t, 2.1, false, per(t, 30) * .05);
  if (up < .3) { x.save(); x.globalAlpha *= 1 - up / .3; eye(-14, 60, 7, t + 1, 0); eye(14, 60, 7, t + 1, .2); disc(-14, 60, 0, 0); x.restore(); }
  x.restore();
  x.beginPath(); x.ellipse(0, 40, 62, 78, 0, 0, TAU); line(6, WH); x.beginPath(); x.ellipse(0, 40, 62, 78, 0, 0, TAU); line(2, BK);
  // snow cap on the trunk top
  x.beginPath(); x.moveTo(-100, -178); x.quadraticCurveTo(0, -214, 100, -178); x.closePath(); fill(); outline(5);
  for (let i = 0; i < 3; i++) { const q = .5 + .5 * per(t + i * 11, 12); x.save(); x.globalAlpha *= q; sparkle(-150 + i * 30, -150 + i * 40, 5 + q * 4); x.restore(); }
}

function bg(t) {
  // gentle falling snow everywhere (keeps clear of the centre top a bit by being small and soft)
  for (let i = 0; i < 26; i++) { const k = cyc(t + hash(i + 3) * P, 4 + (i % 4));
    const sx = (hash(i + 31) * 960 + Math.sin(k * TAU * 2 + i) * 14 + 960) % 960, sy = -10 + k * 500;
    x.save(); x.globalAlpha *= .2 + .3 * Math.sin(k * Math.PI); dot(sx, sy, 2 + (i % 3)); x.restore(); }
  for (let i = 0; i < 10; i++) { const tw = .5 + .5 * per(t + i * 13, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (320 + hash(i + 171) * 140), sy = 30 + hash(i + 207) * 260;
    x.save(); x.globalAlpha *= .3 + .7 * tw; sparkle(sx, sy, 4 + tw * 3); x.restore(); }
  // snowy ground
  x.beginPath(); x.moveTo(0, 500); for (let i = 0; i <= 960; i += 40) x.quadraticCurveTo(i - 20, 490 + Math.sin(i * .02) * 6, i, 500); line(3);
}

// outro: owl family asleep on the branch under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(250, -150); crescent(0, 0, 44); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-240, -150], [-170, -90], [160, -60], [40, -170]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  x.save(); x.translate(-20, 40); x.scale(.8, .8); owlFamily(t, true); x.restore();
  zzz(t, 150, -40);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -30 + TDY); f(t); };
L.scene({
  seed: 3838,
  figs: [[up(owlFamily), .74, 'sway'], [up(moonSwing), .74, 'sway'], [up(snowHare), .78, 'sway'], [up(foxCurl), .78, 'sway'], [up(pineLantern), .70, 'sway'],
         [up(hedgehogMound), .74, 'sway'], [up(icicleChime), .86, 'sway'], [up(cabin), .72, 'sway'], [up(snowStar), .74, 'sway'], [up(treeHollow), .66, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
