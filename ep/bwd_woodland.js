// Daily B&W sensory #32 (THEMES #33): Woodland Winter – white winter-woodland figures with happy faces on black:
// a badger slowly peeking out of its snowy burrow and back in, a dormouse asleep curled up in a round grass nest (breathing, z z z),
// a pine-cone family of three gently bobbing with snow caps, a little house-shaped bird feeder where a round chickadee pecks seeds,
// a mouse in a scarf skating slow loops on a frozen pond, a tree-stump house with a door, a window that switches on and off and a
// smoking chimney, a snowshoe hare leaping in a slow arc, a branch with smiling icicles letting drops fall, a bat asleep upside down
// in a hollow tree wrapped in its wings, and a mole popping out of a snowy molehill with a tiny snow cap.
// Background: tiny twinkling stars, gently falling snowflakes, two soft snowy hill lines with little pine outlines.
// Outro: the badger and the dormouse asleep together inside the burrow under a crescent moon, z z z.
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
const box = (x0, y0, w, h, r = 8, lw = 5) => { rrect(x0, y0, w, h, r); fill(); outline(lw); };
const face = (cx, cy, s, t, ph) => { eye(cx - 14 * s, cy - 4 * s, 6 * s, t, ph); eye(cx + 14 * s, cy - 4 * s, 6 * s, t, ph + .25);
  smile(cx, cy + 6 * s, 9 * s, 4 * s); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(24 + i * 7); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 24, py - k * 70); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function flake(cx, cy, r, lw = 2.5) {
  for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; x.beginPath(); x.moveTo(cx - Math.cos(a) * r, cy - Math.sin(a) * r); x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); line(lw); }
}
// snowy mound (white with a black outline), centred at (0, y0)
function mound(w, h, y0 = 0, lw = 5) {
  x.beginPath(); x.moveTo(-w, y0); x.bezierCurveTo(-w * .8, y0 - h * 1.2, w * .8, y0 - h * 1.2, w, y0); x.closePath(); fill(); outline(lw);
}

// 1. badger slowly peeking out of its snowy burrow and back in
function badger(t) {
  mound(180, 150, 100);
  // dark burrow hole
  x.beginPath(); x.ellipse(0, 70, 92, 66, 0, Math.PI, 0); x.lineTo(92, 100); x.lineTo(-92, 100); x.closePath(); fill(BK);
  const k = .5 - .5 * Math.cos(cyc(t, 10) * TAU), up = 20 + k * 70;
  x.save(); x.beginPath(); x.rect(-120, -200, 240, 300); x.clip();
  x.save(); x.translate(0, 120 - up);
  // head: white with two black stripes over the eyes
  [-1, 1].forEach(d => { disc(d * 46, -48, 16, 5); dot(d * 46, -48, 7, BK); });
  oval(0, 0, 66, 58, 0, 5);
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 24, -18, 12, 40, d * -.12, 0, TAU); fill(BK); });
  eye(-24, -6, 7, t, .4); eye(24, -6, 7, t, .65);
  [-24, 24].forEach(ex => { x.beginPath(); x.arc(ex, -6, 9, 0, TAU); line(2.5); });
  oval(0, 28, 24, 18, 0, 4); dot(0, 20, 8, BK); smile(0, 30, 9, 4);
  cheek(-46, 20, 7); cheek(46, 20, 7);
  // two paws on the edge
  [-1, 1].forEach(d => oval(d * 50, 70, 18, 12, 0, 4));
  x.restore(); x.restore();
  x.beginPath(); x.moveTo(-100, 100); x.lineTo(100, 100); line(6);
  // snow tufts on top
  [[-110, 20], [120, 34], [0, -56]].forEach(([a, b]) => flake(a, b, 9));
}
// 2. dormouse asleep curled up in a round grass nest, breathing slowly
function dormouse(t) {
  const br = per(t, 24) * 4;
  // nest: woven ball, open at the front
  disc(0, 10, 130, 5);
  for (let i = 0; i < 9; i++) { const a = -2.6 + i * .65; x.beginPath(); x.arc(0, 10, 104 + (i % 3) * 8, a, a + .5); line(4, BK); }
  x.beginPath(); x.ellipse(0, 30, 92, 70, 0, 0, TAU); fill(BK);
  // curled dormouse inside
  x.save(); x.translate(0, 34);
  // fluffy tail wrapped round
  x.beginPath(); x.ellipse(0, 26, 78, 24, 0, 0, TAU); fill(); outline(4);
  for (let k = -60; k <= 60; k += 20) { x.beginPath(); x.moveTo(k, 14); x.lineTo(k + 6, 38); line(2.5, BK); }
  oval(14, -6 - br * .5, 62, 46 + br, 0, 5);
  // head resting on the body
  [-1, 1].forEach(d => { disc(-30 + d * 26, -52, 15, 4); dot(-30 + d * 26, -52, 7, BK); });
  oval(-30, -22, 40, 34, 0, 5);
  sleepyEye(-44, -26, 7, 4); sleepyEye(-16, -26, 7, 4); dot(-30, -12, 4, BK); smile(-30, -8, 6, 3);
  cheek(-56, -10, 6); cheek(-4, -10, 6);
  x.restore();
  zzz(t, 84, -80);
}
// 3. pine-cone family: three cones with snow caps bobbing gently
function cone(s, t, ph, big) {
  x.save(); x.scale(s, s);
  x.beginPath(); x.moveTo(0, 100); x.bezierCurveTo(-66, 60, -64, -50, 0, -90); x.bezierCurveTo(64, -50, 66, 60, 0, 100); fill(); outline(5);
  for (let r = 0; r < 5; r++) { const yy = -60 + r * 32, w = 40 - Math.abs(r - 1.6) * 7;
    for (let k = -1; k <= 1; k += 2) { x.beginPath(); x.moveTo(0, yy); x.quadraticCurveTo(k * w * .7, yy + 6, k * w, yy + 16); line(4, BK); } }
  // snow cap
  x.beginPath(); x.moveTo(-30, -66); x.quadraticCurveTo(-40, -96, 0, -104); x.quadraticCurveTo(40, -96, 30, -66); x.quadraticCurveTo(14, -58, 4, -66); x.quadraticCurveTo(-12, -56, -30, -66); fill(); outline(4);
  rrect(-14, 22, 28, 30, 10); fill(); outline(3.5);
  face(0, 2, .8, t, ph);
  if (big) { x.beginPath(); x.moveTo(-6, -104); x.lineTo(-2, -122); line(5); oval(8, -126, 12, 6, -.4, 3); }
  x.restore();
}
function coneFamily(t) {
  x.beginPath(); x.moveTo(-200, 118); x.quadraticCurveTo(0, 96, 200, 118); line(5);
  [[-120, .9, 0, false], [100, 1.0, 1.3, true], [0, .55, 2.6, false]].forEach(([px, s, ph, big], i) => {
    const hop = Math.abs(per(t + i * 3, 20 + i * 4)) * 14;
    x.save(); x.translate(px, (i === 2 ? 64 : 22) - hop); x.rotate(per(t + i * 7, 16) * .06); cone(s, t, ph, big); x.restore(); });
}
// 4. bird feeder: a little house on a pole with a round chickadee pecking seeds
function feeder(t) {
  x.beginPath(); x.moveTo(0, 30); x.lineTo(0, 170); line(14); x.beginPath(); x.moveTo(0, 30); x.lineTo(0, 170); line(5, BK);
  // tray + seed heap
  box(-110, 10, 220, 24, 6);
  for (let i = 0; i < 9; i++) dot(-60 + i * 15, 4 - (i % 2) * 5, 5, WH), x.beginPath(), x.arc(-60 + i * 15, 4 - (i % 2) * 5, 5, 0, TAU), outline(2.5);
  // roof with snow
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-90 * d + 0, 10); x.lineTo(-90 * d, -50); line(8); x.beginPath(); x.moveTo(-90 * d, 10); x.lineTo(-90 * d, -50); line(2.5, BK); });
  x.beginPath(); x.moveTo(-130, -46); x.lineTo(0, -126); x.lineTo(130, -46); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-120, -56); x.quadraticCurveTo(-60, -80, 0, -116); x.quadraticCurveTo(60, -80, 120, -56); line(3, BK);
  face(0, -70, .7, t, 2.2);
  // chickadee: round body, black cap + bib, pecking
  const pk = Math.max(0, Math.sin(cyc(t, 40) * TAU * 2)) ** 3;
  x.save(); x.translate(56, -14); x.rotate(pk * .5);
  x.beginPath(); x.moveTo(36, 0); x.lineTo(70, -10); x.lineTo(66, 8); x.closePath(); fill(); outline(4);
  disc(0, -6, 34, 5);
  x.beginPath(); x.arc(-8, -18, 26, Math.PI * 1.05, Math.PI * 1.75); x.lineTo(-8, -18); x.closePath(); fill(BK);
  x.beginPath(); x.ellipse(-26, 4, 9, 12, 0, 0, TAU); fill(BK);
  eye(-18, -12, 4.5, t, 3.4); x.beginPath(); x.arc(-18, -12, 6.5, 0, TAU); line(2.5);
  x.beginPath(); x.moveTo(-34, -10); x.lineTo(-46, -6); x.lineTo(-34, -2); fill(); outline(3);
  x.beginPath(); x.ellipse(10, -4, 18, 12, -.3, 0, TAU); outline(3.5);
  x.restore();
}
// 5. mouse in a scarf skating slow loops on a frozen pond
function skater(t) {
  x.beginPath(); x.ellipse(0, 100, 190, 46, 0, 0, TAU); fill(); outline(5);
  [[-110, 92, -70, 100], [40, 112, 90, 106], [-20, 84, 10, 84]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); line(3, BK); });
  const k = cyc(t, 12) * TAU, px = Math.sin(k) * 90, py = Math.sin(2 * k) * 12;
  // skate trail
  x.beginPath(); for (let j = 0; j <= 40; j++) { const a = k - j * .06; x.lineTo(Math.sin(a) * 90, 104 + Math.sin(2 * a) * 12); } line(2.5, BK);
  const dir = Math.cos(k) >= 0 ? 1 : -1;
  x.save(); x.translate(px, 96 + py); x.scale(dir, 1); x.rotate(-.12);
  // skates
  [-14, 14].forEach(lx => { x.beginPath(); x.moveTo(lx - 12, 0); x.lineTo(lx + 14, 0); x.quadraticCurveTo(lx + 20, 0, lx + 18, -6); line(4); x.beginPath(); x.moveTo(lx - 12, 0); x.lineTo(lx + 14, 0); line(1.5, BK); rrect(lx - 8, -16, 18, 12, 4); fill(); outline(3); });
  // tail
  x.beginPath(); x.moveTo(-30, -40); x.quadraticCurveTo(-70, -40, -66, -76); line(6); x.beginPath(); x.moveTo(-30, -40); x.quadraticCurveTo(-70, -40, -66, -76); line(2, BK);
  oval(0, -48, 32, 36, 0, 5);
  // arms out for balance
  [-1, 1].forEach(d => { x.save(); x.translate(d * 26, -62); x.rotate(d * (1.2 + per(t, 30) * .15)); oval(0, 16, 7, 18, 0, 3.5); x.restore(); });
  // scarf
  x.beginPath(); x.moveTo(-24, -76); x.quadraticCurveTo(0, -68, 24, -76); line(12); x.beginPath(); x.moveTo(-24, -76); x.quadraticCurveTo(0, -68, 24, -76); line(2.5, BK);
  x.save(); x.translate(-18, -72); x.rotate(.5 + per(t, 40) * .25); box(-6, 0, 12, 34, 4, 3); x.beginPath(); x.moveTo(-6, 12); x.lineTo(6, 12); x.moveTo(-6, 22); x.lineTo(6, 22); line(2.5, BK); x.restore();
  // head
  [-1, 1].forEach(d => { disc(d * 22, -128, 16, 4); dot(d * 22, -128, 7, BK); });
  oval(0, -104, 30, 28, 0, 5);
  eye(-10, -108, 5, t, 4.1); eye(12, -108, 5, t, 4.3); dot(30, -100, 5, BK); smile(4, -96, 7, 3); cheek(-16, -94, 5);
  x.restore();
}
// 6. tree-stump house: door, a window that switches on and off, smoking chimney
function stumpHouse(t) {
  mound(200, 40, 120);
  x.beginPath(); x.moveTo(-110, 110); x.lineTo(-100, -70); x.lineTo(100, -70); x.lineTo(110, 110); x.closePath(); fill(); outline(5);
  for (let k = -70; k <= 70; k += 35) { x.beginPath(); x.moveTo(k, -60); x.lineTo(k + 4, 100); line(2.5, BK); }
  // roots
  [[-110, 110, -140, 124], [110, 110, 144, 122]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2, b - 16, c, d); line(8); x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2, b - 16, c, d); line(2.5, BK); });
  // top: rings + snow
  oval(0, -70, 100, 24, 0, 5); x.beginPath(); x.ellipse(0, -70, 60, 13, 0, 0, TAU); line(3, BK); x.beginPath(); x.ellipse(0, -70, 26, 6, 0, 0, TAU); line(3, BK);
  x.beginPath(); x.moveTo(-104, -76); x.quadraticCurveTo(-60, -112, 0, -104); x.quadraticCurveTo(60, -116, 104, -76); x.quadraticCurveTo(70, -88, 40, -80); x.quadraticCurveTo(0, -92, -40, -82); x.quadraticCurveTo(-80, -90, -104, -76); fill(); outline(4);
  // chimney + smoke
  box(50, -150, 30, 56, 4, 4);
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 26, 15); x.save(); x.globalAlpha *= Math.sin(Math.PI * k); disc(65 + Math.sin(k * 6) * 14, -160 - k * 55, 8 + k * 9, 4); x.restore(); }
  // round door with a little knob
  x.beginPath(); x.moveTo(-60, 108); x.lineTo(-60, 30); x.arc(-30, 30, 30, Math.PI, 0); x.lineTo(0, 108); x.closePath(); fill(); outline(5); dot(-10, 70, 5, BK);
  // window: on (white with cross) / off (black)
  const on = cyc(t, 8) < .5;
  disc(54, 10, 30, 5); if (!on) dot(54, 10, 25, BK);
  x.beginPath(); x.moveTo(24, 10); x.lineTo(84, 10); x.moveTo(54, -20); x.lineTo(54, 40); line(4, on ? BK : WH);
  face(-30, 4, .65, t, 1.2);
}
// 7. snowshoe hare leaping in a slow arc
function hare(t) {
  const k = cyc(t, 20), jump = Math.sin(k * TAU) ;
  const stretch = Math.max(0, jump);
  x.beginPath(); x.ellipse(0, 128, 90 - stretch * 30, 10, 0, 0, TAU); line(3);
  x.save(); x.translate(0, 40 - stretch * 50); x.rotate(-stretch * .18);
  // big back feet
  oval(-50, 76 + stretch * 10, 46, 13, stretch * .3, 4);
  // fluffy tail
  disc(-90, 10, 20, 4);
  // body
  oval(-20, 20, 84, 56, -.1, 5);
  // front legs
  [-1, 1].forEach(d => oval(44 + d * 10 + stretch * 16, 66, 10, 20, -stretch * .8, 3.5));
  // ears
  [0, 1].forEach(i => { x.save(); x.translate(54 + i * 16, -54); x.rotate(-.5 + i * .3 - stretch * .3 + per(t, 24) * .05); oval(0, -48, 16, 52, 0, 5); ell(0, -48, 6, 36, BK); dot(0, -94, 9, BK); x.restore(); });
  // head
  oval(72, -20, 44, 38, 0, 5);
  eye(80, -28, 7, t, 2.8); dot(110, -12, 5, BK); smile(98, -4, 8, 3.5); cheek(78, -2, 7);
  [[110, -12, 140, -20], [110, -10, 140, -2]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); line(2); });
  x.restore();
  // snow puffs where it lands
  if (jump < 0) for (let j = 0; j < 4; j++) { const r = -jump; x.save(); x.globalAlpha *= r; disc(-80 + j * 50, 120 - r * 20 - (j % 2) * 10, 6 + r * 6, 3); x.restore(); }
}
// 8. branch with smiling icicles letting drops fall
function icicles(t) {
  x.beginPath(); x.moveTo(-200, -86); x.quadraticCurveTo(0, -110, 200, -80); line(26); x.beginPath(); x.moveTo(-200, -86); x.quadraticCurveTo(0, -110, 200, -80); line(4, BK);
  // snow on top of the branch
  x.beginPath(); x.moveTo(-190, -100); x.quadraticCurveTo(-120, -136, -50, -112); x.quadraticCurveTo(10, -132, 70, -110); x.quadraticCurveTo(130, -128, 190, -96); x.quadraticCurveTo(0, -108, -190, -100); fill(); outline(4);
  [[-120, 150, 1.0], [-40, 210, .1], [50, 180, 3.3], [130, 120, 2.2]].forEach(([px, len, ph], i) => {
    const y0 = -92 + Math.abs(px) * .02;
    x.beginPath(); x.moveTo(px - 28, y0); x.quadraticCurveTo(px - 18, y0 + len * .6, px, y0 + len); x.quadraticCurveTo(px + 18, y0 + len * .6, px + 28, y0); x.closePath(); fill(); outline(5);
    x.beginPath(); x.moveTo(px + 10, y0 + 12); x.quadraticCurveTo(px + 6, y0 + len * .5, px + 2, y0 + len * .8); line(3, BK);
    face(px, y0 + 34, .6, t, ph);
    // drop
    const k = cyc(t + i * 17, 20 + i * 4); if (k > .3) { const kk = (k - .3) / .7, yy = y0 + len + 8 + kk * kk * 90;
      x.save(); x.globalAlpha *= Math.min(1, (1 - kk) * 5); x.beginPath(); x.moveTo(px, yy - 10); x.quadraticCurveTo(px + 8, yy + 4, px, yy + 6); x.quadraticCurveTo(px - 8, yy + 4, px, yy - 10); fill(); x.restore(); }
  });
}
// 9. bat asleep upside down in a hollow tree, wrapped in its wings, swaying
function bat(t) {
  // tree trunk with a hollow
  x.beginPath(); x.moveTo(-130, 170); x.lineTo(-110, -160); x.lineTo(110, -160); x.lineTo(130, 170); x.closePath(); fill(); outline(5);
  [[-80, -140, -86, 150], [84, -140, 92, 150]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); line(3, BK); });
  x.beginPath(); x.ellipse(0, 0, 80, 120, 0, 0, TAU); fill(BK);
  x.beginPath(); x.moveTo(-70, -130); x.quadraticCurveTo(0, -150, 70, -130); line(3, BK);
  // branch inside the hollow + the bat hanging from it
  x.beginPath(); x.moveTo(-70, -84); x.lineTo(70, -84); line(10);
  x.save(); x.translate(0, -84); x.rotate(per(t, 20) * .1);
  [-10, 10].forEach(fx => { x.beginPath(); x.moveTo(fx, 0); x.lineTo(fx, 16); line(5); });
  // wrapped wings (upside-down teardrop)
  x.beginPath(); x.moveTo(0, 12); x.bezierCurveTo(-60, 20, -56, 120, 0, 134); x.bezierCurveTo(56, 120, 60, 20, 0, 12); fill(); outline(5);
  x.beginPath(); x.moveTo(0, 20); x.lineTo(0, 120); x.moveTo(-28, 40); x.quadraticCurveTo(-34, 90, -10, 124); x.moveTo(28, 40); x.quadraticCurveTo(34, 90, 10, 124); line(3, BK);
  // head at the bottom (upside down) with ears pointing down
  x.save(); x.translate(0, 140); x.rotate(Math.PI);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 10, -20); x.lineTo(d * 30, -52); x.lineTo(d * 34, -14); x.closePath(); fill(); outline(4); });
  disc(0, -4, 30, 5);
  sleepyEye(-11, -8, 6, 3.5); sleepyEye(11, -8, 6, 3.5); smile(0, 4, 6, 3); cheek(-18, 6, 5); cheek(18, 6, 5);
  x.restore();
  x.restore();
  zzz(t, 56, 30);
}
// 10. mole popping out of a snowy molehill with a tiny snow cap
function mole(t) {
  const k = .5 - .5 * Math.cos(cyc(t, 16) * TAU), up = k * 80;
  x.save(); x.beginPath(); x.rect(-160, -220, 320, 310); x.clip();
  x.save(); x.translate(0, 90 - up);
  // body
  oval(0, 20, 62, 70, 0, 5);
  // big digging paws
  [-1, 1].forEach(d => { x.save(); x.translate(d * 56, 10); x.rotate(d * (.6 + per(t, 30) * .15)); oval(0, 0, 22, 16, 0, 4); [-10, 0, 10].forEach(cx2 => { x.beginPath(); x.moveTo(cx2, -14); x.lineTo(cx2, -24); line(3.5, BK); }); x.restore(); });
  // face: tiny eyes, big round nose
  eye(-18, -18, 4.5, t, 4.6); eye(18, -18, 4.5, t, 4.8);
  oval(0, -2, 18, 13, 0, 4); dot(0, -4, 7, BK); smile(0, 12, 8, 3.5); cheek(-30, 0, 6); cheek(30, 0, 6);
  // snow cap on the head
  x.beginPath(); x.moveTo(-36, -46); x.quadraticCurveTo(-30, -80, 0, -78); x.quadraticCurveTo(30, -80, 36, -46); x.quadraticCurveTo(0, -56, -36, -46); fill(); outline(4);
  x.restore(); x.restore();
  // molehill (in front)
  x.beginPath(); x.moveTo(-170, 110); x.bezierCurveTo(-120, 60, -90, 60, -60, 80); x.lineTo(60, 80); x.bezierCurveTo(90, 60, 120, 60, 170, 110); x.closePath(); fill(); outline(5);
  x.beginPath(); x.ellipse(0, 82, 64, 12, 0, 0, TAU); fill(BK);
  [[-120, 96], [-90, 82], [100, 90], [130, 100]].forEach(([a, b]) => dot(a, b, 4, BK));
  // little crumbs of snow flying when it pops up
  if (k > .1 && k < .9) for (let j = 0; j < 4; j++) { const a = -2.6 + j * .5; x.save(); x.globalAlpha *= Math.sin(Math.PI * k); disc(Math.cos(a) * (70 + k * 30), 70 + Math.sin(a) * (40 + k * 40), 6, 3); x.restore(); }
}

function bg(t) {
  // tiny twinkling stars at the sides
  for (let i = 0; i < 16; i++) { const tw = .5 + .5 * per(t + i * 11, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (300 + hash(i + 41) * 160), sy = 24 + hash(i + 87) * 200;
    x.save(); x.globalAlpha *= .3 + .7 * tw; if (i % 4 === 0) sparkle(sx, sy, 5 + tw * 3); else dot(sx, sy, 2); x.restore(); }
  // gently falling snowflakes (each falls once per P/n seconds -> periodic)
  for (let i = 0; i < 14; i++) { const n = 6 + (i % 3) * 2, k = cyc(t + hash(i + 5) * P, n), side = i % 2 ? 1 : -1;
    const fx = 480 + side * (250 + hash(i + 13) * 200) + Math.sin(k * TAU * 2 + i) * 14, fy = -20 + k * 520;
    x.save(); x.globalAlpha *= .35 + .3 * hash(i + 7); if (i % 3 === 0) flake(fx, fy, 6, 2); else dot(fx, fy, 2.5); x.restore(); }
  // two soft snowy hill lines with little pine outlines
  x.beginPath(); for (let k = 0; k <= 960; k += 12) x.lineTo(k, 486 - Math.sin(k * .006 + 2) * 14 - Math.sin(k * .017) * 5); line(2.5);
  x.beginPath(); for (let k = 0; k <= 960; k += 12) x.lineTo(k, 512 - Math.sin(k * .004 + 4) * 10); line(2);
  [[60, 470], [130, 482], [830, 474], [905, 484]].forEach(([px, py], i) => { const s = i % 2 ? .8 : 1;
    x.beginPath(); x.moveTo(px, py - 50 * s); x.lineTo(px - 18 * s, py - 16 * s); x.lineTo(px - 8 * s, py - 18 * s); x.lineTo(px - 24 * s, py + 6 * s); x.lineTo(px + 24 * s, py + 6 * s); x.lineTo(px + 8 * s, py - 18 * s); x.lineTo(px + 18 * s, py - 16 * s); x.closePath(); line(2.5); });
}

// outro: badger and dormouse asleep together inside the burrow under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(230, -170); x.beginPath(); x.arc(0, 0, 46, .6, TAU - .6 + .001); x.arc(22, -10, 38, TAU - .9, .9, true); x.closePath(); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-220, -170], [-160, -110], [150, -70]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  mound(230, 170, 120);
  x.beginPath(); x.ellipse(0, 90, 150, 96, 0, Math.PI, 0); x.lineTo(150, 120); x.lineTo(-150, 120); x.closePath(); fill(BK);
  const br = per(t, 20) * 2;
  // sleeping badger (left)
  x.save(); x.translate(-50, 80);
  oval(10, 10 - br * .5, 70, 34 + br, 0, 5);
  [-1, 1].forEach(d => { disc(-50 + d * 26, -40, 11, 4); dot(-50 + d * 26, -40, 5, BK); });
  oval(-50, -12, 38, 32, 0, 5);
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(-50 + d * 14, -20, 7, 22, d * -.12, 0, TAU); fill(BK); });
  sleepyEye(-64, -14, 5, 3.5, WH); sleepyEye(-36, -14, 5, 3.5, WH); dot(-50, 4, 5, BK); smile(-50, 8, 6, 3);
  x.restore();
  // dormouse curled against it (right)
  x.save(); x.translate(70, 92);
  x.beginPath(); x.ellipse(0, 12, 52, 14, 0, 0, TAU); fill(); outline(4);
  oval(4, -10 - br * .4, 40, 28 + br * .6, 0, 4.5);
  [-1, 1].forEach(d => { disc(24 + d * 16, -38, 9, 3.5); dot(24 + d * 16, -38, 4, BK); });
  oval(24, -18, 24, 20, 0, 4); sleepyEye(16, -20, 4, 3); sleepyEye(32, -20, 4, 3); dot(24, -10, 3, BK);
  x.restore();
  x.beginPath(); x.moveTo(-150, 120); x.lineTo(150, 120); line(6);
  zzz(t, 120, -10);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -24 + TDY); f(t); };
L.scene({
  seed: 3333,
  figs: [[up(badger), .74, 'sway'], [up(dormouse), .74, 'sway'], [up(coneFamily), .76, 'sway'], [up(feeder), .74, 'sway'], [up(skater), .76, 'sway'],
         [up(stumpHouse), .74, 'sway'], [up(hare), .78, 'sway'], [up(icicles), .76, 'sway'], [up(bat), .7, 'sway'], [up(mole), .76, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
