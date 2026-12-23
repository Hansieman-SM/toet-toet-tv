// Daily B&W sensory #50 (THEMES #50): Ice Skating Friends – a calm winter ice rink, white on black (gentle, never fast):
// a bear in a striped scarf gliding on one skate, a swan in a little tutu turning slowly, a pair of laced skates swishing back and
// forth with a sparkle trail, a bunny on a little sled sliding to and fro, a snow globe with a tiny house and swirling flakes, a mug of
// cocoa with marshmallows and steam curls, a bobble hat whose pompom bounces, two little mice skating hand in hand in a circle,
// a fox drawing a figure-eight on the ice, and a lamp post with a sleepy robin on top and snowflakes falling through the light.
// Background: slowly drifting snowflakes and a row of twinkling ice sparkles at the bottom.
// Outro: the bear and the bunny asleep on a snowy bench under a crescent moon.
// All figures are new drawings for this video. Periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { TAU, WH, BK, dot, ell, line, eye, smile, per } = L;
const P = L.P;

const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const wv = (t, n) => Math.sin(TAU * n * t / P);
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const path = (d, lw = 5) => { x.beginPath(); d(); x.closePath(); fill(); outline(lw); };
const box = (a, b, w, h, r = 6, lw = 5) => { C.rr(a, b, w, h, r); fill(); outline(lw); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const starP = (cx, cy, r, col = WH, rot = 0, q = .48) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rr = i % 2 ? r * q : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); fill(col); };
const flake = (cx, cy, r, rot = 0, col = WH, lw = 3) => { x.save(); x.translate(cx, cy); x.rotate(rot);
  for (let i = 0; i < 6; i++) { x.rotate(TAU / 6); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r); x.moveTo(0, -r * .55); x.lineTo(-r * .28, -r * .8); x.moveTo(0, -r * .55); x.lineTo(r * .28, -r * .8); line(lw, col); }
  x.restore(); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
// one skate boot (origin = blade middle), facing right
function skate(lw = 5, laces = true) {
  path(() => { x.moveTo(-34, -10); x.lineTo(-34, -78); x.quadraticCurveTo(-34, -86, -24, -86); x.lineTo(2, -86); x.lineTo(4, -44);
    x.quadraticCurveTo(40, -40, 44, -22); x.quadraticCurveTo(46, -10, 34, -10); }, lw);
  if (laces) for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(-8, -74 + k * 12); x.lineTo(4, -68 + k * 12); x.moveTo(4, -74 + k * 12); x.lineTo(-8, -68 + k * 12); line(3, BK); }
  // blade
  x.beginPath(); x.moveTo(-26, -10); x.lineTo(-26, -2); x.moveTo(28, -10); x.lineTo(28, -2); line(5);
  x.beginPath(); x.moveTo(-40, 0); x.lineTo(44, 0); x.quadraticCurveTo(54, 0, 52, -10); line(6);
}
const iceLine = (w, y = 0) => { x.beginPath(); x.moveTo(-w, y); x.lineTo(w, y); line(4); x.save(); x.setLineDash([10, 14]); x.beginPath(); x.moveTo(-w + 20, y + 12); x.lineTo(w - 20, y + 12); line(2.5); x.restore(); };

// 1. bear in a striped scarf gliding on one skate (sleepy = outro, sitting)
function bear(t, sleepy = false) {
  const g = sleepy ? 0 : wv(t, 10), lift = sleepy ? 0 : (.5 + .5 * wv(t, 20));
  if (!sleepy) iceLine(170, 130);
  x.save(); x.translate(g * 40, 0); x.rotate(sleepy ? 0 : g * .05);
  if (!sleepy) {
    // standing leg + skate
    box(-26, 30, 34, 70, 14);
    x.save(); x.translate(-8, 128); x.scale(.75, .75); skate(6); x.restore();
    // lifted leg behind
    x.save(); x.translate(18, 40); x.rotate(-.9 - lift * .35); box(-15, 0, 30, 62, 14); x.save(); x.translate(0, 84); x.scale(.6, .6); skate(7, false); x.restore(); x.restore();
  } else { [-1, 1].forEach(d => { oval(d * 34, 84, 30, 20); }); }
  // body
  oval(0, -6, 70, 76);
  oval(0, 6, 40, 46, 0, 4);
  // arms out for balance
  [-1, 1].forEach(d => { x.save(); x.translate(d * 58, -38); x.rotate(sleepy ? d * .3 : d * (-1.1 + .15 * wv(t, 30))); box(-14, 0, 28, 70, 14); x.restore(); });
  // head
  x.save(); x.translate(0, -104);
  [-1, 1].forEach(d => { disc(d * 40, -40, 18); dot(d * 40, -40, 8, BK); });
  oval(0, 0, 62, 56);
  oval(0, 18, 26, 20, 0, 4); dot(0, 8, 9, BK);
  x.beginPath(); x.arc(-5, 20, 6, .2, Math.PI - .4); x.arc(5, 20, 6, .4, Math.PI - .2); line(3.5, BK);
  if (sleepy) { sleepyEye(-24, -12, 9, 4.5); sleepyEye(24, -12, 9, 4.5); } else { eye(-24, -12, 8, t, .3); eye(24, -12, 8, t, .5); }
  cheek(-40, 14, 7); cheek(40, 14, 7);
  x.restore();
  // striped scarf with a fluttering end
  box(-50, -64, 100, 22, 11, 4);
  for (let k = 0; k < 5; k++) { C.rr(-40 + k * 20, -62, 10, 18, 2); fill(BK); }
  x.save(); x.translate(30, -50); x.rotate(sleepy ? .3 : 1.3 + .15 * wv(t, 40)); box(-11, 0, 22, 60, 6, 4);
  for (let k = 0; k < 3; k++) { C.rr(-9, 10 + k * 16, 18, 7, 2); fill(BK); } x.restore();
  x.restore();
}
// 2. swan in a little tutu turning slowly
function swan(t) {
  const sp = wv(t, 10), sc = .55 + .45 * Math.abs(Math.cos(cyc(t, 10) * Math.PI));
  iceLine(160, 130);
  // tutu (flat ellipse with scallops), seen turning
  x.save(); x.translate(0, 40);
  x.beginPath(); for (let k = 0; k <= 16; k++) { const a = k / 16 * TAU; x.lineTo(Math.cos(a) * 110 * sc + Math.cos(a) * (k % 2 ? 0 : 12), Math.sin(a) * 26 + (k % 2 ? 0 : 6)); } x.closePath(); fill(); outline(5);
  x.restore();
  // skate legs
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 16 * sc, 50); x.lineTo(d * 18 * sc, 112); line(7, WH); x.save(); x.translate(d * 18 * sc, 130); x.scale(.5 * (d < 0 ? -1 : 1) * Math.max(.5, sc), .5); skate(8, false); x.restore(); });
  // body
  x.save(); x.scale(sp >= 0 ? 1 : -1, 1);
  path(() => { x.moveTo(-90, 10); x.quadraticCurveTo(-110, -40, -60, -40); x.quadraticCurveTo(-20, -60, 50, -10); x.quadraticCurveTo(70, 30, 20, 44); x.quadraticCurveTo(-60, 50, -90, 10); });
  // wing
  path(() => { x.moveTo(-50, -20); x.quadraticCurveTo(-10, -50 - 10 * Math.abs(wv(t, 30)), 30, -12); x.quadraticCurveTo(-4, 20, -50, -20); }, 4);
  // neck + head
  x.beginPath(); x.moveTo(40, -16); x.bezierCurveTo(80, -60, 30, -110, 50, -140); line(26, BK); x.stroke(); line(18);
  oval(56, -150, 26, 22);
  path(() => { x.moveTo(78, -156); x.lineTo(108, -146); x.lineTo(78, -138); }, 4);
  eye(60, -156, 6, t, 1.2); cheek(66, -140, 5);
  // little bow on the head
  path(() => { x.moveTo(40, -170); x.lineTo(24, -182); x.lineTo(24, -160); }, 3); path(() => { x.moveTo(40, -170); x.lineTo(54, -186); x.lineTo(58, -166); }, 3); dot(40, -170, 5, BK);
  x.restore();
}
// 3. a pair of laced skates swishing back and forth, sparkle trail
function skates(t) {
  const q = cyc(t, 20), s = Math.sin(q * TAU), px = s * 90;
  iceLine(180, 110);
  // trail of little stars behind
  for (let k = 1; k <= 4; k++) { const sk = Math.sin((q - k * .02) * TAU) * 90; const a = 1 - k / 5; x.save(); x.globalAlpha *= a * Math.min(1, Math.abs(Math.cos(q * TAU)) * 2); starP(sk - Math.sign(Math.cos(q * TAU)) * 60, 92, 6 + (4 - k)); x.restore(); }
  const dir = Math.cos(q * TAU) >= 0 ? 1 : -1;
  [[-26, 0], [26, 20]].forEach(([a, b], i) => { x.save(); x.translate(px + a, 100 - b * .2 - Math.abs(wv(t + i * 3, 40)) * 6); x.scale(dir * 1.25, 1.25); skate(4); x.restore(); });
  // laces tied together in a bow above
  x.beginPath(); x.moveTo(px - 26 - 6 * dir, -10); x.quadraticCurveTo(px, -70, px + 26 - 6 * dir, -10); line(4);
  ell(px - 14, -62, 14, 8, WH, -.4); ell(px + 14, -62, 14, 8, WH, .4); dot(px, -60, 6);
}
// 4. bunny on a little sled sliding to and fro
function sled(t) {
  const s = wv(t, 10), px = s * 80, tilt = -Math.cos(cyc(t, 10) * TAU) * .05;
  x.beginPath(); x.moveTo(-200, 130); x.quadraticCurveTo(0, 104, 200, 130); line(4);
  x.save(); x.translate(px, 0); x.rotate(tilt);
  // runners
  x.beginPath(); x.moveTo(-100, 104); x.lineTo(80, 104); x.quadraticCurveTo(112, 104, 110, 78); line(7);
  [-70, -10, 50].forEach(a => { x.beginPath(); x.moveTo(a, 104); x.lineTo(a, 80); line(6); });
  // seat
  box(-110, 64, 200, 20, 8);
  for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(-86 + k * 50, 66); x.lineTo(-86 + k * 50, 82); line(3, BK); }
  // rope
  x.beginPath(); x.moveTo(88, 72); x.quadraticCurveTo(140, 60, 150, 20 + 6 * wv(t, 30)); line(3.5);
  // bunny sitting
  x.save(); x.translate(-20, 0);
  oval(0, 20, 50, 46); oval(-44, 40, 14, 12, 0, 4);
  oval(30, 56, 22, 12, 0, 4);
  x.save(); x.translate(10, -54);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 16, -36); x.rotate(d * .18 + .06 * wv(t, 30) * d); oval(0, -30, 14, 40, 0, 4); ell(0, -28, 6, 28, BK); x.restore(); });
  oval(0, 0, 44, 38);
  eye(-16, -4, 7, t, 2.2); eye(16, -4, 7, t, 2.4); dot(0, 10, 5, BK); smile(0, 14, 7, 3); cheek(-28, 10, 6); cheek(28, 10, 6);
  x.restore(); x.restore();
  x.restore();
}
// 5. snow globe with a tiny house, flakes swirl and settle
function globe(t) {
  const q = cyc(t, 12), sh = Math.max(0, 1 - q * 3) * Math.sin(q * 60);
  x.save(); x.rotate(sh * .08);
  // base
  path(() => { x.moveTo(-120, 92); x.lineTo(-100, 140); x.lineTo(100, 140); x.lineTo(120, 92); });
  x.beginPath(); x.moveTo(-108, 118); x.lineTo(108, 118); line(3.5, BK);
  for (let k = 0; k < 5; k++) starP(-64 + k * 32, 130, 5, BK);
  // glass
  x.beginPath(); x.arc(0, -20, 120, 0, TAU); fill(BK); x.lineWidth = 6; x.strokeStyle = WH; x.stroke();
  x.save(); x.beginPath(); x.arc(0, -20, 114, 0, TAU); x.clip();
  // snowy ground + house + tree
  ell(0, 92, 130, 34, WH);
  path(() => { x.moveTo(-50, 64); x.lineTo(-50, 10); x.lineTo(-10, -26); x.lineTo(30, 10); x.lineTo(30, 64); }, 4);
  C.rr(-20, 30, 20, 34, 4); fill(BK); C.rr(4, 22, 18, 16, 3); fill(BK);
  path(() => { x.moveTo(-60, 14); x.lineTo(-10, -34); x.lineTo(40, 14); x.lineTo(30, 14); x.lineTo(-10, -22); x.lineTo(-50, 14); }, 3);
  path(() => { x.moveTo(70, 64); x.lineTo(50, 64); x.lineTo(66, 30); x.lineTo(56, 30); x.lineTo(76, -10); x.lineTo(96, 30); x.lineTo(86, 30); x.lineTo(102, 64); x.lineTo(82, 64); }, 3);
  // flakes: swirl after the shake, then settle
  for (let i = 0; i < 22; i++) { const h1 = L.hash(i + 5), h2 = L.hash(i + 31), a = h1 * TAU + q * 8 * (1 - q),
    r = 30 + h2 * 70, fy = -20 + Math.sin(a) * r * .8 + q * 80 * h1, fx = Math.cos(a) * r;
    if (fy < 80) dot(fx, Math.min(fy, 80), 3 + h2 * 2.5); }
  x.restore();
  // glass shine
  x.beginPath(); x.arc(-30, -50, 70, Math.PI * 1.05, Math.PI * 1.35); line(7);
  x.restore();
}
// 6. mug of cocoa with marshmallows and curling steam
function cocoa(t) {
  // steam
  for (let k = 0; k < 3; k++) { const q = cyc(t + k * 20, 20), a = Math.sin(Math.PI * q);
    x.save(); x.globalAlpha *= a; x.beginPath(); const sx0 = -40 + k * 40; x.moveTo(sx0, -70 - q * 30);
    x.bezierCurveTo(sx0 + 20, -100 - q * 30, sx0 - 20, -130 - q * 30, sx0 + 6, -160 - q * 30); line(7); x.restore(); }
  // handle
  x.beginPath(); x.arc(96, 20, 38, -Math.PI / 2, Math.PI / 2); line(26, BK); x.stroke(); line(18); x.beginPath(); x.arc(96, 20, 38, -Math.PI / 2, Math.PI / 2); line(4, BK);
  // mug
  path(() => { x.moveTo(-90, -60); x.lineTo(90, -60); x.lineTo(80, 110); x.quadraticCurveTo(78, 126, 60, 126); x.lineTo(-60, 126); x.quadraticCurveTo(-78, 126, -80, 110); });
  ell(0, -60, 90, 16, BK); ell(0, -58, 80, 10, WH);
  // marshmallows bobbing
  [[-36, 0], [10, 8], [44, -4]].forEach(([a, ph]) => { const b = wv(t + ph * 3, 30) * 3; box(a - 14, -76 + b, 28, 20, 6, 3.5); });
  // heart + face on the mug
  x.beginPath(); x.moveTo(0, 96); x.bezierCurveTo(-30, 70, -20, 52, 0, 64); x.bezierCurveTo(20, 52, 30, 70, 0, 96); fill(BK);
  eye(-32, 6, 8, t, 3.2); eye(32, 6, 8, t, 3.4); smile(0, 22, 12, 4.5); cheek(-50, 26, 7); cheek(50, 26, 7);
}
// 7. bobble hat, pompom bouncing
function hat(t) {
  const b = Math.abs(Math.sin(cyc(t, 30) * Math.PI)) * 26;
  // hat body
  path(() => { x.moveTo(-120, 70); x.quadraticCurveTo(-130, -110, 0, -112); x.quadraticCurveTo(130, -110, 120, 70); });
  // stripes / knit pattern
  x.save(); x.beginPath(); x.moveTo(-120, 70); x.quadraticCurveTo(-130, -110, 0, -112); x.quadraticCurveTo(130, -110, 120, 70); x.closePath(); x.clip();
  C.rr(-140, -40, 280, 26, 0); fill(BK);
  for (let k = 0; k < 11; k++) { x.beginPath(); x.moveTo(-110 + k * 22, -36); x.lineTo(-99 + k * 22, -20); x.lineTo(-88 + k * 22, -36); line(3); }
  for (let k = 0; k < 6; k++) starP(-90 + k * 36, -74, 6, BK);
  x.restore();
  // brim with ribs
  box(-132, 56, 264, 52, 22);
  for (let k = 0; k < 12; k++) { x.beginPath(); x.moveTo(-112 + k * 20, 62); x.lineTo(-112 + k * 20, 102); line(3.5, BK); }
  // pompom
  const py = -136 - b;
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; dot(Math.cos(a) * 26, py + Math.sin(a) * 26, 14); }
  disc(0, py, 26, 0); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; x.beginPath(); x.arc(Math.cos(a) * 26, py + Math.sin(a) * 26, 14, a - 1.2, a + 1.2); line(4, BK); }
  // sleepy-happy face on the brim
  eye(-40, 82, 7, t, 4.1); eye(40, 82, 7, t, 4.3); smile(0, 86, 10, 4);
}
// 8. two little mice skating hand in hand in a slow circle
function mice(t) {
  const a = cyc(t, 10) * TAU;
  x.save(); x.translate(0, 90); x.beginPath(); x.ellipse(0, 0, 150, 34, 0, 0, TAU); line(3); x.restore();
  const m = (ang, ph) => {
    const px = Math.cos(ang) * 110, py = 70 + Math.sin(ang) * 26, s = .9 + .1 * Math.sin(ang), dir = -Math.sin(ang) >= 0 ? 1 : -1;
    return { px, py, s, dir, ph };
  };
  const A = m(a, 0), B = m(a + .7, 1);
  const one = (o) => { x.save(); x.translate(o.px, o.py); x.scale(o.s * o.dir, o.s);
    x.beginPath(); x.moveTo(-26, -20); x.bezierCurveTo(-60, -10, -64, -60, -44, -70); line(5);
    x.save(); x.translate(0, 16); x.scale(.42, .42); skate(9, false); x.restore();
    oval(0, -34, 30, 38);
    x.translate(6, -88);
    [-1, 1].forEach(d => { disc(d * 22, -22, 16, 4); dot(d * 22, -22, 7, BK); });
    oval(0, 0, 30, 26);
    path(() => { x.moveTo(24, -4); x.lineTo(46, 6); x.lineTo(24, 12); }, 3); dot(46, 6, 5, BK);
    eye(8, -4, 5, t, 5 + o.ph); cheek(18, 10, 4);
    x.restore(); };
  // the back one first
  const [f, b] = A.py > B.py ? [A, B] : [B, A];
  one(b);
  // holding hands
  x.beginPath(); x.moveTo(A.px, A.py - 40); x.quadraticCurveTo((A.px + B.px) / 2, (A.py + B.py) / 2 - 20, B.px, B.py - 40); line(6);
  one(f);
  // hearts drifting up between them
  const q = cyc(t, 20); x.save(); x.globalAlpha *= Math.sin(Math.PI * q);
  const hx = (A.px + B.px) / 2, hy = (A.py + B.py) / 2 - 90 - q * 60;
  x.beginPath(); x.moveTo(hx, hy + 10); x.bezierCurveTo(hx - 16, hy - 2, hx - 8, hy - 14, hx, hy - 5); x.bezierCurveTo(hx + 8, hy - 14, hx + 16, hy - 2, hx, hy + 10); fill(); x.restore();
}
// 9. fox drawing a figure-eight on the ice
function fox(t) {
  const q = cyc(t, 10), a = q * TAU;
  // the figure-eight line (drawn so far this lap)
  x.save(); x.translate(0, 96); x.beginPath();
  for (let k = 0; k <= 60; k++) { const b = k / 60 * a; x.lineTo(Math.sin(b) * 150, Math.sin(2 * b) * 24); } line(3);
  const fx = Math.sin(a) * 150, fy = Math.sin(2 * a) * 24, dir = Math.cos(a) >= 0 ? 1 : -1;
  x.restore();
  x.save(); x.translate(fx * .9, fy - 10); x.scale(dir * .95, .95);
  // tail
  path(() => { x.moveTo(-40, 50); x.quadraticCurveTo(-130, 40 + 10 * wv(t, 30), -120, -10); x.quadraticCurveTo(-90, 30, -30, 30); }, 4);
  path(() => { x.moveTo(-120, -10); x.quadraticCurveTo(-112, 10, -98, 22); x.quadraticCurveTo(-116, 20, -124, 6); }, 3);
  x.save(); x.translate(-10, 96); x.scale(.55, .55); skate(8, false); x.restore();
  x.save(); x.translate(20, 92); x.rotate(-.5); x.scale(.5, .5); skate(8, false); x.restore();
  oval(0, 30, 52, 56);
  oval(10, 40, 24, 32, 0, 3.5);
  // head
  x.save(); x.translate(18, -46);
  path(() => { x.moveTo(-30, -20); x.lineTo(-24, -66); x.lineTo(-4, -32); }, 4); path(() => { x.moveTo(14, -30); x.lineTo(30, -66); x.lineTo(36, -18); }, 4);
  path(() => { x.moveTo(-40, -10); x.quadraticCurveTo(-30, -40, 10, -40); x.quadraticCurveTo(44, -40, 46, -8); x.lineTo(76, 10); x.quadraticCurveTo(40, 34, 0, 30); x.quadraticCurveTo(-40, 26, -40, -10); });
  dot(76, 10, 7, BK);
  eye(-4, -12, 7, t, 6.4); eye(26, -14, 7, t, 6.6); cheek(10, 14, 6);
  x.beginPath(); x.arc(52, 16, 7, .3, Math.PI - .3); line(3, BK);
  x.restore();
  x.restore();
}
// 10. lamp post with a sleepy robin on top, snowflakes falling through the light
function lamp(t) {
  // light cone
  x.save(); x.globalAlpha *= .25; x.beginPath(); x.moveTo(-30, -70); x.lineTo(30, -70); x.lineTo(110, 130); x.lineTo(-110, 130); x.closePath(); fill(); x.restore();
  for (let i = 0; i < 8; i++) { const h = L.hash(i + 70), q = cyc(t + h * 50, 24 + (i % 3) * 2), fy = -60 + q * 190, fx = (h - .5) * 120 * (fy + 70) / 200;
    x.save(); x.globalAlpha *= Math.sin(Math.PI * q); flake(fx, fy, 7 + h * 4, q * 4, WH, 2.5); x.restore(); }
  // post
  box(-12, -70, 24, 200, 4);
  box(-30, 120, 60, 18, 6, 4);
  // lantern head
  path(() => { x.moveTo(-40, -80); x.lineTo(40, -80); x.lineTo(28, -150); x.lineTo(-28, -150); });
  x.beginPath(); x.moveTo(0, -80); x.lineTo(0, -150); x.moveTo(-34, -115); x.lineTo(34, -115); line(3.5, BK);
  dot(0, -115, 12, BK); dot(0, -115, 7);
  path(() => { x.moveTo(-46, -150); x.lineTo(0, -182); x.lineTo(46, -150); });
  // robin on top (puffs up gently, sleepy)
  const p = 1 + .06 * wv(t, 30);
  x.save(); x.translate(4, -196); x.scale(p, p);
  path(() => { x.moveTo(-30, 0); x.lineTo(-58, 10); x.lineTo(-30, 14); }, 3);
  oval(0, 0, 34, 26); ell(10, 6, 16, 14, BK); ell(10, 6, 10, 8, WH);
  oval(20, -22, 20, 18);
  path(() => { x.moveTo(36, -24); x.lineTo(52, -20); x.lineTo(36, -16); }, 3);
  const awake = ((t % 20) > 14);
  if (awake) eye(24, -26, 5, t, 7.5); else sleepyEye(24, -26, 6, 3.5);
  [-6, 8].forEach(a => { x.beginPath(); x.moveTo(a, 24); x.lineTo(a, 32); line(3); });
  x.restore();
  // garland bow on the post
  path(() => { x.moveTo(0, -40); x.lineTo(-26, -54); x.lineTo(-26, -26); }, 3); path(() => { x.moveTo(0, -40); x.lineTo(26, -54); x.lineTo(26, -26); }, 3); dot(0, -40, 6, BK);
}

// background: slowly drifting flakes + twinkling ice sparkles at the bottom
const TDY = +(process.env.THUMBDY || 0);
function bg(t) {
  for (let i = 0; i < 12; i++) { const h = L.hash(i + 3), q = cyc(t + h * 200, 8 + i % 4), fy = -20 + q * 580, fx = 40 + h * 880 + Math.sin(q * TAU * 2 + i) * 18;
    if (fx > 230 && fx < 730) continue;   // keep the middle clear for the figure
    x.save(); x.globalAlpha *= .75; flake(fx, fy, 6 + (i % 3) * 3, q * 3, WH, 2.2); x.restore(); }
  const DUR = +(process.env.DUR || P), wk = TDY ? 0 : process.env.SUBSCRIBE ? Math.max(0, Math.min(1, (DUR - 12 - t) / 2)) : 1;
  if (wk > 0) { x.save(); const q = cyc(t, 20) * 14;
    for (let i = 0; i < 14; i++) { const a = 74 + i * 62, d = Math.min(Math.abs(i - q), Math.abs(i - q + 14), Math.abs(i - q - 14)), k = Math.max(0, 1 - d / 2);
      x.globalAlpha = wk * (.3 + .6 * k); starP(a, 512, 5 + k * 4, WH, 0, .4); }
    x.restore(); }
}
// outro: the bear and the bunny asleep on a snowy bench under a crescent moon
function sleepyEnd(t) {
  crescent(250, -170, 44); fill(); sleepyEye(228, -170, 7, 3.5);
  [[-260, -150], [-170, -200], [40, -214], [280, -60]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  // bench
  box(-230, 120, 420, 26, 8); box(-230, 64, 420, 22, 8);
  [-200, 150].forEach(a => box(a, 146, 18, 50, 4, 4));
  ell(-20, 62, 200, 10, WH);
  const br = 1 + wv(t, 48) * .02;
  x.save(); x.translate(-90, 10); x.scale(.62, .62 * br); bear(t, true); x.restore();
  x.save(); x.translate(90, 40); x.scale(.8, .8 * br);
  oval(0, 20, 50, 46);
  x.save(); x.translate(4, -46); x.rotate(-.25);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 16, -30); x.rotate(d * .5); oval(0, -26, 13, 36, 0, 4); ell(0, -24, 5.5, 24, BK); x.restore(); });
  oval(0, 0, 42, 36); sleepyEye(-15, -2, 7, 4); sleepyEye(15, -2, 7, 4); dot(0, 10, 5, BK); cheek(-26, 10, 6); cheek(26, 10, 6);
  x.restore(); x.restore();
  zzz(t, -60, -170, 2); zzz(t + 30, 140, -60, 2);
}
const up = f => t => { x.translate(0, -16 + TDY); f(t); };
L.scene({
  seed: 5050,
  figs: [[up(t => { x.translate(0, -6); bear(t); }), .82, 'sway'], [up(t => { x.translate(0, -6); swan(t); }), .86, 'sway'], [up(skates), .9, 'sway'],
         [up(sled), .86, 'sway'], [up(t => { x.translate(0, -4); globe(t); }), .86, 'sway'], [up(t => { x.translate(0, 10); cocoa(t); }), .86, 'sway'],
         [up(t => { x.translate(0, 20); hat(t); }), .84, 'sway'], [up(t => { x.translate(0, 0); mice(t); }), .92, 'sway'], [up(t => { x.translate(0, -10); fox(t); }), .9, 'sway'],
         [up(t => { x.translate(0, 52); lamp(t); }), .74, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
