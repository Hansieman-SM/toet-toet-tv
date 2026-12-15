// Daily B&W sensory #41 (THEMES #42): Aussie Friends – white Australian animals with gentle faces on black:
// a kangaroo mum with a joey peeking out of her pouch (the joey pops up and ducks down, the mum's ears twitch),
// a koala hugging a gum-tree trunk and slowly nibbling a leaf, a platypus paddling along with its flat bill and beaver tail,
// a round wombat waddling along, a kookaburra on a branch opening its beak in a happy laugh (head tipping back),
// an echidna sniffing with its long snout (spines rise and settle), an emu bobbing its long neck while it walks on the spot,
// a sugar glider floating down with its skin flaps spread like a little kite, a cockatoo raising and lowering its crest,
// and a frill-necked lizard slowly opening and closing its frill.
// Background: twinkling stars at the sides, a few drifting gum leaves, a soft grassy ground line.
// Outro: the koala and the joey asleep together in the fork of a gum tree under a crescent moon, z z z.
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
const shape = (pts, lw = 5) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); fill(); outline(lw); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
const stroke2 = (path, w, inner = 3) => { path(); line(w); path(); line(inner, BK); };   // white tube with a black core line
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
function grass(x0, x1, y, lw = 4) { x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); line(lw);
  for (let a = x0 + 20; a < x1; a += 46) { x.beginPath(); x.moveTo(a, y); x.lineTo(a - 6, y - 16); x.moveTo(a, y); x.lineTo(a + 2, y - 20); x.moveTo(a, y); x.lineTo(a + 9, y - 14); line(3); } }
function gumLeaf(px, py, rot, s = 1) { x.save(); x.translate(px, py); x.rotate(rot); x.scale(s, s);
  x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(22, -12, 52, 0); x.quadraticCurveTo(22, 12, 0, 0); fill(); outline(3.5);
  x.beginPath(); x.moveTo(4, 0); x.lineTo(46, 0); line(2, BK); x.restore(); }

// 1. kangaroo mum with a joey peeking out of the pouch
function kangaroo(t) {
  const k = cyc(t, 20), joey = k < .2 ? 0 : k < .32 ? Math.sin((k - .2) / .12 * Math.PI / 2) : k < .8 ? 1 : k < .9 ? Math.cos((k - .8) / .1 * Math.PI / 2) : 0;
  const tw = cyc(t, 36), ear = tw > .92 ? Math.sin((tw - .92) / .08 * Math.PI * 3) * .15 : 0;
  grass(-210, 210, 170);
  // tail
  x.beginPath(); x.moveTo(-50, 110); x.quadraticCurveTo(-150, 150, -200, 168); x.quadraticCurveTo(-140, 120, -40, 70); x.closePath(); fill(); outline(5);
  // big feet
  [[-20, 0], [20, 1]].forEach(([a]) => { x.beginPath(); x.roundRect(a - 30, 150, 92, 22, 11); fill(); outline(4.5); });
  // body
  x.beginPath(); x.moveTo(-60, 150); x.quadraticCurveTo(-90, 40, -20, -30); x.quadraticCurveTo(40, -70, 60, -20); x.quadraticCurveTo(90, 60, 60, 150); x.closePath(); fill(); outline(6);
  // haunch
  x.beginPath(); x.ellipse(-20, 110, 52, 44, 0, -Math.PI * .9, Math.PI * .4); line(4, BK);
  // joey (behind the pouch rim)
  x.save(); x.beginPath(); x.rect(-80, -120, 200, 186); x.clip();
  x.save(); x.translate(38, 90 - joey * 62);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 14, -26); x.rotate(d * .3); oval(0, -12, 8, 18, 0, 3.5); x.restore(); });
  oval(0, 0, 28, 24, 0, 4.5); eye(-9, -3, 5, t, 1.2); eye(9, -3, 5, t, 1.4); dot(0, 9, 3.5, BK); cheek(-16, 8, 4); cheek(16, 8, 4);
  x.restore(); x.restore();
  // pouch
  x.beginPath(); x.moveTo(-2, 66); x.quadraticCurveTo(40, 64, 74, 62); x.quadraticCurveTo(76, 130, 34, 136); x.quadraticCurveTo(0, 132, -2, 66); fill(); outline(5);
  x.beginPath(); x.moveTo(-2, 66); x.quadraticCurveTo(36, 76, 74, 62); line(4, BK);
  // little arms
  [[62, -10], [70, 2]].forEach(([a, b]) => { stroke2(() => { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 30, b + 4, a + 32, b + 26); }, 14, 3); });
  // head
  x.save(); x.translate(40, -70);
  [[-16, -1], [16, 1]].forEach(([a, d]) => { x.save(); x.translate(a, -40); x.rotate(d * .25 + (d > 0 ? ear : 0)); shape([[-14, 14], [0, -46], [14, 14]], 4.5);
    x.beginPath(); x.moveTo(-5, 6); x.lineTo(0, -28); x.lineTo(5, 6); line(3, BK); x.restore(); });
  x.beginPath(); x.ellipse(0, 0, 38, 34, 0, 0, TAU); fill(); outline(5.5);
  x.beginPath(); x.ellipse(30, 10, 26, 18, .2, 0, TAU); fill(); outline(4.5);
  eye(-6, -8, 7, t, .4); eye(18, -10, 6, t, .6); dot(50, 6, 5, BK); x.beginPath(); x.arc(38, 16, 8, .3, Math.PI - .4); line(3.5, BK); cheek(-14, 12, 6);
  x.restore();
}

// 2. koala hugging a gum-tree trunk, slowly nibbling a leaf
function koala(t) {
  const nib = Math.abs(Math.sin(t * 1.6)) * 4, nod = per(t, 10) * .05;
  // trunk with bark lines
  x.beginPath(); x.roundRect(-40, -230, 80, 460, 30); fill(); outline(6);
  for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(-20 + (i % 2) * 24, -200 + i * 70); x.quadraticCurveTo(-14 + (i % 2) * 24, -180 + i * 70, -18 + (i % 2) * 24, -160 + i * 70); line(3, BK); }
  // branch with leaves
  x.beginPath(); x.moveTo(30, -150); x.quadraticCurveTo(110, -170, 190, -210); line(16); x.beginPath(); x.moveTo(30, -150); x.quadraticCurveTo(110, -170, 190, -210); line(3, BK);
  [[90, -164, .4], [130, -184, -.5], [170, -200, .6]].forEach(([a, b, r], i) => gumLeaf(a, b, r + per(t + i * 9, 16) * .1, .9));
  x.save(); x.translate(-10, 20); x.rotate(nod);
  // back legs + body hugging the trunk
  x.beginPath(); x.ellipse(-20, 40, 70, 90, 0, 0, TAU); fill(); outline(6);
  [[-60, 110], [20, 110]].forEach(([a, b]) => { x.beginPath(); x.ellipse(a, b, 26, 18, 0, 0, TAU); fill(); outline(4.5); });
  // arms around the trunk
  [[-10, -16], [10, 40]].forEach(([a, b]) => { stroke2(() => { x.beginPath(); x.moveTo(a - 60, b); x.quadraticCurveTo(a, b - 16, a + 46, b + 4); }, 26, 3); });
  // head with big fluffy ears
  x.save(); x.translate(-30, -86);
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 62, -36, 36, 34, 0, 0, TAU); fill(); outline(5); x.beginPath(); x.ellipse(d * 62, -32, 18, 18, 0, 0, TAU); line(3, BK);
    for (let j = 0; j < 4; j++) { const a = -Math.PI * .9 + j * .45; x.beginPath(); x.moveTo(d * 62 + Math.cos(a) * d * 36, -36 + Math.sin(a) * 34); x.lineTo(d * 62 + Math.cos(a) * d * 46, -36 + Math.sin(a) * 42); line(3); } });
  x.beginPath(); x.ellipse(0, 0, 70, 58, 0, 0, TAU); fill(); outline(6);
  eye(-28, -8, 7, t, 1.9); eye(28, -8, 7, t, 2.1);
  x.beginPath(); x.ellipse(0, 12, 17, 24, 0, 0, TAU); fill(BK);
  x.save(); x.globalAlpha *= .6; x.beginPath(); x.ellipse(-5, 2, 5, 8, 0, 0, TAU); fill(); x.restore();
  smile(0, 38 + nib * .3, 8, 3.5, BK); cheek(-46, 18, 7); cheek(46, 18, 7);
  // leaf in the mouth corner
  gumLeaf(14, 44 + nib, .5, .6);
  x.restore(); x.restore();
}

// 3. platypus paddling along with its flat bill and beaver tail
function platypus(t) {
  const pad = Math.sin(t * 3), bob = Math.sin(t * 1.4) * 4;
  // water lines
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 80 / 3, 30); x.save(); x.globalAlpha *= .7 * (1 - k); x.beginPath(); x.ellipse(-60 - k * 80, 76, 40 + k * 80, 6 + k * 8, 0, 0, TAU); line(3); x.restore(); }
  x.beginPath(); x.moveTo(-220, 70); for (let a = -220; a <= 220; a += 40) x.quadraticCurveTo(a + 20, 62, a + 40, 70); line(4);
  x.save(); x.translate(0, bob);
  // tail
  x.save(); x.translate(-110, 30); x.rotate(per(t, 24) * .1); x.beginPath(); x.ellipse(-50, 0, 66, 30, 0, 0, TAU); fill(); outline(5);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.moveTo(-90 + j * 22, -14 + i * 14); x.lineTo(-80 + j * 22, -8 + i * 14); line(2.5, BK); }
  x.restore();
  // webbed feet paddling
  [[-50, 1], [60, -1]].forEach(([a, d]) => { x.save(); x.translate(a, 50); x.rotate(pad * d * .4); x.beginPath(); x.moveTo(0, 0); x.lineTo(-22, 34); x.quadraticCurveTo(0, 26, 22, 34); x.closePath(); fill(); outline(4); x.restore(); });
  // body
  x.beginPath(); x.ellipse(0, 20, 120, 48, 0, 0, TAU); fill(); outline(6);
  x.beginPath(); x.ellipse(-10, 30, 80, 22, 0, .2, Math.PI - .2); line(3, BK);
  // head + bill
  x.save(); x.translate(118, -4);
  x.beginPath(); x.ellipse(0, 0, 44, 38, 0, 0, TAU); fill(); outline(5);
  x.beginPath(); x.moveTo(30, -12); x.quadraticCurveTo(110, -26, 116, 6); x.quadraticCurveTo(110, 30, 30, 16); x.closePath(); fill(); outline(5);
  x.save(); x.globalAlpha *= .5; x.beginPath(); x.ellipse(78, 2, 28, 9, 0, 0, TAU); fill(BK); x.restore();
  dot(100, -6, 3, BK); dot(106, -2, 3, BK);
  eye(4, -10, 7, t, 2.8); x.beginPath(); x.arc(40, 12, 12, .5, Math.PI - .6); line(3, BK); cheek(-12, 12, 6);
  x.restore();
  x.restore();
}

// 4. round wombat waddling along on the spot
function wombat(t) {
  const st = Math.sin(t * 3.4), sway = st * .05, bob = Math.abs(st) * 5;
  grass(-210, 210, 150);
  x.save(); x.translate(0, 20 - bob); x.rotate(sway);
  [[-70, 1], [-30, -1], [40, 1], [80, -1]].forEach(([a, d]) => { x.beginPath(); x.roundRect(a - 16 + d * st * 4, 70, 32, 46, 12); fill(); outline(4.5);
    for (let j = -1; j <= 1; j++) dot(a + d * st * 4 + j * 8, 116, 3, BK); });
  x.beginPath(); x.ellipse(0, 20, 130, 86, 0, 0, TAU); fill(); outline(6);
  for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(-90 + i * 34, -40 + Math.abs(i - 2) * 8); x.lineTo(-84 + i * 34, -28 + Math.abs(i - 2) * 8); line(3, BK); }
  // head
  x.save(); x.translate(112, -8);
  [-1, 1].forEach(d => { x.save(); x.translate(-14 + d * 26, -50); x.rotate(d * .3); oval(0, -8, 13, 16, 0, 4); x.restore(); });
  x.beginPath(); x.ellipse(0, 0, 64, 56, 0, 0, TAU); fill(); outline(5.5);
  x.beginPath(); x.moveTo(28, -6); x.quadraticCurveTo(46, -20, 64, -6); x.quadraticCurveTo(70, 14, 46, 16); x.quadraticCurveTo(22, 14, 28, -6); x.closePath(); fill(BK);
  x.save(); x.globalAlpha *= .6; x.beginPath(); x.ellipse(40, -4, 7, 4, 0, 0, TAU); fill(); x.restore();
  eye(-14, -14, 7, t, 3.1); eye(16, -18, 6, t, 3.3); x.beginPath(); x.arc(40, 30, 10, .4, Math.PI - .5); line(3.5, BK); cheek(-24, 14, 7);
  x.restore();
  x.restore();
}

// 5. kookaburra on a branch, laughing with its head tipping back
function kookaburra(t) {
  const k = cyc(t, 24), laugh = k > .55 && k < .85 ? Math.abs(Math.sin((k - .55) / .3 * Math.PI * 4)) : 0, tip = k > .55 && k < .85 ? Math.sin((k - .55) / .3 * Math.PI) * .35 : 0;
  // branch
  x.beginPath(); x.moveTo(-220, 110); x.quadraticCurveTo(0, 96, 220, 116); line(22); x.beginPath(); x.moveTo(-220, 110); x.quadraticCurveTo(0, 96, 220, 116); line(4, BK);
  gumLeaf(-180, 100, -2.4, 1); gumLeaf(170, 112, -.5, 1);
  // feet
  [[-14], [16]].forEach(([a]) => { for (let j = -1; j <= 1; j++) { x.beginPath(); x.moveTo(a, 86); x.lineTo(a + j * 9, 104); line(4); } });
  // tail
  x.beginPath(); x.moveTo(-30, 60); x.lineTo(-100, 170); x.lineTo(-70, 176); x.lineTo(-6, 70); x.closePath(); fill(); outline(4.5);
  for (let j = 1; j < 4; j++) { x.beginPath(); x.moveTo(-30 - j * 16, 64 + j * 26); x.lineTo(-10 - j * 14, 70 + j * 24); line(2.5, BK); }
  // body + wing
  x.beginPath(); x.ellipse(0, 20, 62, 76, 0, 0, TAU); fill(); outline(6);
  x.beginPath(); x.ellipse(-22, 20, 40, 58, .25, 0, TAU); fill(); outline(4.5);
  for (let j = 0; j < 4; j++) dot(-30 + (j % 2) * 16, -6 + j * 18, 4, BK);
  // head
  x.save(); x.translate(10, -66); x.rotate(-tip);
  x.beginPath(); x.ellipse(0, 0, 54, 46, 0, 0, TAU); fill(); outline(5.5);
  x.beginPath(); x.moveTo(-40, -6); x.quadraticCurveTo(-10, 4, 20, -8); line(3.5, BK);   // eye stripe
  // beak: upper + lower (opens with the laugh)
  x.save(); x.translate(36, 6);
  x.beginPath(); x.moveTo(0, -12); x.lineTo(84, -4); x.lineTo(0, 4); x.closePath(); fill(); outline(4.5);
  x.save(); x.rotate(laugh * .35); x.beginPath(); x.moveTo(0, 4); x.lineTo(70, 6); x.lineTo(0, 16); x.closePath(); fill(); outline(4.5); x.restore();
  x.restore();
  if (laugh > .2) sleepyEye(6, -10, 8, 4.5); else eye(6, -12, 7, t, .7);
  cheek(-8, 14, 6);
  x.restore();
  // little 'ha ha' notes while laughing
  if (laugh > 0) for (let i = 0; i < 3; i++) { const kk = ((k - .55) / .3 * 3 + i / 3) % 1; x.save(); x.globalAlpha *= Math.sin(Math.PI * kk) * .9;
    x.font = C.FONT(26); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('ha', 140 + kk * 40, -110 - kk * 70 + i * 6); x.restore(); }
}

// 6. echidna sniffing with its long snout, spines rising and settling
function echidna(t) {
  const sn = cyc(t, 30), sniff = sn > .7 ? Math.abs(Math.sin((sn - .7) / .3 * Math.PI * 4)) * 6 : 0, puff = .5 + .5 * per(t, 12);
  grass(-210, 210, 130);
  x.save(); x.translate(-10, 30);
  // spines (behind the body outline)
  for (let i = 0; i < 15; i++) { const a = Math.PI * (1.05 + i * .065), r0 = 92, len = 36 + puff * 14 + (i % 2) * 8;
    const bx = Math.cos(a) * r0 * 1.2, by = Math.sin(a) * r0 * .8 + 30;
    x.save(); x.translate(bx, by); x.rotate(a + Math.PI / 2); shape([[-8, 0], [0, -len], [8, 0]], 3.5); x.restore(); }
  x.beginPath(); x.ellipse(0, 30, 110, 72, 0, 0, TAU); fill(); outline(6);
  for (let i = 0; i < 8; i++) dot(-70 + i * 20, 0 + Math.abs(i - 3.5) * 5, 3, BK);
  [[-60], [-20], [40], [74]].forEach(([a]) => { x.beginPath(); x.roundRect(a - 12, 84, 24, 30, 10); fill(); outline(4); });
  // face + long snout
  x.save(); x.translate(98, 34);
  x.beginPath(); x.ellipse(0, 0, 38, 32, 0, 0, TAU); fill(); outline(5);
  x.beginPath(); x.moveTo(26, -8); x.quadraticCurveTo(80, -8 + sniff * .4, 104, 4 + sniff); x.quadraticCurveTo(80, 10, 26, 12); x.closePath(); fill(); outline(4.5);
  dot(104, 4 + sniff, 4, BK);
  eye(4, -6, 6.5, t, 1.5); smile(16, 10, 6, 3); cheek(-10, 10, 5);
  x.restore();
  // sniff puffs
  if (sniff > 1) for (let i = 0; i < 3; i++) { x.save(); x.globalAlpha *= .5; dot(222 + i * 12, 44 + Math.sin(t * 9 + i) * 6, 3 + i); x.restore(); }
  x.restore();
}

// 7. emu bobbing its long neck while it walks on the spot
function emu(t) {
  const st = Math.sin(t * 2.8), bob = Math.abs(st) * 6, neck = per(t, 16) * 16;
  grass(-210, 210, 196);
  // legs
  [[-24, 1], [24, -1]].forEach(([a, d]) => { const kx = a + d * st * 10;
    x.beginPath(); x.moveTo(a, 60); x.lineTo(kx - 6, 130); x.lineTo(a, 190); line(12); x.beginPath(); x.moveTo(a, 60); x.lineTo(kx - 6, 130); x.lineTo(a, 190); line(3, BK);
    [-1, 0, 1].forEach(j => { x.beginPath(); x.moveTo(a, 190); x.lineTo(a + 16 + j * 12, 196); line(5); }); });
  x.save(); x.translate(0, -bob);
  // shaggy body
  x.beginPath(); x.ellipse(0, 10, 110, 70, 0, 0, TAU); fill(); outline(6);
  for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(-90 + i * 26, 50); x.quadraticCurveTo(-84 + i * 26, 70, -96 + i * 26, 82); line(4); x.beginPath(); x.moveTo(-90 + i * 26, 50); x.quadraticCurveTo(-84 + i * 26, 70, -96 + i * 26, 82); line(2, BK); }
  for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(-70 + i * 40, -20); x.quadraticCurveTo(-60 + i * 40, 0, -72 + i * 40, 20); line(3, BK); }
  // neck + head
  stroke2(() => { x.beginPath(); x.moveTo(70, -10); x.quadraticCurveTo(110 + neck * .3, -80, 90 + neck, -170); }, 30, 3);
  x.save(); x.translate(90 + neck, -184);
  x.beginPath(); x.ellipse(0, 0, 34, 28, 0, 0, TAU); fill(); outline(5);
  x.beginPath(); x.moveTo(26, -6); x.quadraticCurveTo(56, 0, 58, 6); x.quadraticCurveTo(52, 12, 26, 10); x.closePath(); fill(); outline(4);
  for (let j = 0; j < 3; j++) { x.beginPath(); x.moveTo(-16 + j * 10, -26); x.lineTo(-20 + j * 10, -38); line(3); }
  eye(4, -6, 7, t, 2.4); cheek(-10, 10, 5);
  x.restore();
  x.restore();
}

// 8. sugar glider floating down with its skin flaps spread like a little kite
function glider(t) {
  const k = cyc(t, 24), fl = Math.sin(k * TAU * 2) * .08, sway = Math.sin(k * TAU) * 30;
  x.save(); x.translate(sway, Math.sin(k * TAU * 2) * 14); x.rotate(fl);
  // tail
  x.beginPath(); x.moveTo(0, 60); x.bezierCurveTo(-10, 120, 40, 150, 20, 200); line(22); x.beginPath(); x.moveTo(0, 60); x.bezierCurveTo(-10, 120, 40, 150, 20, 200); line(3, BK);
  // skin flaps (kite) with little hands + feet at the corners
  x.beginPath(); x.moveTo(-40, -30); x.quadraticCurveTo(-170, -50, -160, -60); x.quadraticCurveTo(-150, 20, -140, 70); x.quadraticCurveTo(-60, 60, -30, 60);
  x.lineTo(30, 60); x.quadraticCurveTo(60, 60, 140, 70); x.quadraticCurveTo(150, 20, 160, -60); x.quadraticCurveTo(170, -50, 40, -30); x.closePath(); fill(); outline(6);
  [[-160, -60], [160, -60], [-140, 70], [140, 70]].forEach(([a, b]) => { disc(a, b, 11, 4); });
  x.beginPath(); x.moveTo(-150, -50); x.quadraticCurveTo(-90, 0, -132, 62); line(3, BK); x.beginPath(); x.moveTo(150, -50); x.quadraticCurveTo(90, 0, 132, 62); line(3, BK);
  // body stripe
  x.beginPath(); x.ellipse(0, 14, 44, 58, 0, 0, TAU); fill(); outline(5);
  x.beginPath(); x.moveTo(0, -36); x.lineTo(0, 60); line(6, BK);
  // head with big round ears + big eyes
  x.save(); x.translate(0, -70);
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 34, -30, 18, 22, d * .4, 0, TAU); fill(); outline(4.5); x.beginPath(); x.ellipse(d * 34, -28, 8, 12, d * .4, 0, TAU); line(3, BK); });
  x.beginPath(); x.ellipse(0, 0, 50, 40, 0, 0, TAU); fill(); outline(5.5);
  x.beginPath(); x.moveTo(0, -38); x.lineTo(0, -6); line(5, BK);
  eye(-20, -2, 10, t, .5); eye(20, -2, 10, t, .7); dot(0, 16, 5, BK); smile(0, 20, 7, 3); cheek(-34, 16, 6); cheek(34, 16, 6);
  x.restore();
  x.restore();
}

// 9. cockatoo on a perch raising and lowering its crest
function cockatoo(t) {
  const k = cyc(t, 20), crest = k > .4 && k < .8 ? Math.sin((k - .4) / .4 * Math.PI) : 0, bob = per(t, 30) * 4;
  x.beginPath(); x.moveTo(-200, 150); x.lineTo(200, 150); line(20); x.beginPath(); x.moveTo(-200, 150); x.lineTo(200, 150); line(4, BK);
  [[-16], [16]].forEach(([a]) => { for (let j = -1; j <= 1; j += 2) { x.beginPath(); x.moveTo(a, 124); x.quadraticCurveTo(a + j * 12, 140, a + j * 10, 156); line(5); } });
  x.save(); x.translate(0, bob);
  // tail
  x.beginPath(); x.moveTo(-30, 100); x.lineTo(-56, 200); x.lineTo(-10, 196); x.lineTo(10, 100); x.closePath(); fill(); outline(4.5);
  // body + wing
  x.beginPath(); x.ellipse(0, 40, 66, 90, 0, 0, TAU); fill(); outline(6);
  x.beginPath(); x.ellipse(-26, 50, 40, 66, .2, 0, TAU); fill(); outline(4.5);
  for (let j = 0; j < 3; j++) { x.beginPath(); x.moveTo(-50, 30 + j * 24); x.quadraticCurveTo(-30, 40 + j * 24, -10, 30 + j * 24); line(2.5, BK); }
  // head with crest
  x.save(); x.translate(10, -60);
  for (let i = 0; i < 5; i++) { const a = -2.2 + i * .22 + crest * (.6 - i * .05) * (i < 3 ? 1 : .6); x.save(); x.translate(-10, -20); x.rotate(a + Math.PI / 2);
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-12, -46 - crest * 20, 0, -70 - crest * 30 + i * 6); x.quadraticCurveTo(12, -46 - crest * 20, 0, 0); fill(); outline(4); x.restore(); }
  x.beginPath(); x.ellipse(0, 0, 50, 44, 0, 0, TAU); fill(); outline(5.5);
  // curved beak
  x.beginPath(); x.moveTo(34, -14); x.quadraticCurveTo(76, -14, 66, 24); x.quadraticCurveTo(54, 10, 34, 14); x.closePath(); fill(); outline(4.5); x.save(); x.globalAlpha *= .5; x.beginPath(); x.moveTo(36, -8); x.quadraticCurveTo(60, -8, 60, 14); line(6, BK); x.restore();
  disc(10, -8, 12, 3.5); eye(10, -8, 6, t, 1.1); cheek(-10, 16, 7);
  x.restore();
  x.restore();
}

// 10. frill-necked lizard slowly opening and closing its frill
function frillLizard(t) {
  const k = cyc(t, 16), open = k < .3 ? 0 : k < .45 ? Math.sin((k - .3) / .15 * Math.PI / 2) : k < .75 ? 1 : k < .9 ? Math.cos((k - .75) / .15 * Math.PI / 2) : 0;
  x.beginPath(); x.moveTo(-200, 150); x.quadraticCurveTo(-120, 100, 0, 104); x.quadraticCurveTo(140, 100, 200, 150); x.closePath(); fill(); outline(6);   // rock
  for (let i = 0; i < 3; i++) dot(-80 + i * 70, 128, 6, BK);
  x.save(); x.translate(-20, 40);
  // tail curling down the rock
  x.beginPath(); x.moveTo(-60, 50); x.bezierCurveTo(-140, 60, -170, 90, -150, 120); line(18); x.beginPath(); x.moveTo(-60, 50); x.bezierCurveTo(-140, 60, -170, 90, -150, 120); line(3, BK);
  // legs
  [[-40, 60], [40, 60]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b - 10); x.lineTo(a + 10, b + 14); line(12); x.beginPath(); x.moveTo(a, b - 10); x.lineTo(a + 10, b + 14); line(3, BK);
    for (let j = -1; j <= 1; j++) { x.beginPath(); x.moveTo(a + 10, b + 14); x.lineTo(a + 10 + j * 10, b + 24); line(4); } });
  x.beginPath(); x.ellipse(0, 30, 80, 34, -.1, 0, TAU); fill(); outline(5.5);
  for (let i = 0; i < 4; i++) dot(-40 + i * 24, 22, 4, BK);
  // frill (behind the head)
  x.save(); x.translate(84, -20);
  const R = 30 + open * 80;
  if (open > .02) { x.beginPath(); for (let i = 0; i <= 10; i++) { const a = -Math.PI * .95 + i * Math.PI * 1.9 / 10, rr = R * (i % 2 ? .84 : 1); i ? x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : x.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    x.closePath(); fill(); outline(5);
    for (let i = 0; i < 6; i++) { const a = -Math.PI * .85 + i * Math.PI * 1.7 / 5; x.beginPath(); x.moveTo(Math.cos(a) * 30, Math.sin(a) * 30); x.lineTo(Math.cos(a) * R * .8, Math.sin(a) * R * .8); line(3, BK); } }
  // head
  x.beginPath(); x.ellipse(10, 0, 44, 30, 0, 0, TAU); fill(); outline(5);
  eye(16, -8, 7, t, 2.7); x.beginPath(); x.arc(30, 8, 12, .3, Math.PI * .65); line(3.5, BK); cheek(0, 12, 5);
  x.restore();
  x.restore();
}

function bg(t) {
  // drifting gum leaves
  for (let i = 0; i < 5; i++) { const k = cyc(t + hash(i + 7) * P, 2 + (i % 2));
    const sx = 60 + hash(i + 21) * 840 + Math.sin(k * TAU * 2 + i) * 30, sy = -30 + k * 600;
    x.save(); x.globalAlpha *= .3 * Math.sin(Math.PI * k); gumLeaf(sx, sy, k * TAU + i, .55); x.restore(); }
  for (let i = 0; i < 12; i++) { const tw = .5 + .5 * per(t + i * 13, 8 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (310 + hash(i + 171) * 150), sy = 30 + hash(i + 207) * 260;
    x.save(); x.globalAlpha *= .3 + .7 * tw; sparkle(sx, sy, 4 + tw * 3); x.restore(); }
  // soft grassy ground line
  x.beginPath(); x.moveTo(0, 504); x.lineTo(960, 504); line(3);
  for (let i = 0; i < 14; i++) { const a = 30 + i * 70 + hash(i + 90) * 20; x.save(); x.globalAlpha *= .5; x.beginPath(); x.moveTo(a, 504); x.lineTo(a - 5, 490); x.moveTo(a, 504); x.lineTo(a + 4, 488); line(2.5); x.restore(); }
}

// outro: koala and joey asleep together in the fork of a gum tree under a crescent moon
function sleepyEnd(t) {
  x.save(); x.translate(240, -160); crescent(0, 0, 44); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  [[-240, -150], [-170, -90], [170, -40], [40, -190]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 6 + k * 6); x.restore(); });
  // tree fork
  x.beginPath(); x.moveTo(-40, 200); x.lineTo(-30, 40); x.quadraticCurveTo(-90, -40, -150, -120); x.lineTo(-120, -132); x.quadraticCurveTo(-60, -60, 0, 10);
  x.quadraticCurveTo(60, -60, 120, -132); x.lineTo(150, -120); x.quadraticCurveTo(90, -40, 30, 40); x.lineTo(40, 200); x.closePath(); fill(); outline(6);
  [[-150, -130, -2.2], [-120, -150, -1.4], [130, -140, -1], [160, -126, -.3]].forEach(([a, b, r]) => gumLeaf(a, b, r, .9));
  // sleeping koala (round, curled) with the joey snuggled next to it
  x.save(); x.translate(0, 10);
  x.beginPath(); x.ellipse(0, 0, 76, 56, 0, 0, TAU); fill(); outline(6);
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(-30 + d * 44, -54, 24, 22, 0, 0, TAU); fill(); outline(4.5); });
  x.beginPath(); x.ellipse(-30, -24, 52, 40, 0, 0, TAU); fill(); outline(5);
  sleepyEye(-50, -28, 7, 4); sleepyEye(-14, -28, 7, 4); x.beginPath(); x.ellipse(-32, -14, 10, 13, 0, 0, TAU); fill(BK); cheek(-62, -12, 6);
  // joey
  x.save(); x.translate(56, 20);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 12, -30); x.rotate(d * .3); oval(0, -10, 7, 16, 0, 3.5); x.restore(); });
  oval(0, 0, 30, 26, 0, 4.5); sleepyEye(-9, -2, 5, 3); sleepyEye(9, -2, 5, 3); dot(0, 8, 3, BK);
  x.restore();
  x.restore();
  zzz(t, 40, -90);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -30 + TDY); f(t); };
L.scene({
  seed: 4242,
  figs: [[up(kangaroo), .72, 'sway'], [up(koala), .66, 'sway'], [up(platypus), .78, 'sway'], [up(wombat), .82, 'sway'], [up(kookaburra), .74, 'sway'],
         [up(echidna), .82, 'sway'], [up(emu), .70, 'sway'], [up(glider), .74, 'sway'], [up(cockatoo), .70, 'sway'], [up(frillLizard), .80, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
