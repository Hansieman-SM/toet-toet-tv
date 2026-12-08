// Daily B&W sensory #34 (THEMES #35): Sea Shells and Beach – white beach figures with happy faces on black:
// a scallop shell that slowly opens and closes so a smiling pearl peeks out, a spiral sea shell rocking with ripple rings, a sand castle
// with three towers, a door with a face and a little flag waving in the wind, a striped bucket with a spade digging and tipping out
// sand, a seagull gliding in a soft arc while flapping its wings, a striped beach ball bouncing with squash, a sun hat with a ribbon
// fluttering in the breeze, a smiling curling wave with foam bubbles, a striped beach umbrella swaying with a sun peeking from behind,
// and a little sailboat bobbing over the waves.
// Background: twinkling sparkles at the sides, gently rolling wave lines and sand dots along the bottom.
// Outro: the sand castle and the spiral shell asleep side by side under a crescent moon, z z z.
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
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(24 + i * 7); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 24, py - k * 70); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
// wavy white line (little sea) from x0 to x1 at y, phase k
function waves(x0, x1, y, amp, k, lw = 5, col = WH) { x.beginPath(); for (let px = x0; px <= x1; px += 6) x.lineTo(px, y + Math.sin(px * .045 + k * TAU) * amp); line(lw, col); }

// 1. scallop shell slowly opening and closing, a smiling pearl peeks out
function scallop(t) {
  const open = Math.max(0, per(t, 20)) ** 1.5;        // 0 closed .. 1 open
  const fan = (flipY, ang) => { x.save(); x.translate(0, 40); x.rotate(ang); x.scale(1, flipY);
    x.beginPath(); x.moveTo(0, 0); for (let k = 0; k <= 9; k++) { const a = Math.PI + k * Math.PI / 9; x.quadraticCurveTo(Math.cos(a - .17) * 168, Math.sin(a - .17) * 150 - 6, Math.cos(a) * 150, Math.sin(a) * 136); } x.closePath(); fill(); outline(5);
    for (let k = 1; k < 9; k++) { const a = Math.PI + k * Math.PI / 9; x.beginPath(); x.moveTo(Math.cos(a) * 30, Math.sin(a) * 26); x.lineTo(Math.cos(a) * 140, Math.sin(a) * 126); line(4, BK); }
    box(-30, -10, 60, 20, 8, 4); x.restore(); };
  // bottom half (fixed, upside-down fan), pearl, then top half lifting
  x.save(); x.translate(0, 40); x.beginPath(); x.ellipse(0, 0, 150, 40, 0, 0, Math.PI); fill(); outline(5); x.restore();
  if (open > .05) { disc(0, 22 - open * 26, 38, 5); face(0, 20 - open * 26, .9, t, .4); dot(-14, 4 - open * 26, 6, WH); }
  fan(1, -open * .55);
  if (open < .3) { x.save(); x.globalAlpha *= clamp01(1 - open / .3); ell(0, -38, 50, 34, WH); face(0, -40, 1.4, t, .4); x.restore(); }
}
// 2. spiral sea shell (upright whelk) rocking, ripple rings
function spiralShell(t) {
  const rk = per(t, 20) * .1;
  for (let i = 0; i < 2; i++) { const k = cyc(t + i * 60, 30); x.save(); x.globalAlpha *= (1 - k) * .7; x.beginPath(); x.ellipse(0, 132, 100 + k * 90, 16 + k * 14, 0, 0, TAU); line(4); x.restore(); }
  x.save(); x.translate(0, 126); x.rotate(rk); x.translate(0, -126);
  const body = () => { x.beginPath(); x.moveTo(0, -180); x.bezierCurveTo(30, -150, 120, -40, 116, 40); x.bezierCurveTo(112, 110, 60, 126, 0, 126); x.bezierCurveTo(-60, 126, -112, 110, -116, 40); x.bezierCurveTo(-120, -40, -30, -150, 0, -180); x.closePath(); };
  body(); fill(); outline(5);
  // whorl lines (sutures), getting wider towards the bottom
  x.save(); body(); x.clip();
  [[-138, 26], [-104, 50], [-62, 78], [-14, 104]].forEach(([yy, w]) => { x.beginPath(); x.moveTo(-w - 30, yy - 10); x.quadraticCurveTo(0, yy + 22, w + 30, yy - 22); line(4.5, BK); });
  for (let k = 0; k < 7; k++) dot(-70 + k * 22, -40 + Math.abs(k - 3) * 4, 3.5, BK);
  x.restore();
  // opening with a flared lip at the lower right
  x.beginPath(); x.ellipse(56, 66, 34, 50, -.25, 0, TAU); fill(BK); x.beginPath(); x.ellipse(56, 66, 34, 50, -.25, 0, TAU); line(6, WH); x.beginPath(); x.ellipse(56, 66, 40, 56, -.25, 0, TAU); line(3, BK);
  face(-34, 40, 1.15, t, 1.1);
  x.restore();
}
function clamp01(v) { return Math.max(0, Math.min(1, v)); }
function lerpN(a, b, k) { return a + (b - a) * k; }
// 3. sand castle with three towers, a door with a face and a waving flag
function sandCastle(t) {
  const fw = per(t, 40);
  x.translate(0, 44);   // keep the flag well inside the frame
  // flag on the middle tower
  x.beginPath(); x.moveTo(0, -150); x.lineTo(0, -214); line(6);
  x.beginPath(); x.moveTo(0, -212); for (let k = 0; k <= 8; k++) x.lineTo(k * 9, -212 + Math.sin(k * .8 + fw * 3) * 5 + k * 1.5); for (let k = 8; k >= 0; k--) x.lineTo(k * 9, -186 + Math.sin(k * .8 + fw * 3) * 5); x.closePath(); fill(); outline(4);
  // towers
  [[-110, -70, 60, 160], [110, -70, 60, 160], [0, -150, 76, 240]].forEach(([cx, top, w, h]) => {
    box(cx - w / 2, top, w, h, 6, 5);
    for (let k = 0; k < 3; k++) { x.beginPath(); x.rect(cx - w / 2 + 4 + k * (w - 8) / 3 + (w - 8) / 9, top - 18, (w - 8) / 6, 20); fill(); outline(4); }
    dot(cx, top + 30, 8, BK);
  });
  // wall + door
  box(-150, -10, 300, 100, 6, 5);
  for (let k = 0; k < 6; k++) { x.beginPath(); x.rect(-146 + k * 50, -28, 26, 20); fill(); outline(4); }
  x.beginPath(); x.moveTo(-40, 90); x.lineTo(-40, 30); x.arc(0, 30, 40, Math.PI, 0); x.lineTo(40, 90); x.closePath(); fill(BK);
  face(0, 48, 1.0, t, 2.2); x.save(); x.beginPath(); x.moveTo(-40, 90); x.lineTo(-40, 30); x.arc(0, 30, 40, Math.PI, 0); x.lineTo(40, 90); x.closePath(); x.restore();
  eye(-14, 44, 6, t, 2.2); eye(14, 44, 6, t, 2.45); x.beginPath(); x.arc(0, 56, 9, .3, Math.PI - .3); line(4, WH);
  // shell decorations
  [[-110, 30], [110, 30], [-80, 64], [80, 64]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 10, Math.PI, 0); x.closePath(); fill(BK); });
  x.beginPath(); x.moveTo(-170, 92); x.quadraticCurveTo(0, 104, 170, 92); line(5);
}
// 4. striped bucket, a spade digging and tipping out sand
function bucketSpade(t) {
  const k = cyc(t, 20), dig = Math.sin(k * TAU);
  // bucket
  x.save(); x.translate(-40, 0);
  x.beginPath(); x.moveTo(-100, -70); x.lineTo(100, -70); x.lineTo(80, 110); x.lineTo(-80, 110); x.closePath(); fill(); outline(5);
  x.save(); x.clip(); x.fillStyle = BK; x.fillRect(-110, -36, 220, 16); x.fillRect(-110, 70, 220, 14); x.restore();
  x.beginPath(); x.moveTo(-100, -70); x.lineTo(100, -70); x.lineTo(80, 110); x.lineTo(-80, 110); x.closePath(); outline(5);
  oval(0, -70, 100, 18, 0, 5); ell(0, -70, 88, 11, BK);
  // sand mound inside
  x.beginPath(); x.ellipse(0, -74, 70, 18, 0, Math.PI, 0); fill(); for (let i = 0; i < 6; i++) dot(-40 + i * 16, -80 + (i % 2) * 6, 2.5, BK);
  x.beginPath(); x.arc(0, -40, 120, Math.PI * 1.15, Math.PI * 1.85); line(9, BK); x.beginPath(); x.arc(0, -40, 120, Math.PI * 1.15, Math.PI * 1.85); line(4);
  face(0, 20, 1.4, t, .8);
  x.restore();
  // spade
  x.save(); x.translate(120, 40); x.rotate(-.3 + dig * .35);
  x.beginPath(); x.moveTo(0, 60); x.lineTo(0, -120); line(18, BK); x.beginPath(); x.moveTo(0, 60); x.lineTo(0, -120); line(10);
  box(-22, -146, 44, 24, 10, 5);
  x.beginPath(); x.moveTo(-34, 54); x.lineTo(34, 54); x.lineTo(30, 110); x.quadraticCurveTo(0, 140, -30, 110); x.closePath(); fill(); outline(5);
  x.restore();
  // sand grains tipping out at the top of the dig
  if (dig < -.3) for (let j = 0; j < 7; j++) { const fk = ((k * 6) + j / 7) % 1; x.save(); x.globalAlpha *= (1 - fk) * .9; dot(140 + j * 6 - fk * 40, 130 + fk * 50, 3); x.restore(); }
}
// 5. seagull gliding (side view, beak to the right), flapping its wings
function seagull(t) {
  const fl = per(t, 60);
  x.scale(-1, 1);   // bwlong 'fly' expects figures facing left
  const wing = (dx, s, far) => { x.save(); x.translate(dx, 0); x.scale(1, s);
    x.beginPath(); x.moveTo(-50, 0); x.quadraticCurveTo(-60, -90, -150, -120); x.quadraticCurveTo(-60, -110, 10, -40); x.quadraticCurveTo(30, -10, 20, 0); x.closePath(); fill(far ? BK : WH); if (far) { line(5, WH); } else outline(5);
    if (!far) { x.beginPath(); x.moveTo(-150, -120); x.quadraticCurveTo(-120, -110, -100, -100); line(9, BK); }
    x.restore(); };
  wing(-10, .7 + fl * .5, true);                // far wing (outline only)
  // tail
  x.beginPath(); x.moveTo(-110, 20); x.lineTo(-170, 0); x.lineTo(-160, 46); x.closePath(); fill(); outline(5);
  oval(-10, 30, 116, 44, 0, 5);
  disc(100, -6, 44, 5);
  x.beginPath(); x.moveTo(136, -10); x.lineTo(184, 2); x.lineTo(136, 14); x.closePath(); fill(); outline(4); x.beginPath(); x.moveTo(140, 2); x.lineTo(178, 2); line(3, BK);
  eye(106, -16, 7, t, 1.7); cheek(118, 8, 6);
  x.beginPath(); x.arc(100, 4, 12, .5, 1.6); line(3.5, BK);
  wing(10, .8 + fl * .55, false);               // near wing
  // little feet tucked under
  [[-20, 74], [10, 74]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b - 6); x.lineTo(a - 10, b + 8); line(5); });
}
// 6. striped beach ball bouncing with squash
function beachBall(t) {
  const k = cyc(t, 30), h = Math.abs(Math.sin(k * Math.PI)) * 80, sq = h < 10 ? 1 - (10 - h) / 60 : 1, rot = t * TAU * 6 / P;
  const sh = 1 - h / 200; x.save(); x.globalAlpha *= .5; ell(0, 118, 90 * sh, 12 * sh, WH); x.restore();
  x.save(); x.translate(0, 6 - h); x.scale(1 / sq ** .5, sq);
  disc(0, 0, 110, 5);
  x.save(); x.beginPath(); x.arc(0, 0, 107, 0, TAU); x.clip(); x.rotate(rot * .3);
  for (let s = 0; s < 6; s += 2) { x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 120, s * Math.PI / 3, (s + 1) * Math.PI / 3); x.closePath(); fill(BK); }
  x.restore();
  for (let s = 0; s < 6; s++) { x.save(); x.rotate(rot * .3 + s * Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(110, 0); line(4); x.restore(); }
  x.beginPath(); x.arc(0, 0, 110, 0, TAU); line(6, WH);
  disc(0, 0, 44, 5); face(0, 2, 1.0, t, 1.9);
  x.restore();
}
// 7. sun hat with a bow and fluttering ribbon tails
function sunHat(t) {
  const fl = per(t, 40), tilt = per(t, 12) * .05;
  x.save(); x.rotate(-.08 + tilt);
  // wavy brim
  x.beginPath(); for (let k = 0; k <= 48; k++) { const a = k / 48 * TAU, r = 1 + .015 * Math.sin(a * 10); x.lineTo(Math.cos(a) * 196 * r, 34 + Math.sin(a) * 56 * r); } x.closePath(); fill(); outline(5);
  x.beginPath(); x.ellipse(0, 34, 160, 42, 0, 0, TAU); line(3, BK);
  // tall round crown
  const crown = () => { x.beginPath(); x.moveTo(-96, 30); x.bezierCurveTo(-110, -150, 110, -150, 96, 30); x.quadraticCurveTo(0, 52, -96, 30); };
  crown(); fill(); outline(5);
  // black band with white dots
  x.save(); crown(); x.clip(); x.beginPath(); x.moveTo(-110, -6); x.quadraticCurveTo(0, 14, 110, -6); x.lineTo(110, 26); x.quadraticCurveTo(0, 48, -110, 26); x.closePath(); fill(BK); x.restore();
  for (let k = -3; k <= 3; k++) dot(k * 24, 16 - Math.abs(k) * 1.2, 4, WH);
  // ribbon tails flutter out to the right, over the brim
  [0, 1].forEach(i => { x.beginPath(); x.moveTo(96, 6); for (let k = 1; k <= 8; k++) x.lineTo(96 + k * 15, 6 + k * (4 + i * 6) + Math.sin(k * .9 + fl * 4 + i) * 7); for (let k = 8; k >= 1; k--) x.lineTo(96 + k * 15, 22 + k * (4 + i * 6) + Math.sin(k * .9 + fl * 4 + i) * 7); x.closePath(); fill(); outline(4); });
  // bow
  [-1, 1].forEach(d => { x.save(); x.translate(92, 10); x.rotate(d * .5); oval(d * 26, 0, 26, 15, 0, 4); x.restore(); }); disc(92, 10, 10, 4);
  face(0, -56, 1.35, t, 2.6);
  x.restore();
}
// 8. smiling curling wave with foam bubbles
function wave(t) {
  const k = per(t, 20) * .06;
  x.save(); x.rotate(k);
  x.beginPath(); x.moveTo(-180, 100); x.quadraticCurveTo(-170, -10, -60, -90); x.bezierCurveTo(20, -150, 150, -130, 160, -40);
  x.bezierCurveTo(166, 10, 100, 20, 80, -20); x.bezierCurveTo(70, -50, 110, -70, 120, -40); x.bezierCurveTo(110, 40, 180, 60, 190, 100); x.closePath(); fill(); outline(5);
  // inner curl lines
  x.beginPath(); x.moveTo(-130, 80); x.quadraticCurveTo(-110, -20, -30, -70); line(4, BK);
  x.beginPath(); x.moveTo(-80, 90); x.quadraticCurveTo(-60, 10, 10, -40); line(4, BK);
  face(-30, 40, 1.3, t, 3.3);
  x.restore();
  for (let i = 0; i < 6; i++) { const fk = cyc(t + i * 10, 24); x.save(); x.globalAlpha *= Math.sin(Math.PI * fk); x.beginPath(); x.arc(110 + Math.sin(fk * 5 + i) * 30 + i * 6, -60 - fk * 90, 6 + (i % 3) * 3, 0, TAU); line(4); x.restore(); }
  waves(-200, 220, 112, 8, cyc(t, 24), 5);
}
// 9. striped beach umbrella swaying, a sun peeking from behind
function umbrella(t) {
  const sw = per(t, 16) * .07, peek = Math.max(0, per(t, 12));
  // sun behind (peeks up)
  x.save(); x.translate(130, -60 - peek * 40);
  for (let k = 0; k < 10; k++) { x.save(); x.rotate(k * TAU / 10 + t * TAU * 2 / P); x.beginPath(); x.moveTo(52, 0); x.lineTo(72, 0); line(6); x.restore(); }
  disc(0, 0, 44, 5); face(0, 2, .9, t, .6);
  x.restore();
  x.save(); x.translate(0, 150); x.rotate(sw); x.translate(0, -150);
  x.beginPath(); x.moveTo(0, -90); x.lineTo(0, 150); line(14, BK); x.beginPath(); x.moveTo(0, -90); x.lineTo(0, 150); line(7);
  // canopy with scallops
  x.beginPath(); x.moveTo(-170, -40); x.quadraticCurveTo(-150, -140, 0, -150); x.quadraticCurveTo(150, -140, 170, -40);
  for (let k = 0; k < 6; k++) { const a = 170 - k * 340 / 6; x.quadraticCurveTo(a - 28, -16, a - 340 / 6, -40); } x.closePath(); fill(); outline(5);
  x.save(); x.clip(); for (let k = 0; k < 6; k += 2) { const a = -170 + k * 340 / 6; x.beginPath(); x.moveTo(0, -150); x.lineTo(a, -30); x.lineTo(a + 340 / 6, -30); x.closePath(); fill(BK); } x.restore();
  x.beginPath(); x.moveTo(-170, -40); x.quadraticCurveTo(-150, -140, 0, -150); x.quadraticCurveTo(150, -140, 170, -40);
  for (let k = 0; k < 6; k++) { const a = 170 - k * 340 / 6; x.quadraticCurveTo(a - 28, -16, a - 340 / 6, -40); } x.closePath(); line(4, WH);
  disc(0, -152, 10, 4);
  disc(0, -78, 36, 5); face(0, -76, 1.0, t, 1.3);
  x.restore();
}
// 10. little sailboat bobbing over the waves
function sailboat(t) {
  const b = per(t, 30) * 10, rk = per(t, 20) * .08;
  x.save(); x.translate(0, b); x.rotate(rk);
  // sails
  x.beginPath(); x.moveTo(10, -170); x.lineTo(10, 0); x.lineTo(130, 0); x.closePath(); fill(); outline(5);
  x.save(); x.clip(); x.fillStyle = BK; x.fillRect(0, -70, 140, 16); x.fillRect(0, -30, 140, 12); x.restore(); x.beginPath(); x.moveTo(10, -170); x.lineTo(10, 0); x.lineTo(130, 0); x.closePath(); outline(5);
  x.beginPath(); x.moveTo(-6, -140); x.lineTo(-6, 0); x.lineTo(-100, 0); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(2, -180); x.lineTo(2, 10); line(8, BK); x.beginPath(); x.moveTo(2, -180); x.lineTo(2, 10); line(3);
  x.beginPath(); x.moveTo(4, -186); x.lineTo(40, -176); x.lineTo(4, -166); x.closePath(); fill(); outline(3);
  // hull
  x.beginPath(); x.moveTo(-160, 10); x.lineTo(160, 10); x.quadraticCurveTo(130, 90, 90, 90); x.lineTo(-90, 90); x.quadraticCurveTo(-130, 90, -160, 10); fill(); outline(5);
  [-80, 80].forEach(a => disc(a, 40, 13, 4)); face(0, 46, 1.2, t, 2.9);
  x.restore();
  waves(-210, 210, 104, 9, cyc(t, 30), 5); waves(-180, 180, 128, 6, cyc(t + 7, 30), 4);
}

function bg(t) {
  for (let i = 0; i < 16; i++) { const tw = .5 + .5 * per(t + i * 11, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (300 + hash(i + 71) * 160), sy = 30 + hash(i + 107) * 330;
    x.save(); x.globalAlpha *= .3 + .7 * tw; if (i % 3 === 0) sparkle(sx, sy, 5 + tw * 3); else dot(sx, sy, 2); x.restore(); }
  // little bubbles rising at the sides
  for (let i = 0; i < 6; i++) { const k = cyc(t + hash(i + 5) * P, 8 + (i % 3)), side = i % 2 ? 1 : -1;
    const bx = 480 + side * (340 + hash(i + 29) * 100) + Math.sin(k * TAU + i) * 10, by = 470 - k * 400;
    x.save(); x.globalAlpha *= Math.sin(Math.PI * k) * .6; x.beginPath(); x.arc(bx, by, 5 + (i % 3) * 2, 0, TAU); line(2.5); x.restore(); }
  // rolling sea lines + sand dots along the bottom
  waves(0, 960, 470, 6, cyc(t, 20), 3); waves(0, 960, 486, 5, cyc(t + 6, 24), 2.5);
  x.save(); x.globalAlpha *= .5; for (let i = 0; i < 46; i++) dot(hash(i + 300) * 960, 502 + hash(i + 340) * 30, 1.6 + hash(i) * 1.2); x.restore();
}

// outro: the sand castle and the spiral shell asleep side by side under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(240, -170); x.beginPath(); x.arc(0, 0, 46, .6, TAU - .6 + .001); x.arc(22, -10, 38, TAU - .9, .9, true); x.closePath(); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-230, -160], [-170, -100], [160, -60]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  const br = per(t, 20) * 2;
  // sleeping sand castle (left)
  x.save(); x.translate(-90, 70); x.scale(.62, .62 + br * .004);
  [[-110, -70, 60, 160], [110, -70, 60, 160], [0, -150, 76, 240]].forEach(([cx, top, w, h]) => { box(cx - w / 2, top, w, h, 6, 5);
    for (let k = 0; k < 3; k++) { x.beginPath(); x.rect(cx - w / 2 + 4 + k * (w - 8) / 3 + (w - 8) / 9, top - 18, (w - 8) / 6, 20); fill(); outline(4); } });
  box(-150, -10, 300, 100, 6, 5);
  x.beginPath(); x.moveTo(-40, 90); x.lineTo(-40, 30); x.arc(0, 30, 40, Math.PI, 0); x.lineTo(40, 90); x.closePath(); fill(BK);
  sleepyEye(-14, 46, 7, 4, WH); sleepyEye(14, 46, 7, 4, WH); x.beginPath(); x.arc(0, 58, 8, .3, Math.PI - .3); line(4, WH);
  x.restore();
  // sleeping spiral shell (right)
  x.save(); x.translate(140, 60); x.scale(.55, .55 + br * .004);
  x.beginPath(); x.moveTo(-130, 100); x.quadraticCurveTo(-150, -10, -40, -70); x.quadraticCurveTo(60, -140, 150, -150); x.quadraticCurveTo(110, -60, 120, 30); x.quadraticCurveTo(120, 110, -130, 100); fill(); outline(5);
  ell(-70, 70, 56, 30, BK, -.2);
  sleepyEye(6, 34, 9, 5); sleepyEye(38, 34, 9, 5); smile(22, 52, 8, 4);
  x.restore();
  x.beginPath(); x.moveTo(-260, 160); x.lineTo(260, 160); line(5);
  zzz(t, 200, -20);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -24 + TDY); f(t); };
L.scene({
  seed: 3535,
  figs: [[up(scallop), .86, 'sway'], [up(spiralShell), .86, 'sway'], [up(sandCastle), .72, 'sway'], [up(bucketSpade), .86, 'sway'], [up(seagull), .82, 'fly'],
         [up(beachBall), .86, 'sway'], [up(sunHat), .82, 'sway'], [up(wave), .84, 'sway'], [up(umbrella), .84, 'sway'], [up(sailboat), .74, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
