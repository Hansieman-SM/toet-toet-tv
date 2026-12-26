// Daily B&W sensory #53 (THEMES #53): Camping Friends – friendly camping friends, white on black: a little tent whose flap opens so a
// bear cub can peek out and wave, a calm campfire (no smoke) with a marshmallow on a stick that slowly turns golden-black, a camping
// lantern swinging gently on a hook with soft light rays, a bunny snuggled in a sleeping bag that wiggles, a beaver paddling a
// canoe on soft ripples, a frog fishing from a rock (the float bobs), a backpack with a squirrel peeking out of the top, a big
// compass whose needle swings and settles, a raccoon rocking in a hammock between two posts, and a jar of fireflies that twinkle.
// Background: twinkling stars, little pine-tree silhouettes along the bottom edge.
// Outro: the bear cub and the bunny asleep in the tent under a crescent moon. All figures are new drawings. Periodic in P = 240 s.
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
const ripples = (y, w, t, n = 20) => { for (let r = 0; r < 2; r++) { x.beginPath(); const off = cyc(t, n) * 50 * (r ? -1 : 1);
  for (let a = -w; a <= w; a += 6) { const yy = y + r * 20 + Math.sin((a + off) / 50 * TAU) * 4; a === -w ? x.moveTo(a, yy) : x.lineTo(a, yy); } line(4 - r * 1.2); } };
// a little bear head (used in the tent and in the outro)
function bearHead(cx, cy, s, t, ph, sleepy = false) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  [-1, 1].forEach(d => { disc(d * 30, -30, 14, 4); dot(d * 30, -30, 6, BK); });
  disc(0, 0, 40, 5); ell(0, 14, 18, 13, WH); x.beginPath(); x.ellipse(0, 14, 18, 13, 0, 0, TAU); outline(3.5);
  ell(0, 8, 7, 5, BK);
  if (sleepy) { sleepyEye(-15, -6, 6, 3.5); sleepyEye(15, -6, 6, 3.5); } else { eye(-15, -6, 6, t, ph); eye(15, -6, 6, t, ph + .2); }
  smile(0, 16, 7, 3); cheek(-26, 8, 5); cheek(26, 8, 5);
  x.restore();
}
function bunnyHead(cx, cy, s, t, ph, sleepy = false, earSw = 0) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 14, -30); x.rotate(d * (.15 + earSw)); x.beginPath(); x.ellipse(0, -30, 12, 34, 0, 0, TAU); fill(); outline(4); ell(0, -28, 5, 22, BK); x.restore(); });
  disc(0, 0, 36, 5);
  if (sleepy) { sleepyEye(-13, -4, 6, 3.5); sleepyEye(13, -4, 6, 3.5); } else { eye(-13, -4, 6, t, ph); eye(13, -4, 6, t, ph + .2); }
  ell(0, 8, 5, 4, BK); smile(0, 13, 6, 3); cheek(-22, 8, 5); cheek(22, 8, 5);
  x.restore();
}

// 1. little tent: the flap opens, a bear cub peeks out and waves
function tent(t, sleepy = false) {
  const u = cyc(t, 20), open = sleepy ? 1 : sm(seg(u, .1, .3)) - sm(seg(u, .75, .92)), wave = sleepy ? 0 : Math.sin(cyc(t, 80) * TAU) * open;
  ground(170);
  // tent body
  path(() => { x.moveTo(-150, 108); x.lineTo(0, -112); x.lineTo(150, 108); }, 6);
  // door opening (black) behind the flap
  path(() => { x.moveTo(-78, 108); x.lineTo(0, -48); x.lineTo(78, 108); }, 4, BK);
  // bear cub in the door
  if (open > .05 || sleepy) { x.save(); x.beginPath(); x.moveTo(-78, 108); x.lineTo(0, -48); x.lineTo(78, 108); x.closePath(); x.clip();
    bearHead(0, 84 - 34 * open, .86, t, 1.2, sleepy);
    if (!sleepy) { x.save(); x.translate(54, 100 - 30 * open); x.rotate(-.6 + wave * .5); x.beginPath(); x.ellipse(0, -18, 11, 22, 0, 0, TAU); fill(); outline(4); x.restore(); }
    x.restore(); }
  // the flap (folds to the left as it opens)
  const fw = 78 * (1 - open * .88);
  path(() => { x.moveTo(-78, 108); x.lineTo(0, -48); x.lineTo(-78 + fw * 2, 108); }, 4);
  // seams, pegs + guy ropes, little flag on top
  x.beginPath(); x.moveTo(0, -112); x.lineTo(0, -48); line(3, BK);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 110, 20); x.lineTo(d * 178, 104); line(3); path(() => { x.moveTo(d * 172, 112); x.lineTo(d * 184, 112); x.lineTo(d * 178, 92); }, 3); });
  x.beginPath(); x.moveTo(0, -112); x.lineTo(0, -150); line(4); path(() => { x.moveTo(2, -150); x.lineTo(36, -140 + (sleepy ? 0 : wv(t, 40) * 4)); x.lineTo(2, -130); }, 3);
}
// 2. calm campfire (no smoke) with a marshmallow on a stick
function campfire(t) {
  ground(160);
  // logs
  [[-1, .35], [1, -.35]].forEach(([d, r]) => { x.save(); x.translate(0, 96); x.rotate(r); box(-80, -12, 160, 24, 12, 4); disc(d * 80, 0, 12, 4); dot(d * 80, 0, 5, BK); x.restore(); });
  // ring of stones
  [-110, -70, 70, 110].forEach(a => { x.beginPath(); x.ellipse(a, 104, 22, 14, 0, 0, TAU); fill(); outline(4); });
  // flames: three soft tongues that sway slowly (no flicker)
  [[-36, 70, .8, 0], [36, 70, .8, 2], [0, 100, 1, 1]].forEach(([a, h, s, ph]) => { const sw = wv(t + ph * 20, 30) * 10, gr = 1 + wv(t + ph * 30, 20) * .08;
    x.save(); x.translate(a, 86); x.scale(s, s * gr);
    path(() => { x.moveTo(-30, 0); x.quadraticCurveTo(-40, -h * .5, sw, -h); x.quadraticCurveTo(40, -h * .5, 30, 0); x.quadraticCurveTo(0, 12, -30, 0); }, 4);
    if (a !== 0) path(() => { x.moveTo(-14, -4); x.quadraticCurveTo(-18, -h * .3, sw * .5, -h * .55); x.quadraticCurveTo(18, -h * .3, 14, -4); }, 2, BK); x.restore(); });
  // smiling face on the middle flame
  face(0, 50, .6, t, 3.3);
  // marshmallow on a stick, slowly turning
  const r = wv(t, 20) * .06;
  x.save(); x.translate(210, 10); x.rotate(.25 + r);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(-150, 0); line(10, WH); x.beginPath(); x.moveTo(0, 0); x.lineTo(-150, 0); line(4, BK);
  x.save(); x.translate(-160, 0); x.rotate(cyc(t, 20) * TAU);
  box(-18, -16, 36, 32, 12, 4); x.restore(); dot(-160, 0, 5, BK);
  x.restore();
}
// 3. camping lantern swinging gently on a hook, soft rays
function lantern(t) {
  const sw = wv(t, 30) * .16;
  x.beginPath(); x.moveTo(-120, -150); x.lineTo(120, -150); line(8); x.beginPath(); x.moveTo(-120, -150); x.lineTo(120, -150); line(3, BK);
  x.save(); x.translate(0, -150); x.rotate(sw);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 30); line(4);
  // rays
  x.save(); x.translate(0, 120); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + wv(t, 10) * .1, rr = 120 + 14 * Math.sin(k * 3 + cyc(t, 40) * TAU);
    x.save(); x.globalAlpha *= .55; x.beginPath(); x.moveTo(Math.cos(a) * 92, Math.sin(a) * 92); x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); line(5); x.restore(); } x.restore();
  // handle
  x.beginPath(); x.arc(0, 52, 26, Math.PI, 0); line(9); x.beginPath(); x.arc(0, 52, 26, Math.PI, 0); line(3, BK);
  // cap, glass, base
  path(() => { x.moveTo(-40, 66); x.lineTo(40, 66); x.lineTo(30, 46); x.lineTo(-30, 46); }, 4);
  box(-36, 66, 72, 104, 14, 5);
  x.beginPath(); x.moveTo(-36, 100); x.lineTo(36, 100); x.moveTo(-36, 136); x.lineTo(36, 136); line(3, BK);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 18, 66); x.lineTo(d * 18, 170); line(3, BK); });
  // glowing flame with a face
  const g = 1 + wv(t, 20) * .06; x.save(); x.translate(0, 120); x.scale(g, g); path(() => { x.moveTo(-14, 16); x.quadraticCurveTo(-18, -8, 0, -26); x.quadraticCurveTo(18, -8, 14, 16); x.quadraticCurveTo(0, 22, -14, 16); }, 3, BK); x.restore();
  box(-44, 170, 88, 18, 8, 4);
  x.restore();
}
// 4. bunny snuggled in a sleeping bag that wiggles
function sleepingbag(t) {
  const w = wv(t, 30) * .05, ear = wv(t, 40) * .12;
  ground(170, 104);
  x.save(); x.translate(0, 40); x.rotate(w);
  path(() => { x.moveTo(-150, 30); x.quadraticCurveTo(-160, -40, -60, -46); x.lineTo(110, -40); x.quadraticCurveTo(160, -30, 156, 20); x.quadraticCurveTo(150, 60, 100, 60); x.lineTo(-110, 60); x.quadraticCurveTo(-150, 58, -150, 30); }, 6);
  // quilted lines + zip
  [-60, 0, 60].forEach(a => { x.beginPath(); x.moveTo(a, -40); x.quadraticCurveTo(a + 8, 10, a, 58); line(3, BK); });
  x.beginPath(); x.moveTo(-100, 8); x.lineTo(150, 8); x.setLineDash([6, 6]); line(3, BK); x.setLineDash([]);
  disc(150, 8, 7, 3);
  // pillow + bunny head
  x.beginPath(); x.ellipse(-150, -30, 46, 30, -.2, 0, TAU); fill(); outline(5);
  bunnyHead(-140, -50, .78, t, 2.1, false, ear);
  x.restore();
}
// 5. beaver paddling a canoe on soft ripples
function canoe(t) {
  const u = cyc(t, 40), pad = Math.sin(u * TAU), b = wv(t, 20) * 4;
  x.save(); x.translate(0, b);
  // beaver
  x.beginPath(); x.ellipse(0, -10, 44, 46, 0, 0, TAU); fill(); outline(5);
  ell(0, 4, 26, 26, BK);
  x.beginPath(); x.arc(0, -64, 34, 0, TAU); fill(); outline(5);
  [-1, 1].forEach(d => { disc(d * 26, -90, 9, 3); });
  eye(-12, -70, 6, t, 4.4); eye(12, -70, 6, t, 4.6);
  ell(0, -52, 12, 8, WH); x.beginPath(); x.ellipse(0, -52, 12, 8, 0, 0, TAU); outline(3); dot(0, -57, 4, BK);
  box(-7, -46, 14, 12, 3, 3); x.beginPath(); x.moveTo(0, -46); x.lineTo(0, -34); line(2, BK);
  // paddle (two-sided, sweeping)
  x.save(); x.translate(0, -10); x.rotate(.9 + pad * .35); x.beginPath(); x.moveTo(-110, 0); x.lineTo(110, 0); line(10, BK); x.beginPath(); x.moveTo(-110, 0); x.lineTo(110, 0); line(5);
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 120, 0, 22, 10, 0, 0, TAU); fill(); outline(4); }); x.restore();
  // canoe
  path(() => { x.moveTo(-170, 20); x.quadraticCurveTo(-120, 30, 0, 30); x.quadraticCurveTo(120, 30, 170, 20); x.quadraticCurveTo(140, 84, 0, 86); x.quadraticCurveTo(-140, 84, -170, 20); }, 5);
  x.beginPath(); x.moveTo(-140, 46); x.quadraticCurveTo(0, 56, 140, 46); line(3, BK);
  // flat tail at the back
  x.save(); x.translate(-150, 6); x.rotate(-.4 + wv(t, 40) * .1); x.beginPath(); x.ellipse(-20, 0, 30, 14, 0, 0, TAU); fill(); outline(4);
  for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(-34, k * 6); x.lineTo(-8, k * 6); line(2, BK); } x.restore();
  x.restore();
  ripples(98, 190, t, 20);
}
// 6. frog fishing from a rock – the float bobs
function fishfrog(t) {
  const u = cyc(t, 20), bob = Math.max(0, Math.sin(u * TAU * 2)) * sm(seg(u, .3, .4)) * (1 - sm(seg(u, .7, .8)));
  // rock + water
  path(() => { x.moveTo(-160, 90); x.quadraticCurveTo(-150, 20, -70, 16); x.quadraticCurveTo(10, 14, 20, 60); x.quadraticCurveTo(26, 80, 20, 90); }, 5);
  ripples(98, 190, t, 20);
  // frog sitting on the rock
  x.save(); x.translate(-80, -10);
  x.beginPath(); x.ellipse(0, 0, 46, 36, 0, 0, TAU); fill(); outline(5);
  [-22, 22].forEach((d, i) => { disc(d, -34, 16, 5); eye(d, -34, 7, t, 5.2 + i * .2); });
  smile(0, 4, 18, 4); cheek(-30, 6, 6); cheek(30, 6, 6);
  // little bobble hat
  path(() => { x.moveTo(-26, -50); x.quadraticCurveTo(0, -84, 26, -50); }, 4); disc(0, -78, 8, 3);
  // arms holding the rod
  x.beginPath(); x.moveTo(30, 6); x.lineTo(56, -6); line(10, BK); x.beginPath(); x.moveTo(30, 6); x.lineTo(56, -6); line(5);
  x.restore();
  // rod + line + float
  x.beginPath(); x.moveTo(-30, -14); x.quadraticCurveTo(60, -90, 140, -120); line(8, BK); x.beginPath(); x.moveTo(-30, -14); x.quadraticCurveTo(60, -90, 140, -120); line(4);
  const fy = 86 + bob * 10; x.beginPath(); x.moveTo(140, -120); x.lineTo(130, fy - 14); line(2);
  x.save(); x.translate(130, fy); disc(0, -6, 10, 3); x.beginPath(); x.moveTo(-10, -4); x.lineTo(10, -4); line(4, BK); x.restore();
  if (bob > .2) for (let k = 0; k < 2; k++) { x.beginPath(); x.ellipse(130, 96, 22 + k * 14 + bob * 6, 5 + k * 2, 0, 0, TAU); line(2.5); }
}
// 7. backpack with a squirrel peeking out of the top
function backpack(t) {
  const u = cyc(t, 20), pk = sm(seg(u, .15, .3)) - sm(seg(u, .75, .9));
  ground(150);
  // squirrel behind the flap
  x.save(); x.beginPath(); x.rect(-120, -200, 240, 150); x.clip();
  const sy = -40 - 60 * pk;
  // bushy tail
  x.beginPath(); x.moveTo(40, -40); x.quadraticCurveTo(110, -60 - 50 * pk, 70, -120 - 50 * pk); x.quadraticCurveTo(50, -150 - 50 * pk, 30, -120 - 50 * pk); line(26, BK); x.stroke(); line(18);
  disc(0, sy, 30, 5); [-1, 1].forEach(d => path(() => { x.moveTo(d * 14, sy - 24); x.lineTo(d * 24, sy - 48); x.lineTo(d * 28, sy - 18); }, 4));
  eye(-11, sy - 4, 5.5, t, 6.1); eye(11, sy - 4, 5.5, t, 6.3); dot(0, sy + 8, 4, BK); smile(0, sy + 12, 6, 3);
  x.save(); x.translate(26, sy + 22); disc(0, 0, 10, 3); path(() => { x.moveTo(-8, -6); x.quadraticCurveTo(0, -18, 8, -6); }, 3, BK); x.restore();
  x.restore();
  // pack body
  box(-100, -60, 200, 170, 34, 6);
  box(-60, 20, 120, 70, 18, 4);
  x.beginPath(); x.moveTo(-40, 40); x.lineTo(40, 40); line(3, BK);
  // flap with buckle straps
  path(() => { x.moveTo(-104, -40); x.quadraticCurveTo(0, -80, 104, -40); x.lineTo(96, 0); x.quadraticCurveTo(0, -24, -96, 0); }, 5);
  [-40, 40].forEach(a => { x.beginPath(); x.moveTo(a, -50); x.lineTo(a, 14); line(12, BK); x.beginPath(); x.moveTo(a, -50); x.lineTo(a, 14); line(6); box(a - 10, 2, 20, 16, 4, 3); });
  face(0, 58, .7, t, 6.7);
}
// 8. big compass whose needle swings and settles
function compass(t) {
  const u = cyc(t, 20), swing = Math.sin(u * TAU * 3) * Math.exp(-u * 4) * 1.2 + wv(t, 40) * .06;
  disc(0, 0, 130, 6); x.beginPath(); x.arc(0, 0, 110, 0, TAU); outline(4);
  box(-18, -152, 36, 26, 10, 4); disc(0, -162, 12, 4);
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, l = k % 4 ? 8 : 18; x.beginPath(); x.moveTo(Math.sin(a) * (106 - l), -Math.cos(a) * (106 - l)); x.lineTo(Math.sin(a) * 104, -Math.cos(a) * 104); line(k % 4 ? 3 : 5, BK); }
  starP(0, -76, 14, BK); [[76, 0], [0, 76], [-76, 0]].forEach(([a, b]) => dot(a, b, 6, BK));
  x.save(); x.rotate(swing);
  path(() => { x.moveTo(0, -84); x.lineTo(16, 0); x.lineTo(-16, 0); }, 3, BK);
  path(() => { x.moveTo(0, 84); x.lineTo(16, 0); x.lineTo(-16, 0); }, 4);
  x.restore();
  disc(0, 0, 10, 4);
  face(0, 40, .6, t, 7.4);
}
// 9. raccoon rocking in a hammock between two posts
function hammock(t) {
  const sw = wv(t, 30) * 14;
  [-1, 1].forEach(d => { box(d * 170 - 10, -80, 20, 200, 6, 4); });
  ground(200, 120);
  x.save(); x.translate(sw, 0);
  // hammock net
  x.beginPath(); x.moveTo(-160, -50); x.quadraticCurveTo(0, 90, 160, -50); x.quadraticCurveTo(0, 50, -160, -50); fill(); outline(5);
  for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(k * 36, 40 - Math.abs(k) * 12); x.lineTo(k * 30, 6 - Math.abs(k) * 6); line(2.5, BK); }
  // raccoon lying in it
  x.beginPath(); x.ellipse(20, 0, 70, 30, 0, 0, TAU); fill(); outline(5);
  // striped tail hanging over the edge
  x.save(); x.translate(90, 10); x.rotate(.6 + wv(t, 40) * .12); x.beginPath(); x.ellipse(0, 30, 16, 40, 0, 0, TAU); fill(); outline(4);
  [10, 30, 50].forEach(b => { x.save(); x.beginPath(); x.ellipse(0, 30, 15, 39, 0, 0, TAU); x.clip(); x.fillStyle = BK; x.fillRect(-20, b - 4, 40, 8); x.restore(); }); x.restore();
  // head with a mask
  x.save(); x.translate(-60, -24);
  [-1, 1].forEach(d => path(() => { x.moveTo(d * 16, -24); x.lineTo(d * 32, -50); x.lineTo(d * 38, -14); }, 4));
  x.beginPath(); x.arc(0, 0, 36, 0, TAU); fill(); outline(5);
  path(() => { x.moveTo(-34, -4); x.quadraticCurveTo(-20, -20, 0, -8); x.quadraticCurveTo(20, -20, 34, -4); x.quadraticCurveTo(20, 10, 0, 2); x.quadraticCurveTo(-20, 10, -34, -4); }, 2, BK);
  sleepyEye(-14, -6, 6, 3, WH); sleepyEye(14, -6, 6, 3, WH);
  dot(0, 12, 5, BK); smile(0, 16, 7, 3);
  x.restore();
  x.restore();
  // ropes
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 170, -74); x.lineTo(d * 160 + sw, -50); line(4); });
  zzz(t, -40, -80, 2);
}
// 10. jar of fireflies that twinkle
function fireflies(t) {
  // jar
  path(() => { x.moveTo(-80, -90); x.quadraticCurveTo(-100, -60, -100, 0); x.lineTo(-100, 90); x.quadraticCurveTo(-100, 120, -70, 120); x.lineTo(70, 120); x.quadraticCurveTo(100, 120, 100, 90); x.lineTo(100, 0); x.quadraticCurveTo(100, -60, 80, -90); }, 6, BK);
  x.beginPath(); x.moveTo(-80, -90); x.quadraticCurveTo(-100, -60, -100, 0); x.lineTo(-100, 90); x.quadraticCurveTo(-100, 120, -70, 120); x.lineTo(70, 120); x.quadraticCurveTo(100, 120, 100, 90); x.lineTo(100, 0); x.quadraticCurveTo(100, -60, 80, -90); line(6);
  box(-84, -118, 168, 30, 10, 5);
  x.beginPath(); x.moveTo(-84, -103); x.quadraticCurveTo(0, -95, 84, -103); line(3, BK);
  // a little shine on the glass
  x.beginPath(); x.moveTo(-74, -40); x.quadraticCurveTo(-82, 10, -74, 70); line(5);
  // fireflies inside: soft drifting dots that glow in turn
  for (let k = 0; k < 7; k++) { const a = cyc(t + k * 31, 10 + k % 3 * 2) * TAU, px = Math.cos(a + k) * (40 + k * 4), py = 20 + Math.sin(a * 2 + k) * (40 + k * 3);
    const g = .3 + .7 * Math.max(0, Math.sin(cyc(t + k * 17, 40) * TAU));
    x.save(); x.globalAlpha *= g * .5; dot(px, py, 14); x.restore(); dot(px, py, 6);
    x.save(); x.globalAlpha *= .8; x.beginPath(); x.ellipse(px - 7, py - 6, 6, 3, -.6, 0, TAU); x.ellipse(px + 7, py - 6, 6, 3, .6, 0, TAU); line(2); x.restore(); }
  face(0, 150, .7, t, 8.1);
}

// background: twinkling stars + little pine-tree silhouettes (white outlines) along the bottom
const TDY = +(process.env.THUMBDY || 0);
function bg(t) {
  [[70, 90], [150, 180], [56, 300], [900, 90], [820, 170], [910, 300], [250, 60], [710, 60]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 6 + k * 5); x.restore(); });
  const DUR = +(process.env.DUR || P), wk = TDY ? 0 : process.env.SUBSCRIBE ? Math.max(0, Math.min(1, (DUR - 12 - t) / 2)) : 1;
  if (wk > 0) { x.save(); x.globalAlpha *= wk * .5;
    [[70, .9], [138, .65], [826, .7], [892, .9]].forEach(([a, s]) => { x.save(); x.translate(a, 532); x.scale(s, s);
      x.beginPath(); x.moveTo(0, -120); x.lineTo(34, -60); x.lineTo(18, -60); x.lineTo(44, -14); x.lineTo(-44, -14); x.lineTo(-18, -60); x.lineTo(-34, -60); x.closePath(); line(3); x.restore(); });
    x.restore(); }
}
// outro: bear cub and bunny asleep in the tent under a crescent moon
function sleepyEnd(t) {
  crescent(40, -178, 40); fill(); sleepyEye(20, -178, 6, 3.5);
  [[-250, -150], [-170, -196], [300, -170], [380, -60]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  x.save(); x.translate(0, 40); x.scale(1.05, 1.05);
  ground(220);
  path(() => { x.moveTo(-190, 108); x.lineTo(0, -120); x.lineTo(190, 108); }, 6);
  path(() => { x.moveTo(-110, 108); x.lineTo(0, -16); x.lineTo(110, 108); }, 4, BK);
  x.save(); x.beginPath(); x.moveTo(-110, 108); x.lineTo(0, -16); x.lineTo(110, 108); x.closePath(); x.clip();
  bearHead(-34, 70, .7, t, 0, true); bunnyHead(36, 76, .6, t, 0, true);
  x.restore();
  x.restore();
  zzz(t, -60, -40, 2); zzz(t + 30, 80, -30, 2);
}
const up = f => t => { x.translate(0, -16 + TDY); f(t); };
L.scene({
  seed: 5353,
  figs: [[up(t => { x.translate(0, 10); tent(t); }), .8, 'sway'], [up(campfire), .82, 'sway'], [up(t => { x.translate(0, 20); lantern(t); }), .78, 'sway'],
         [up(sleepingbag), .84, 'sway'], [up(canoe), .8, 'sway'], [up(t => { x.translate(10, 0); fishfrog(t); }), .82, 'sway'],
         [up(t => { x.translate(0, 20); backpack(t); }), .8, 'sway'], [up(compass), .8, 'sway'], [up(t => { x.translate(0, 10); hammock(t); }), .8, 'sway'],
         [up(t => { x.translate(0, -10); fireflies(t); }), .8, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.45,
});
