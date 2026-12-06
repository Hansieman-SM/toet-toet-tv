// Learning series – ABC #9: Farm ABC with Little Truck Toet (winter farm, December – no Christmas).
// Little Truck Toet (electric) drives to a snowy farm on a soft winter morning: a red barn with a snowy roof and a turning weathervane,
// a silver silo, a snowy fence, round hay bales with snow caps, little pine trees on the white hills, gentle falling snow.
// Per letter (5 s): alphabet strip at the top lights the current letter, a wooden letter block with a snowy cap (upper + lower case),
// a picture card with a gently moving original farm drawing (all with eyes + a smile) and a word card with the coloured first letter;
// Toet says "A is for Alpaca!", a soft chime + a matching sound now and then.
// Letters: Alpaca, Barn, Cow, Donkey, Eggs, Foal, Goose, Hen, Ice, Jug, Kid goat, Lamb, Milk, Nest, Owl, Pig, Quilt, Rooster, Sheep,
// Tractor, Umbrella, Vegetables, Wheelbarrow, X on the gate (the X brace of a farm gate – learn the shape!), Yarn, Zigzag fence.
// Recap: 26 tiles light up one by one, "Well done!"; goodbye: "Bye bye, farm friends!" and Toet rolls away before the subscribe pill.
// New music: farmabc_long (calm 6/8 barn dance in D – hammered dulcimer lead, pizzicato bass, nylon plucks, shaker, far cowbell).
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5, BX = 210, ROAD = T.ROAD;
const CHIME = ['D5', 'E5', 'F#5', 'A5', 'B5', 'D6', 'E6'];
const TB = !!process.env.THUMBBG;

// ---------- helpers ----------
const st = (lw = 3.5) => { x.lineWidth = lw; x.strokeStyle = INK; x.lineJoin = 'round'; x.lineCap = 'round'; };
const box = (a, b, w, h, r, col, lw = 3.5) => { x.fillStyle = col; st(lw); rr(a, b, w, h, r); x.fill(); if (lw) x.stroke(); };
const poly = (pts, col, lw = 3) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); if (col) { x.fillStyle = col; x.fill(); } if (lw) { st(lw); x.stroke(); } };
const line = (pts, lw = 3, col = INK) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
const eyes = (ax, ay, bx, by, r, t, off = 0, col = INK) => {
  const bl = ((t + off) % 3.7) > 3.55;
  [[ax, ay], [bx, by]].forEach(([a, b]) => { if (bl) { x.beginPath(); x.moveTo(a - r, b); x.lineTo(a + r, b); x.lineWidth = 2.5; x.strokeStyle = col; x.lineCap = 'round'; x.stroke(); } else { circ(a, b, r, col); circ(a + r * .3, b - r * .35, r * .36, '#fff'); } });
};
const smile = (cx, cy, r, lw = 2.5, col = INK) => { x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.lineWidth = lw; x.strokeStyle = col; x.lineCap = 'round'; x.stroke(); };
const cheek = (cx, cy, r = 4) => circ(cx, cy, r, 'rgba(255,110,140,.45)');
const face = (cx, cy, s, t, off = 0) => { eyes(cx - 10 * s, cy, cx + 10 * s, cy, 4 * s, t, off); smile(cx, cy + 5 * s, 6 * s, 2.5); cheek(cx - 17 * s, cy + 6 * s, 3.5 * s); cheek(cx + 17 * s, cy + 6 * s, 3.5 * s); };
// fluffy wool: outline all circles, then fill them again slightly smaller so the inner lines disappear
const fluff = (pts, col = '#fffaf0', lw = 3.5) => { pts.forEach(([a, b, r]) => circ(a, b, r, col, INK, lw)); pts.forEach(([a, b, r]) => circ(a, b, r - lw / 2, col)); };
const leg = (a, b, w, h, col, hoof = '#5a3e2b') => { box(a, b, w, h, w / 2.5, col, 3); box(a - 1, b + h - 8, w + 2, 9, 3, hoof, 2.5); };
const flake = (cx, cy, r, a = 1) => { x.save(); x.globalAlpha *= a; x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.lineCap = 'round'; for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3; x.beginPath(); x.moveTo(cx - Math.cos(an) * r, cy - Math.sin(an) * r); x.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); x.stroke(); } x.restore(); };
const cardSnow = (t, n = 6) => { for (let i = 0; i < n; i++) { const k = ((t * .2 + hash(i + 5)) % 1); circ(-96 + hash(i + 17) * 192 + Math.sin(t * 1.3 + i) * 5, -88 + k * 176, 2 + (i % 3), '#ffffff', 'rgba(120,160,200,.6)', 1); } };
const snowCap = (a, b, w, h = 9) => { x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(29,53,87,.55)'; x.lineWidth = 2; x.beginPath(); x.moveTo(a - 3, b + 3); x.quadraticCurveTo(a - 2, b - h, a + w / 2, b - h); x.quadraticCurveTo(a + w + 2, b - h, a + w + 3, b + 3); x.quadraticCurveTo(a + w / 2, b + 6, a - 3, b + 3); x.fill(); x.stroke(); };
const arcs = (cx, cy, k, dir = 1) => { if (k <= 0) return; x.save(); x.globalAlpha *= k; x.strokeStyle = INK; x.lineWidth = 3; x.lineCap = 'round'; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(cx, cy, 10 + i * 9, -.6 * dir + (dir < 0 ? Math.PI : 0), .6 * dir + (dir < 0 ? Math.PI : 0), dir < 0); x.stroke(); } x.restore(); };

// ---------- 26 original farm pictures (centred on 0,0, inside a ±100 x ±85 card area) ----------
const V = {
  alpaca(t) {   // fluffy cream alpaca with a red scarf, nodding and chewing
    const nod = Math.sin(t * 1.2) * .07;
    ell(0, 76, 64, 6, 'rgba(0,0,0,.1)', null);
    [[-40, 30], [-20, 36], [10, 36], [30, 30]].forEach(([a, b]) => leg(a, b, 12, 42, '#f3e3c6', '#8a6a4a'));
    fluff([[-42, 14, 22], [-20, 4, 24], [6, 4, 24], [28, 14, 22], [-30, 32, 20], [0, 34, 22], [24, 30, 18]], '#f6ead2');
    x.save(); x.translate(34, 2); x.rotate(nod);
    box(-12, -66, 26, 70, 12, '#f6ead2', 3.5);
    box(-16, -30, 34, 12, 6, '#ff6b6b', 3); box(8, -22, 10, 22, 4, '#ff6b6b', 2.5);
    poly([[-8, -84], [-14, -102], [0, -88]], '#f6ead2', 3); poly([[14, -86], [20, -104], [24, -86]], '#f6ead2', 3);
    ell(4, -74, 22, 17, '#f6ead2', INK, 3.5);
    fluff([[-6, -90, 9], [4, -94, 9], [14, -90, 8]], '#fffaf0', 3);
    ell(16, -66, 12, 9, '#e8d3b0', INK, 2.5); circ(20, -68, 1.8, INK);
    eyes(-6, -78, 8, -78, 3.6, t, .3); smile(16, -64, 4, 2); cheek(-12, -70, 3.5);
    x.restore();
  },
  barn(t) {   // red barn with a snowy roof, white X doors and a turning weathervane
    const wv = Math.cos(t * .9);
    line([[0, -66], [0, -86]], 3); x.save(); x.translate(0, -84); x.scale(wv, 1); poly([[-18, 0], [12, -4], [18, 0], [12, 4]], '#ffd23f', 2.5); x.restore();
    poly([[-64, 72], [-64, -8], [0, -54], [64, -8], [64, 72]], '#d64545', 3.5);
    for (let i = 1; i < 6; i++) line([[-62, -8 + i * 13], [62, -8 + i * 13]], 1.5, 'rgba(120,20,20,.35)');
    poly([[-76, -2], [0, -68], [76, -2], [66, 4], [0, -52], [-66, 4]], '#ffffff', 3);
    box(-30, 18, 60, 54, 4, '#b83232', 3.5);
    line([[-30, 18], [30, 72]], 4, '#fff'); line([[30, 18], [-30, 72]], 4, '#fff'); line([[0, 18], [0, 72]], 3, INK);
    x.strokeStyle = INK; x.lineWidth = 3.5; rr(-30, 18, 60, 54, 4); x.stroke();
    face(0, -14, .8, t, .6);
    ell(0, 78, 90, 7, '#ffffff', 'rgba(29,53,87,.4)', 2);
  },
  cow(t) {   // black-and-white cow with a bell, swishing tail, chewing
    const sw = Math.sin(t * 2) * .35, tilt = Math.sin(t * 1.1) * .08, chew = Math.sin(t * 6) * 1.5;
    ell(0, 78, 70, 6, 'rgba(0,0,0,.1)', null);
    x.save(); x.translate(-54, 6); x.rotate(sw); line([[0, 0], [-8, 40]], 3.5); ell(-8, 46, 6, 9, INK, null); x.restore();
    [[-42, 34], [-24, 38], [6, 38], [24, 34]].forEach(([a, b]) => leg(a, b, 12, 40, '#ffffff', '#4a4e69'));
    ell(-8, 14, 52, 32, '#ffffff', INK, 3.5);
    x.save(); x.beginPath(); x.ellipse(-8, 14, 50, 30, 0, 0, 7); x.clip(); ell(-30, 2, 16, 12, '#2b2d42', null); ell(4, 26, 14, 10, '#2b2d42', null); ell(22, -4, 9, 8, '#2b2d42', null); x.restore();
    ell(-14, 40, 10, 6, '#ffb3c1', INK, 2);
    x.save(); x.translate(44, -18); x.rotate(tilt);
    [-1, 1].forEach(d => { x.save(); x.translate(d * 22, -14); x.rotate(d * .4); ell(0, 0, 12, 6, '#ffffff', INK, 3); x.restore(); poly([[d * 10, -20], [d * 14, -34], [d * 18, -18]], '#f4e3c1', 2.5); });
    ell(0, 0, 26, 24, '#ffffff', INK, 3.5); ell(-12, -10, 8, 7, '#2b2d42', null);
    ell(0, 16 + chew * .3, 20, 12, '#ffb3c1', INK, 3); circ(-7, 14, 2.4, '#c9687c'); circ(7, 14, 2.4, '#c9687c');
    eyes(-10, -2, 10, -2, 4, t, 1.1); smile(0, 18 + chew * .3, 6, 2.2);
    line([[-14, 30], [0, 36], [14, 30]], 3, '#a0673f'); circ(0, 42, 7, '#ffd23f', INK, 2.5);
    x.restore();
  },
  donkey(t) {   // grey donkey with long floppy ears, nodding
    const nod = Math.sin(t * 1.3) * .08, ear = Math.sin(t * 2.2) * .2;
    ell(0, 78, 64, 6, 'rgba(0,0,0,.1)', null);
    x.save(); x.translate(-50, 4); x.rotate(Math.sin(t * 1.8) * .25); line([[0, 0], [-6, 38]], 3.5); ell(-6, 42, 5, 8, '#4a4e69', null); x.restore();
    [[-38, 32], [-22, 36], [8, 36], [24, 32]].forEach(([a, b]) => leg(a, b, 11, 40, '#a9a9b6', '#4a4e69'));
    ell(-8, 16, 46, 28, '#a9a9b6', INK, 3.5); ell(-8, 30, 30, 10, '#d8d6dd', null);
    poly([[18, 4], [26, -40], [46, -38], [40, 14]], '#a9a9b6', 3.5);
    line([[24, -36], [16, 0]], 6, '#5c5f73');
    x.save(); x.translate(40, -40); x.rotate(nod);
    [[-8, -1], [10, 1]].forEach(([a, d]) => { x.save(); x.translate(a, -14); x.rotate(d * (.25 + ear * d)); ell(0, -22, 7, 22, '#a9a9b6', INK, 3); ell(0, -22, 3, 14, '#e8c5cf', null); x.restore(); });
    ell(4, 4, 20, 26, '#a9a9b6', INK, 3.5); ell(8, 22, 16, 12, '#e6e0d8', INK, 2.5); circ(4, 22, 2, INK); circ(13, 22, 2, INK);
    eyes(-4, -2, 12, -2, 3.6, t, 2.2); smile(8, 26, 4, 2);
    x.restore();
  },
  eggs(t) {   // three smiling eggs in a straw basket, the middle one wobbling
    [[-34, -2, '#fff8ec', 0], [0, -14, '#f4d6a0', 1], [34, -2, '#fff1e0', 2]].forEach(([a, b, col, i]) => {
      const wb = Math.sin(t * (i === 1 ? 3.2 : 1.6) + i) * (i === 1 ? .16 : .06);
      x.save(); x.translate(a, b + 26); x.rotate(wb); x.translate(0, -26);
      ell(0, 0, 21, 27, col, INK, 3.5); circ(-7, -12, 4, 'rgba(255,255,255,.8)');
      eyes(-7, 0, 7, 0, 3, t, i * .7); smile(0, 7, 4.5, 2); cheek(-12, 7, 3); cheek(12, 7, 3); x.restore(); });
    x.fillStyle = '#d9a066'; st(3.5); x.beginPath(); x.moveTo(-74, 14); x.lineTo(74, 14); x.quadraticCurveTo(66, 72, 0, 72); x.quadraticCurveTo(-66, 72, -74, 14); x.closePath(); x.fill(); x.stroke();
    for (let i = 0; i < 3; i++) line([[-70 + i * 4, 28 + i * 14], [70 - i * 4, 28 + i * 14]], 2, 'rgba(120,70,30,.5)');
    for (let i = 0; i < 9; i++) line([[-60 + i * 15, 16], [-56 + i * 14, 66]], 1.5, 'rgba(120,70,30,.4)');
    box(-78, 8, 156, 12, 6, '#c98a4f', 3);
    [[-60, 8, -.6], [56, 6, .5], [10, 6, .2]].forEach(([a, b, r]) => line([[a, b], [a + Math.cos(r) * 18, b - 10]], 2.5, '#e9c46a'));
  },
  foal(t) {   // little brown foal on long legs, one front leg kicking happily
    const kick = Math.max(0, Math.sin(t * 2)) ** 2 * .6, sw = Math.sin(t * 2.4) * .3;
    ell(0, 78, 58, 6, 'rgba(0,0,0,.1)', null);
    x.save(); x.translate(-42, 0); x.rotate(sw); [0, 4, 8].forEach(o => line([[0, 0], [-10 - o, 34 + o]], 3, '#5a3a22')); x.restore();
    leg(-34, 22, 9, 54, '#b5793c'); leg(-18, 24, 9, 52, '#b5793c'); leg(6, 24, 9, 52, '#b5793c');
    x.save(); x.translate(26, 26); x.rotate(-kick); leg(-4, 0, 9, 50, '#b5793c'); x.restore();
    ell(-6, 12, 40, 22, '#b5793c', INK, 3.5);
    poly([[18, 4], [24, -36], [40, -36], [36, 10]], '#b5793c', 3.5);
    for (let i = 0; i < 5; i++) ell(18 + i * 2, -30 + i * 8, 6, 5, '#5a3a22', null);
    x.save(); x.translate(36, -42); x.rotate(.35 + Math.sin(t * 1.4) * .05);
    poly([[-8, -16], [-10, -30], [0, -18]], '#b5793c', 2.5); poly([[4, -18], [6, -32], [12, -16]], '#b5793c', 2.5);
    ell(4, 4, 15, 22, '#b5793c', INK, 3.5); ell(4, 0, 3, 14, '#ffffff', null); ell(6, 20, 12, 9, '#d9a77a', INK, 2.5);
    eyes(-4, -4, 12, -4, 3.4, t, 1.6); smile(6, 22, 3.5, 2); x.restore();
  },
  goose(t) {   // white goose in a blue scarf waddling
    const dx = Math.sin(t * 1.3) * 10, wd = Math.sin(t * 4) * .06; x.save(); x.translate(dx, 0); x.rotate(wd);
    ell(0, 78, 50, 6, 'rgba(0,0,0,.1)', null);
    [[-14, 1], [10, -1]].forEach(([a, d], i) => { const st2 = Math.sin(t * 4 + i * Math.PI) * 4; line([[a, 44], [a + st2, 68]], 4, '#ff9f1c'); poly([[a + st2 - 10, 72], [a + st2 + 12, 72], [a + st2 + 2, 64]], '#ff9f1c', 2.5); });
    poly([[-44, 8], [-66, -6], [-58, 18]], '#ffffff', 3);
    ell(-6, 22, 44, 28, '#ffffff', INK, 3.5); ell(-12, 18, 28, 15, '#eef1f6', INK, 2.5);
    for (let i = 0; i < 3; i++) line([[-30 + i * 9, 26], [-20 + i * 9, 18]], 1.5, 'rgba(29,53,87,.5)');
    x.strokeStyle = INK; x.lineWidth = 17; x.lineCap = 'round'; x.beginPath(); x.moveTo(22, 10); x.quadraticCurveTo(40, -16, 32, -42); x.stroke();
    x.strokeStyle = '#ffffff'; x.lineWidth = 11; x.stroke();
    box(14, -10, 32, 11, 5, '#3a86ff', 2.5); box(30, -2, 9, 18, 3, '#3a86ff', 2);
    circ(34, -50, 15, '#ffffff', INK, 3.5); poly([[46, -54], [64, -48], [46, -42]], '#ff9f1c', 2.5);
    eyes(32, -54, 32, -54, 3.4, t, .8); cheek(38, -44, 3); x.restore();
  },
  hen(t) {   // brown hen pecking, a little chick hopping beside her
    const pk = Math.max(0, Math.sin(t * 2.2)) ** 3;
    ell(-10, 76, 54, 6, 'rgba(0,0,0,.1)', null);
    [-16, 0].forEach(a => { line([[a, 44], [a, 66]], 4, '#f4a261'); line([[a - 8, 70], [a, 66], [a + 8, 70]], 3, '#f4a261'); });
    poly([[-40, 0], [-66, -30], [-56, -2], [-70, -10], [-50, 14]], '#8d3b1f', 3);
    ell(-8, 16, 40, 32, '#c8743a', INK, 3.5); ell(-14, 14, 22, 15, '#a85a2a', INK, 2.5);
    x.save(); x.translate(24, -14 + pk * 18); x.rotate(pk * .7);
    [[-6, -16], [2, -20], [10, -16]].forEach(([a, b]) => circ(a, b, 6, '#e63946', INK, 2));
    circ(0, 0, 16, '#c8743a', INK, 3.5); poly([[14, -4], [28, 2], [14, 6]], '#ffd23f', 2.5); ell(14, 12, 4, 6, '#e63946', INK, 2);
    eyes(4, -4, 4, -4, 3.4, t, .4); cheek(8, 4, 3); x.restore();
    const hp = Math.abs(Math.sin(t * 3.2)) * 10; x.save(); x.translate(60, 56 - hp);
    line([[-3, 10], [-3, 16]], 2.5, '#f4a261'); line([[3, 10], [3, 16]], 2.5, '#f4a261');
    circ(0, 0, 13, '#ffe066', INK, 3); poly([[11, -2], [20, 1], [11, 4]], '#ff9f1c', 2); eyes(-3, -3, 5, -3, 2.4, t, 2.0); x.restore();
  },
  ice(t) {   // frozen puddle sparkling, a chick in a scarf sliding across
    const px = Math.sin(t * .9) * 46, lean = Math.cos(t * .9) * .2;
    ell(0, 34, 88, 32, '#cfefff', INK, 3.5); ell(-10, 28, 70, 22, '#e6f7ff', null);
    line([[-50, 24], [-30, 18]], 3, '#ffffff'); line([[20, 44], [44, 38]], 3, '#ffffff');
    fluff([[-82, 40, 10], [-70, 58, 12], [78, 30, 10], [84, 48, 10], [60, 62, 9], [-40, 64, 8]], '#ffffff', 2.5);
    face(-4, 44, .6, t, 1.9);
    for (let i = 0; i < 3; i++) { const s = (Math.sin(t * 3 + i * 2) + 1) / 2; x.save(); x.translate(-56 + i * 52, 6 + (i % 2) * 18); x.scale(.4 + s * .6, .4 + s * .6); poly([[0, -10], [2.5, -2.5], [10, 0], [2.5, 2.5], [0, 10], [-2.5, 2.5], [-10, 0], [-2.5, -2.5]], '#ffffff', 1.5); x.restore(); }
    ell(px, 30, 22, 5, 'rgba(29,53,87,.18)', null);
    x.save(); x.translate(px, 4); x.rotate(lean);
    [-1, 1].forEach(d => { x.save(); x.translate(d * 14, 0); x.rotate(d * .9); ell(d * 6, 0, 10, 5, '#ffe066', INK, 2.5); x.restore(); });
    circ(0, 0, 18, '#ffe066', INK, 3); box(-14, 6, 28, 8, 4, '#ff6b6b', 2.5);
    poly([[-4, -2], [4, -2], [0, 4]], '#ff9f1c', 2); eyes(-6, -7, 6, -7, 2.8, t, .5); x.restore();
  },
  jug(t) {   // enamel milk jug with a blue rim, rocking
    const rk = Math.sin(t * 1.2) * .06; x.save(); x.translate(0, 70); x.rotate(rk); x.translate(0, -70);
    ell(0, 72, 46, 6, 'rgba(0,0,0,.1)', null);
    x.strokeStyle = INK; x.lineWidth = 11; x.beginPath(); x.moveTo(30, -34); x.bezierCurveTo(74, -34, 70, 34, 34, 36); x.stroke(); x.strokeStyle = '#ffffff'; x.lineWidth = 5; x.stroke();
    x.fillStyle = '#ffffff'; st(3.5); x.beginPath(); x.moveTo(-36, 68); x.quadraticCurveTo(-52, 16, -30, -18); x.lineTo(-28, -48); x.lineTo(-44, -60); x.lineTo(26, -52); x.lineTo(30, -18); x.quadraticCurveTo(52, 16, 36, 68); x.closePath(); x.fill(); x.stroke();
    box(-34, -56, 62, 9, 4, '#3a86ff', 2.5);
    x.save(); x.beginPath(); x.moveTo(-36, 68); x.quadraticCurveTo(-52, 16, -30, -18); x.lineTo(30, -18); x.quadraticCurveTo(52, 16, 36, 68); x.closePath(); x.clip(); x.fillStyle = '#3a86ff'; x.fillRect(-60, 54, 120, 8); x.restore();
    [[-14, 34], [10, 44], [18, 24]].forEach(([a, b]) => circ(a, b, 3, '#bde0fe'));
    face(0, 10, .85, t, 2.6); x.restore();
    const d = (t * .7) % 1; if (d < .6) ell(-44, -56 + d * 40, 3.5, 4.5, '#ffffff', INK, 1.5);
  },
  kidgoat(t) {   // little white kid goat hopping, tiny horns and a brown spot
    const hp = Math.abs(Math.sin(t * 2.4)) * 16;
    ell(0, 78, 46 - hp, 6, 'rgba(0,0,0,.1)', null);
    x.save(); x.translate(0, -hp);
    [[-30, 30], [-18, 32], [6, 32], [18, 30]].forEach(([a, b]) => leg(a, b, 9, 38, '#fffaf0', '#7b6a58'));
    poly([[-38, 6], [-50, -10], [-40, 0]], '#fffaf0', 2.5);
    ell(-6, 16, 36, 22, '#fffaf0', INK, 3.5); ell(-14, 12, 10, 8, '#c08a5a', null);
    x.save(); x.translate(30, -12); x.rotate(Math.sin(t * 2.4) * .08);
    poly([[-8, -16], [-12, -28], [-2, -18]], '#e6d3b0', 2.5); poly([[6, -18], [8, -30], [12, -16]], '#e6d3b0', 2.5);
    [-1, 1].forEach(d => { x.save(); x.translate(d * 16, -6); x.rotate(d * .5); ell(0, 0, 10, 5, '#fffaf0', INK, 2.5); ell(0, 0, 5, 2.5, '#ffc2d1', null); x.restore(); });
    ell(2, 2, 16, 18, '#fffaf0', INK, 3.5); poly([[2, 18], [6, 30], [10, 18]], '#e6d3b0', 2);
    eyes(-4, -2, 8, -2, 3.2, t, 1.2); smile(3, 9, 4, 2); cheek(-8, 8, 3); x.restore();
    x.restore();
  },
  lamb(t) {   // fluffy little lamb with pink ears and a pink bow
    const b = Math.sin(t * 2) * 3;
    ell(0, 78, 56, 6, 'rgba(0,0,0,.1)', null);
    [[-30, 36], [-14, 38], [10, 38], [24, 36]].forEach(([a, c]) => leg(a, c, 9, 36, '#ffe8d6', '#6d597a'));
    x.save(); x.translate(0, b);
    fluff([[-34, 22, 18], [-16, 10, 20], [6, 10, 20], [22, 22, 16], [-24, 38, 16], [0, 40, 18], [18, 36, 14]], '#fffaf0');
    x.save(); x.translate(32, -4); x.rotate(Math.sin(t * 1.5) * .1);
    [-1, 1].forEach(d => { x.save(); x.translate(d * 18, -2); x.rotate(d * .3); ell(d * 4, 0, 11, 6, '#ffc2d1', INK, 2.5); x.restore(); });
    ell(0, 4, 17, 16, '#ffe8d6', INK, 3.5); fluff([[-8, -12, 7], [0, -15, 7], [8, -12, 6]], '#fffaf0', 2.5);
    eyes(-6, 2, 6, 2, 3, t, .9); smile(0, 9, 4, 2); cheek(-10, 9, 3); cheek(10, 9, 3);
    poly([[-8, 22], [-18, 16], [-18, 28]], '#ff8fab', 2); poly([[-8, 22], [2, 16], [2, 28]], '#ff8fab', 2); circ(-8, 22, 3.5, '#ff5d8f', INK, 1.5);
    x.restore(); x.restore();
  },
  milk(t) {   // milk bottle with a blue cap and a glass with a striped straw
    const lv = Math.sin(t * 1.4) * 3;
    ell(0, 74, 80, 6, 'rgba(0,0,0,.1)', null);
    box(-64, -26, 50, 98, 16, '#ffffff', 3.5); box(-54, -54, 30, 32, 8, '#ffffff', 3.5); box(-56, -66, 34, 13, 4, '#3a86ff', 3);
    box(-60, 22, 42, 28, 6, '#bde0fe', 2.5); ell(-46, 32, 6, 5, '#2b2d42', null); ell(-32, 40, 5, 4, '#2b2d42', null);
    face(-39, 0, .75, t, 1.4);
    x.save(); x.translate(4, 0);
    x.save(); x.translate(38, 18); x.rotate(.3); box(-3, -54, 6, 70, 3, '#ffffff', 2); for (let i = 0; i < 5; i++) box(-3, -50 + i * 14, 6, 6, 1, '#ff6b6b', 0); x.restore();
    x.fillStyle = 'rgba(220,240,255,.7)'; st(3); x.beginPath(); x.moveTo(16, 6); x.lineTo(64, 6); x.lineTo(58, 70); x.lineTo(22, 70); x.closePath(); x.fill();
    x.save(); x.clip(); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(10, 76); for (let a = 10; a <= 70; a += 4) x.lineTo(a, 22 + lv + Math.sin(a * .2 + t * 3) * 2); x.lineTo(70, 76); x.closePath(); x.fill(); x.restore();
    x.beginPath(); x.moveTo(16, 6); x.lineTo(64, 6); x.lineTo(58, 70); x.lineTo(22, 70); x.closePath(); st(3); x.stroke();
    x.restore();
  },
  nest(t) {   // nest on a branch, two chicks opening their beaks, mama bird fluttering above
    line([[-96, 54], [96, 42]], 10, INK); line([[-96, 54], [96, 42]], 6, '#8d5a34'); line([[60, 44], [86, 24]], 5, '#8d5a34');
    [[-1, 0], [1, 1.2]].forEach(([d, ph], i) => { const op = Math.max(0, Math.sin(t * 3 + ph)) * 8, bob = Math.sin(t * 3 + ph) * 3;
      x.save(); x.translate(d * 20, 12 + bob); circ(0, 0, 15, '#ffe066', INK, 3);
      poly([[-6, 4], [6, 4], [0, 4 - 2 - op * .3]], '#ff9f1c', 2); poly([[-6, 6], [6, 6], [0, 10 + op]], '#ff9f1c', 2);
      eyes(-6, -4, 6, -4, 2.6, t, i); x.restore(); });
    x.fillStyle = '#b07a46'; st(3.5); x.beginPath(); x.moveTo(-58, 24); x.quadraticCurveTo(-56, 56, 0, 58); x.quadraticCurveTo(56, 56, 58, 24); x.quadraticCurveTo(0, 34, -58, 24); x.fill(); x.stroke();
    for (let i = 0; i < 7; i++) line([[-52 + i * 15, 30 + (i % 2) * 6], [-40 + i * 15, 44 - (i % 2) * 6]], 2, 'rgba(70,40,20,.6)');
    const fy = Math.sin(t * 1.6) * 6, fl = Math.sin(t * 9) * .5; x.save(); x.translate(44, -46 + fy);
    x.save(); x.rotate(-.4 - fl); ell(-10, -6, 16, 8, '#4f8fe0', INK, 2.5); x.restore();
    ell(0, 0, 18, 14, '#5c9ded', INK, 3); ell(4, 4, 10, 7, '#ffe8d6', null); poly([[-16, -2], [-30, -8], [-28, 4]], '#4f8fe0', 2.5);
    poly([[16, -4], [28, 0], [16, 4]], '#ff9f1c', 2); line([[26, 2], [30, 12], [26, 18]], 3, '#ff8fab');
    eyes(8, -5, 8, -5, 2.6, t, 1.7); x.restore();
  },
  owl(t) {   // barn owl in a round barn window, slow head tilt and big blinks
    const tl = Math.sin(t * .8) * .14, bl = ((t + .5) % 4.2) > 3.9;
    circ(0, 0, 76, '#8d5a34', INK, 3.5); circ(0, 0, 62, '#2f3550', INK, 3);
    for (let i = 0; i < 6; i++) { const tw = (Math.sin(t * 2 + i * 1.7) + 1) / 2; circ(-40 + hash(i + 2) * 80, -46 + hash(i + 9) * 40, 1.5 + tw, `rgba(255,250,210,${.4 + .6 * tw})`); }
    box(-70, 54, 140, 12, 5, '#a0673f', 3);
    x.save(); x.translate(0, 8); x.rotate(tl);
    ell(0, 22, 34, 38, '#e9c89b', INK, 3.5); [-1, 1].forEach(d => ell(d * 28, 26, 10, 26, '#d4a76a', INK, 2.5));
    x.fillStyle = '#ffffff'; st(3); x.beginPath(); x.moveTo(0, -14); x.bezierCurveTo(-14, -34, -46, -26, -36, 0); x.quadraticCurveTo(-24, 26, 0, 34); x.quadraticCurveTo(24, 26, 36, 0); x.bezierCurveTo(46, -26, 14, -34, 0, -14); x.fill(); x.stroke();
    if (bl) { line([[-22, 2], [-8, 2]], 3); line([[8, 2], [22, 2]], 3); } else { [-15, 15].forEach(a => { circ(a, 2, 9, INK); circ(a + 3, -1, 3.2, '#fff'); }); }
    poly([[-4, 12], [4, 12], [0, 22]], '#e9a23b', 2); cheek(-22, 16, 4); cheek(22, 16, 4);
    [-10, 10].forEach(a => line([[a - 4, 56], [a, 52], [a + 4, 56]], 3, '#e9a23b'));
    x.restore();
  },
  pig(t) {   // pink pig in a green bobble hat, curly tail wiggling
    const b = Math.sin(t * 1.6) * 3;
    ell(0, 76, 62, 6, 'rgba(0,0,0,.1)', null);
    [[-38, 36], [-20, 40], [6, 40], [22, 36]].forEach(([a, c]) => leg(a, c, 12, 30, '#ffb3c7', '#d47a93'));
    x.save(); x.translate(0, b);
    x.save(); x.translate(-54, 6); x.rotate(Math.sin(t * 4) * .3); x.strokeStyle = INK; x.lineWidth = 3.5; x.beginPath(); for (let a = 0; a < 9; a += .3) x.lineTo(-Math.cos(a) * (2 + a * 1.1) - a * 1.4, Math.sin(a) * (2 + a * 1.1)); x.stroke(); x.restore();
    ell(-6, 18, 50, 32, '#ffb3c7', INK, 3.5); ell(-20, 6, 12, 7, 'rgba(255,255,255,.4)', null);
    x.save(); x.translate(40, -4);
    poly([[-18, -16], [-24, -38], [-6, -22]], '#ffb3c7', 3); poly([[10, -22], [22, -38], [20, -14]], '#ffb3c7', 3);
    circ(0, 0, 26, '#ffb3c7', INK, 3.5);
    x.fillStyle = '#43a047'; st(3); x.beginPath(); x.arc(-2, -18, 18, Math.PI, 0); x.closePath(); x.fill(); x.stroke(); box(-22, -20, 40, 7, 3, '#2e7d32', 2.5); circ(-2, -40, 6, '#ffffff', INK, 2.5);
    ell(14, 8, 12, 10, '#ff8fab', INK, 3); ell(10, 8, 2.2, 3.2, '#b0506a', null); ell(18, 8, 2.2, 3.2, '#b0506a', null);
    eyes(-10, -2, 6, -4, 3.6, t, 2.3); smile(2, 16, 5, 2); cheek(-16, 8, 4);
    x.restore(); x.restore();
  },
  quilt(t) {   // patchwork quilt on the clothesline, waving gently in the breeze
    line([[-100, -62], [0, -52], [100, -62]], 2.5, '#6c5a4a');
    const COL = ['#ff8fab', '#ffd23f', '#7fc8f8', '#7ee08a', '#ffb86b', '#c8b6ff', '#7fc8f8', '#ff8fab', '#ffd23f'];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const ox = -66 + c * 44, oy = -52 + r * 40 + Math.sin(t * 2 + c * .9) * (3 + r * 2), sk = Math.sin(t * 2 + c * .9 + r) * .04;
      x.save(); x.translate(ox + 22, oy + 20); x.rotate(sk); box(-22, -20, 44, 40, 3, COL[r * 3 + c], 2.5);
      if ((r + c) % 2) { x.strokeStyle = 'rgba(255,255,255,.8)'; x.setLineDash([4, 4]); x.lineWidth = 2; rr(-16, -14, 32, 28, 3); x.stroke(); x.setLineDash([]); } else [[-8, -6], [8, 6], [8, -6], [-8, 6]].forEach(([a, b]) => circ(a, b, 3, 'rgba(255,255,255,.85)'));
      if (r === 1 && c === 1) face(0, 0, .55, t, 1.5);
      x.restore(); }
    [-58, 0, 58].forEach((a, i) => { const oy = -52 + Math.sin(t * 2 + i * .9) * 3; box(a - 4, oy - 14, 8, 18, 2, '#d9a066', 2); });
  },
  rooster(t) {   // rooster on a fence post, crowing now and then with sound arcs
    const cr = Math.max(0, Math.sin(t * 1.3)) ** 6;
    box(-14, 34, 28, 52, 4, '#a0673f', 3); snowCap(-14, 34, 28, 8);
    [-6, 6].forEach(a => line([[a, 18], [a, 34]], 3.5, '#f4a261'));
    [['#2e7d32', -.2], ['#1d3557', .2], ['#c1121f', .6]].forEach(([col, r], i) => { x.save(); x.translate(-26, -4); x.rotate(-1.1 + r); ell(-30, 0, 30, 9, col, INK, 2.5); x.restore(); });
    ell(0, 0, 30, 24, '#e8a33d', INK, 3.5); ell(10, 6, 16, 16, '#b84a2c', null); ell(-8, 0, 16, 10, '#c76b2c', INK, 2);
    x.save(); x.translate(18, -28); x.rotate(-cr * .5);
    [[-8, -12], [-1, -16], [6, -14], [12, -9]].forEach(([a, b]) => circ(a, b, 6, '#e63946', INK, 2));
    circ(0, 0, 14, '#e8a33d', INK, 3.5);
    poly([[12, -4], [26, -3 - cr * 6], [13, 0]], '#ffd23f', 2); poly([[12, 1], [25, 3 + cr * 6], [12, 5]], '#ffd23f', 2);
    ell(12, 12, 4, 6, '#e63946', INK, 2); eyes(2, -3, 2, -3, 3.2, t, .2); x.restore();
    arcs(52, -42, cr > .3 ? (cr - .3) / .7 : 0);
  },
  sheep(t) {   // big woolly sheep with a dark face, chewing, snowflakes on its wool
    const chew = Math.sin(t * 5) * 1.2, sw = Math.sin(t * 1.1) * .05;
    ell(0, 78, 70, 6, 'rgba(0,0,0,.1)', null);
    [[-40, 36], [-22, 40], [8, 40], [26, 36]].forEach(([a, c]) => leg(a, c, 10, 36, '#4a4e69', '#2b2d42'));
    fluff([[-50, 14, 22], [-28, 0, 26], [0, -4, 26], [26, 4, 22], [-44, 36, 20], [-16, 40, 22], [10, 38, 22], [30, 26, 18]], '#ffffff');
    [[-30, -4], [4, -14], [-10, 30]].forEach(([a, b]) => flake(a, b, 5) || circ(a, b, 2, '#dfe7f2'));
    x.save(); x.translate(44, -6); x.rotate(sw);
    [-1, 1].forEach(d => { x.save(); x.translate(d * 20, -10); x.rotate(d * .35); ell(d * 6, 0, 14, 7, '#4a4e69', INK, 2.5); x.restore(); });
    ell(0, 6, 18, 24, '#4a4e69', INK, 3.5); fluff([[-8, -18, 8], [2, -21, 9], [11, -17, 7]], '#ffffff', 2.5);
    [-7, 7].forEach(a => { circ(a, 0, 5.5, '#ffffff'); });
    eyes(-7, 0, 7, 0, 3.2, t, 1.3);
    smile(0, 20 + chew * .3, 5, 2.2, '#ffffff'); cheek(-11, 12, 3); cheek(11, 12, 3);
    x.restore();
  },
  tractor(t) {   // little green farm tractor, big wheel turning, bobbing
    const b = Math.abs(Math.sin(t * 4)) * 2, rot = t * 2.2; x.save(); x.translate(0, -b);
    ell(0, 76, 78, 6, 'rgba(0,0,0,.1)', null);
    box(-64, -52, 54, 62, 8, '#43a047', 3.5); box(-56, -44, 38, 28, 6, '#d0f0ff', 3); line([[-50, -40], [-40, -22]], 3, 'rgba(255,255,255,.9)');
    box(-70, -60, 66, 10, 5, '#2e7d32', 3); snowCap(-70, -60, 66, 8);
    box(-14, -10, 76, 42, 10, '#43a047', 3.5); box(52, -4, 12, 32, 4, '#ffd23f', 2.5);
    box(28, -32, 9, 24, 3, '#6c757d', 2.5);
    face(22, 10, .8, t, 2.1);
    x.restore();
    [[-38, 40, 34], [46, 52, 20]].forEach(([a, c, r]) => { circ(a, c, r, '#2b2d42', INK, 3.5); circ(a, c, r * .55, '#ffd23f', INK, 2.5);
      for (let k = 0; k < 4; k++) { const an = rot * (34 / r) + k * Math.PI / 2; line([[a, c], [a + Math.cos(an) * r * .5, c + Math.sin(an) * r * .5]], 2.5); } circ(a, c, 4, INK); });
  },
  umbrella(t) {   // red umbrella with white dots, snowflakes landing and sliding off
    const r = Math.sin(t * 1.1) * .12; x.save(); x.translate(0, 6); x.rotate(r);
    x.strokeStyle = INK; x.lineWidth = 9; x.beginPath(); x.moveTo(0, -20); x.lineTo(0, 54); x.arc(-12, 54, 12, 0, Math.PI); x.stroke(); x.strokeStyle = '#a0673f'; x.lineWidth = 4.5; x.stroke();
    x.fillStyle = '#e63946'; st(3.5); x.beginPath(); x.moveTo(-80, -10); x.quadraticCurveTo(-76, -70, 0, -72); x.quadraticCurveTo(76, -70, 80, -10);
    for (let k = 0; k < 4; k++) x.quadraticCurveTo(80 - (k + .5) * 40, -24, 80 - (k + 1) * 40, -10); x.closePath(); x.fill(); x.stroke();
    [[-48, -34], [-14, -52], [24, -44], [54, -30], [-2, -26]].forEach(([a, b]) => circ(a, b, 4.5, '#ffffff'));
    line([[0, -72], [0, -82]], 4); face(0, -36, .7, t, .4); x.restore();
    for (let i = 0; i < 5; i++) { const k = ((t * .35 + i / 5) % 1); flake(-80 + i * 40 + Math.sin(t + i) * 6, -88 + k * 50, 5, Math.sin(k * Math.PI)); }
  },
  vegetables(t) {   // wooden crate with a carrot, a cabbage and a potato, all smiling
    const cb = Math.sin(t * 2) * 5;
    x.save(); x.translate(-34, -18 + cb); x.rotate(-.15);
    [-.4, 0, .4].forEach(r => { x.save(); x.rotate(r); ell(0, -50, 6, 16, '#43a047', INK, 2.5); x.restore(); });
    poly([[-16, -36], [16, -36], [2, 40]], '#ff8c42', 3); for (let i = 0; i < 3; i++) line([[-8 + i * 2, -18 + i * 16], [0 + i * 2, -18 + i * 16]], 2, 'rgba(160,70,20,.6)');
    eyes(-6, -24, 6, -24, 2.8, t, .7); smile(0, -18, 3.5, 2); x.restore();
    circ(16, -4, 30, '#7ee08a', INK, 3.5); [-.6, 0, .6].forEach(a => line([[16, 24], [16 + Math.sin(a) * 26, -4 - Math.cos(a) * 22]], 2, 'rgba(46,125,50,.6)')); face(16, -6, .7, t, 1.9);
    x.save(); x.translate(56, 4 + Math.sin(t * 2 + 2) * 2); ell(0, 0, 24, 17, '#c99a5b', INK, 3); [[-10, -4], [8, 6]].forEach(([a, b]) => circ(a, b, 2, 'rgba(90,60,30,.6)')); eyes(-6, -2, 6, -2, 2.6, t, 2.6); smile(0, 4, 3.5, 2); x.restore();
    box(-82, 14, 164, 58, 6, '#d9a066', 3.5); line([[-80, 34], [80, 34]], 2.5, 'rgba(120,70,30,.6)'); line([[-80, 52], [80, 52]], 2.5, 'rgba(120,70,30,.6)');
    [-72, 72].forEach(a => box(a - 5, 14, 10, 58, 3, '#c08a4f', 2.5));
  },
  wheelbarrow(t) {   // red wheelbarrow full of hay rolling back and forth
    const dx = Math.sin(t * 1.2) * 14, rot = dx / 18;
    x.save(); x.translate(dx, 0);
    ell(0, 76, 70, 6, 'rgba(0,0,0,.1)', null);
    line([[-44, 30], [-56, 64]], 5); line([[-10, 30], [-6, 64]], 5);
    line([[-10, 6], [-92, -22]], 6, INK); line([[-10, 6], [-92, -22]], 3, '#a0673f'); box(-100, -28, 14, 9, 4, '#2b2d42', 2);
    for (let i = 0; i < 12; i++) { const a = -58 + i * 10, h = 20 + hash(i) * 14; line([[a, 0], [a + Math.sin(t * 2 + i) * 3 + (hash(i + 4) - .5) * 10, -h]], 3, i % 2 ? '#e9c46a' : '#f4d58d'); }
    poly([[-70, -6], [56, -6], [36, 34], [-46, 34]], '#e63946', 3.5); line([[-62, 6], [48, 6]], 2, 'rgba(255,255,255,.5)');
    face(-6, 16, .75, t, 1.0);
    circ(52, 50, 20, '#2b2d42', INK, 3.5); circ(52, 50, 9, '#ffd23f', INK, 2.5);
    for (let k = 0; k < 4; k++) { const an = rot + k * Math.PI / 2; line([[52, 50], [52 + Math.cos(an) * 16, 50 + Math.sin(an) * 16]], 2.5, '#ffd23f'); }
    line([[30, 30], [52, 50]], 4);
    x.restore();
  },
  xgate(t) {   // wooden farm gate with a big X brace (the X glows), swinging a little
    const sw = Math.cos(Math.sin(t * 1.1) * .35), gl = (Math.sin(t * 3) + 1) / 2;
    ell(0, 76, 92, 7, '#ffffff', 'rgba(29,53,87,.4)', 2);
    box(-84, -50, 16, 124, 4, '#8d5a34', 3); snowCap(-84, -50, 16, 8); face(-76, -26, .45, t, 2.4);
    box(70, -50, 16, 124, 4, '#8d5a34', 3); snowCap(70, -50, 16, 8);
    x.save(); x.translate(-68, 0); x.scale(sw, 1);
    [-38, 4, 46].forEach(b => box(0, b, 132, 12, 3, '#c08a4f', 2.5)); box(0, -40, 12, 100, 3, '#c08a4f', 2.5); box(120, -40, 12, 100, 3, '#c08a4f', 2.5);
    x.save(); x.globalAlpha = .35 + .4 * gl; line([[10, -34], [122, 54]], 18, '#ffd23f'); line([[122, -34], [10, 54]], 18, '#ffd23f'); x.restore();
    line([[10, -34], [122, 54]], 10, INK); line([[122, -34], [10, 54]], 10, INK); line([[10, -34], [122, 54]], 6, '#e63946'); line([[122, -34], [10, 54]], 6, '#e63946');
    snowCap(0, -38, 132, 7);
    x.restore();
  },
  yarn(t) {   // pink ball of yarn rolling a little, its loose thread curling, two knitting needles
    const dx = Math.sin(t * 1.1) * 10, rot = dx / 44;
    x.strokeStyle = '#ff5d8f'; x.lineWidth = 3; x.beginPath(); x.moveTo(dx + 30, 40); for (let i = 0; i <= 20; i++) x.lineTo(dx + 30 + i * 2.8, 46 + Math.sin(i * .7 + t * 2) * 6 + i); x.stroke();
    line([[40, -66], [82, 26]], 5, '#a0673f'); line([[70, -64], [62, 30]], 5, '#a0673f'); circ(40, -66, 5, '#ffd23f', INK, 2); circ(70, -64, 5, '#ffd23f', INK, 2);
    ell(dx - 4, 72, 40, 6, 'rgba(0,0,0,.1)', null);
    x.save(); x.translate(dx - 4, 22); x.rotate(rot);
    circ(0, 0, 46, '#ff8fab', INK, 3.5);
    x.save(); x.beginPath(); x.arc(0, 0, 44, 0, 7); x.clip(); x.strokeStyle = 'rgba(214,51,108,.55)'; x.lineWidth = 2.5;
    for (let i = -3; i <= 3; i++) { x.beginPath(); x.ellipse(i * 10, 0, 18, 50, .5, 0, 7); x.stroke(); } x.restore();
    circ(0, 0, 46, null, INK, 3.5); x.restore();
    face(dx - 4, 22, .8, t, .9);
  },
  zigzag(t) {   // zigzag rail fence with snow caps, a little robin hopping along the zigzag
    const P = [[-96, 30], [-60, -10], [-24, 30], [12, -10], [48, 30], [84, -10]];
    for (let k = 0; k < 2; k++) { const dy = k * 26; x.strokeStyle = INK; x.lineWidth = 13; x.lineJoin = 'round'; x.lineCap = 'round'; x.beginPath(); P.forEach(([a, b], i) => i ? x.lineTo(a, b + dy) : x.moveTo(a, b + dy)); x.stroke(); x.strokeStyle = '#a0673f'; x.lineWidth = 8; x.stroke(); }
    x.strokeStyle = '#ffffff'; x.lineWidth = 5; x.beginPath(); P.forEach(([a, b], i) => i ? x.lineTo(a, b - 6) : x.moveTo(a, b - 6)); x.stroke();
    P.forEach(([a, b]) => box(a - 5, b - 8, 10, 52, 3, '#8d5a34', 2.5));
    ell(0, 76, 96, 7, '#ffffff', 'rgba(29,53,87,.4)', 2);
    const u = (t * .25) % 1, seg = Math.min(4, Math.floor(u * 5)), v = u * 5 - seg, [a0, b0] = P[seg], [a1, b1] = P[seg + 1];
    const hp = Math.abs(Math.sin(v * Math.PI * 3)) * 8, rx = lerp(a0, a1, v), ry = lerp(b0, b1, v) - 18 - hp;
    x.save(); x.translate(rx, ry); x.scale(.9, .9);
    line([[-3, 12], [-3, 17]], 2, '#f4a261'); line([[3, 12], [3, 17]], 2, '#f4a261');
    poly([[-12, 2], [-24, -2], [-20, 8]], '#8d5a34', 2); ell(0, 2, 14, 12, '#8d5a34', INK, 2.5); ell(4, 6, 8, 7, '#ff6b4a', null);
    poly([[12, 0], [20, 2], [12, 5]], '#ffd23f', 1.5); eyes(5, -3, 5, -3, 2.2, t, .6); x.restore();
  },
};

// word, colour, picture, sound effect (optional)
const L = [
  ['Alpaca', '#c08a4f', 'alpaca'], ['Barn', '#d62828', 'barn', 'tick'], ['Cow', '#2b2d42', 'cow', 'moo'], ['Donkey', '#6c757d', 'donkey', 'boing'],
  ['Eggs', '#e09f3e', 'eggs', 'pop'], ['Foal', '#a0673f', 'foal', 'tick'], ['Goose', '#3a86ff', 'goose', 'quack'], ['Hen', '#c8743a', 'hen', 'peep'],
  ['Ice', '#4895ef', 'ice', 'twinkle'], ['Jug', '#3a86ff', 'jug'], ['Kid goat', '#a0673f', 'kidgoat', 'boing'], ['Lamb', '#e64980', 'lamb', 'baa'],
  ['Milk', '#3a86ff', 'milk', 'blub'], ['Nest', '#8d5a34', 'nest', 'tweet'], ['Owl', '#a0673f', 'owl', 'twinkle'], ['Pig', '#e64980', 'pig', 'snort'],
  ['Quilt', '#9b5de5', 'quilt', 'swish'], ['Rooster', '#e63946', 'rooster', 'tada'], ['Sheep', '#4a4e69', 'sheep', 'baa'], ['Tractor', '#2f9e44', 'tractor', 'whirr'],
  ['Umbrella', '#e63946', 'umbrella', 'pop'], ['Vegetables', '#f76707', 'vegetables', 'munch'], ['Wheelbarrow', '#e63946', 'wheelbarrow', 'squeak'], ['X on the gate', '#e63946', 'xgate', 'clank'],
  ['Yarn', '#d6336c', 'yarn', 'boing'], ['Zigzag fence', '#a0673f', 'zigzag', 'tweet'],
];

// ---------- learning UI (farm colours) ----------
function abcStrip(curIdx, k = 1) {
  if (TB || k <= 0) return;
  const w = 880, x0 = W / 2 - w / 2, step = w / 26;
  x.save(); x.globalAlpha *= k; x.fillStyle = 'rgba(255,255,255,.94)'; x.strokeStyle = INK; x.lineWidth = 3; rr(x0 - 10, 18, w + 20, 46, 22); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { const cx = x0 + step * (i + .5), on = i === curIdx, done = i < curIdx;
    if (on) circ(cx, 41, 18, '#ffe3c2', INK, 2.5);
    x.font = C.FONT(on ? 28 : 21); x.fillStyle = on ? '#b5541c' : done ? INK : 'rgba(29,53,87,.4)'; x.fillText(ABC[i], cx, 43); }
  x.restore();
}
function letterBlock(Lt, cx, cy, s, col, k) {   // wooden block with a snowy cap and a little wheat sprig
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = s * (.6 + .4 * ease(k)); x.scale(sc, sc); x.rotate(-.04);
  x.fillStyle = 'rgba(0,0,0,.15)'; x.beginPath(); x.ellipse(0, 112, 110, 12, 0, 0, 7); x.fill();
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 5; rr(-100, -100, 200, 200, 26); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.93)'; rr(-80, -80, 160, 160, 18); x.fill();
  x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.moveTo(-104, -88); x.quadraticCurveTo(-100, -122, -40, -114); x.quadraticCurveTo(0, -126, 40, -114); x.quadraticCurveTo(100, -122, 104, -88); x.quadraticCurveTo(60, -98, 20, -90); x.quadraticCurveTo(-40, -100, -104, -88); x.fill(); x.stroke();
  x.save(); x.translate(-82, 70); x.rotate(-.5); x.strokeStyle = '#a0673f'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 20); x.lineTo(0, -26); x.stroke();
  for (let i = 0; i < 4; i++) [-1, 1].forEach(d => { x.save(); x.translate(0, -24 + i * 9); x.rotate(d * .6); ell(d * 6, 0, 6, 3.5, '#e9c46a', INK, 1.5); x.restore(); }); x.restore();
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT(112); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK;
  x.strokeText(Lt + Lt.toLowerCase(), 0, 10); x.fillText(Lt + Lt.toLowerCase(), 0, 10);
  x.restore();
}
function pictureCard(name, cx, cy, k, t) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = .6 + .4 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-110, -92, 220, 184, 30); x.fill(); x.stroke();
  x.save(); rr(-108, -90, 216, 180, 28); x.clip(); const g = x.createLinearGradient(0, -92, 0, 92); g.addColorStop(0, '#e3f2fd'); g.addColorStop(1, '#f7fbff'); x.fillStyle = g; x.fillRect(-110, -92, 220, 184);
  cardSnow(t);
  x.translate(0, 2); x.scale(.86, .86); V[name](t); x.restore();
  x.strokeStyle = INK; x.lineWidth = 4; rr(-110, -92, 220, 184, 30); x.stroke();
  x.restore();
}
function wordCard(txt, cx, cy, col, k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.font = C.FONT(txt.length > 12 ? 34 : txt.length > 9 ? 38 : 44); const w = x.measureText(txt).width + 56;
  x.translate(cx, cy); const sc = .7 + .3 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-w / 2, -32, w, 64, 30); x.fill(); x.stroke();
  x.textAlign = 'left'; x.textBaseline = 'middle'; const lw = x.measureText(txt[0]).width; const px = -w / 2 + 28;
  x.fillStyle = col; x.fillText(txt[0], px, 3); x.fillStyle = INK; x.fillText(txt.slice(1), px + lw, 3);
  x.restore();
}

// ---------- the snowy farm on a soft winter morning ----------
function pine(px, by, s) { x.fillStyle = '#5f8f7a'; x.beginPath(); x.moveTo(px, by - 44 * s); x.lineTo(px + 16 * s, by); x.lineTo(px - 16 * s, by); x.closePath(); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px, by - 44 * s); x.lineTo(px + 7 * s, by - 26 * s); x.quadraticCurveTo(px, by - 30 * s, px - 7 * s, by - 26 * s); x.closePath(); x.fill(); }
function hayBale(px, py, r, t) { circ(px, py, r, '#e9c46a', 'rgba(29,53,87,.55)', 2); x.strokeStyle = 'rgba(160,110,40,.6)'; x.lineWidth = 2; x.beginPath(); x.arc(px, py, r * .6, 0, 7); x.stroke(); x.beginPath(); x.arc(px, py, r * .25, 0, 7); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.arc(px, py, r, Math.PI * 1.08, Math.PI * 1.92); x.quadraticCurveTo(px, py - r * .55, px - r * .92, py - r * .3); x.fill(); }
function farm(t) {
  const g = x.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, '#a9d6f2'); g.addColorStop(.65, '#e4f1fb'); g.addColorStop(1, '#fde8ee');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  circ(332, 104, 56, 'rgba(255,236,180,.35)'); circ(332, 104, 34, '#fff1b8');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 21) * 1200 + t * (4 + i * 2)) % 1200) - 120, cy = 84 + hash(i + 31) * 100;
    x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); [[0, 0, 18], [22, -9, 24], [46, 0, 18], [68, 4, 12]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
  // far snowy hills with little pines
  x.fillStyle = '#eef4fb'; x.beginPath(); x.moveTo(0, 330); for (let a = 0; a <= W; a += 10) x.lineTo(a, 300 + Math.sin(a * .006 + 1) * 22 + Math.sin(a * .017) * 8); x.lineTo(W, 400); x.lineTo(0, 400); x.fill();
  for (let i = 0; i < 14; i++) { const px = 300 + i * 50 + hash(i + 50) * 24; pine(px, 306 + Math.sin(px * .006 + 1) * 22 + Math.sin(px * .017) * 8 + 4, .6 + hash(i + 70) * .35); }
  x.fillStyle = '#f7f9fd'; x.beginPath(); x.moveTo(0, 360); for (let a = 0; a <= W; a += 10) x.lineTo(a, 348 + Math.sin(a * .01 + 3) * 10); x.lineTo(W, 420); x.lineTo(0, 420); x.fill();
  // silo
  x.fillStyle = '#c9ced6'; x.fillRect(262, 232, 52, 180); x.strokeStyle = 'rgba(29,53,87,.45)'; x.lineWidth = 2; x.strokeRect(262, 232, 52, 180);
  for (let k = 1; k < 7; k++) { x.beginPath(); x.moveTo(262, 232 + k * 26); x.lineTo(314, 232 + k * 26); x.stroke(); }
  x.fillStyle = '#ffffff'; x.beginPath(); x.arc(288, 232, 27, Math.PI, 0); x.fill(); x.stroke();
  // red barn with a snowy roof and a weathervane
  x.fillStyle = '#d64545'; x.beginPath(); x.moveTo(26, 414); x.lineTo(26, 280); x.lineTo(136, 214); x.lineTo(246, 280); x.lineTo(246, 414); x.closePath(); x.fill(); x.strokeStyle = 'rgba(29,53,87,.5)'; x.lineWidth = 2.5; x.stroke();
  x.strokeStyle = 'rgba(120,20,20,.3)'; x.lineWidth = 1.5; for (let k = 1; k < 10; k++) { x.beginPath(); x.moveTo(28, 280 + k * 14); x.lineTo(244, 280 + k * 14); x.stroke(); }
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(12, 288); x.lineTo(136, 202); x.lineTo(260, 288); x.lineTo(246, 292); x.quadraticCurveTo(136, 222, 26, 292); x.closePath(); x.fill(); x.strokeStyle = 'rgba(29,53,87,.45)'; x.lineWidth = 2; x.stroke();
  x.fillStyle = '#fff3c4'; x.fillRect(116, 252, 40, 30); x.strokeStyle = '#ffffff'; x.lineWidth = 4; x.strokeRect(116, 252, 40, 30);
  x.strokeStyle = '#3a3f4b'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(136, 202); x.lineTo(136, 180); x.stroke();
  const wv = Math.cos(t * .6); x.save(); x.translate(136, 182); x.scale(wv, 1); x.fillStyle = '#3a3f4b'; x.beginPath(); x.moveTo(-14, 0); x.lineTo(10, -4); x.lineTo(14, 0); x.lineTo(10, 4); x.closePath(); x.fill(); x.restore();
  // fence along the field with snow caps, round hay bales, two little sheep far away
  for (let i = 0; i < 16; i++) { const px = 330 + i * 42; x.fillStyle = '#a7774e'; x.fillRect(px - 4, 370, 8, 40); x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px, 370, 6, 3, 0, 0, 7); x.fill(); }
  x.fillStyle = '#b8875c'; x.fillRect(320, 380, W - 320, 6); x.fillRect(320, 396, W - 320, 6); x.fillStyle = '#ffffff'; x.fillRect(320, 378, W - 320, 2);
  hayBale(612, 396, 22, t); hayBale(664, 400, 18, t); hayBale(902, 398, 20, t);
  T.sheep(760, 406, .9); T.sheep(812 + Math.sin(t * .3) * 6, 408, .8);
  // snowy yard + road + snow banks
  x.fillStyle = '#f7f6fc'; x.fillRect(0, 412, W, ROAD - 412);
  x.fillStyle = '#7a8296'; x.fillRect(0, ROAD, W, 70);
  x.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 13; i++) x.fillRect(i * 80, ROAD + 33, 44, 5);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, ROAD + 4); for (let px = 0; px <= W; px += 16) x.lineTo(px, ROAD - 2 + Math.sin(px * .09) * 3); x.lineTo(W, ROAD + 4); x.fill();
  x.fillStyle = '#f7f6fc'; x.fillRect(0, ROAD + 70, W, H - ROAD - 70);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, ROAD + 66); for (let px = 0; px <= W; px += 16) x.lineTo(px, ROAD + 72 + Math.sin(px * .07 + 1) * 3); x.lineTo(W, ROAD + 66); x.fill();
}
function snowfall(t) {
  for (let i = 0; i < 40; i++) { const sp = .045 + (i % 4) * .014, k = (hash(i + 400) + t * sp) % 1, sx = hash(i + 430) * W + Math.sin(t * .8 + i) * 12, sy = -10 + k * (H + 20);
    x.globalAlpha = .75; circ(sx, sy, 1.2 + (i % 3) * .8, '#ffffff', 'rgba(140,160,210,.5)', .8); }
  x.globalAlpha = 1;
}
const scene = (t) => farm(t);
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: 0, moving: false, bx: BX, happy: true }, o)); }
function roofSnow(bx) { x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(29,53,87,.4)'; x.lineWidth = 1.5; const by = ROAD + 20;
  x.beginPath(); x.moveTo(bx - 68, by - 118); x.quadraticCurveTo(bx - 20, by - 134, bx + 30, by - 124); x.quadraticCurveTo(bx + 80, by - 136, bx + 118, by - 118); x.closePath(); x.fill(); x.stroke(); }

// ---------- timeline ----------
const INTRO = 11, ABC_D = 26 * SEG;
const abcSays = [], abcSfx = [];
L.forEach(([word, col, obj, snd], i) => {
  const s = i * SEG;
  abcSfx.push([s + .5, `chime:${CHIME[i % 7]}`, .5]);
  if (snd) abcSfx.push([s + 1.3, snd, .3]);
  abcSays.push(['toet', `${ABC[i]} is for ${word}!`, s + 1.6, s + 4.5, BX + 30, 236, word.length > 12 ? 22 : word.length > 9 ? 24 : word.length > 6 ? 27 : 30]);
});

St.episode({
  title: ['Farm ABC', 76], sub: 'with Little Truck Toet', accent: '#b5541c', cardBg: '#fff8f0',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'farmabc', shift: 0 },
  shots: [
    // 1 – Toet drives onto the snowy farm and parks by the barn
    { d: INTRO, draw: (u, c) => {
        const k = ease(clamp((u - 1) / 5)), bx = lerp(-300, BX, k);
        scene(c.t);
        truck(c.t, { bx, moving: k < 1 && u > 1, dist: k * 400, mouth: c.talk('toet') }); roofSnow(bx);
        snowfall(c.t);
        abcStrip(-1, clamp((u - 8.6) / .6));
      },
      says: [['toet', 'The farm in the snow!', 5.8, 8.4, BX + 50, 236, 27], ["toet", "Let's learn the ABC!", 8.6, 10.8, BX + 40, 236, 27]],
      sfx: [[5.4, 'honk', .4], [6.2, 'moo', .3]] },

    // 2 – A to Z
    { d: ABC_D, draw: (u, c) => {
        const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i];
        scene(c.t);
        const out = clamp((SEG - .35 - v) / .35);
        truck(c.t, { dist: 400, mouth: c.talk('toet') }); roofSnow(BX);
        snowfall(c.t);
        abcStrip(i);
        const dy = TB ? 70 : 0;
        letterBlock(ABC[i], 488, 212 + dy, .7, col, clamp((v - .4) / .45) * out);
        pictureCard(obj, 764, 186 + dy, clamp((v - .8) / .45) * out, c.t);
        wordCard(word, 764, 330 + dy, col, clamp((v - 1.1) / .4) * out);
      },
      says: abcSays, sfx: abcSfx },

    // 3 – recap
    { d: 18, draw: (u, c) => {
        scene(c.t);
        truck(c.t, { dist: 400, mouth: c.talk('toet') });
        x.fillStyle = 'rgba(255,248,240,.95)'; x.fillRect(0, 0, W, 540);
        C.bigText('A to Z – all together!', W / 2, 74, win(u, .3, 17.6, .4), 50, '#b5541c');
        const cols = ['#e63946', '#2f9e44', '#e9a800', '#3a86ff', '#9b5de5', '#ff7a45'];
        for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9), cc = i % 9, n = r === 2 ? 8 : 9;
          const cx = W / 2 + (cc - (n - 1) / 2) * 92, cy = 170 + r * 96, t0 = 1.6 + i * .5, k = clamp((u - t0) / .3), on = u >= t0 && u < t0 + .5;
          x.save(); x.globalAlpha = .25 + .75 * k; x.translate(cx, cy); const sc = on ? 1.14 : 1; x.scale(sc, sc);
          if (on) circ(0, 0, 46, 'rgba(255,214,90,.6)');
          x.fillStyle = k > 0 ? cols[i % 6] : '#c9c9c9'; x.strokeStyle = INK; x.lineWidth = 3; rr(-34, -34, 68, 68, 12); x.fill(); x.stroke();
          x.font = C.FONT(44); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ABC[i], 0, 4); x.restore(); }
        C.bigText('Well done!', W / 2, 482, win(u, 15.2, 17.8, .3), 46, '#2f9e44');
        snowfall(c.t);
      },
      sfx: Array.from({ length: 26 }, (_, i) => [1.6 + i * .5, `chime:${CHIME[i % 7]}`, .32]).concat([[15.2, 'cheer', .4]]) },

    // 4 – goodbye: Toet rolls away before the subscribe pill appears (pill from u = 5.5)
    { d: 12, draw: (u, c) => {
        const k = ease(clamp((u - 2.9) / 2.3)), bx = lerp(BX, 1150, k);
        scene(c.t);
        truck(c.t, { bx, moving: u > 2.9 && k < 1, dist: 400 + k * 900, mouth: c.talk('toet') }); if (k < 1) roofSnow(bx);
        snowfall(c.t);
      },
      says: [['toet', 'Bye bye, farm friends!', .6, 2.8, BX + 50, 236, 27]],
      sfx: [[1.4, 'baa', .25], [2.9, 'honk', .4]] },
  ],
});
