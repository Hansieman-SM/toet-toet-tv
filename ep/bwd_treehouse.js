// Daily B&W sensory #54 (THEMES #54): Treehouse Friends – friendly treehouse things, white on black: a little treehouse on a trunk
// whose shutter opens so a bear cub can peek out and wave, a squirrel on a rope swing swinging gently under a branch, a bucket on a
// pulley that goes up and down with a smiling acorn inside (the pulley wheel turns), a mouse climbing up and down a rope ladder,
// a birdhouse on a post with a chick peeking out of the round hole (little notes), two tin-can telephones on a string with a bunny
// talking and a hedgehog listening (soft waves travel along the string), a woodpecker tapping a trunk, a kitten sliding down a curvy
// slide, a round door between tree roots that opens so a hedgehog can wave, and a fox curled up in a slowly turning tyre swing.
// Background: twinkling stars, soft leaf garlands hanging from the top edge.
// Outro: the treehouse asleep under a crescent moon, bear cub + squirrel asleep in the window. All figures are new drawings.
// Periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { TAU, WH, BK, dot, ell, line, eye, smile, per } = L;
const P = L.P;

const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const wv = (t, n) => Math.sin(TAU * n * t / P);
const sm = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const seg = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const path = (d, lw = 5, col = WH) => { x.beginPath(); d(); x.closePath(); fill(col); outline(lw, col === WH ? BK : WH); };
const box = (a, b, w, h, r = 6, lw = 5) => { C.rr(a, b, w, h, r); fill(); outline(lw); };
const rope = (x0, y0, x1, y1, w = 7) => { x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); line(w); x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.setLineDash([5, 6]); line(w * .35, BK); x.setLineDash([]); };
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
// a branch across the top with two little leaves
function branch(y, w, lw = 14) { x.beginPath(); x.moveTo(-w, y + 6); x.quadraticCurveTo(0, y - 8, w, y + 4); line(lw); x.beginPath(); x.moveTo(-w, y + 6); x.quadraticCurveTo(0, y - 8, w, y + 4); line(lw * .3, BK);
  [[-w * .7, -1], [w * .6, 1]].forEach(([a, d]) => { x.save(); x.translate(a, y - 4); x.rotate(d * .6 - .3); x.beginPath(); x.ellipse(0, -14, 9, 18, 0, 0, TAU); fill(); outline(3); x.beginPath(); x.moveTo(0, 2); x.lineTo(0, -28); line(2, BK); x.restore(); }); }
// bark texture on a trunk
function trunk(x0, y0, w, h) { box(x0, y0, w, h, 8, 5); for (let k = 0; k < 4; k++) { const yy = y0 + 18 + k * (h - 30) / 3; x.beginPath(); x.moveTo(x0 + 10 + (k % 2) * 8, yy); x.quadraticCurveTo(x0 + w / 2, yy + 8, x0 + w - 12, yy - 2); line(3, BK); } }

// heads
function bearHead(cx, cy, s, t, ph, sleepy = false) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  [-1, 1].forEach(d => { disc(d * 28, -28, 13, 4); dot(d * 28, -28, 5, BK); });
  disc(0, 0, 38, 5); ell(0, 13, 17, 12, WH); x.beginPath(); x.ellipse(0, 13, 17, 12, 0, 0, TAU); outline(3.5);
  ell(0, 8, 7, 5, BK);
  if (sleepy) { sleepyEye(-14, -6, 6, 3.5); sleepyEye(14, -6, 6, 3.5); } else { eye(-14, -6, 6, t, ph); eye(14, -6, 6, t, ph + .2); }
  smile(0, 15, 7, 3); cheek(-25, 8, 5); cheek(25, 8, 5);
  x.restore();
}
function squirrelHead(cx, cy, s, t, ph, sleepy = false) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  [-1, 1].forEach(d => path(() => { x.moveTo(d * 12, -22); x.lineTo(d * 24, -46); x.lineTo(d * 28, -14); }, 4));
  disc(0, 0, 28, 5);
  if (sleepy) { sleepyEye(-10, -4, 5, 3); sleepyEye(10, -4, 5, 3); } else { eye(-10, -4, 5.5, t, ph); eye(10, -4, 5.5, t, ph + .2); }
  dot(0, 8, 4, BK); smile(0, 11, 6, 3); cheek(-19, 8, 4); cheek(19, 8, 4);
  x.restore();
}
function hedgehog(cx, cy, s, t, ph, wave = 0) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  // spiky back
  x.beginPath(); for (let k = 0; k <= 14; k++) { const a = Math.PI * (1.05 + k / 14 * .9), r = k % 2 ? 46 : 60; x.lineTo(Math.cos(a) * r + 6, Math.sin(a) * r + 10); } x.lineTo(40, 20); x.lineTo(-40, 20); x.closePath(); fill(BK); outline(4, WH);
  for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(-30 + k * 14, -18 - (k % 2) * 8); x.lineTo(-24 + k * 14, -34 - (k % 2) * 6); line(3); }
  // face
  x.beginPath(); x.ellipse(-6, 4, 34, 26, 0, 0, TAU); fill(); outline(4);
  eye(-16, -2, 5, t, ph); eye(4, -2, 5, t, ph + .2); dot(-36, 6, 5, BK); smile(-10, 8, 7, 3); cheek(14, 8, 4);
  if (wave) { x.save(); x.translate(26, 12); x.rotate(-1.4 + wave * .4); x.beginPath(); x.ellipse(0, -14, 7, 15, 0, 0, TAU); fill(); outline(3); x.restore(); }
  x.restore();
}

// 1. little treehouse: the shutter opens, a bear cub peeks out and waves
function treehouse(t, sleepy = false) {
  const u = cyc(t, 20), open = sleepy ? 1 : sm(seg(u, .1, .28)) - sm(seg(u, .76, .92)), wave = sleepy ? 0 : Math.sin(cyc(t, 80) * TAU) * open;
  ground(150, 140);
  trunk(-26, 30, 52, 110);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 20, 130); x.quadraticCurveTo(d * 40, 140, d * 64, 140); line(10); });
  // platform with railings
  box(-150, 18, 300, 20, 6, 5);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 30, 38); x.lineTo(d * 110, 70); line(8); });
  // little house
  box(-96, -70, 192, 90, 8, 5);
  for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(-96, -70 + k * 22); x.lineTo(96, -70 + k * 22); line(2.5, BK); }
  path(() => { x.moveTo(-120, -64); x.lineTo(0, -148); x.lineTo(120, -64); }, 5);
  [[-60, -86], [0, -116], [56, -84]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a - 16, b + 6); x.lineTo(a + 16, b + 6); line(3, BK); });
  // window (black) + bear cub
  box(-46, -56, 92, 62, 10, 4); C.rr(-40, -50, 80, 50, 8); fill(BK);
  if (open > .05) { x.save(); C.rr(-40, -50, 80, 50, 8); x.clip();
    bearHead(0, 30 - 46 * open, .72, t, 1.1, sleepy);
    if (!sleepy) { x.save(); x.translate(30, 10 - 30 * open); x.rotate(-.5 + wave * .5); x.beginPath(); x.ellipse(0, -14, 9, 18, 0, 0, TAU); fill(); outline(4); x.restore(); }
    x.restore(); }
  // shutters swing open to the sides
  [-1, 1].forEach(d => { const w = 40 * (1 - open * .82); x.save(); x.translate(d * 40, -25); path(() => { x.moveTo(0, -25); x.lineTo(-d * w, -25); x.lineTo(-d * w, 25); x.lineTo(0, 25); }, 4); if (w > 12) { x.beginPath(); x.moveTo(-d * w * .5, -18); x.lineTo(-d * w * .5, 18); line(2.5, BK); } x.restore(); });
  // little flag on the roof
  x.beginPath(); x.moveTo(0, -148); x.lineTo(0, -176); line(4); path(() => { x.moveTo(2, -176); x.lineTo(32, -168 + (sleepy ? 0 : wv(t, 40) * 4)); x.lineTo(2, -158); }, 3);
}
// 2. squirrel on a rope swing
function ropeswing(t) {
  const a = wv(t, 24) * .32;
  branch(-150, 170);
  x.save(); x.translate(0, -146); x.rotate(a);
  rope(-60, 0, -60, 200, 7); rope(60, 0, 60, 200, 7);
  box(-84, 196, 168, 18, 8, 5);
  // squirrel sitting on the seat, bushy tail curling up behind
  x.save(); x.translate(10, 196);
  x.beginPath(); x.moveTo(-36, -10); x.quadraticCurveTo(-96, -40, -70, -100); x.quadraticCurveTo(-50, -120, -40, -92); line(30, BK); x.stroke(); line(22);
  x.beginPath(); x.ellipse(0, -30, 30, 34, 0, 0, TAU); fill(); outline(5); ell(4, -24, 15, 20, BK);
  squirrelHead(0, -82, .95, t, 2.2);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 20, -46); x.lineTo(d * 62, -70); line(9, BK); x.beginPath(); x.moveTo(d * 20, -46); x.lineTo(d * 62, -70); line(5); });
  x.restore();
  x.restore();
}
// 3. bucket on a pulley going up and down with a smiling acorn inside
function pulley(t) {
  const k = .5 - .5 * Math.cos(cyc(t, 20) * TAU), by = lerp(84, 30, k), rot = -k * 4;
  branch(-150, 170);
  // pulley wheel
  x.beginPath(); x.moveTo(0, -146); x.lineTo(0, -122); line(6);
  disc(0, -100, 24, 5); x.save(); x.translate(0, -100); x.rotate(rot); for (let s = 0; s < 3; s++) { x.rotate(TAU / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 18); line(3, BK); } x.restore(); dot(0, -100, 5, BK);
  // ropes: one to the bucket, one down to a peg on the ground
  rope(-24, -100, -24, by - 50, 6); rope(24, -100, 24, 120 - (by - 80) * .0, 6);
  disc(24, 124, 8, 3); ground(150, 134);
  // bucket
  x.save(); x.translate(-24, by);
  x.beginPath(); x.arc(0, -24, 50, Math.PI, 0); line(5); x.beginPath(); x.arc(0, -24, 50, Math.PI, 0); line(2, BK);
  // acorn sitting in the bucket, peeking over the rim
  x.beginPath(); x.ellipse(0, -38, 26, 30, 0, 0, TAU); fill(); outline(4);
  path(() => { x.moveTo(-30, -54); x.quadraticCurveTo(0, -88, 30, -54); x.quadraticCurveTo(0, -62, -30, -54); }, 4);
  for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(k * 12 - 6, -60 - (k ? 4 : 8)); x.lineTo(k * 12 + 6, -60 - (k ? 4 : 8)); line(2.5, BK); }
  x.beginPath(); x.moveTo(0, -76); x.lineTo(5, -88); line(5);
  face(0, -40, .6, t, 3.1);
  path(() => { x.moveTo(-36, -20); x.lineTo(36, -20); x.lineTo(28, 40); x.lineTo(-28, 40); }, 5);
  [0, 20].forEach(b => { x.beginPath(); x.moveTo(-34 + b * .14, -6 + b); x.lineTo(34 - b * .14, -6 + b); line(3, BK); });
  x.restore();
}
// 4. mouse climbing up and down a rope ladder
function ladder(t) {
  const k = .5 - .5 * Math.cos(cyc(t, 20) * TAU), my = lerp(90, -70, k), sw = wv(t, 30) * .05;
  branch(-150, 140);
  x.save(); x.translate(0, -146); x.rotate(sw); x.translate(0, 146);
  rope(-50, -146, -50, 130, 6); rope(50, -146, 50, 130, 6);
  for (let r = 0; r < 7; r++) { const yy = -110 + r * 36; box(-58, yy - 6, 116, 12, 5, 3.5); }
  // the mouse, holding on to the ropes
  x.save(); x.translate(0, my);
  x.beginPath(); x.moveTo(0, 30); x.quadraticCurveTo(30, 60, 10, 80); line(4);
  x.beginPath(); x.ellipse(0, 12, 26, 30, 0, 0, TAU); fill(); outline(5); ell(0, 16, 12, 16, BK);
  [-1, 1].forEach(d => { disc(d * 22, -40, 15, 4); dot(d * 22, -40, 7, BK); });
  disc(0, -22, 24, 5); eye(-9, -26, 5, t, 4.1); eye(9, -26, 5, t, 4.3); dot(0, -16, 4, BK); smile(0, -12, 5, 2.5);
  [[-1, 0], [1, 0]].forEach(([d]) => { x.beginPath(); x.moveTo(d * 18, 0); x.lineTo(d * 46, -14 + (d > 0 ? Math.sin(k * 30) * 6 : -Math.sin(k * 30) * 6)); line(6, BK); x.beginPath(); x.moveTo(d * 18, 0); x.lineTo(d * 46, -14 + (d > 0 ? Math.sin(k * 30) * 6 : -Math.sin(k * 30) * 6)); line(3); });
  x.restore();
  x.restore();
}
// 5. birdhouse on a post, a chick peeks out of the round hole and sings little notes
function birdbox(t) {
  const u = cyc(t, 20), pk = sm(seg(u, .12, .26)) - sm(seg(u, .78, .92));
  ground(130, 140);
  box(-12, 30, 24, 110, 5, 4);
  box(-70, -70, 140, 110, 10, 5);
  path(() => { x.moveTo(-96, -62); x.lineTo(0, -140); x.lineTo(96, -62); }, 5);
  x.beginPath(); x.moveTo(-60, -76); x.lineTo(0, -126); x.lineTo(60, -76); line(3, BK);
  disc(0, 14, 7, 3); x.beginPath(); x.moveTo(0, 14); x.lineTo(0, 30); line(4, BK);
  // round hole + chick
  dot(0, -22, 30, BK);
  x.save(); x.beginPath(); x.arc(0, -22, 30, 0, TAU); x.clip();
  const cy = -22 + 44 * (1 - pk);
  disc(0, cy + 4, 24, 4); eye(-9, cy, 4.5, t, 5.4); eye(9, cy, 4.5, t, 5.6);
  path(() => { x.moveTo(-6, cy + 8); x.lineTo(6, cy + 8); x.lineTo(0, cy + 16); }, 2, BK);
  x.beginPath(); x.moveTo(0, cy - 20); x.quadraticCurveTo(4, cy - 30, 10, cy - 28); line(3);
  x.restore();
  // little music notes float up while the chick sings
  if (pk > .3) for (let i = 0; i < 3; i++) { const k = cyc(t + i * 3, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k) * pk;
    const nx = 60 + k * 60 + i * 8, ny = -40 - k * 90; dot(nx, ny, 7); x.beginPath(); x.moveTo(nx + 6, ny); x.lineTo(nx + 6, ny - 26); x.lineTo(nx + 16, ny - 20); line(3); x.restore(); }
  // little star window above the hole
  starP(0, -98, 9, BK);
}
// 6. tin-can telephone: a bunny talks, a hedgehog listens, soft waves travel along the string
function tincan(t) {
  ground(190, 120);
  const sag = 14 + wv(t, 20) * 4;
  x.beginPath(); x.moveTo(-86, -6); x.quadraticCurveTo(0, sag + 10, 86, -6); line(3);
  // waves travelling left → right
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 4, 30), px = lerp(-70, 70, k), py = lerp(-6, -6, k) + (1 - Math.pow(2 * k - 1, 2)) * (sag + 10) * .5;
    x.save(); x.globalAlpha *= Math.sin(Math.PI * k); x.beginPath(); x.arc(px, py, 8, -1, 1); line(3); x.beginPath(); x.arc(px, py, 14, -1, 1); line(2.5); x.restore(); }
  // bunny on the left holding a can to its mouth
  x.save(); x.translate(-150, 40);
  x.beginPath(); x.ellipse(0, 30, 34, 44, 0, 0, TAU); fill(); outline(5);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 12, -50); x.rotate(d * .18 + wv(t, 30) * .06); x.beginPath(); x.ellipse(0, -32, 11, 32, 0, 0, TAU); fill(); outline(4); ell(0, -30, 4.5, 20, BK); x.restore(); });
  disc(0, -30, 32, 5); eye(-11, -36, 5.5, t, 6.2); eye(11, -36, 5.5, t, 6.4); ell(0, -24, 4.5, 3.5, BK);
  const talk = .5 + .5 * Math.sin(cyc(t, 120) * TAU); ell(0, -14, 5, 2 + talk * 3, BK); cheek(-20, -22, 4); cheek(20, -22, 4);
  x.save(); x.translate(44, -20); x.rotate(-.2); box(-10, -16, 28, 32, 4, 4); x.beginPath(); x.moveTo(-10, -6); x.lineTo(18, -6); x.moveTo(-10, 6); x.lineTo(18, 6); line(2, BK); x.restore();
  x.beginPath(); x.moveTo(22, 10); x.lineTo(36, -12); line(8, BK); x.beginPath(); x.moveTo(22, 10); x.lineTo(36, -12); line(4);
  x.restore();
  // hedgehog on the right, can at its ear
  x.save(); x.translate(150, 66); x.scale(-1, 1); hedgehog(0, 0, 1, t, 6.9); x.restore();
  x.save(); x.translate(100, 30); x.rotate(.2); box(-16, -16, 28, 32, 4, 4); x.beginPath(); x.moveTo(-16, -6); x.lineTo(12, -6); x.moveTo(-16, 6); x.lineTo(12, 6); line(2, BK); x.restore();
}
// 7. woodpecker tapping a trunk (little tap lines)
function woodpecker(t) {
  const u = cyc(t, 60), tap = Math.max(0, Math.sin(u * TAU * 3)) ** 6 * (u < .5 ? 1 : 0);
  trunk(-150, -150, 110, 290);
  dot(-95, -40, 16, BK); x.beginPath(); x.arc(-95, -40, 16, 0, TAU); line(3);
  x.save(); x.translate(-40 + tap * 8, 0); x.rotate(-tap * .12);
  // tail feathers against the trunk
  path(() => { x.moveTo(10, 60); x.lineTo(0, 120); x.lineTo(24, 110); x.lineTo(32, 64); }, 4);
  x.beginPath(); x.ellipse(40, 20, 38, 56, -.12, 0, TAU); fill(); outline(5);
  // wing stripes
  x.save(); x.beginPath(); x.ellipse(52, 26, 24, 40, -.12, 0, TAU); fill(BK); x.restore();
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(40, 8 + k * 16); x.lineTo(66, 4 + k * 16); line(3.5); }
  // head with a crest
  disc(30, -46, 30, 5);
  path(() => { x.moveTo(30, -76); x.quadraticCurveTo(60, -100, 62, -68); x.quadraticCurveTo(50, -70, 44, -60); }, 4, BK);
  path(() => { x.moveTo(4, -52); x.lineTo(-30, -44); x.lineTo(4, -38); }, 3.5);
  eye(24, -52, 6, t, 7.7); cheek(42, -38, 5);
  // feet
  [0, 20].forEach(b => { x.beginPath(); x.moveTo(10, 60 + b); x.lineTo(-4, 56 + b); line(5); });
  x.restore();
  if (tap > .4) { x.save(); x.globalAlpha *= tap; [[-1.1, 30], [-.6, 34], [.6, 34], [1.1, 30]].forEach(([a, r]) => { x.beginPath(); x.moveTo(-80 + Math.cos(a + Math.PI) * 14, -44 + Math.sin(a + Math.PI) * 14); x.lineTo(-80 + Math.cos(a + Math.PI) * r, -44 + Math.sin(a + Math.PI) * r); line(4); }); x.restore(); }
  // a few leaves on a twig
  x.beginPath(); x.moveTo(-40, -120); x.quadraticCurveTo(60, -150, 140, -130); line(8);
  [[40, -142, -.4], [90, -144, .3], [130, -130, .8]].forEach(([a, b, r]) => { x.save(); x.translate(a, b); x.rotate(r + wv(t, 30) * .08); x.beginPath(); x.ellipse(0, -14, 10, 18, 0, 0, TAU); fill(); outline(3); x.beginPath(); x.moveTo(0, 2); x.lineTo(0, -28); line(2, BK); x.restore(); });
}
// 8. kitten sliding down a curvy slide
function slide(t) {
  const u = cyc(t, 20);
  ground(180, 132);
  // ladder side
  [-150, -110].forEach(a => { x.beginPath(); x.moveTo(a, 132); x.lineTo(a + 10, -90); line(7); });
  for (let r = 0; r < 5; r++) { const yy = 100 - r * 42; x.beginPath(); x.moveTo(-148 + (132 - yy) * .045, yy); x.lineTo(-108 + (132 - yy) * .045, yy); line(5); }
  box(-150, -100, 80, 16, 6, 4);
  // the slide: a curve from the top platform to the ground on the right
  const sp = k => [lerp(-80, 170, k), -92 + 210 * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2)];
  x.beginPath(); for (let k = 0; k <= 1.001; k += .05) { const [a, b] = sp(k); k ? x.lineTo(a, b) : x.moveTo(a, b); } line(22); x.stroke();
  x.beginPath(); for (let k = 0; k <= 1.001; k += .05) { const [a, b] = sp(k); k ? x.lineTo(a, b) : x.moveTo(a, b); } line(10, BK);
  x.beginPath(); for (let k = 0; k <= 1.001; k += .05) { const [a, b] = sp(k); k ? x.lineTo(a, b + 12) : x.moveTo(a, b + 12); } line(4);
  [[.3], [.6]].forEach(([k]) => { const [a, b] = sp(k); x.beginPath(); x.moveTo(a, b + 12); x.lineTo(a, 132); line(5); });
  // kitten: waits on top, slides down, sits at the bottom, then walks back (fades)
  const k = sm(seg(u, .25, .55)), vis = Math.min(1, seg(u, 0, .08) * 1) * (1 - seg(u, .88, .98));
  const [px, py] = sp(k), ang = Math.atan2(sp(Math.min(1, k + .02))[1] - py, sp(Math.min(1, k + .02))[0] - px) * (k > 0 && k < 1 ? 1 : 0);
  x.save(); x.globalAlpha *= vis; x.translate(px, py - 30); x.rotate(ang * .6);
  x.beginPath(); x.moveTo(-26, 14); x.quadraticCurveTo(-56, 0, -50, -30); line(7); x.beginPath(); x.moveTo(-26, 14); x.quadraticCurveTo(-56, 0, -50, -30); line(2.5, BK);
  x.beginPath(); x.ellipse(0, 10, 28, 20, 0, 0, TAU); fill(); outline(4);
  [-1, 1].forEach(d => path(() => { x.moveTo(d * 8, -40); x.lineTo(d * 22, -62); x.lineTo(d * 26, -32); }, 4));
  disc(0, -28, 24, 4);
  if (k > .02 && k < .98) { [-9, 9].forEach(a => { x.beginPath(); x.arc(a, -30, 4, Math.PI + .3, -.3); line(3, BK); }); ell(0, -18, 5, 4, BK); }
  else { eye(-9, -31, 4.5, t, 8.2); eye(9, -31, 4.5, t, 8.4); smile(0, -22, 5, 2.5); }
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 12, -24); x.lineTo(d * 34, -26); line(2, BK); });
  if (k > .1 && k < .95) { x.beginPath(); x.moveTo(16, -2); x.lineTo(44, -24); line(7); x.beginPath(); x.moveTo(-16, -2); x.lineTo(-40, -22); line(7); }
  x.restore();
}
// 9. a round door between tree roots opens, a hedgehog waves
function rootdoor(t) {
  const u = cyc(t, 20), open = sm(seg(u, .12, .3)) - sm(seg(u, .76, .92)), wave = Math.sin(cyc(t, 80) * TAU) * open;
  // trunk base with roots
  path(() => { x.moveTo(-90, -160); x.lineTo(90, -160); x.lineTo(96, 60); x.quadraticCurveTo(130, 110, 180, 120); x.lineTo(-180, 120); x.quadraticCurveTo(-130, 110, -96, 60); }, 6);
  [[-40, -140, -20, -60], [50, -150, 30, -80]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 10, (b + d) / 2, c, d); line(3, BK); });
  ground(200, 122);
  // doorway (black) and the hedgehog inside
  x.beginPath(); x.arc(0, 60, 62, Math.PI, 0); x.lineTo(62, 118); x.lineTo(-62, 118); x.closePath(); fill(BK);
  if (open > .05) { x.save(); x.beginPath(); x.arc(0, 60, 60, Math.PI, 0); x.lineTo(60, 118); x.lineTo(-60, 118); x.closePath(); x.clip(); hedgehog(6, 100 - 26 * open, .95, t, 9.3, wave); x.restore(); }
  // the door swings open (gets narrower)
  const dw = 62 * (1 - open * .85);
  x.save(); x.translate(-62, 0); x.beginPath(); x.moveTo(0, 118); x.lineTo(0, 60); x.arc(dw, 60, dw, Math.PI, 0); x.lineTo(dw * 2, 118); x.closePath(); fill(); outline(4);
  if (dw > 20) { for (let k = 1; k < 3; k++) { x.beginPath(); x.moveTo(dw * 2 * k / 3, 10 + (k === 1 ? 6 : 6)); x.lineTo(dw * 2 * k / 3, 116); line(2.5, BK); } dot(dw * 1.7, 88, 5, BK); }
  x.restore();
  // little round window with a star, and a mushroom by the door
  disc(0, -70, 26, 4); dot(0, -70, 20, BK); starP(0, -70, 10);
  x.save(); x.translate(130, 96); box(-7, 0, 14, 24, 4, 3); path(() => { x.moveTo(-26, 2); x.quadraticCurveTo(0, -34, 26, 2); }, 4); [-10, 8].forEach(a => dot(a, -8, 4, BK)); x.restore();
}
// 10. a fox curled up in a slowly turning tyre swing
function tyreswing(t) {
  const sw = wv(t, 24) * .14, spin = wv(t, 12) * .5;
  branch(-150, 140);
  x.save(); x.translate(0, -146); x.rotate(sw);
  rope(0, 0, 0, 110, 7);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(0, 110); x.lineTo(d * 70 * Math.cos(spin), 160); line(4); });
  x.translate(0, 196);
  // tyre (seen from the side, turning slowly: its width changes)
  const tw = 96 * (.75 + .25 * Math.cos(spin));
  x.beginPath(); x.ellipse(0, 10, tw, 44, 0, 0, TAU); fill(); outline(5);
  x.beginPath(); x.ellipse(0, 4, tw * .66, 22, 0, 0, TAU); fill(BK);
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + spin; if (Math.sin(a) > 0) { x.beginPath(); x.moveTo(Math.cos(a) * tw * .74, 10 + Math.sin(a) * 30); x.lineTo(Math.cos(a) * tw * .94, 10 + Math.sin(a) * 40); line(3, BK); } }
  // fox curled up on top of the opening
  x.beginPath(); x.ellipse(0, -6, 58, 28, 0, 0, TAU); fill(); outline(5);
  x.save(); x.translate(34, -6); x.beginPath(); x.ellipse(0, 0, 40, 18, .3, 0, TAU); fill(); outline(4); x.beginPath(); x.ellipse(18, 6, 14, 10, .3, 0, TAU); fill(BK); x.restore();
  x.save(); x.translate(-34, -24);
  [-1, 1].forEach(d => path(() => { x.moveTo(d * 10, -18); x.lineTo(d * 26, -46); x.lineTo(d * 30, -10); }, 4));
  disc(0, 0, 26, 4); path(() => { x.moveTo(-24, 4); x.quadraticCurveTo(-34, 18, -40, 16); x.quadraticCurveTo(-22, 24, -4, 16); }, 3);
  dot(-38, 16, 4, BK);
  sleepyEye(-8, -4, 5, 3); sleepyEye(10, -4, 5, 3); cheek(14, 8, 4);
  x.restore();
  x.restore();
  zzz(t, 60, -20, 2);
}

// background: twinkling stars + soft leaf garlands hanging from the top corners
const TDY = +(process.env.THUMBDY || 0);
function bg(t) {
  [[70, 140], [150, 230], [56, 340], [900, 140], [820, 220], [910, 340], [250, 110], [710, 110]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 6 + k * 5); x.restore(); });
  if (TDY) return;
  x.save(); x.globalAlpha *= .5;
  [[0, 1], [W, -1]].forEach(([ox, d]) => { x.beginPath(); x.moveTo(ox, 24); x.quadraticCurveTo(ox + d * 110, 78 + per(t, 8) * 4, ox + d * 220, 30); line(3);
    for (let i = 0; i < 6; i++) { const k = (i + .5) / 6, px = ox + d * 220 * k, py = 24 + (1 - Math.pow(2 * k - 1, 2)) * 42 + per(t + i * 9, 12) * 2;
      x.save(); x.translate(px, py); x.rotate(per(t + i * 7, 16) * .2); x.beginPath(); x.ellipse(0, 12, 6, 11, 0, 0, TAU); line(2.5); x.restore(); } });
  x.restore();
}
// outro: the treehouse asleep under a crescent moon, bear cub + squirrel asleep in the window
function sleepyEnd(t) {
  crescent(190, -170, 36); fill(); sleepyEye(172, -170, 5, 3);
  [[-260, -150], [-190, -196], [300, -120], [360, -40]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  x.save(); x.translate(0, 20);
  ground(150, 140); trunk(-26, 30, 52, 110);
  box(-150, 18, 300, 20, 6, 5);
  box(-96, -70, 192, 90, 8, 5);
  for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(-96, -70 + k * 22); x.lineTo(96, -70 + k * 22); line(2.5, BK); }
  path(() => { x.moveTo(-120, -64); x.lineTo(0, -148); x.lineTo(120, -64); }, 5);
  box(-46, -56, 92, 62, 10, 4); C.rr(-40, -50, 80, 50, 8); fill(BK);
  x.save(); C.rr(-40, -50, 80, 50, 8); x.clip(); bearHead(-16, -6, .58, t, 0, true); squirrelHead(22, -2, .62, t, 0, true); x.restore();
  x.restore();
  zzz(t, 70, -60, 2);
}
const lerp = (a, b, k) => a + (b - a) * k;
const W = 960;
const up = f => t => { x.translate(0, -6 + TDY); f(t); };
L.scene({
  seed: 5454,
  figs: [[up(treehouse), .8, 'sway'], [up(t => { x.translate(0, 20); ropeswing(t); }), .78, 'sway'], [up(t => { x.translate(0, 10); pulley(t); }), .8, 'sway'],
         [up(t => { x.translate(0, 10); ladder(t); }), .8, 'sway'], [up(birdbox), .82, 'sway'], [up(tincan), .8, 'sway'],
         [up(t => { x.translate(10, 0); woodpecker(t); }), .8, 'sway'], [up(slide), .8, 'sway'], [up(rootdoor), .8, 'sway'],
         [up(t => { x.translate(0, 10); tyreswing(t); }), .8, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.45,
});
