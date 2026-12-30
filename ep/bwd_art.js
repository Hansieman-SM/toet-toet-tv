// Daily B&W sensory #57 (THEMES #56): Art Studio Friends – friendly art things, white on black: an easel whose canvas slowly gets a
// smiling sun painted on it ray by ray (a little brush moves along), a paint palette with a face and a mouse peeking through the thumb
// hole, a paint roller with a face that rolls a wide zig-zag stripe onto the paper, a crayon family (big, middle, small, striped
// wrappers) bobbing in a row, three paint jars where a slow drop falls and makes ripple rings, a clay snail with a coil shell gliding
// along, a paper garland of little hand-in-hand bunnies swinging gently, a bear cub pressing a paint paw that leaves paw prints, a
// pencil with a face drawing a curly line that becomes a flower, and a smiling striped rainbow between two sleepy clouds.
// Background: twinkling stars + a few soft paint splats in the corners.
// Outro: the easel asleep under a crescent moon with the palette leaning against it. All figures are new drawings.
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
const path = (d, lw = 5, col = WH) => { x.beginPath(); d(); x.closePath(); fill(col); outline(lw, col === WH ? BK : WH); };
const box = (a, b, w, h, r = 6, lw = 5) => { C.rr(a, b, w, h, r); fill(); outline(lw); };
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
// partial polyline (k 0..1 of the points)
function partial(pts, k, lw, col = WH) {
  const n = Math.floor(k * (pts.length - 1)); if (n < 1) return;
  x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= n; i++) x.lineTo(pts[i][0], pts[i][1]); line(lw, col);
}

// 1. easel: a smiling sun gets painted on the canvas, ray by ray
function easel(t, sleepy = false) {
  const u = cyc(t, 20), paint = sleepy ? 1 : sm(seg(u, .08, .7)) * (1 - sm(seg(u, .88, 1)));
  ground(150, 150);
  [[-90, 150, -40, -150], [90, 150, 40, -150], [0, 150, 0, -110]].forEach(([a, b, c2, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); line(14); x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); line(5, BK); });
  box(-104, 50, 208, 16, 6, 5);
  box(-96, -150, 192, 196, 8, 6);
  // the painting: sun circle + 8 rays + face
  const cx = 0, cy = -52;
  if (paint > 0) {
    const ck = seg(paint, 0, .35); x.beginPath(); x.arc(cx, cy, 34, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(ck, .9995)); line(7, BK);
    for (let r = 0; r < 8; r++) { const rk = seg(paint, .35 + r * .06, .41 + r * .06); if (rk <= 0) continue; const a = r / 8 * TAU - Math.PI / 2;
      x.beginPath(); x.moveTo(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44); x.lineTo(cx + Math.cos(a) * (44 + 26 * rk), cy + Math.sin(a) * (44 + 26 * rk)); line(6, BK); }
    if (paint > .88) { x.save(); x.globalAlpha *= seg(paint, .88, 1); eye(cx - 12, cy - 6, 5, t, .3); eye(cx + 12, cy - 6, 5, t, .5); smile(cx, cy + 6, 10, 4); x.restore(); }
  }
  // the little brush following the paint
  if (!sleepy && paint > 0 && paint < 1) {
    let bx, by; if (paint < .35) { const a = -Math.PI / 2 + TAU * seg(paint, 0, .35); bx = cx + Math.cos(a) * 34; by = cy + Math.sin(a) * 34; }
    else { const r = Math.min(7, Math.floor((paint - .35) / .06)), a = r / 8 * TAU - Math.PI / 2; bx = cx + Math.cos(a) * 64; by = cy + Math.sin(a) * 64; }
    x.save(); x.translate(bx, by); x.rotate(-.6); x.beginPath(); x.moveTo(0, -4); x.lineTo(0, -70); line(10); x.beginPath(); x.moveTo(0, -4); x.lineTo(0, -70); line(4, BK);
    x.beginPath(); x.moveTo(-7, -6); x.quadraticCurveTo(0, 14, 7, -6); x.closePath(); fill(); outline(3); x.restore();
  }
  // the easel's own face on the shelf
  if (sleepy) { sleepyEye(-22, 86, 6, 4, WH); sleepyEye(22, 86, 6, 4, WH); } else { x.save(); x.translate(0, 0); dot(-22, 86, 6); dot(22, 86, 6); dot(-24, 84, 2, BK); dot(20, 84, 2, BK); x.restore(); }
  x.beginPath(); x.arc(0, 94, 9, .3, Math.PI - .3); line(4);
}
// 2. paint palette with a face; a mouse peeks through the thumb hole
function palette(t) {
  const u = cyc(t, 20), pk = sm(seg(u, .2, .35)) - sm(seg(u, .7, .85));
  ground(170, 140);
  x.save(); x.rotate(-.08);
  x.beginPath(); x.moveTo(-150, 10); x.bezierCurveTo(-160, -110, 120, -140, 160, -30); x.bezierCurveTo(180, 30, 110, 40, 90, 30); x.bezierCurveTo(60, 20, 50, 70, 70, 90); x.bezierCurveTo(90, 120, -140, 140, -150, 10); x.closePath(); fill(); outline(6);
  // thumb hole + mouse
  x.save(); x.beginPath(); x.ellipse(-84, 50, 28, 22, 0, 0, TAU); fill(BK); x.clip();
  x.translate(-84, 76 - 40 * pk); [-1, 1].forEach(d => disc(d * 14, -28, 10, 3)); disc(0, -10, 20, 3); eye(-7, -14, 3.5, t, .2); eye(7, -14, 3.5, t, .4); dot(0, -6, 3, BK);
  x.restore(); x.beginPath(); x.ellipse(-84, 50, 28, 22, 0, 0, TAU); outline(5, WH);
  // paint blobs (patterns)
  [[-90, -50, 'dots'], [-30, -80, 'stripes'], [40, -80, 'solid'], [100, -50, 'ring']].forEach(([a, b, k], i) => {
    const wob = 1 + .06 * Math.sin(TAU * cyc(t + i * 3, 30)); x.save(); x.translate(a, b); x.scale(wob, 1 / wob);
    x.beginPath(); x.ellipse(0, 0, 24, 18, 0, 0, TAU); fill(BK); outline(4, BK);
    x.beginPath(); x.ellipse(0, 0, 24, 18, 0, 0, TAU); x.save(); x.clip();
    if (k === 'dots') for (let p = 0; p < 5; p++) dot(-12 + (p % 3) * 12, -6 + Math.floor(p / 3) * 12, 3.5);
    if (k === 'stripes') for (let p = -2; p <= 2; p++) { x.beginPath(); x.moveTo(p * 10, -20); x.lineTo(p * 10 + 8, 20); line(4); }
    if (k === 'ring') { x.beginPath(); x.ellipse(0, 0, 12, 8, 0, 0, TAU); line(4); }
    x.restore(); x.restore(); });
  face(10, 10, 1.3, t, .6);
  x.restore();
}
// 3. a paint roller with a face rolls back and forth and leaves a wide zig-zag stripe on the paper
function roller(t) {
  const u = cyc(t, 20), k = sm(seg(u, .05, .45)), back = sm(seg(u, .5, .9)), rx = -130 + 260 * k - 260 * back * 0, paintK = 1 - sm(seg(u, .9, 1));
  ground(190, 140);
  path(() => { x.moveTo(-180, 140); x.lineTo(-170, 60); x.lineTo(180, 60); x.lineTo(170, 140); }, 4);
  // the painted band with a zig-zag pattern, as far as the roller has gone
  const end = -130 + 260 * Math.max(k, 0);
  if (end > -128) { x.save(); x.globalAlpha *= paintK; x.beginPath(); x.rect(-150, 72, end + 150 + 40, 56); x.clip();
    x.fillStyle = BK; x.fillRect(-150, 72, 340, 56); x.beginPath(); for (let q = -150; q <= 190; q += 18) x.lineTo(q, (Math.round((q + 150) / 18) % 2) ? 84 : 116); line(7); x.restore(); }
  const px = back > 0 ? 130 - 260 * back : rx, rot = (px + 130) / 40;
  x.save(); x.translate(px, 0);
  // handle
  x.beginPath(); x.moveTo(0, 60); x.lineTo(0, 10); x.lineTo(40, -20); x.lineTo(40, -110); line(16); x.beginPath(); x.moveTo(0, 60); x.lineTo(0, 10); x.lineTo(40, -20); x.lineTo(40, -110); line(6, BK);
  box(26, -140, 28, 46, 12, 5);
  disc(40, -48, 34, 5); face(40, -52, .9, t, 1.1);
  // roller with turning stripes + face on its end cap
  box(-60, 52, 120, 48, 22, 5);
  x.save(); C.rr(-60, 52, 120, 48, 22); x.clip(); for (let s = -4; s < 6; s++) { const q = ((s * 30 + rot * 30) % 300 + 300) % 300 - 120; x.beginPath(); x.moveTo(q, 50); x.lineTo(q + 20, 102); line(6, BK); } x.restore();
  C.rr(-60, 52, 120, 48, 22); outline(5);
  x.restore();
}
// 4. a crayon family: big, middle, small, bobbing in a row
function crayon(h, w, pat, t, ph) {
  const b = Math.abs(Math.sin(TAU * cyc(t + ph, 30))) * 10;
  x.save(); x.translate(0, -b);
  x.beginPath(); x.moveTo(-w / 2, 0); x.lineTo(-w / 2, -h); x.lineTo(0, -h - w * .9); x.lineTo(w / 2, -h); x.lineTo(w / 2, 0); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-w * .2, -h - w * .7); x.lineTo(0, -h - w * .9); x.lineTo(w * .2, -h - w * .7); x.closePath(); fill(BK);
  // wrapper
  x.save(); C.rr(-w / 2, -h * .62, w, h * .5, 2); x.clip();
  if (pat === 'stripes') for (let s = -6; s < 6; s++) { x.beginPath(); x.moveTo(-w, -h * .62 + s * 14); x.lineTo(w, -h * .62 + s * 14 + 24); line(5, BK); }
  if (pat === 'dots') for (let s = 0; s < 8; s++) dot(-w / 4 + (s % 2) * w / 2, -h * .58 + s * 10, 4, BK);
  if (pat === 'zig') { x.beginPath(); for (let s = 0; s < 8; s++) x.lineTo(-w / 2 + s * w / 7, -h * .4 + (s % 2 ? -12 : 12)); line(5, BK); }
  x.restore(); C.rr(-w / 2, -h * .62, w, h * .5, 2); outline(4);
  face(0, -h * .82, w / 70, t, ph);
  x.restore();
}
function crayons(t) {
  ground(170, 120);
  x.save(); x.translate(-100, 118); crayon(200, 60, 'stripes', t, 0); x.restore();
  x.save(); x.translate(10, 118); crayon(150, 52, 'dots', t, 2); x.restore();
  x.save(); x.translate(100, 118); crayon(100, 44, 'zig', t, 4); x.restore();
}
// 5. three paint jars: a slow drop falls from a brush and makes ripple rings
function jars(t) {
  const u = cyc(t, 20), fall = seg(u, .25, .45), ring = seg(u, .45, .85);
  ground(180, 140);
  [[-110, 'dots'], [0, 'stripes'], [110, 'waves']].forEach(([a, p], i) => {
    x.save(); x.translate(a, 0);
    box(-42, 30, 84, 108, 12, 5); box(-48, 14, 96, 20, 8, 5);
    x.save(); C.rr(-42, 60, 84, 78, 12); x.clip();
    if (p === 'dots') for (let s = 0; s < 9; s++) dot(-24 + (s % 3) * 24, 76 + Math.floor(s / 3) * 22, 6, BK);
    if (p === 'stripes') for (let s = 0; s < 5; s++) { x.beginPath(); x.moveTo(-50, 70 + s * 16); x.lineTo(50, 70 + s * 16); line(6, BK); }
    if (p === 'waves') for (let s = 0; s < 3; s++) { x.beginPath(); for (let q = -46; q <= 46; q += 4) x.lineTo(q, 80 + s * 22 + Math.sin(q * .2 + TAU * cyc(t, 30)) * 5); line(5, BK); }
    x.restore(); C.rr(-42, 30, 84, 108, 12); outline(5);
    face(0, 44, .8, t, i * .7);
    x.restore();
  });
  // a brush above the middle jar + falling drop
  x.save(); x.translate(10, -96); x.rotate(.2); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -60); line(14); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -60); line(6, BK);
  x.beginPath(); x.moveTo(-9, 0); x.quadraticCurveTo(0, 26, 9, 0); x.closePath(); fill(); outline(3); x.restore();
  if (fall > 0 && fall < 1) { const dy = -70 + fall * fall * 86; x.beginPath(); x.moveTo(6, dy - 16); x.quadraticCurveTo(16, dy, 6, dy + 8); x.quadraticCurveTo(-4, dy, 6, dy - 16); fill(); }
  if (ring > 0) for (let r = 0; r < 3; r++) { const kk = ring - r * .18; if (kk <= 0) continue; x.save(); x.globalAlpha *= 1 - kk; x.beginPath(); x.ellipse(0, 22, 10 + kk * 70, 3 + kk * 14, 0, 0, TAU); line(4); x.restore(); }
}
// 6. a clay snail with a coil shell glides along
function snail(t) {
  const u = cyc(t, 20), sx = -40 + Math.sin(TAU * u) * 30, st = Math.sin(TAU * cyc(t, 60)) * .2;
  ground(180, 100);
  x.save(); x.translate(sx, 0);
  x.beginPath(); x.moveTo(-130, 96); x.quadraticCurveTo(-130, 70, -90, 70); x.lineTo(120, 70); x.quadraticCurveTo(150, 70, 150, 40); x.quadraticCurveTo(150, 0, 120, 0); x.quadraticCurveTo(100, 0, 100, 40); x.lineTo(100, 60); x.lineTo(-60, 60); x.quadraticCurveTo(-130, 70, -130, 96); x.closePath(); fill(); outline(5);
  // eye stalks
  [[110, -50], [138, -44]].forEach(([a, b], i) => { x.beginPath(); x.moveTo(a + 6, 6); x.quadraticCurveTo(a + st * 30, b + 20, a + st * 40, b); line(6); disc(a + st * 40, b, 12, 3); eye(a + st * 40 + 2, b, 5, t, .3 + i * .2); });
  smile(132, 34, 9, 4); cheek(118, 36, 5);
  // coil shell made of a rolled clay snake
  x.save(); x.translate(0, -10); disc(0, 0, 76, 6);
  x.beginPath(); for (let i = 0; i <= 200; i++) { const a = i / 200 * TAU * 3.2, r = 8 + i / 200 * 62; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } line(7, BK);
  x.restore();
  x.restore();
}
// 7. a paper garland of little hand-in-hand bunnies, swinging gently
function bunny(t, ph) {
  x.beginPath(); x.moveTo(-26, 60); x.lineTo(-18, 10); x.lineTo(-30, 4); x.lineTo(-18, -2); x.quadraticCurveTo(-24, -30, -10, -40); x.lineTo(-14, -92); x.quadraticCurveTo(-6, -102, 0, -92); x.lineTo(0, -46);
  x.lineTo(0, -92); x.quadraticCurveTo(6, -102, 14, -92); x.lineTo(10, -40); x.quadraticCurveTo(24, -30, 18, -2); x.lineTo(30, 4); x.lineTo(18, 10); x.lineTo(26, 60); x.closePath(); fill(); outline(4);
  eye(-7, -22, 4, t, ph); eye(7, -22, 4, t, ph + .2); smile(0, -14, 5, 3); cheek(-13, -12, 3.5); cheek(13, -12, 3.5);
}
function garland(t) {
  const sw = Math.sin(TAU * cyc(t, 30));
  x.beginPath(); x.moveTo(-180, -110); x.quadraticCurveTo(0, -60, 180, -110); line(4);
  for (let i = 0; i < 5; i++) { const q = (i + .5) / 5, px = -180 + 360 * q, py = -110 + (1 - Math.pow(2 * q - 1, 2)) * 26;
    x.save(); x.translate(px, py + 70); x.rotate(sw * .08 * (i % 2 ? 1 : -1)); bunny(t, i * .6); x.restore(); }
  dot(-180, -110, 8); dot(180, -110, 8);
}
// 8. a bear cub presses a paint paw and leaves paw prints
function pawprint(px, py, s = 1, col = WH) { x.save(); x.translate(px, py); x.scale(s, s); x.beginPath(); x.ellipse(0, 6, 16, 13, 0, 0, TAU); fill(col);
  [[-16, -10], [-5, -17], [7, -17], [17, -9]].forEach(([a, b]) => { x.beginPath(); x.ellipse(a, b, 5.5, 7, 0, 0, TAU); fill(col); }); x.restore(); }
function bearpaw(t) {
  const u = cyc(t, 20), press = Math.sin(Math.PI * seg(u, .3, .45));
  ground(180, 140);
  // paper with prints
  path(() => { x.moveTo(-30, 140); x.lineTo(-16, 96); x.lineTo(178, 96); x.lineTo(170, 140); }, 4);
  [[40, 118, .1], [80, 112, .25], [124, 120, .4]].forEach(([a, b, k]) => { if (u > .42 + k * 0) { x.save(); x.globalAlpha *= seg(u, .43, .5) * (1 - seg(u, .9, 1)) * (k < .2 ? 1 : seg(u, .5 + k, .6 + k)); pawprint(a, b, .8, BK); x.restore(); } });
  // bear cub
  x.save(); x.translate(-90, 0);
  disc(0, 50, 70, 5); disc(-46, -50, 20, 4); disc(46, -50, 20, 4); dot(-46, -50, 9, BK); dot(46, -50, 9, BK);
  disc(0, -20, 58, 5); x.beginPath(); x.ellipse(0, 0, 24, 18, 0, 0, TAU); fill(); outline(4); dot(0, -8, 7, BK);
  eye(-22, -30, 7, t, .2); eye(22, -30, 7, t, .4); smile(0, 4, 9, 4); cheek(-36, -6, 6); cheek(36, -6, 6);
  // the painting arm
  x.save(); x.translate(50, 40); x.rotate(-.9 + press * .9); x.beginPath(); x.moveTo(0, 0); x.lineTo(90, 0); line(34); x.beginPath(); x.moveTo(0, 0); x.lineTo(90, 0); line(24, WH);
  x.beginPath(); x.moveTo(0, -17); x.lineTo(90, -17); x.moveTo(0, 17); x.lineTo(90, 17); line(5, BK); pawprint(104, 0, .9, BK); x.restore();
  x.restore();
}
// 9. a pencil with a face draws a curly line that becomes a flower
const STEM = Array.from({ length: 40 }, (_, i) => { const q = i / 39; return [-120 + q * 120 + Math.sin(q * TAU * 1.5) * 20, 130 - q * 150]; });
const PETAL = Array.from({ length: 90 }, (_, i) => { const a = i / 89 * TAU, r = 34 + 14 * Math.abs(Math.sin(a * 2.5)); return [Math.cos(a - Math.PI / 2) * r, -20 + Math.sin(a - Math.PI / 2) * r]; });
function pencil(t) {
  const u = cyc(t, 20), k1 = sm(seg(u, .05, .4)), k2 = sm(seg(u, .4, .75)), fade = 1 - sm(seg(u, .85, .98));
  x.save(); x.globalAlpha *= fade; partial(STEM, k1, 7); if (k2 > 0) partial(PETAL, k2, 7); if (k2 >= 1) { disc(0, -20, 16, 4); smile(0, -18, 7, 3); } x.restore();
  const [px, py] = k2 > 0 ? PETAL[Math.min(89, Math.floor(k2 * 89))] : STEM[Math.min(39, Math.floor(k1 * 39))];
  x.save(); x.translate(px, py); x.rotate(.45);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(-14, -34); x.lineTo(14, -34); x.closePath(); fill(); outline(4); x.beginPath(); x.moveTo(0, 0); x.lineTo(-5, -12); x.lineTo(5, -12); x.closePath(); fill(BK);
  box(-16, -180, 32, 148, 4, 5); for (let s = 0; s < 2; s++) { x.beginPath(); x.moveTo(-6 + s * 12, -176); x.lineTo(-6 + s * 12, -40); line(3, BK); }
  box(-16, -206, 32, 26, 8, 5); for (let s = 0; s < 3; s++) { x.beginPath(); x.moveTo(-16, -186 + s * 0); x.lineTo(16, -186); line(3, BK); }
  face(0, -120, .65, t, .9);
  x.restore();
}
// 10. a smiling striped rainbow between two sleepy clouds
function cloud(cx, cy, s, t, ph) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  x.beginPath(); [[-30, 0, 26], [0, -14, 32], [30, 0, 26]].forEach(([a, b, r]) => { x.moveTo(a + r, b); x.arc(a, b, r, 0, TAU); }); fill(); x.beginPath(); [[-30, 0, 26], [0, -14, 32], [30, 0, 26]].forEach(([a, b, r]) => { x.moveTo(a + r, b); x.arc(a, b, r, 0, TAU); }); outline(4);
  x.fillStyle = WH; x.fillRect(-52, 0, 104, 22); x.beginPath(); x.moveTo(-54, 22); x.lineTo(54, 22); line(4, BK);
  sleepyEye(-12, 0, 5, 3.5); sleepyEye(12, 0, 5, 3.5); smile(0, 8, 5, 3);
  x.restore();
}
function rainbow(t) {
  const br = 1 + .03 * Math.sin(TAU * cyc(t, 30));
  x.save(); x.scale(br, br);
  for (let b = 0; b < 5; b++) { const r = 170 - b * 22; x.beginPath(); x.arc(0, 90, r, Math.PI, 0); line(20, b % 2 ? BK : WH); }
  x.beginPath(); x.arc(0, 90, 181, Math.PI, 0); line(4); x.beginPath(); x.arc(0, 90, 71, Math.PI, 0); line(4);
  eye(-26, 10, 7, t, .3); eye(26, 10, 7, t, .5); x.beginPath(); x.arc(0, 26, 14, .3, Math.PI - .3); line(5); cheek(-44, 30, 6); cheek(44, 30, 6);
  x.restore();
  cloud(-160, 96, 1, t, 0); cloud(160, 96, 1, t, 1);
}

// background: twinkling stars + soft paint splats in the corners
const TDY = +(process.env.THUMBDY || 0);
function splat(cx, cy, r) { x.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU, rr = r * (i % 2 ? .62 : 1); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); line(3); }
function bg(t) {
  [[70, 140], [150, 230], [56, 340], [900, 140], [820, 220], [910, 340], [250, 110], [710, 110]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 6 + k * 5); x.restore(); });
  if (TDY) return;
  x.save(); x.globalAlpha *= .45; [[46, 46, 20], [96, 30, 9], [914, 44, 18], [870, 70, 8], [60, 494, 14], [904, 488, 16]].forEach(([a, b, r], i) => { x.save(); x.translate(a, b); x.rotate(per(t + i * 11, 8) * .2); splat(0, 0, r); x.restore(); }); x.restore();
}
// outro: the easel asleep under the moon, the palette leaning against it
function sleepyEnd(t) {
  crescent(200, -170, 36); fill(); sleepyEye(182, -170, 5, 3);
  [[-260, -150], [-190, -196], [300, -120], [360, -40]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  x.save(); x.scale(.85, .85); easel(t, true); x.restore();
  x.save(); x.translate(150, 90); x.rotate(.5); x.scale(.4, .4); x.beginPath(); x.moveTo(-150, 10); x.bezierCurveTo(-160, -110, 120, -140, 160, -30); x.bezierCurveTo(180, 30, 110, 40, 90, 30); x.bezierCurveTo(60, 20, 50, 70, 70, 90); x.bezierCurveTo(90, 120, -140, 140, -150, 10); x.closePath(); fill(); outline(8);
  sleepyEye(-14, 10, 12, 7); sleepyEye(34, 10, 12, 7); x.restore();
  zzz(t, 90, -140, 2);
}
const up = f => t => { x.translate(0, -6 + TDY); f(t); };
L.scene({
  seed: 5757,
  figs: [[up(t => { x.translate(0, -10); easel(t); }), .8, 'sway'], [up(t => { x.translate(0, 10); palette(t); }), .82, 'sway'], [up(t => { x.translate(0, -10); roller(t); }), .8, 'sway'],
         [up(t => { x.translate(0, -30); crayons(t); }), .8, 'sway'], [up(t => { x.translate(0, 0); jars(t); }), .8, 'sway'], [up(t => { x.translate(0, 10); snail(t); }), .85, 'sway'],
         [up(t => { x.translate(0, 0); garland(t); }), .85, 'sway'], [up(t => { x.translate(0, 0); bearpaw(t); }), .8, 'sway'], [up(t => { x.translate(0, 30); pencil(t); }), .66, 'sway'],
         [up(rainbow), .8, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.45,
});
