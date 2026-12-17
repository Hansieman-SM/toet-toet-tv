// Daily B&W sensory #43 (THEMES #44): Little Fair – friendly fairground things with gentle faces, white on black:
// a carousel horse going slowly up and down on its striped pole (mane flowing), a little round carousel whose striped canopy turns
// (a flag waves on top), a Ferris wheel turning slowly with six gondolas that stay upright, a teacup ride spinning with a bunny
// waving from the cup, a popcorn box with a face and kernels popping up and falling back, a cotton-candy cloud on a stick with a
// face and slowly swirling puffs, a ticket booth with a face and a ticket sliding out of its window, a helter-skelter tower with
// a little bear sliding down around it, a swing ride whose chairs swing out while it turns, and a pinwheel with a face spinning.
// Background: bunting flags swaying along the top, little light bulbs twinkling at the sides, sparkles, a ground line with dots.
// Outro: the Ferris wheel asleep under a crescent moon with the carousel horse asleep in front of it, z z z.
// All figures are new drawings for this video (own design, no existing characters). Everything periodic in P = 240 s.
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
// striped rectangle (vertical stripes alternating white/black inside a white outline)
function stripes(x0, y0, w, h, n, off = 0) {
  x.save(); x.beginPath(); x.rect(x0, y0, w, h); x.clip(); x.fillStyle = WH; x.fillRect(x0, y0, w, h);
  const sw = w / n; for (let i = -1; i <= n + 1; i++) if ((i & 1) === 0) { x.fillStyle = BK; x.fillRect(x0 + i * sw + (off % (2 * sw)), y0, sw, h); }
  x.restore(); x.beginPath(); x.rect(x0, y0, w, h); line(4);
}

// 1. carousel horse going slowly up and down on its striped pole
function horse(t) {
  const up = wv(t, 40) * 26;
  // pole with a spiral stripe
  x.beginPath(); x.rect(-7, -190, 14, 340); fill();
  for (let k = -190; k < 150; k += 22) { x.beginPath(); x.moveTo(-7, k + ((k / 22) % 2 ? 0 : 0) + (cyc(t, 40) * 22)); x.lineTo(7, k + 12 + cyc(t, 40) * 22); line(4, BK); }
  disc(0, -196, 14, 4); disc(0, 156, 14, 4);
  x.save(); x.translate(0, up);
  // tail
  x.beginPath(); x.moveTo(78, -10); x.bezierCurveTo(120, -20 + wv(t, 60) * 8, 118, 40, 96, 60); line(16); x.beginPath(); x.moveTo(84, 0); x.bezierCurveTo(110, 0, 108, 36, 96, 52); line(4, BK);
  // legs (front legs tucked like a prancing carousel horse)
  [[-44, 1], [-24, .6], [40, -.2], [62, -.4]].forEach(([lx, r], i) => { x.save(); x.translate(lx, 24); x.rotate(i < 2 ? -r : r * .5);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, i < 2 ? 40 : 54); line(16); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, i < 2 ? 40 : 54); line(5, BK); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, i < 2 ? 40 : 54); line(10);
    oval(0, i < 2 ? 46 : 60, 10, 7, 0, 4); x.restore(); });
  // body + saddle
  oval(10, 6, 78, 38);
  x.beginPath(); x.moveTo(-20, -28); x.quadraticCurveTo(10, -10, 40, -28); x.lineTo(40, 20); x.quadraticCurveTo(10, 34, -20, 20); x.closePath(); fill(BK);
  for (let k = 0; k < 4; k++) dot(-8 + k * 14, 4, 4);
  // neck + head
  shape([[-50, -12], [-70, -72], [-48, -98], [-24, -24]]);
  x.save(); x.translate(-74, -96); x.rotate(-.25 + wv(t, 24) * .05);
  oval(0, 0, 38, 24, -.2); oval(-36, 12, 18, 14, -.2, 4); dot(-44, 10, 3.5, BK);
  [-1, 1].forEach(d => { shape([[10 + d * 8, -18], [16 + d * 12, -44], [24 + d * 6, -16]], 4); });
  eye(4, -4, 6, t, .3); x.beginPath(); x.arc(-30, 20, 7, .2, Math.PI - .6); line(3.5, BK); cheek(-12, 10, 5);
  x.restore();
  // flowing mane
  for (let k = 0; k < 5; k++) { const mx = -50 + k * 7 + wv(t + k * 5, 48) * 3, my = -104 + k * 18; disc(mx, my, 11 - k, 3.5); }
  x.restore();
  // pole runs through the horse (carousel style)
  x.beginPath(); x.rect(-6, -180, 12, 320); fill(); x.beginPath(); x.rect(-6, -180, 12, 320); line(3, BK);
  for (let k = -180; k < 140; k += 22) { const o = cyc(t, 40) * 22; x.beginPath(); x.moveTo(-6, k + o); x.lineTo(6, k + 12 + o); line(4, BK); }
}
// 2. little carousel whose striped canopy turns, flag waving on top
function carousel(t) {
  const off = cyc(t, 24) * 80;
  // platform
  oval(0, 120, 150, 26); x.beginPath(); x.rect(-150, 100, 300, 20); fill(); x.beginPath(); x.moveTo(-150, 100); x.lineTo(-150, 120); x.moveTo(150, 100); x.lineTo(150, 120); line(5, BK);
  oval(0, 100, 150, 26);
  // poles
  for (let i = 0; i < 4; i++) { const a = cyc(t, 24) * TAU + i * TAU / 4, px = Math.sin(a) * 120, front = Math.cos(a) > 0;
    if (!front) { x.beginPath(); x.moveTo(px, -60); x.lineTo(px, 104); line(7); } }
  // centre column with a face
  x.beginPath(); x.rect(-36, -60, 72, 160); fill(); x.beginPath(); x.rect(-36, -60, 72, 160); line(5, BK);
  face(0, 10, 1, t, .4);
  for (let i = 0; i < 4; i++) { const a = cyc(t, 24) * TAU + i * TAU / 4, px = Math.sin(a) * 120, front = Math.cos(a) > 0;
    if (front) { const bob = Math.sin(a * 2 + t) * 0 + wv(t + i * 15, 30) * 10; x.beginPath(); x.moveTo(px, -60); x.lineTo(px, 104); line(7);
      oval(px, 40 + bob, 18, 12, 0, 4); dot(px - 6, 37 + bob, 3, BK); } }
  // canopy: striped cone with scallops that turn
  x.save(); x.beginPath(); x.moveTo(0, -150); x.lineTo(-170, -64); x.lineTo(170, -64); x.closePath(); x.clip();
  x.fillStyle = WH; x.fillRect(-180, -160, 360, 100);
  for (let k = -6; k <= 6; k++) { const a = k * 32 + (off % 64); x.beginPath(); x.moveTo(0, -150); x.lineTo(a - 8, -64); x.lineTo(a + 8, -64); x.closePath(); fill(BK); }
  x.restore();
  x.beginPath(); x.moveTo(0, -150); x.lineTo(-170, -64); x.lineTo(170, -64); x.closePath(); line(5);
  for (let k = 0; k < 9; k++) { const sx = -160 + k * 40; x.beginPath(); x.arc(sx, -64, 20, 0, Math.PI); fill(); x.beginPath(); x.arc(sx, -64, 20, 0, Math.PI); line(4, BK); dot(sx, -56, 4, BK); }
  // flag
  x.beginPath(); x.moveTo(0, -150); x.lineTo(0, -196); line(5);
  x.beginPath(); x.moveTo(0, -196); x.quadraticCurveTo(22, -200 + wv(t, 60) * 6, 40, -190); x.quadraticCurveTo(22, -184 + wv(t, 60) * 6, 0, -176); fill();
}
// 3. Ferris wheel turning slowly, gondolas stay upright
function ferris(t, sleepy = false) {
  const R = 130, a0 = cyc(t, sleepy ? 4 : 12) * TAU;
  // legs
  x.beginPath(); x.moveTo(-90, 190); x.lineTo(0, 0); x.lineTo(90, 190); line(12); x.beginPath(); x.moveTo(-60, 190); x.lineTo(60, 190); line(8);
  // rim + spokes
  x.beginPath(); x.arc(0, 0, R, 0, TAU); line(8); x.beginPath(); x.arc(0, 0, R - 16, 0, TAU); line(3);
  for (let i = 0; i < 12; i++) { const a = a0 + i * TAU / 12; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * R, Math.sin(a) * R); line(3); }
  // little lights on the rim (twinkle)
  for (let i = 0; i < 12; i++) { const a = a0 + (i + .5) * TAU / 12, on = .5 + .5 * Math.sin(TAU * 20 * t / P + i * 1.3); dot(Math.cos(a) * R, Math.sin(a) * R, 3 + 3 * on); }
  // hub with a face
  disc(0, 0, 34, 4);
  if (sleepy) { sleepyEye(-11, -2, 6, 3.5); sleepyEye(11, -2, 6, 3.5); x.beginPath(); x.arc(0, 10, 5, .3, Math.PI - .3); line(3, BK); }
  else { eye(-11, -4, 5, t, .7); eye(11, -4, 5, t, .9); smile(0, 6, 7, 3); }
  // gondolas
  for (let i = 0; i < 6; i++) { const a = a0 + i * TAU / 6, gx = Math.cos(a) * R, gy = Math.sin(a) * R, sw = Math.sin(TAU * 12 * t / P + i) * .08;
    x.save(); x.translate(gx, gy); x.rotate(sw);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 12); line(4);
    x.beginPath(); x.moveTo(-22, 12); x.lineTo(22, 12); x.lineTo(16, 40); x.lineTo(-16, 40); x.closePath(); fill(); outline(4);
    x.beginPath(); x.moveTo(-18, 22); x.lineTo(18, 22); line(3, BK);
    x.beginPath(); x.arc(0, 12, 24, Math.PI, 0); line(4);
    x.restore(); }
}
// 4. teacup ride spinning, bunny waving from the cup
function teacup(t) {
  const spin = cyc(t, 30) * TAU, sway = Math.sin(spin) * 18;
  oval(0, 120, 150, 24);
  x.save(); x.translate(sway, 0);
  // bunny behind the rim
  const wave = Math.sin(TAU * 60 * t / P) * .5;
  x.save(); x.translate(0, -40);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 18, -50); x.rotate(d * .2 + (d > 0 ? wv(t, 30) * .15 : 0)); oval(0, -34, 13, 38, 0, 4); ell(0, -30, 5, 26, BK); x.restore(); });
  disc(0, -10, 44, 5); face(0, -14, .9, t, 1.1); dot(0, -2, 4, BK);
  x.save(); x.translate(44, 20); x.rotate(-1.2 + wave); oval(0, -30, 11, 30, 0, 4); x.restore();
  x.restore();
  // cup with spinning pattern dots
  x.beginPath(); x.moveTo(-120, -30); x.quadraticCurveTo(-120, 90, 0, 96); x.quadraticCurveTo(120, 90, 120, -30); x.closePath(); fill(); outline(5);
  oval(0, -30, 120, 18, 0, 5); ell(0, -30, 104, 10, BK);
  for (let k = 0; k < 6; k++) { const a = spin + k * TAU / 6, px = Math.sin(a) * 90, vis = Math.cos(a);
    if (vis > 0) { x.save(); x.globalAlpha *= vis; dot(px, 30 + (1 - vis) * 10, 12 * (.5 + .5 * vis), BK); x.restore(); } }
  // handle
  x.beginPath(); x.arc(126, 20, 30, -1.2, 1.2); line(14); x.beginPath(); x.arc(126, 20, 30, -1.2, 1.2); line(4, BK);
  x.restore();
}
// 5. popcorn box with a face, kernels popping up and falling back
function popcorn(t) {
  for (let i = 0; i < 6; i++) { const k = cyc(t + i * 7, 40), h = Math.sin(Math.PI * k) * (90 + i * 14), px = -60 + i * 24 + Math.sin(i * 3) * 10;
    const pop = (cx, cy, r) => { for (let j = 0; j < 5; j++) { const a = j / 5 * TAU; disc(cx + Math.cos(a) * r * .55, cy + Math.sin(a) * r * .55, r * .55, 3.5); } dot(cx, cy, r * .55); };
    pop(px, -90 - h, 14); }
  // heap on top
  [[-70, -80], [-40, -96], [-6, -100], [30, -96], [64, -82], [-20, -76], [40, -74]].forEach(([a, b]) => { for (let j = 0; j < 5; j++) { const an = j / 5 * TAU; disc(a + Math.cos(an) * 10, b + Math.sin(an) * 10, 11, 3.5); } });
  // box
  x.beginPath(); x.moveTo(-92, -70); x.lineTo(92, -70); x.lineTo(70, 130); x.lineTo(-70, 130); x.closePath(); fill(); outline(5);
  x.save(); x.beginPath(); x.moveTo(-92, -70); x.lineTo(92, -70); x.lineTo(70, 130); x.lineTo(-70, 130); x.closePath(); x.clip();
  for (let k = -3; k <= 3; k += 2) { x.beginPath(); x.moveTo(k * 28 - 12, -70); x.lineTo(k * 22 - 10, 130); x.lineTo(k * 22 + 10, 130); x.lineTo(k * 28 + 12, -70); x.closePath(); fill(BK); }
  x.restore();
  x.beginPath(); x.ellipse(0, 30, 52, 40, 0, 0, TAU); fill(); outline(4);
  face(0, 24, 1, t, 1.4);
}
// 6. cotton-candy cloud on a stick, swirling puffs
function cottonCandy(t) {
  x.beginPath(); x.moveTo(0, 40); x.lineTo(0, 190); line(12); x.beginPath(); x.moveTo(0, 40); x.lineTo(0, 190); line(4, BK);
  const rot = cyc(t, 8) * TAU;
  for (let i = 0; i < 12; i++) { const a = rot + i * TAU / 12, rr = 92 + 6 * Math.sin(i * 2.3); disc(Math.cos(a) * rr, -30 + Math.sin(a) * rr * .8, 34, 4); }
  ell(0, -30, 104, 82);
  // swirl lines inside
  for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(0, -30, 30 + k * 20, rot + k, rot + k + 2.2); line(3, BK); }
  ell(0, -20, 58, 34);
  face(0, -24, 1.1, t, 1.8);
}
// 7. ticket booth with a face; a ticket slides out of the window
function booth(t) {
  // roof with scallops
  shape([[-120, -90], [0, -170], [120, -90]]);
  for (let k = 0; k < 6; k++) { const sx = -100 + k * 40; x.beginPath(); x.arc(sx, -90, 20, 0, Math.PI); fill(); x.beginPath(); x.arc(sx, -90, 20, 0, Math.PI); line(4, BK); }
  x.beginPath(); x.moveTo(0, -170); x.lineTo(0, -200); line(4); sparkle(0, -210, 14 + 4 * wv(t, 30));
  // walls with vertical stripes
  stripes(-100, -70, 200, 220, 8);
  // window with a face peeking
  x.beginPath(); x.rect(-60, -50, 120, 80); fill(BK); x.beginPath(); x.rect(-60, -50, 120, 80); line(5);
  disc(0, 0, 30, 4); eye(-10, -4, 5, t, 2.2); eye(10, -4, 5, t, 2.4); smile(0, 6, 6, 3);
  // counter + sliding ticket
  x.beginPath(); x.rect(-72, 30, 144, 16); fill(); outline(4);
  const k = cyc(t, 20), out = k < .5 ? Math.sin(Math.PI * k) * 50 : 0;
  x.save(); x.translate(20 + out, 26); x.rotate(-.1); x.beginPath(); x.rect(-26, -14, 52, 28); fill(); outline(3.5);
  x.beginPath(); x.setLineDash([4, 4]); x.moveTo(12, -14); x.lineTo(12, 14); line(2, BK); x.setLineDash([]); sparkle(-6, 0, 8, BK); x.restore();
  // little door
  x.beginPath(); x.rect(-30, 80, 60, 70); fill(BK); x.beginPath(); x.rect(-30, 80, 60, 70); line(5); dot(18, 116, 5);
}
// 8. helter-skelter tower with a little bear sliding down around it
function helter(t) {
  const k = cyc(t, 20);
  // tower
  x.save(); x.beginPath(); x.moveTo(-50, 170); x.lineTo(-34, -120); x.lineTo(34, -120); x.lineTo(50, 170); x.closePath(); fill(); x.clip();
  for (let k = -120; k < 170; k += 36) { x.fillStyle = BK; x.fillRect(-60, k + 18, 120, 18); } x.restore();
  x.beginPath(); x.moveTo(-50, 170); x.lineTo(-34, -120); x.lineTo(34, -120); x.lineTo(50, 170); x.closePath(); line(5);
  shape([[-50, -120], [0, -200], [50, -120]]); x.beginPath(); x.moveTo(0, -200); x.lineTo(0, -222); line(4);
  x.beginPath(); x.moveTo(0, -222); x.lineTo(24, -214 + wv(t, 60) * 4); x.lineTo(0, -206); fill();
  disc(0, -60, 22, 4); eye(-8, -62, 4, t, 2.8); eye(8, -62, 4, t, 3); smile(0, -56, 5, 2.5);
  // spiral slide: a band winding round (front parts drawn thick)
  const turns = 2.2, top = -110, bot = 160;
  const posAt = q => { const a = q * turns * TAU, r = 50 + q * 40; return [Math.sin(a) * r, lerp(top, bot, q), Math.cos(a)]; };
  const lerp = (a, b, q) => a + (b - a) * q;
  for (let q = 0; q < 1; q += .01) { const [a, b, f] = posAt(q), [c, d] = posAt(q + .012); if (f < 0) { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); line(6); continue; } x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); line(22); x.beginPath(); x.moveTo(a, b + 9); x.lineTo(c, d + 9); line(3, BK); }
  // bear sliding (visible on the front parts)
  const q = k < .8 ? k / .8 : 1, [bx, by, bf] = posAt(q);
  if (bf > -.2 && k < .9) { x.save(); x.translate(bx, by - 26); disc(0, 0, 24, 4); disc(-18, -18, 9, 3.5); disc(18, -18, 9, 3.5); eye(-8, -2, 4, t, 3.2); eye(8, -2, 4, t, 3.4); oval(0, 9, 9, 6, 0, 3); dot(0, 7, 3, BK);
    x.beginPath(); x.moveTo(-22, 8); x.lineTo(-36, -14); x.moveTo(22, 8); x.lineTo(36, -14); line(8); x.restore(); }
  // landing mat
  oval(90, 176, 46, 10, 0, 4);
}
// 9. swing ride: chairs swing out while it turns
function swingRide(t) {
  const a0 = cyc(t, 16) * TAU, out = .5 + .5 * Math.sin(TAU * 4 * t / P - Math.PI / 2);
  x.beginPath(); x.moveTo(0, -90); x.lineTo(0, 180); line(16); x.beginPath(); x.moveTo(0, -90); x.lineTo(0, 180); line(4, BK);
  oval(0, 180, 70, 12, 0, 4);
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < 6; i++) { const a = a0 + i * TAU / 6, f = Math.cos(a);
    if ((pass === 0) !== (f < 0)) continue;
    const rTop = 110, sx = Math.sin(a) * rTop, len = 110, swing = .2 + .55 * out, ex = Math.sin(a) * (rTop + Math.sin(swing) * len), ey = -50 + Math.cos(swing) * len * .9;
    x.beginPath(); x.moveTo(sx, -66); x.lineTo(ex, ey); line(3);
    x.save(); x.translate(ex, ey); x.rotate(Math.sin(a) * swing * .4); x.beginPath(); x.rect(-16, 0, 32, 20); fill(); outline(3.5); disc(0, -10, 10, 3); dot(-3, -11, 2, BK); dot(3, -11, 2, BK); x.restore(); }
  // top canopy with face
  x.beginPath(); x.ellipse(0, -76, 130, 22, 0, 0, TAU); fill(); outline(5);
  shape([[-120, -84], [0, -150], [120, -84]]);
  x.save(); x.beginPath(); x.moveTo(-120, -84); x.lineTo(0, -150); x.lineTo(120, -84); x.closePath(); x.clip(); for (let k = -5; k <= 5; k += 2) { x.beginPath(); x.moveTo(0, -150); x.lineTo(k * 24 - 10 + Math.sin(a0) * 10, -84); x.lineTo(k * 24 + 10 + Math.sin(a0) * 10, -84); x.closePath(); fill(BK); } x.restore();
  disc(0, -112, 20, 3.5); eye(-7, -114, 3.5, t, 3.6); eye(7, -114, 3.5, t, 3.8); smile(0, -108, 4, 2.4);
}
// 10. pinwheel with a face, spinning
function pinwheel(t) {
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 200); line(12); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 200); line(4, BK);
  const a0 = cyc(t, 30) * TAU;
  for (let i = 0; i < 4; i++) { x.save(); x.rotate(a0 + i * TAU / 4);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -140); x.quadraticCurveTo(110, -110, 0, 0); fill(); outline(5);
    if (i % 2) { for (let j = 0; j < 3; j++) dot(16 + j * 8, -40 - j * 26, 7 - j, BK); }
    else { x.beginPath(); x.moveTo(8, -20); x.quadraticCurveTo(50, -80, 10, -120); line(4, BK); }
    x.restore(); }
  disc(0, 0, 36, 4); face(0, -4, .85, t, 4.1);
  // wind swirls
  for (let k = 0; k < 2; k++) { const u = cyc(t + k * 40, 6); x.save(); x.globalAlpha *= Math.sin(Math.PI * u); x.beginPath(); x.arc(-170 + u * 40, -60 + k * 90, 18, Math.PI, TAU * .9); line(4); x.restore(); }
}

function bg(t) {
  // bunting flags swaying along the top
  if (!process.env.THUMBDY) for (let side = 0; side < 2; side++) {
    const x0 = side ? 560 : 0, x1 = side ? 960 : 400, sag = 26 + wv(t, 20) * 5;
    x.beginPath(); x.moveTo(x0, 18); x.quadraticCurveTo((x0 + x1) / 2, 18 + sag * 2, x1, 18); line(3);
    for (let k = 0; k < 7; k++) { const q = (k + .5) / 7, px = x0 + (x1 - x0) * q, py = 18 + 4 * sag * q * (1 - q), sw = wv(t + k * 9, 24) * .12;
      x.save(); x.translate(px, py); x.rotate(sw); x.beginPath(); x.moveTo(-14, 0); x.lineTo(14, 0); x.lineTo(0, 30); x.closePath();
      if (k % 2) { fill(); } else { fill(BK); line(3); } x.restore(); }
  }
  // twinkling light bulbs at the sides
  for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1, sx = 480 + side * (360 + hash(i + 171) * 90), sy = 90 + hash(i + 207) * 330, tw = .5 + .5 * per(t + i * 11, 10 + (i % 4) * 4);
    x.save(); x.globalAlpha *= .3 + .7 * tw; if (i % 3) dot(sx, sy, 4 + tw * 3); else sparkle(sx, sy, 6 + tw * 4); x.restore(); }
  // ground line with little dots
  x.beginPath(); x.moveTo(0, 506); x.lineTo(960, 506); line(3);
  for (let i = 0; i < 24; i++) { x.save(); x.globalAlpha *= .5; dot(20 + i * 40, 518, 3); x.restore(); }
}

// outro: the Ferris wheel asleep under a crescent moon, carousel horse asleep in front
function sleepyEnd(t) {
  x.save(); x.translate(250, -160); crescent(0, 0, 42); fill(); sleepyEye(-16, 0, 7, 3.5); x.restore();
  [[-250, -150], [-180, -200], [180, -40], [60, -210]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  x.save(); x.translate(-60, -20); x.scale(.75, .75); ferris(t, true); x.restore();
  // horse lying down asleep
  x.save(); x.translate(130, 110); x.scale(.8, .8);
  oval(0, 0, 80, 34);
  [[-50, 1], [40, -1]].forEach(([lx, d]) => { x.beginPath(); x.moveTo(lx, 26); x.lineTo(lx + d * 40, 34); line(16); x.beginPath(); x.moveTo(lx, 26); x.lineTo(lx + d * 40, 34); line(5, BK); });
  x.beginPath(); x.moveTo(76, -6); x.bezierCurveTo(110, -10, 112, 30, 96, 40); line(14);
  x.save(); x.translate(-96, 14); oval(0, 0, 36, 22, .1); oval(-30, 10, 16, 12, .1, 4); sleepyEye(6, -2, 6, 3.5); dot(-36, 8, 3, BK); shape([[14, -18], [22, -40], [28, -16]], 4); x.restore();
  for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(-70 + k * 10, -30 + k * 6, 10, Math.PI, TAU); line(8); }
  x.restore();
  zzz(t, 40, -40); zzz(t + 30, 220, 60, 2);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -30 + TDY); f(t); };
L.scene({
  seed: 4444,
  figs: [[up(horse), .66, 'sway'], [up(carousel), .76, 'sway'], [up(t => ferris(t)), .74, 'sway'], [up(teacup), .78, 'sway'], [up(popcorn), .74, 'sway'],
         [up(cottonCandy), .74, 'sway'], [up(booth), .7, 'sway'], [up(helter), .7, 'sway'], [up(swingRide), .74, 'sway'], [up(pinwheel), .72, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
