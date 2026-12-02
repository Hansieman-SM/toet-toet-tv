// Learning series #25 (THEMES #23) – "Can You Find It?" (December): I Spy in the Toy Shop Window with Little Truck Toet.
// A snowy December evening at soft dusk. Little Truck Toet (electric, no exhaust) parks in front of a cosy brick toy shop: striped
// snowy awning with fairy lights, a wooden 'TOY SHOP' sign, a green door with a wreath, a warm street lamp. Behind the big lit window
// stand three shelves with twelve friendly toys (kite, robot, doll's house, rocket, teddy bear, xylophone, drum, rubber duck, spinning
// top, train, beach ball, rocking horse – all own designs). Per round (13 s): a picture card with the dark silhouette of a toy appears,
// "Can you find the TRAIN?" at the top, a slow 3-dot pause (one dot per second) so children can look and point, then the shop dims, a
// soft golden spotlight finds the toy, it wiggles with its own sound, the silhouette card turns into the coloured toy, the word appears
// big ("Train!") and Toet hops and beeps happily; found toys keep a little twinkling star. Seven rounds (train, teddy bear, rocket, duck,
// robot, drum, ball), slow recap of all seven, "Bye-bye, toys!" and Toet rolls away before the subscribe pill appears.
// New music: ispy_long (wind-up music-box lead, glockenspiel echo canon, muted 'con sordino' strings, pizzicato bass, clock tick-tock; 4/4 in G).
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, mix, INK } = C;

const TB = !!process.env.THUMBBG;
const SCL = (+(process.env.OW || 1920)) / W;
const BX = 98;
const SEG = 13, Q0 = .4, D0 = 3.6, ANS = 7.2, END = 12.3;
// window + shelves
const WX0 = 372, WX1 = 822, WY0 = 170, WY1 = 420;
const COLX = [428, 541, 653, 766], ROWY = [247, 330, 411];
const GRID = [['kite', 'robot', 'house', 'rocket'], ['teddy', 'xylo', 'drum', 'duck'], ['top', 'train', 'ball', 'horse']];
const POS = {}; GRID.forEach((r, ri) => r.forEach((k, ci) => { POS[k] = [COLX[ci], ROWY[ri]]; }));
const TS = .92;                                   // toy scale on the shelves
// rounds: [toy, NAME in the question, word, toy sound]
const ROUNDS = [
  ['train', 'TRAIN', 'Train!', 'toot:0.7'], ['teddy', 'TEDDY BEAR', 'Teddy bear!', 'squeak'], ['rocket', 'ROCKET', 'Rocket!', 'whoosh'],
  ['duck', 'DUCK', 'Duck!', 'quack'], ['robot', 'ROBOT', 'Robot!', 'beep:900'], ['drum', 'DRUM', 'Drum!', 'drum'], ['ball', 'BALL', 'Ball!', 'boing'],
];
const WCOL = ['#e03131', '#a0522d', '#1971c2', '#e8a100', '#5f3dc4', '#c2255c', '#2b8a3e'];
const CHIMES = ['G5', 'A5', 'B5', 'C6', 'D6', 'E6', 'F#6'];

// ---------- drawing helpers on a switchable context g (main canvas or the silhouette canvas) ----------
let g = x;
const st = (lw = 3) => { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; };
function E(cx, cy, rx, ry, fill, lw = 3, rot = 0) { g.beginPath(); g.ellipse(cx, cy, Math.max(.1, rx), Math.max(.1, ry), rot, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { st(lw); g.stroke(); } }
const O = (cx, cy, r, fill, lw = 3) => E(cx, cy, r, r, fill, lw);
function R(a, b, w, h, r, fill, lw = 3) { g.beginPath(); g.roundRect(a, b, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { st(lw); g.stroke(); } }
function P(pts, fill, lw = 3) { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { st(lw); g.stroke(); } }
function L(pts, lw = 3, col = INK) { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
const eyes = (dx, y, r = 3.2) => { O(-dx, y, r, INK, 0); O(dx, y, r, INK, 0); O(-dx + .9, y - 1.1, r * .35, '#fff', 0); O(dx + .9, y - 1.1, r * .35, '#fff', 0); };
const smile = (cx, y, r = 5) => { g.beginPath(); g.arc(cx, y, r, .3, Math.PI - .3); st(2.2); g.stroke(); };
const cheeks = (dx, y) => { O(-dx, y, 3, 'rgba(255,110,130,.45)', 0); O(dx, y, 3, 'rgba(255,110,130,.45)', 0); };

// ---------- the twelve toys (origin = bottom centre, ~70 high, <= ~92 wide); o.a = active (wiggle phase) ----------
const TOY = {
  train(o) {
    R(-42, -54, 32, 42, 5, '#e03131');                           // cab
    R(-46, -60, 40, 9, 4, '#343a40');                            // roof
    R(-36, -48, 20, 16, 4, '#fff3bf', 2.5);                      // cab window
    R(-12, -38, 50, 26, 10, '#1c7ed6');                          // boiler
    R(18, -54, 12, 17, 3, '#343a40');                            // chimney
    O(38, -25, 6, '#ffd43b', 2.5);                               // lamp
    g.fillStyle = '#ffd43b'; g.fillRect(-12, -27, 50, 4);
    R(-48, -14, 92, 7, 3, '#495057', 2.5);
    [-30, -2, 26].forEach(w => { O(w, -8, 9, '#343a40', 2.5); O(w, -8, 3.5, '#ced4da', 0); });
    eyes(5, -32, 2.6); g.save(); g.translate(14, 0); smile(0, -27, 4); g.restore();
  },
  teddy(o) {
    const B = '#b9773e', LT = '#f1c896';
    E(-17, -8, 11, 8, B); E(17, -8, 11, 8, B); E(-19, -8, 5, 4, LT, 0); E(19, -8, 5, 4, LT, 0);
    E(0, -24, 21, 20, B);                                        // body
    E(0, -20, 12, 12, LT, 0);
    E(-21, -30, 7, 12, B, 3, .5); E(21, -30, 7, 12, B, 3, -.5);  // arms
    O(-13, -62, 7, B); O(13, -62, 7, B); O(-13, -62, 3.5, LT, 0); O(13, -62, 3.5, LT, 0);
    O(0, -49, 16, B);                                            // head
    E(0, -44, 8, 6, LT, 2);
    O(0, -47, 2.8, INK, 0); eyes(6, -52, 2.6); smile(0, -44, 3);
    P([[0, -32], [-10, -37], [-10, -27]], '#e03131', 2); P([[0, -32], [10, -37], [10, -27]], '#e03131', 2); O(0, -32, 2.6, '#c92a2a', 1.5);
  },
  drum(o) {
    const hit = o.a ? Math.abs(Math.sin(o.a * 16)) * 6 : 0;
    g.beginPath(); g.moveTo(-30, -44); g.lineTo(-30, -10); g.ellipse(0, -10, 30, 8, 0, Math.PI, 0, true); g.lineTo(30, -44); g.closePath();
    g.fillStyle = '#e64980'; g.fill(); st(3); g.stroke();
    L([[-30, -40], [-20, -16], [-10, -40], [0, -16], [10, -40], [20, -16], [30, -40]], 2.5, '#fff');
    E(0, -44, 30, 8, '#fff8e7');
    E(0, -10, 30, 8, null, 3);
    g.save(); g.translate(-12, -54 - hit); g.rotate(-.7); L([[0, 0], [0, -22]], 3.5, '#8d5524'); O(0, -24, 4, '#ffd43b', 2); g.restore();
    g.save(); g.translate(12, -54 - hit * .6); g.rotate(.7); L([[0, 0], [0, -22]], 3.5, '#8d5524'); O(0, -24, 4, '#ffd43b', 2); g.restore();
  },
  rocket(o) {
    if (o.a) { const f = 8 + Math.sin(o.a * 30) * 3; P([[-7, -6], [0, -6 + f + 6], [7, -6]], '#ffa94d', 2); }
    P([[-14, -24], [-26, -6], [-12, -10]], '#e03131'); P([[14, -24], [26, -6], [12, -10]], '#e03131');
    g.beginPath(); g.moveTo(0, -76); g.bezierCurveTo(18, -62, 16, -30, 12, -8); g.lineTo(-12, -8); g.bezierCurveTo(-16, -30, -18, -62, 0, -76); g.closePath();
    g.fillStyle = '#f8f9fa'; g.fill(); st(3); g.stroke();
    g.save(); g.clip(); g.fillStyle = '#e03131'; g.fillRect(-20, -80, 40, 18); g.restore();
    g.beginPath(); g.moveTo(0, -76); g.bezierCurveTo(18, -62, 16, -30, 12, -8); g.lineTo(-12, -8); g.bezierCurveTo(-16, -30, -18, -62, 0, -76); g.closePath(); st(3); g.stroke();
    O(0, -44, 7.5, '#74c0fc', 2.5); O(-2, -46, 2.2, '#fff', 0);
    R(-9, -12, 18, 6, 2, '#868e96', 2);
  },
  duck(o) {
    E(4, -18, 29, 17, '#ffd43b');
    g.beginPath(); g.moveTo(26, -22); g.quadraticCurveTo(38, -34, 34, -14); g.closePath(); g.fillStyle = '#ffd43b'; g.fill(); st(2.5); g.stroke();
    O(-12, -42, 15, '#ffd43b');
    E(-29, -38, 9, 4.5, '#ff922b', 2.5);
    O(-15, -46, 3, INK, 0); O(-14, -47, 1, '#fff', 0); O(-6, -39, 2.6, 'rgba(255,110,130,.5)', 0);
    g.beginPath(); g.arc(8, -22, 12, 3.5, 5.7); g.strokeStyle = '#f08c00'; g.lineWidth = 3; g.stroke();
  },
  ball(o) {
    const cy = -27, r = 26, cols = ['#e03131', '#fff', '#1c7ed6', '#fff', '#ffd43b', '#fff'];
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, cy); g.arc(0, cy, r, i * Math.PI / 3 - .3, (i + 1) * Math.PI / 3 - .3); g.closePath(); g.fillStyle = cols[i]; g.fill(); }
    O(0, cy, r, null, 3); O(0, cy, 5, '#fff', 2); E(-11, cy - 12, 6, 3.5, 'rgba(255,255,255,.7)', 0, -.6);
  },
  kite(o) {
    const pts = [[0, -78], [24, -50], [0, -18], [-24, -50]];
    const q = ['#ff6b6b', '#ffd43b', '#4dabf7', '#69db7c'];
    [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([a, b], i) => P([[0, -50], pts[a], pts[b]], q[i], 0));
    P(pts, null, 3); L([[0, -78], [0, -18]], 2); L([[-24, -50], [24, -50]], 2);
    g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(14, -12, 2, -6, 18, -2); st(2); g.stroke();
    [[7, -13, '#e03131'], [12, -5, '#1c7ed6']].forEach(([a, b, c]) => { P([[a, b], [a - 6, b - 4], [a - 6, b + 4]], c, 1.5); P([[a, b], [a + 6, b - 4], [a + 6, b + 4]], c, 1.5); });
    eyes(7, -54, 2.4); smile(0, -47, 3.5);
  },
  robot(o) {
    const blink = o.a ? (Math.sin(o.a * 20) > 0) : false;
    R(-17, -10, 10, 10, 2, '#748ffc', 2.5); R(7, -10, 10, 10, 2, '#748ffc', 2.5);           // feet
    R(-30, -38, 8, 20, 4, '#adb5bd', 2.5); R(22, -38, 8, 20, 4, '#adb5bd', 2.5);           // arms
    R(-22, -42, 44, 34, 6, '#91a7ff');                                                    // body
    O(-8, -28, 4, '#ff6b6b', 2); O(6, -28, 4, '#ffd43b', 2); R(-12, -19, 24, 5, 2, '#4c6ef5', 1.8);
    L([[0, -60], [0, -72]], 2.5); O(0, -74, 4.5, blink ? '#ffd43b' : '#ff6b6b', 2);       // antenna
    R(-17, -62, 34, 22, 6, '#ced4da');                                                    // head
    O(-7, -52, 4.5, blink ? '#fff' : '#ffe066', 2); O(7, -52, 4.5, blink ? '#fff' : '#ffe066', 2);
    O(-7, -52, 1.6, INK, 0); O(7, -52, 1.6, INK, 0); R(-6, -46, 12, 3, 1.5, INK, 0);
  },
  house(o) {
    R(14, -76, 9, 16, 2, '#a5503a', 2.5);                                                  // chimney
    R(-32, -46, 64, 44, 4, '#ffc9de');
    P([[-40, -44], [0, -76], [40, -44]], '#d6336c');
    R(-7, -26, 14, 24, 3, '#a0522d', 2.5); O(4, -14, 1.5, '#ffd43b', 0);
    [[-24, -38], [12, -38]].forEach(([a, b]) => { R(a, b, 12, 11, 2, '#ffe066', 2.2); L([[a + 6, b], [a + 6, b + 11]], 1.5); });
    O(0, -56, 5, '#fff3bf', 2);
    R(-36, -4, 72, 4, 2, '#868e96', 2);
  },
  xylo(o) {
    P([[-42, -14], [42, -22], [42, -14], [-42, -6]], '#c08552', 2.5); P([[-42, -34], [42, -30], [42, -24], [-42, -28]], '#c08552', 0);
    const cols = ['#e03131', '#fd7e14', '#fab005', '#40c057', '#228be6', '#7048e8'];
    cols.forEach((c, i) => { const bx = -36 + i * 13, h = 34 - i * 3.6; R(bx, -12 - h - i * .6 + 6, 10, h, 3, c, 2.2); });
    L([[-34, -8], [-48, -2]], 3, '#8d5524'); O(-50, -1, 4, '#ffd43b', 2);
    L([[34, -8], [48, -2]], 3, '#8d5524'); O(50, -1, 4, '#ff6b6b', 2);
  },
  top(o) {
    g.beginPath(); g.moveTo(0, -2); g.bezierCurveTo(-10, -8, -34, -18, -28, -32); g.bezierCurveTo(-24, -42, -10, -46, 0, -46);
    g.bezierCurveTo(10, -46, 24, -42, 28, -32); g.bezierCurveTo(34, -18, 10, -8, 0, -2); g.closePath();
    g.fillStyle = '#3bc9db'; g.fill();
    g.save(); g.clip(); g.fillStyle = '#ff6b6b'; g.fillRect(-40, -34, 80, 8); g.fillStyle = '#ffd43b'; g.fillRect(-40, -22, 80, 6); g.restore();
    g.beginPath(); g.moveTo(0, -2); g.bezierCurveTo(-10, -8, -34, -18, -28, -32); g.bezierCurveTo(-24, -42, -10, -46, 0, -46);
    g.bezierCurveTo(10, -46, 24, -42, 28, -32); g.bezierCurveTo(34, -18, 10, -8, 0, -2); g.closePath(); st(3); g.stroke();
    R(-4, -64, 8, 20, 3, '#be4bdb', 2.5); O(0, -66, 5.5, '#be4bdb', 2.5);
  },
  horse(o) {
    g.beginPath(); g.moveTo(-44, -12); g.quadraticCurveTo(0, 6, 44, -12); st(5); g.strokeStyle = '#a0522d'; g.stroke();
    L([[-22, -32], [-30, -9]], 4.5); L([[-12, -32], [-14, -6]], 4.5); L([[14, -32], [16, -6]], 4.5); L([[24, -32], [32, -9]], 4.5);
    L([[-22, -32], [-30, -9]], 2.5, '#fff8e7'); L([[-12, -32], [-14, -6]], 2.5, '#fff8e7'); L([[14, -32], [16, -6]], 2.5, '#fff8e7'); L([[24, -32], [32, -9]], 2.5, '#fff8e7');
    g.beginPath(); g.moveTo(-44, -12); g.quadraticCurveTo(0, 6, 44, -12); g.strokeStyle = '#c47a3a'; g.lineWidth = 3; g.stroke();
    E(2, -38, 28, 11, '#fff8e7');                                                        // body
    O(-8, -40, 3, '#ffa8a8', 0); O(10, -36, 2.6, '#ffa8a8', 0);
    L([[28, -42], [40, -36]], 4, '#ff6b6b');                                              // tail
    g.beginPath(); g.moveTo(-18, -44); g.lineTo(-30, -66); g.lineTo(-20, -70); g.lineTo(-8, -46); g.closePath(); g.fillStyle = '#fff8e7'; g.fill(); st(3); g.stroke();
    E(-32, -66, 12, 8, '#fff8e7', 3, -.25);                                              // head
    L([[-22, -72], [-12, -48]], 5, '#ff6b6b');                                            // mane
    P([[-26, -73], [-23, -82], [-19, -72]], '#fff8e7', 2.2);
    O(-34, -68, 2, INK, 0); O(-41, -63, 1.4, INK, 0);
    R(-6, -51, 16, 8, 3, '#e03131', 2.2);                                                 // saddle
  },
};
function toy(name, cx, by, s, o = {}) {
  g.save(); g.translate(cx, by);
  const w = o.wig || 0;
  if (w) { g.translate(0, -Math.abs(Math.sin(w * 9)) * 5 * (o.amp ?? 1)); g.rotate(Math.sin(w * 13) * .14 * (o.amp ?? 1)); }
  g.scale(s, s); TOY[name](o); g.restore();
}
// dark silhouette of a toy, drawn via an offscreen canvas
const SB = 180;
const sil = C.createCanvas(Math.ceil(SB * SCL), Math.ceil(SB * SCL)), sg = sil.getContext('2d');
function silhouette(name, cx, by, s, col = '#2b3a67') {
  sg.setTransform(1, 0, 0, 1, 0, 0); sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, sil.width, sil.height);
  sg.setTransform(SCL, 0, 0, SCL, 0, 0);
  g = sg; toy(name, SB / 2, SB * .78, s); g = x;
  sg.setTransform(1, 0, 0, 1, 0, 0); sg.globalCompositeOperation = 'source-in'; sg.fillStyle = col; sg.fillRect(0, 0, sil.width, sil.height);
  sg.globalCompositeOperation = 'source-over';
  x.drawImage(sil, cx - SB / 2, by - SB * .78, SB, SB);
}

// ---------- the toy shop ----------
function star5(cx, cy, r, col, lw = 2) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } x.closePath(); x.fillStyle = col; x.fill(); if (lw) { x.strokeStyle = INK; x.lineWidth = lw; x.stroke(); } }
function lamp(px, t) {
  x.fillStyle = '#2f3b52'; x.fillRect(px - 4, 150, 8, 290);
  x.fillStyle = 'rgba(255,214,120,.22)'; x.beginPath(); x.arc(px, 138, 46, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,214,120,.3)'; x.beginPath(); x.arc(px, 138, 28, 0, 7); x.fill();
  g = x; P([[px - 14, 124], [px + 14, 124], [px + 10, 154], [px - 10, 154]], '#ffe8a3', 2.5);
  P([[px - 18, 124], [px, 110], [px + 18, 124]], '#2f3b52', 2.5); R(px - 12, 152, 24, 6, 2, '#2f3b52', 2);
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(px, 110, 14, 4, 0, Math.PI, 0); x.fill();
}
function shop(t, ox = 0, o = {}) {
  x.save(); x.translate(ox, 0);
  const dim = o.dim || 0;
  // facade (brick)
  x.fillStyle = '#9c4a43'; x.fillRect(348, 86, 640, 354);
  x.strokeStyle = 'rgba(60,20,25,.28)'; x.lineWidth = 1.5;
  for (let r = 0; r < 18; r++) { const yy = 92 + r * 19; x.beginPath(); x.moveTo(348, yy); x.lineTo(988, yy); x.stroke();
    for (let c = 0; c < 22; c++) { const xx = 348 + c * 32 + (r % 2) * 16; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 19); x.stroke(); } }
  // cornice with snow
  g = x; R(340, 74, 660, 16, 4, '#efe2c8', 2.5);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(338, 76);
  for (let i = 0; i <= 33; i++) x.lineTo(338 + i * 20, 70 - Math.abs(Math.sin(i * 1.7)) * 5); x.lineTo(1000, 78); x.closePath(); x.fill();
  // fairy lights along the cornice
  x.strokeStyle = 'rgba(29,53,87,.6)'; x.lineWidth = 1.5; x.beginPath();
  for (let i = 0; i <= 24; i++) { const lx = 352 + i * 26, ly = 96 + Math.sin(i * Math.PI) * 0 + (i % 2 ? 6 : 0); i ? x.lineTo(lx, ly) : x.moveTo(lx, ly); } x.stroke();
  const LC = ['#ff6b6b', '#ffd43b', '#69db7c', '#74c0fc', '#f783ac'];
  for (let i = 0; i <= 24; i++) { const lx = 352 + i * 26, ly = 99 + (i % 2 ? 6 : 0), on = .6 + .4 * Math.sin(t * 2.2 + i * 1.3);
    x.fillStyle = LC[i % 5]; x.globalAlpha = .35 * on; x.beginPath(); x.arc(lx, ly, 7, 0, 7); x.fill(); x.globalAlpha = 1; O(lx, ly, 3.2, LC[i % 5], 1.2); }
  // sign
  R(512, 106, 170, 30, 8, '#6b3e26', 3); R(518, 111, 158, 20, 6, '#8a5a3b', 0);
  x.font = C.FONT(24); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff3d6'; x.fillText('TOY SHOP', 597, 122);
  // window: warm interior
  const wg = x.createLinearGradient(0, WY0, 0, WY1); wg.addColorStop(0, '#ffe7a8'); wg.addColorStop(1, '#ffc56b');
  x.fillStyle = wg; x.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(597, 290, 230, 120, 0, 0, 7); x.fill();
  // wallpaper dots
  x.fillStyle = 'rgba(214,120,60,.18)'; for (let i = 0; i < 14; i++) for (let j = 0; j < 7; j++) { x.beginPath(); x.arc(WX0 + 16 + i * 32 + (j % 2) * 16, WY0 + 14 + j * 36, 3, 0, 7); x.fill(); }
  // shelves
  [ROWY[0], ROWY[1]].forEach(yy => { R(WX0, yy, WX1 - WX0, 7, 2, '#b07a4a', 2.5); x.fillStyle = 'rgba(120,60,20,.18)'; x.fillRect(WX0, yy + 7, WX1 - WX0, 6); });
  // toys
  GRID.forEach(r => r.forEach(k => { const [cx, by] = POS[k]; if (o.skip === k) return; toy(k, cx, by, TS, { wig: o.dance ? (t + hash(cx) * 3) * (o.dance) : 0, amp: o.dance || 0 }); }));
  // found stars
  (o.found || []).forEach(k => { const [cx, by] = POS[k]; const tw = .8 + .2 * Math.sin(t * 5 + cx); star5(cx + 34, by - 60, 8 * tw, '#ffd43b', 1.6); });
  if (dim > 0) { x.fillStyle = `rgba(20,25,60,${dim})`; x.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0); }
  // glass shine + frame
  x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.moveTo(WX0 + 20, WY0); x.lineTo(WX0 + 70, WY0); x.lineTo(WX0 + 10, WY0 + 90); x.lineTo(WX0, WY0 + 90); x.lineTo(WX0, WY0 + 20); x.closePath(); x.fill();
  x.strokeStyle = '#f4ead7'; x.lineWidth = 9; x.strokeRect(WX0 - 4, WY0 - 4, WX1 - WX0 + 8, WY1 - WY0 + 8);
  x.strokeStyle = INK; x.lineWidth = 2.5; x.strokeRect(WX0 - 9, WY0 - 9, WX1 - WX0 + 18, WY1 - WY0 + 18); x.strokeRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  // awning (striped, scalloped, snowy)
  for (let i = 0; i < 20; i++) { const a = 360 + i * 24; x.fillStyle = i % 2 ? '#fff4e0' : '#2f9e44';
    x.beginPath(); x.moveTo(a + 3, 144); x.lineTo(a + 27, 144); x.lineTo(a + 24, 158); x.arc(a + 12, 158, 12, 0, Math.PI); x.closePath(); x.fill(); }
  x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(363, 144); x.lineTo(843, 144); x.lineTo(840, 158);
  for (let i = 19; i >= 0; i--) x.arc(360 + i * 24 + 12, 158, 12, 0, Math.PI); x.closePath(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(360, 146);
  for (let i = 0; i <= 24; i++) x.lineTo(360 + i * 20, 142 - Math.abs(Math.sin(i * 2.1)) * 5); x.lineTo(848, 146); x.closePath(); x.fill();
  // door with a wreath
  R(842, 206, 92, 234, 6, '#2b8a3e', 3); R(852, 216, 72, 92, 5, '#ffe7a8', 2.5); R(852, 322, 72, 100, 5, '#237032', 2.5);
  O(916, 344, 4, '#ffd43b', 2);
  x.lineWidth = 11; x.strokeStyle = '#2f9e44'; x.beginPath(); x.arc(888, 262, 22, 0, 7); x.stroke();
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; O(888 + Math.cos(a) * 22, 262 + Math.sin(a) * 22, 6, i % 2 ? '#37b24d' : '#2b8a3e', 0); }
  [0.6, 2.2, 3.8, 5.2].forEach(a => O(888 + Math.cos(a) * 22, 262 + Math.sin(a) * 22, 4, '#e03131', 1.4));
  P([[888, 240], [876, 230], [876, 248]], '#e03131', 2); P([[888, 240], [900, 230], [900, 248]], '#e03131', 2); O(888, 240, 3.4, '#c92a2a', 1.5);
  // plinth + snowy pavement
  x.fillStyle = '#6c6f7d'; x.fillRect(348, 420, 640, 20);
  x.fillStyle = '#eef3fa'; x.beginPath(); x.moveTo(340, 440); for (let i = 0; i <= 33; i++) x.lineTo(340 + i * 20, 432 - Math.abs(Math.sin(i * 1.3)) * 4); x.lineTo(1000, 440); x.closePath(); x.fill();
  x.restore();
}
// warm light spilling from the window onto the snowy road
function spill(ox = 0, a = 1) {
  const lg = x.createLinearGradient(0, 420, 0, 520); lg.addColorStop(0, `rgba(255,214,120,${.38 * a})`); lg.addColorStop(1, 'rgba(255,214,120,0)');
  x.fillStyle = lg; x.beginPath(); x.moveTo(WX0 + ox, 420); x.lineTo(WX1 + ox, 420); x.lineTo(WX1 + 60 + ox, 520); x.lineTo(WX0 - 60 + ox, 520); x.closePath(); x.fill();
}
function snowfall(t, n = 46, a = .9) {
  for (let i = 0; i < n; i++) { const sp = 14 + hash(i + 3) * 18, r = 1.3 + hash(i + 9) * 2.1;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = (hash(i + 1) * (W + 40) + Math.sin(t * .8 + i) * 14) % (W + 40) - 20;
    x.fillStyle = `rgba(255,255,255,${a * (.55 + hash(i + 5) * .45)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}
const SKY = .545;
function scene(t, o = {}) {
  const dist = o.dist || 0, ox = o.ox || 0;
  const n = T.world({ t, dist, skyP: o.skyP ?? SKY, near: 'trees', snow: 1, onRoad: () => {
    x.fillStyle = '#eef3fa'; for (let k = 0; k < 16; k++) { const px = ((k * 64 + hash(k) * 20 - dist) % 1024 + 1024) % 1024 - 32; x.beginPath(); x.ellipse(px, T.ROAD + 2, 30, 6, 0, 0, 7); x.fill(); } } });
  lamp(36 + ox, t);
  shop(t, ox, o);
  spill(ox, 1 - (o.dim || 0) * .6);
  return n;
}
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: 0, moving: false, bx: BX, happy: true, night: .45 }, o)); }
// spotlight: dims the whole frame except a soft circle around the toy
function spot(cx, cy, r, k) {
  if (k <= 0) return;
  x.save(); x.fillStyle = `rgba(12,16,44,${.58 * k})`; x.beginPath(); x.rect(0, 0, W, H); x.moveTo(cx + r, cy); x.arc(cx, cy, r, 0, Math.PI * 2, true); x.closePath(); x.fill('evenodd');
  const rg = x.createRadialGradient(cx, cy, r * .2, cx, cy, r); rg.addColorStop(0, `rgba(255,240,180,${.35 * k})`); rg.addColorStop(1, 'rgba(255,240,180,0)');
  x.fillStyle = rg; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  x.strokeStyle = `rgba(255,212,59,${TB ? 1 : k})`; x.lineWidth = 4; x.setLineDash([10, 8]); x.lineDashOffset = -x.lineDashOffset; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.setLineDash([]);
  x.restore();
}
// fitted big text: shrinks to stay well inside the frame
function fitText(txt, cx, cy, k, size, col) {
  x.save(); x.font = C.FONT(size); const w = x.measureText(txt).width; x.restore();
  const s = Math.min(size, size * (W - 140) / Math.max(1, w));
  C.bigText(txt, cx, cy, k, s, col);
}
// the picture card on the left (silhouette -> coloured toy + word)
const CX = 190, CY = 120, CW = 176, CH = 196;
function picCard(name, word, col, k, o = {}) {
  if (k <= 0) return;
  const s = .6 + .4 * ease(k);
  x.save(); x.globalAlpha = clamp(k * 1.5); x.translate(CX, CY + CH / 2); x.scale(s, s); x.translate(-CX, -(CY + CH / 2));
  g = x; R(CX - CW / 2, CY, CW, CH, 22, '#fffaf0', 4);
  R(CX - CW / 2 + 10, CY + 10, CW - 20, 128, 16, o.reveal ? '#fff3c4' : '#e7eefb', 0);
  const by = CY + 124, ts = 1.3;
  if ((o.reveal || 0) < 1) { x.save(); x.globalAlpha *= 1 - (o.reveal || 0); silhouette(name, CX, by, ts); x.restore(); }
  if (o.reveal > 0) { x.save(); x.globalAlpha *= o.reveal; toy(name, CX, by, ts, { wig: o.wig || 0, a: o.wig || 0, amp: .6 }); x.restore(); }
  if (o.dots != null) dots(o.dots, CX, CY + CH - 30);
  if (o.word > 0) { x.save(); x.globalAlpha *= clamp(o.word); x.font = C.FONT(word.length > 9 ? 25 : 30); x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = col; x.fillText(word.replace('!', ''), CX, CY + CH - 29); x.restore(); }
  x.restore();
}
function dots(n, cx, cy) {
  for (let i = 0; i < 3; i++) { const on = n > i, p = on ? ease(clamp((n - i) * 3)) : 0;
    O(cx + (i - 1) * 40, cy, 12, 'rgba(255,255,255,.9)', 3); if (on) O(cx + (i - 1) * 40, cy, 12 * p, INK, 0); }
}

// ---------- timeline ----------
const rSfx = [];
ROUNDS.forEach(([, , , snd], r) => {
  const s = r * SEG;
  rSfx.push([s + Q0, 'pop', .3], [s + Q0 + .1, 'twinkle:E6', .2]);
  [0, 1, 2].forEach(i => rSfx.push([s + D0 + .2 + i, 'tick', .45]));
  rSfx.push([s + ANS + .1, snd, snd === 'drum' ? .5 : snd === 'whoosh' ? .3 : snd.startsWith('beep') ? .5 : .4], [s + ANS + .2, `chime:${CHIMES[r]}`, .55]);
  if (snd.startsWith('beep')) rSfx.push([s + ANS + .45, 'beep:1200', .45]);
  rSfx.push([s + ANS + 1.3, 'honk', .3], [s + ANS + 1.4, 'twinkle', .3]);
});
const BB = [210, 236];   // Toet's speech bubbles (left of the shop window)

St.episode({
  title: ['I Spy in the Toy Shop', 62], sub: 'Can You Find It?', accent: '#c2255c', cardBg: '#fff7ee',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'ispy', shift: 0 },
  shots: [
    // 1 – Toet drives up the snowy street and parks in front of the toy shop
    { d: 15, draw: (u, c) => {
        const k = ease(clamp((u - 1.0) / 5)), bx = lerp(-330, BX, k), mv = u > 1.0 && u < 6.0, dist = k * 560;
        scene(c.t, { dist, ox: 560 - dist });
        truck(c.t, { bx, moving: mv, dist, mouth: c.talk('toet') });
        snowfall(c.t);
      },
      says: [['toet', 'Look! A toy shop!', 6.6, 9.4, ...BB, 28], ["toet", "Let's play I spy!", 9.8, 12.8, ...BB, 28]],
      big: [['Can you find it?', 12.9, 15.0, W / 2, 56, 50, '#ffd43b']],
      sfx: [[6.3, 'honk', .35], [12.9, 'twinkle', .35]] },

    // 2 – seven rounds: silhouette card + question, 3-dot pause, spotlight + wiggle + word
    { d: ROUNDS.length * SEG, draw: (u, c) => {
        const r = TB ? 1 : Math.min(ROUNDS.length - 1, Math.floor(u / SEG)), v = TB ? ANS + 2.0 : u - r * SEG;
        const [name, NAME, word] = ROUNDS[r];
        const found = ROUNDS.slice(0, r + (v >= ANS + 1.4 ? 1 : 0)).map(a => a[0]);
        const spk = clamp((v - ANS) / .5) * clamp((END + .2 - v) / .5);
        const wig = v >= ANS && v < ANS + 1.6 ? v - ANS : 0;
        scene(c.t, { skip: wig ? name : null, found });
        const [cx, by] = POS[name];
        spot(cx, by - 34, 50, TB ? .3 : spk);
        if (wig) { toy(name, cx, by, TS * (1 + .15 * Math.sin(Math.min(1, wig / .3) * Math.PI / 2)), { wig, a: wig }); }
        if (spk > 0 && v < ANS + 1.2) C.sparkles(cx, by - 34, c.t, 8, 56);
        const hop = v >= ANS + 1.2 && v < ANS + 2.2 ? Math.abs(Math.sin((v - ANS - 1.2) * Math.PI * 2)) * 10 : 0;
        truck(c.t, { hop, mouth: v >= ANS + 1.25 && v < ANS + 2.0 ? .8 : 0 });
        if (!TB) {
          const ck = win(v, Q0, END, .35);
          picCard(name, word, WCOL[r], ck, { reveal: clamp((v - ANS - .2) / .5), wig, dots: v >= D0 - .2 && v < ANS + .1 ? clamp(v - D0, 0, 3) : null, word: clamp((v - ANS - .5) / .4) });
          if (v < ANS) fitText(`Can you find the ${NAME}?`, W / 2, 54, win(v, Q0 + .2, ANS - .05, .3), 44, '#ffffff');
          else C.bigText(word, W / 2, 58, win(v, ANS + .3, END, .3), 54, WCOL[r]);
        }
        snowfall(c.t, 40, .8);
      },
      sfx: rSfx },

    // 3 – recap: the seven found toys light up one by one
    { d: 16, draw: (u, c) => {
        scene(c.t, { found: ROUNDS.map(a => a[0]) }); truck(c.t);
        x.fillStyle = 'rgba(255,247,238,.93)'; x.fillRect(0, 0, W, H);
        C.bigText('We found them all!', W / 2, 66, win(u, .4, 15.6, .4), 50, '#c2255c');
        ROUNDS.forEach(([name, , word], i) => {
          const t0 = 1.6 + i * 1.5, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.5;
          const row = i < 4 ? 0 : 1, cx = row === 0 ? 150 + i * 220 : 260 + (i - 4) * 220, cy = row === 0 ? 236 : 414;
          if (k <= 0) return;
          if (on) O(cx, cy - 50, 64, 'rgba(255,214,70,.45)', 0);
          x.save(); x.globalAlpha = k; toy(name, cx, cy, 1.35 * (.6 + .4 * ease(k)) * (on ? 1.06 : 1), { wig: on ? u - t0 : 0, amp: .5 }); x.restore();
          C.bigText(word.replace('!', ''), cx, cy + 32, k, 30, WCOL[i]);
        });
        C.bigText('Well done!', W / 2, 504, win(u, 12.6, 15.8, .3), 40, '#2f9e44');
      },
      sfx: ROUNDS.map((_, i) => [1.6 + i * 1.5, `chime:${CHIMES[i]}`, .5]).concat([[12.6, 'cheer', .35]]) },

    // 4 – all the toys do a little wiggle dance, bye-bye, Toet rolls away before the subscribe pill appears
    { d: 17, draw: (u, c) => {
        const dance = clamp((u - .6) / .6) * clamp((7.2 - u) / .6);
        scene(c.t, { found: ROUNDS.map(a => a[0]), dance: dance * .7 });
        const dk = ease(clamp((u - 7.8) / 2.4));
        truck(c.t, { bx: BX + dk * 1100, moving: u > 7.8 && dk < 1, dist: dk * 1100, mouth: c.talk('toet'), hop: u > 1 && u < 2 ? Math.abs(Math.sin(u * 6)) * 6 : 0 });
        snowfall(c.t);
      },
      says: [['toet', 'The toys dance!', 1.0, 3.8, ...BB, 28], ['toet', 'Bye-bye, toys!', 4.2, 7.2, ...BB, 28]],
      sfx: [[1.0, 'twinkle', .35], [1.6, 'squeak', .2], [4.4, 'honk', .3], [7.8, 'honk', .25]] },
  ],
});
