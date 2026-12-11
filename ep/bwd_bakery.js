// Daily B&W sensory #37 (THEMES #37): Busy Bakery – white bakery friends with happy faces on black:
// a round bread loaf with score marks that slowly rises and puffs a little steam, a curly croissant rocking side to side,
// a pretzel that twists its arms in a gentle loop-de-loop wiggle, a soft dough ball being squished and springing back
// (finger dents pop out again), a little baker mouse in a tall chef's hat whisking in a jug (tail swishing),
// a round brick-style oven with a face whose door opens to show a glowing loaf, a muffin tin where three muffins peek up in turn,
// a puffing flour sack that sends little flour clouds out of its top, a tall cake stand with a layered cake and a bobbing candle,
// and a cookie jar whose lid lifts so a cookie peeks out and waves.
// Background: drifting flour specks and twinkling dots at the sides, a simple counter line with a checked cloth edge at the bottom.
// Outro: the bread loaf and the croissant asleep side by side under a crescent moon, z z z.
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
// little curl of steam / flour puff
function curl(px, py, k, s = 1) { x.save(); x.globalAlpha *= Math.sin(Math.PI * k); x.translate(px, py - k * 50 * s);
  x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-14 * s, -12 * s, 14 * s, -22 * s, 0, -34 * s); line(5 * s); x.restore(); }
function puff(px, py, r) { [[0, 0, 1], [-r * .8, r * .2, .7], [r * .8, r * .25, .75], [0, -r * .6, .7]].forEach(([a, b, q]) => dot(px + a, py + b, r * q)); }

// 1. round bread loaf with score marks, slowly rising, a little steam curl
function breadLoaf(t, asleep = false) {
  const rise = asleep ? 0 : .5 + .5 * per(t, 20), sy = 1 + rise * .06;
  x.save(); x.scale(1 + rise * .02, sy);
  x.beginPath(); x.moveTo(-150, 70); x.bezierCurveTo(-170, -40, -100, -100, 0, -100); x.bezierCurveTo(100, -100, 170, -40, 150, 70); x.closePath(); fill(); outline(6);
  // score marks
  [-80, 0, 80].forEach(d => { x.beginPath(); x.moveTo(d - 26, -70 + Math.abs(d) * .15); x.quadraticCurveTo(d, -88 + Math.abs(d) * .15, d + 26, -66 + Math.abs(d) * .15); line(5, BK); });
  x.restore();
  x.beginPath(); x.moveTo(-150, 70); x.lineTo(150, 70); line(6, WH);
  if (asleep) sleepFace(0, 4, 1.3); else face(0, 4, 1.3, t, .3);
  if (!asleep) for (let i = 0; i < 2; i++) curl(-30 + i * 60, -116, cyc(t + i * 30, 30), .9);
}

// 2. curly croissant rocking side to side
function croissant(t, asleep = false) {
  const rk = asleep ? 0 : per(t, 24) * .12;
  x.save(); x.rotate(rk);
  // segments from left tip to right tip along an arc
  const seg = [[-150, 30, 24, .9], [-104, -4, 38, .5], [-52, -26, 52, .2], [0, -34, 62, 0], [52, -26, 52, -.2], [104, -4, 38, -.5], [150, 30, 24, -.9]];
  seg.forEach(([a, b, r, rot]) => { x.beginPath(); x.ellipse(a, b, r * .75, r, rot, 0, TAU); outline(12); });
  seg.forEach(([a, b, r, rot]) => ell(a, b, r * .75, r, WH, rot));
  seg.forEach(([a, b, r, rot], i) => { if (i === 0 || i === 6 || i === 3) return; x.beginPath(); x.ellipse(a, b, r * .75, r, rot, -1.2, 1.2); line(4, BK); });
  oval(0, -30, 46, 40, 0, 4);
  if (asleep) sleepFace(0, -28, .95); else face(0, -28, .95, t, 1.4);
  x.restore();
}

// 3. pretzel wiggling its loops
function pretzel(t) {
  const w = per(t, 30) * .08;
  x.save(); x.rotate(w);
  const path = () => { x.beginPath(); x.moveTo(-40, 110); x.bezierCurveTo(-40, 40, 120, 10, 110, -60); x.bezierCurveTo(100, -130, -10, -120, 0, -40);
    x.bezierCurveTo(10, -120, -100, -130, -110, -60); x.bezierCurveTo(-120, 10, 40, 40, 40, 110); };
  path(); line(48, WH); path(); line(36, BK); path(); line(30, WH);
  // salt dots
  [[60, -90], [-60, -90], [95, -30], [-95, -30], [20, 60], [-20, 60], [0, -70]].forEach(([a, b]) => { x.save(); x.translate(a, b); x.rotate(a * .03); x.fillStyle = BK; x.fillRect(-4, -3, 8, 6); x.restore(); });
  x.restore();
  // face on a little round tag in the middle bottom
  oval(0, -2, 40, 32, 0, 4); face(0, -2, .8, t, 2.1);
}

// 4. soft dough ball squished and springing back
function doughBall(t) {
  const k = cyc(t, 24), sq = k > .4 && k < .7 ? Math.sin(Math.PI * (k - .4) / .3) : 0;
  const rx = 130 * (1 + sq * .18), ry = 100 * (1 - sq * .2);
  // board
  box(-190, 92, 380, 26, 10, 5);
  x.beginPath(); for (let i = 1; i < 6; i++) { x.moveTo(-190 + i * 63, 96); x.lineTo(-190 + i * 63, 114); } line(2.5, BK);
  x.beginPath(); x.ellipse(0, 92 - ry, rx, ry, 0, 0, TAU); fill(); outline(6);
  // finger dents appearing while squished
  if (sq > .2) { x.save(); x.globalAlpha *= sq; [-60, 60].forEach(d => { x.beginPath(); x.arc(d, 92 - ry * 1.6, 10, 0, Math.PI); line(4, BK); }); x.restore(); }
  // a little sprinkle of flour around
  for (let i = 0; i < 6; i++) { const a = -2.6 + i * .45; x.save(); x.globalAlpha *= .4 + .6 * sq; dot(Math.cos(a) * (rx + 26), 92 - ry + Math.sin(a) * (ry + 20) * .9, 4); x.restore(); }
  const cy = 92 - ry + 6;
  if (sq > .3) { eye(-30, cy - 6, 0, t, 0); x.beginPath(); x.moveTo(-40, cy - 10); x.lineTo(-24, cy - 4); x.lineTo(-40, cy + 2); line(5, BK);
    x.beginPath(); x.moveTo(40, cy - 10); x.lineTo(24, cy - 4); x.lineTo(40, cy + 2); line(5, BK); dot(0, cy + 22, 9, BK); cheek(-58, cy + 14, 8); cheek(58, cy + 14, 8); }
  else face(0, cy, 1.4, t, .8);
}

// 5. little baker mouse in a tall chef's hat, whisking in a jug, tail swishing
function bakerMouse(t) {
  const wk = Math.sin(t * TAU * 60 / P), tail = per(t, 20) * .3;
  // tail
  x.save(); x.translate(-60, 110); x.rotate(tail); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-60, 10, -90, -40, -70, -80); line(7); x.restore();
  // body
  oval(-10, 70, 62, 58, 0, 5);
  oval(-10, 82, 36, 32, 0, 3.5); x.save(); x.globalAlpha *= .3; ell(-10, 82, 34, 30, BK); x.restore();
  // feet
  oval(-40, 128, 22, 10, 0, 4); oval(20, 128, 22, 10, 0, 4);
  // ears
  disc(-58, -42, 30, 5); disc(38, -42, 30, 5); x.save(); x.globalAlpha *= .35; dot(-58, -42, 18, BK); dot(38, -42, 18, BK); x.restore();
  // head
  oval(-10, -6, 58, 50, 0, 5);
  // chef hat
  [[-34, -100, 24], [-10, -114, 28], [16, -100, 24]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, TAU); outline(10); });
  dot(-34, -100, 24); dot(-10, -114, 28); dot(16, -100, 24);
  box(-48, -82, 76, 28, 6, 4.5);
  eye(-26, -12, 6, t, 2.6); eye(6, -12, 6, t, 2.85);
  dot(-10, 6, 7, BK); smile(-10, 14, 8, 3.5); cheek(-40, 8, 6); cheek(20, 8, 6);
  // whiskers
  x.beginPath(); [-1, 1].forEach(s => { x.moveTo(-10 + s * 18, 6); x.lineTo(-10 + s * 52, 0); x.moveTo(-10 + s * 18, 10); x.lineTo(-10 + s * 52, 14); }); line(2.5, BK);
  // jug + whisk
  x.beginPath(); x.moveTo(60, 40); x.lineTo(150, 40); x.lineTo(140, 130); x.lineTo(70, 130); x.closePath(); fill(); outline(5);
  x.beginPath(); x.arc(152, 82, 20, -1.2, 1.2); line(5);
  x.beginPath(); x.moveTo(64, 70); x.lineTo(146, 70); line(3, BK);
  x.save(); x.translate(105 + wk * 14, 20); x.rotate(wk * .2);
  x.beginPath(); x.moveTo(0, -70); x.lineTo(0, -20); line(7);
  [-1, 0, 1].forEach(s => { x.beginPath(); x.ellipse(0, 0, 8 + Math.abs(s) * 8, 26, 0, 0, TAU); line(3.5); });
  x.restore();
  // arm holding the whisk
  x.save(); x.translate(30, 62); x.rotate(1.15 + wk * .1); oval(0, -22, 12, 26, 0, 4); x.restore();
  // little batter drops
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 20, 40); x.save(); x.globalAlpha *= Math.sin(Math.PI * k); dot(90 + i * 22, 30 - k * 40, 5); x.restore(); }
}

// 6. round oven with a face; door opens to show a glowing loaf
function oven(t) {
  const k = cyc(t, 16), open = k > .45 && k < .85 ? Math.sin(Math.PI * (k - .45) / .4) : 0;
  // chimney with smoke
  box(70, -170, 40, 60, 6, 5);
  for (let i = 0; i < 2; i++) { const q = cyc(t + i * 40, 24); x.save(); x.globalAlpha *= Math.sin(Math.PI * q) * .9; disc(90 + q * 30, -190 - q * 70, 10 + q * 10, 3); x.restore(); }
  // dome
  x.beginPath(); x.moveTo(-170, 110); x.lineTo(-170, 0); x.bezierCurveTo(-170, -150, 170, -150, 170, 0); x.lineTo(170, 110); x.closePath(); fill(); outline(6);
  // bricks pattern on the dome (rows)
  x.save(); x.beginPath(); x.moveTo(-170, 110); x.lineTo(-170, 0); x.bezierCurveTo(-170, -150, 170, -150, 170, 0); x.lineTo(170, 110); x.closePath(); x.clip();
  for (let r = 0; r < 6; r++) { const yy = -110 + r * 36; x.beginPath(); x.moveTo(-180, yy); x.lineTo(180, yy); line(2.5, BK);
    for (let c = -5; c <= 5; c++) { const xx = c * 52 + (r % 2) * 26; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 36); line(2.5, BK); } }
  x.restore();
  // face panel
  box(-104, -96, 208, 74, 30, 4.5);
  face(0, -62, 1.15, t, 1.0);
  // door opening (arched)
  x.beginPath(); x.moveTo(-80, 104); x.lineTo(-80, 30); x.arc(0, 30, 80, Math.PI, 0); x.lineTo(80, 104); x.closePath(); fill(BK); outline(5, WH);
  // glowing loaf inside
  x.save(); x.globalAlpha *= .4 + .6 * open;
  x.beginPath(); x.moveTo(-50, 96); x.bezierCurveTo(-56, 50, 56, 50, 50, 96); x.closePath(); fill(); outline(4);
  [-20, 0, 20].forEach(d => { x.beginPath(); x.moveTo(d - 8, 70); x.lineTo(d + 8, 64); line(3, BK); });
  for (let i = 0; i < 4; i++) { const a = -Math.PI * (.15 + i * .23); sparkle(Math.cos(a) * 64, 60 + Math.sin(a) * 44, 6 + open * 4); }
  x.restore();
  // door swings down (drawn as a flap below)
  x.save(); x.translate(0, 104); x.scale(1, 1 - open * 1.6);
  x.beginPath(); x.moveTo(-80, 0); x.lineTo(-80, -74); x.arc(0, -74, 80, Math.PI, 0); x.lineTo(80, 0); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-30, -60); x.lineTo(30, -60); line(7, BK);
  x.restore();
  x.beginPath(); x.moveTo(-190, 112); x.lineTo(190, 112); line(6);
}

// 7. muffin tin with three muffins peeking up in turn
function muffinTin(t) {
  box(-200, 30, 400, 90, 16, 6);
  [-130, 0, 130].forEach((mx, i) => {
    const k = cyc(t + i * 26, 12), up = k < .5 ? Math.sin(Math.PI * k / .5) : 0;
    const my = 40 - up * 34;
    // paper cup
    x.save(); x.beginPath(); x.rect(mx - 70, -200, 140, 240); x.clip();
    x.beginPath(); x.moveTo(mx - 50, my + 10); x.lineTo(mx + 50, my + 10); x.lineTo(mx + 40, my + 70); x.lineTo(mx - 40, my + 70); x.closePath(); fill(); outline(4.5);
    x.beginPath(); for (let j = -2; j <= 2; j++) { x.moveTo(mx + j * 18, my + 12); x.lineTo(mx + j * 15, my + 68); } line(2.5, BK);
    // muffin top
    x.beginPath(); x.moveTo(mx - 58, my + 12); x.bezierCurveTo(mx - 70, my - 70, mx + 70, my - 70, mx + 58, my + 12); x.closePath(); fill(); outline(5);
    [[-24, -26], [18, -34], [30, -6], [-34, -2], [0, -14]].forEach(([a, b]) => dot(mx + a, my + b, 4.5, BK));
    x.restore();
    face(mx, my - 6, .75, t, i * .7);
  });
  // tin front over the cups
  x.beginPath(); x.roundRect(-200, 66, 400, 54, [0, 0, 16, 16]); fill(); outline(6);
  [-130, 0, 130].forEach(mx => { x.beginPath(); x.ellipse(mx, 66, 56, 8, 0, 0, Math.PI); line(3.5, BK); });
}

// 8. puffing flour sack sending little flour clouds out of its top
function flourSack(t) {
  const k = cyc(t, 20), pf = k > .55 && k < .8 ? Math.sin(Math.PI * (k - .55) / .25) : 0, s = 1 + pf * .05;
  x.save(); x.scale(s, 1 + pf * .03);
  x.beginPath(); x.moveTo(-110, 130); x.bezierCurveTo(-150, 40, -130, -60, -70, -100); x.lineTo(70, -100); x.bezierCurveTo(130, -60, 150, 40, 110, 130); x.closePath(); fill(); outline(6);
  // tied top
  x.beginPath(); x.moveTo(-70, -100); x.lineTo(-90, -140); x.lineTo(-30, -122); x.lineTo(0, -148); x.lineTo(30, -122); x.lineTo(90, -140); x.lineTo(70, -100); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-74, -100); x.lineTo(74, -100); line(9, BK);
  // label with a wheat ear
  box(-62, 4, 124, 78, 12, 4);
  x.beginPath(); x.moveTo(0, 74); x.lineTo(0, 16); line(4, BK);
  for (let j = 0; j < 4; j++) { [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 10, 26 + j * 12, 5, 9, d * .6, 0, TAU); fill(BK); }); }
  x.restore();
  if (pf > .1) { eye(-30, -50, 0, t, 0); x.beginPath(); x.arc(-30, -48, 8, Math.PI + .3, -.3); line(5, BK); x.beginPath(); x.arc(30, -48, 8, Math.PI + .3, -.3); line(5, BK); disc(0, -22, 8 + pf * 4, 0); dot(0, -22, 7 + pf * 3, BK); }
  else { eye(-30, -50, 7, t, 1.7); eye(30, -50, 7, t, 1.95); smile(0, -32, 12, 5); }
  cheek(-60, -30, 9); cheek(60, -30, 9);
  // flour clouds
  for (let i = 0; i < 3; i++) { const q = cyc(t + i * 22, 20); if (q > .55 && q < .98) { const z = (q - .55) / .43; x.save(); x.globalAlpha *= Math.sin(Math.PI * z) * .95;
    puff(-40 + i * 40 + Math.sin(z * 4 + i) * 16, -160 - z * 80, 10 + z * 10); x.restore(); } }
}

// 9. tall cake stand with a layered cake and a bobbing candle flame
function cakeStand(t) {
  const fl = per(t, 40) * .2;
  // stand
  x.beginPath(); x.moveTo(-60, 150); x.lineTo(60, 150); x.lineTo(20, 120); x.lineTo(20, 80); x.lineTo(-20, 80); x.lineTo(-20, 120); x.closePath(); fill(); outline(5);
  box(-170, 66, 340, 18, 9, 5);
  // cake layers
  box(-130, -10, 260, 78, 14, 5);
  box(-96, -70, 192, 62, 14, 5);
  // drips on top layer
  x.beginPath(); x.moveTo(-96, -54); for (let i = 0; i <= 8; i++) { const xx = -96 + i * 24; x.quadraticCurveTo(xx - 12, -36 - (i % 2) * 10, xx, -54); } line(4, BK);
  // stripes / dots on the bottom layer
  for (let i = 0; i < 6; i++) dot(-100 + i * 40, 40, 6, BK);
  face(0, 18, 1.1, t, .55);
  // candle
  box(-8, -116, 16, 46, 4, 4);
  x.beginPath(); for (let j = 0; j < 3; j++) { x.moveTo(-8, -110 + j * 14); x.lineTo(8, -104 + j * 14); } line(3, BK);
  x.save(); x.translate(0, -126); x.rotate(fl); x.beginPath(); x.moveTo(0, -30); x.bezierCurveTo(14, -12, 12, 6, 0, 8); x.bezierCurveTo(-12, 6, -14, -12, 0, -30); fill(); outline(3.5); x.restore();
  for (let i = 0; i < 3; i++) { const k = .5 + .5 * per(t + i * 17, 16); x.save(); x.globalAlpha *= k; sparkle(-60 + i * 60, -150 + (i % 2) * 20, 6 + k * 5); x.restore(); }
}

// 10. cookie jar whose lid lifts so a cookie peeks out and waves
function cookieJar(t) {
  const k = cyc(t, 16), lift = k > .4 && k < .9 ? Math.sin(Math.PI * (k - .4) / .5) : 0;
  const wave = Math.sin(t * TAU * 50 / P) * .4;
  // cookie peeking out (behind the jar front)
  x.save(); x.translate(0, -96 - lift * 54);
  disc(0, 0, 50, 5); [[-34, -26], [30, -32], [40, 8], [-40, 10], [0, -40], [-14, 36], [16, 36]].forEach(([a, b]) => dot(a, b, 5, BK));
  face(0, -2, .7, t, 2.3);
  if (lift > .3) { x.save(); x.translate(50, -6); x.rotate(-.6 + wave); oval(0, -14, 9, 16, 0, 3.5); x.restore(); }
  x.restore();
  // jar body
  x.beginPath(); x.moveTo(-90, -96); x.lineTo(90, -96); x.bezierCurveTo(150, -60, 150, 140, 100, 150); x.lineTo(-100, 150); x.bezierCurveTo(-150, 140, -150, -60, -90, -96); x.closePath(); fill(); outline(6);
  x.beginPath(); x.moveTo(-96, -76); x.lineTo(96, -76); line(4, BK);
  // heart label + face
  box(-80, -4, 160, 110, 22, 4);
  face(0, 44, 1.2, t, 1.2);
  // lid (lifts and tilts)
  x.save(); x.translate(-70 - lift * 120, -100 - lift * 6); x.rotate(lift * .2);
  box(0, -18, 140, 22, 10, 5); disc(70, -30, 14, 4);
  x.restore();
}

function bg(t) {
  // drifting flour specks at the sides
  for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1, k = cyc(t + hash(i + 3) * P, 3 + (i % 3));
    const sx = 480 + side * (310 + hash(i + 31) * 150) + Math.sin(k * TAU * 2 + i) * 10, sy = 40 + ((hash(i + 61) * 380 + k * 380) % 380);
    x.save(); x.globalAlpha *= .25 + .35 * Math.sin(k * Math.PI); dot(sx, sy, 2 + (i % 3)); x.restore(); }
  for (let i = 0; i < 10; i++) { const tw = .5 + .5 * per(t + i * 13, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (320 + hash(i + 171) * 140), sy = 30 + hash(i + 207) * 300;
    x.save(); x.globalAlpha *= .3 + .7 * tw; sparkle(sx, sy, 4 + tw * 3); x.restore(); }
  // counter line with a checked cloth edge
  x.beginPath(); x.moveTo(0, 486); x.lineTo(960, 486); line(3);
  for (let i = 0; i < 24; i++) { if (i % 2) continue; x.save(); x.globalAlpha *= .55; x.fillStyle = WH; x.fillRect(i * 40, 492, 40, 14); x.fillRect(i * 40 + 40, 506, 40, 14); x.restore(); }
}

// outro: bread loaf + croissant asleep side by side under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(250, -140); crescent(0, 0, 44); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-240, -150], [-170, -90], [160, -60], [40, -160]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  x.save(); x.translate(-120, 30); x.scale(.62, .62); breadLoaf(t, true); x.restore();
  x.save(); x.translate(130, 50); x.scale(.58, .58); croissant(t, true); x.restore();
  zzz(t, 200, -20);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -30 + TDY); f(t); };
L.scene({
  seed: 3737,
  figs: [[up(breadLoaf), .74, 'sway'], [up(croissant), .96, 'sway'], [up(pretzel), .78, 'sway'], [up(doughBall), .74, 'sway'], [up(bakerMouse), .72, 'sway'],
         [up(oven), .68, 'sway'], [up(muffinTin), .70, 'sway'], [up(flourSack), .72, 'sway'], [up(cakeStand), .72, 'sway'], [up(cookieJar), .70, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
