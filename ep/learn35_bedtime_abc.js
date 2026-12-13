// Learning series – ABC #12: Bedtime ABC with Little Truck Toet.
// Little Truck Toet (electric) drives home along a quiet street at dusk: a lavender-to-peach evening sky, a big soft moon, twinkling
// stars, little houses on a hill whose lit windows switch off one by one while the alphabet goes on, a street lamp with a moth.
// Per letter (5 s): alphabet strip at the top lights the current letter, a soft letter block with a little moon + star (upper + lower
// case), a picture card with a gently moving original bedtime drawing (all with eyes + a smile) and a word card with the coloured first
// letter; Toet says "A is for Alarm clock!", a soft chime + a matching bedtime sound now and then.
// Letters: Alarm clock, Bath, Cup, Duck, Elephant, Flashlight, Glow stars, Hug, I love you, Jammies, Kitten, Lamp, Moon, Nightcap, Owl,
// Pillow, Quilt, Rocking chair, Slippers, Teddy, Unicorn, Van, Window, X is a kiss, Yawn, Zzz.
// Recap: 26 tiles light up one by one, "Well done!"; goodbye: "Goodnight, everyone!", Toet yawns and rolls home before the subscribe pill.
// New music: bedtimeabc_long (hushed 3/4 lullaby in F – cor anglais lead, harp arpeggios, soft bass, warm pad) + new sfx kiss/lampclick/hoot.
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5, BX = 210, ROAD = T.ROAD;
const CHIME = ['F5', 'G5', 'A5', 'C6', 'D6', 'F6', 'G6'];
const TB = !!process.env.THUMBBG;
const TAU = Math.PI * 2;

// ---------- helpers ----------
const st = (lw = 3.5) => { x.lineWidth = lw; x.strokeStyle = INK; x.lineJoin = 'round'; x.lineCap = 'round'; };
const box = (a, b, w, h, r, col, lw = 3.5) => { x.fillStyle = col; st(lw); rr(a, b, w, h, r); x.fill(); if (lw) x.stroke(); };
const poly = (pts, col, lw = 3) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); if (col) { x.fillStyle = col; x.fill(); } if (lw) { st(lw); x.stroke(); } };
const line = (pts, lw = 3, col = INK) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
const eyes = (ax, ay, bx, by, r, t, off = 0, col = INK) => {
  const bl = ((t + off) % 3.7) > 3.55;
  [[ax, ay], [bx, by]].forEach(([a, b]) => { if (bl) { x.beginPath(); x.moveTo(a - r, b); x.lineTo(a + r, b); x.lineWidth = 2.5; x.strokeStyle = col; x.lineCap = 'round'; x.stroke(); } else { circ(a, b, r, col); circ(a + r * .3, b - r * .35, r * .36, '#fff'); } });
};
const sleepy = (ax, ay, bx, by, r, lw = 2.8) => [[ax, ay], [bx, by]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b - r * .4, r, .25, Math.PI - .25); st(lw); x.stroke(); });
const smile = (cx, cy, r, lw = 2.5, col = INK) => { x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.lineWidth = lw; x.strokeStyle = col; x.lineCap = 'round'; x.stroke(); };
const cheek = (cx, cy, r = 4) => circ(cx, cy, r, 'rgba(255,110,140,.45)');
const face = (cx, cy, s, t, off = 0) => { eyes(cx - 10 * s, cy, cx + 10 * s, cy, 4 * s, t, off); smile(cx, cy + 5 * s, 6 * s, 2.5); cheek(cx - 17 * s, cy + 6 * s, 3.5 * s); cheek(cx + 17 * s, cy + 6 * s, 3.5 * s); };
const sleepFace = (cx, cy, s) => { sleepy(cx - 10 * s, cy, cx + 10 * s, cy, 4.5 * s); smile(cx, cy + 6 * s, 5 * s, 2.4); cheek(cx - 17 * s, cy + 6 * s, 3.5 * s); cheek(cx + 17 * s, cy + 6 * s, 3.5 * s); };
function star5(cx, cy, r, col, lw = 2.5, rot = 0) { const p = []; for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * .47 : r; p.push([cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2]); } poly(p, col, lw); }
function heart(cx, cy, s, col, lw = 3) { x.save(); x.translate(cx, cy); x.scale(s, s); x.beginPath(); x.moveTo(0, 14); x.bezierCurveTo(-30, -6, -16, -30, 0, -14); x.bezierCurveTo(16, -30, 30, -6, 0, 14); x.closePath(); x.fillStyle = col; x.fill(); if (lw) { x.lineWidth = lw / s; x.strokeStyle = INK; x.lineJoin = 'round'; x.stroke(); } x.restore(); }
const floatHearts = (t, cx, cy, n = 3) => { for (let i = 0; i < n; i++) { const k = (t * .45 + i / n) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); heart(cx + Math.sin(t * 2 + i * 2) * 10 + i * 14, cy - k * 50, .45, ['#ff6b9a', '#e63946', '#f783ac'][i % 3], 0); x.restore(); } };
const zs = (t, cx, cy, n = 3, col = '#5f3dc4') => { for (let i = 0; i < n; i++) { const k = (t * .35 + i / n) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); x.font = C.FONT(18 + i * 6); x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('z', cx + k * 26 + i * 6, cy - k * 46); x.restore(); } };
const sparkle = (cx, cy, r, col = '#ffe066') => { x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); x.fillStyle = col; x.fill(); };
function crescent(cx, cy, r, col, lw = 3.5) { x.beginPath(); x.arc(cx, cy, r, .75, TAU - .75 + .001); x.arc(cx + r * .55, cy - r * .2, r * .8, -1.05, 1.05 + .0, true); x.closePath(); x.fillStyle = col; x.fill(); if (lw) { st(lw); x.stroke(); } }

// ---------- 26 original bedtime pictures (centred on 0,0, inside a ±100 x ±85 card area) ----------
const V = {
  alarmclock(t) {   // red twin-bell alarm clock, little hammer jiggling, hands moving
    const j = Math.sin(t * 7) * .08;
    [-1, 1].forEach(d => { x.save(); x.translate(d * 40, -56); x.rotate(d * .5 + j); x.beginPath(); x.arc(0, 0, 22, Math.PI, 0); x.closePath(); x.fillStyle = '#ffd23f'; x.fill(); st(3); x.stroke(); x.restore(); });
    line([[0, -66], [0, -80]], 4); circ(0, -82, 6, '#ffd23f', INK, 2.5);
    [-1, 1].forEach(d => line([[d * 34, 48], [d * 48, 72]], 6));
    circ(0, 0, 62, '#e63946', INK, 4); circ(0, 0, 48, '#fff', INK, 3);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circ(Math.cos(a) * 40, Math.sin(a) * 40, i % 3 ? 1.8 : 3, INK); }
    const mh = t * .9, hh = 2.4 + t * .08;
    line([[0, 0], [Math.cos(hh) * 22, Math.sin(hh) * 22]], 5); line([[0, 0], [Math.cos(mh) * 34, Math.sin(mh) * 34]], 3.5, '#e63946'); circ(0, 0, 5, INK);
    face(0, 18, .7, t, .3);
  },
  bath(t) {   // white tub on little feet with pastel bubbles rising
    for (let i = 0; i < 6; i++) { const k = (t * .3 + i / 6) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); circ(-70 + i * 28 + Math.sin(t + i) * 6, -30 - k * 60, 7 + (i % 3) * 3, ['#d0ebff', '#ffdeeb', '#e5dbff'][i % 3], 'rgba(29,53,87,.5)', 2); x.restore(); }
    [[-52, -14, 18], [-26, -22, 22], [4, -18, 20], [32, -24, 22], [58, -14, 17]].forEach(([a, b, r]) => circ(a, b, r, '#ffffff', 'rgba(29,53,87,.55)', 2.5));
    [[-52, -14, 18], [-26, -22, 22], [4, -18, 20], [32, -24, 22], [58, -14, 17]].forEach(([a, b, r]) => circ(a, b, r - 1.5, '#ffffff'));
    line([[84, -10], [84, -60], [64, -60]], 7, '#adb5bd'); circ(64, -52, 4, '#74c0fc');
    x.fillStyle = '#f8f9fa'; st(4); x.beginPath(); x.moveTo(-92, -8); x.lineTo(92, -8); x.quadraticCurveTo(92, 56, 40, 60); x.lineTo(-40, 60); x.quadraticCurveTo(-92, 56, -92, -8); x.closePath(); x.fill(); x.stroke();
    line([[-96, -8], [96, -8]], 6);
    [-56, 56].forEach(a => box(a - 8, 58, 16, 16, 6, '#ffd23f', 3));
    face(0, 22, .9, t, .8);
  },
  cup(t) {   // blue mug of warm milk with steam curls
    for (let i = 0; i < 3; i++) { const k = (t * .5 + i / 3) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI) * .9; x.strokeStyle = 'rgba(120,130,160,.8)'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath();
      const bx2 = -26 + i * 24; for (let y = 0; y < 30; y += 3) x.lineTo(bx2 + Math.sin(y * .25 + t * 3 + i) * 6, -50 - k * 28 - y); x.stroke(); x.restore(); }
    x.beginPath(); x.arc(52, 10, 22, -1.3, 1.3); st(12); x.stroke(); x.beginPath(); x.arc(52, 10, 22, -1.3, 1.3); x.strokeStyle = '#4dabf7'; x.lineWidth = 6; x.stroke();
    box(-52, -44, 104, 110, 20, '#4dabf7', 4);
    ell(0, -44, 52, 10, '#fffdf5', INK, 3.5);
    [[-30, 30], [28, 44], [-6, 50]].forEach(([a, b]) => star5(a, b, 7, '#fff3bf', 1.5));
    face(0, 4, .9, t, 1.1);
  },
  duck(t) {   // yellow rubber duck bobbing on little waves
    const bob = Math.sin(t * 2) * 4, tl = Math.sin(t * 2) * .06;
    x.save(); x.translate(0, bob); x.rotate(tl);
    ell(6, 22, 66, 38, '#ffd23f', INK, 4);
    poly([[60, 6], [86, -10], [74, 22]], '#ffd23f', 3.5);
    circ(-28, -26, 34, '#ffd23f', INK, 4);
    ell(-62, -20, 18, 9, '#ff922b', INK, 3); line([[-78, -20], [-46, -20]], 2);
    eyes(-34, -34, -14, -34, 4.5, t, .4); cheek(-46, -18, 5);
    x.beginPath(); x.ellipse(14, 18, 30, 16, -.3, 0, Math.PI); st(3); x.stroke();
    x.restore();
    x.strokeStyle = '#74c0fc'; x.lineWidth = 4; x.beginPath(); for (let a = -100; a <= 100; a += 5) x.lineTo(a, 64 + Math.sin(a * .08 + t * 2.5) * 4); x.stroke();
  },
  elephant(t) {   // soft-toy elephant sitting, ear flapping, a stitched patch
    const fl = Math.sin(t * 2) * .12;
    ell(10, 34, 58, 46, '#a5b4fc', INK, 4);
    [-24, 34].forEach(a => box(a - 14, 56, 30, 26, 12, '#a5b4fc', 3.5));
    x.save(); x.translate(-30, -18); x.rotate(-.3 - fl); ell(-26, 0, 34, 40, '#c7d2fe', INK, 4); ell(-24, 2, 22, 28, '#fbcfe8', null); x.restore();
    circ(4, -26, 46, '#a5b4fc', INK, 4);
    x.save(); x.translate(30, -12); x.rotate(.4 + Math.sin(t * 1.5) * .15); x.fillStyle = '#a5b4fc'; st(4); x.beginPath(); x.moveTo(-10, 0); x.quadraticCurveTo(-8, 44, 22, 50); x.quadraticCurveTo(34, 50, 30, 38); x.quadraticCurveTo(10, 36, 12, 0); x.closePath(); x.fill(); x.stroke(); x.restore();
    eyes(-8, -36, 22, -36, 4.5, t, 1.4); cheek(-14, -18, 5); smile(8, -22, 5, 2.2);
    box(-2, 22, 26, 22, 4, '#ffd8a8', 2.5); line([[2, 27], [20, 27]], 1.5); line([[2, 39], [20, 39]], 1.5);
  },
  flashlight(t) {   // green torch with a soft beam that sweeps a little
    const sw = Math.sin(t * .9) * .15;
    x.save(); x.rotate(-.35 + sw);
    const g = x.createLinearGradient(40, 0, 160, 0); g.addColorStop(0, 'rgba(255,236,150,.9)'); g.addColorStop(1, 'rgba(255,236,150,0)');
    x.fillStyle = g; x.beginPath(); x.moveTo(44, -18); x.lineTo(170, -70); x.lineTo(170, 70); x.lineTo(44, 18); x.closePath(); x.fill();
    box(-90, -20, 110, 40, 12, '#2f9e44', 4); poly([[18, -24], [48, -34], [48, 34], [18, 24]], '#51cf66', 3.5); ell(48, 0, 7, 34, '#fff3bf', INK, 3);
    box(-50, -30, 22, 12, 4, '#ffd23f', 2.5);
    x.restore();
    face(-30, 38, .8, t, .6);
  },
  glowstars(t) {   // glow-in-the-dark stars on a dark round ceiling patch
    circ(0, 0, 84, '#3b3f8f', INK, 4);
    [[-40, -36, 14, 0], [34, -44, 11, 1], [-52, 22, 10, 2], [46, 26, 13, 3], [8, 52, 9, 4], [-10, -62, 8, 5]].forEach(([a, b, r, i]) => {
      const gl = .6 + .4 * Math.sin(t * 2 + i * 1.3); circ(a, b, r * 1.9, `rgba(216,245,162,${.25 * gl})`); star5(a, b, r, '#d8f5a2', 2, i * .2); });
    circ(0, 0, 40, 'rgba(216,245,162,.25)'); star5(0, 0, 32, '#e9fac8', 3.5, Math.sin(t) * .1); face(0, 2, .7, t, 2.2);
  },
  hug(t) {   // a teddy bear and a little bunny in a big hug, hearts floating
    const sq = 1 + Math.sin(t * 2.2) * .03;
    x.save(); x.scale(sq, 2 - sq);
    ell(-30, 40, 42, 40, '#c8915a', INK, 4); ell(32, 44, 34, 36, '#f8f9fa', INK, 4);
    [-60, -16].forEach(a => circ(a, -56, 14, '#c8915a', INK, 3.5));
    circ(-34, -24, 38, '#c8915a', INK, 4); ell(-34, -12, 16, 12, '#f1d3b3', null);
    [16, 44].forEach((a, i) => { x.save(); x.translate(a, -58); x.rotate(i ? .25 : -.15); ell(0, -16, 10, 26, '#f8f9fa', INK, 3.5); ell(0, -14, 5, 17, '#ffc9de', null); x.restore(); });
    circ(30, -12, 32, '#f8f9fa', INK, 4);
    sleepy(-46, -30, -22, -30, 5); circ(-34, -14, 4, INK); cheek(-56, -14, 5);
    sleepy(20, -18, 40, -18, 4.5); circ(30, -6, 3, '#ff8fab'); cheek(48, -4, 5);
    x.fillStyle = '#c8915a'; st(4); x.beginPath(); x.ellipse(14, 26, 44, 13, -.2, 0, TAU); x.fill(); x.stroke();
    x.fillStyle = '#f8f9fa'; x.beginPath(); x.ellipse(-12, 34, 36, 11, .25, 0, TAU); x.fill(); x.stroke();
    x.restore();
    floatHearts(t, -6, -74);
  },
  iloveyou(t) {   // a big smiling heart that softly beats
    const b = 1 + Math.max(0, Math.sin(t * 3)) * .07;
    x.save(); x.scale(b, b); heart(0, 4, 3.2, '#ff6b9a', 4.5); x.restore();
    face(0, -6, 1, t, .9);
    [[-74, -50], [76, -40], [-66, 56], [70, 58]].forEach(([a, c], i) => { x.save(); x.globalAlpha *= .6 + .4 * Math.sin(t * 2 + i); heart(a, c, .55, '#e63946', 2); x.restore(); });
  },
  jammies(t) {   // star pyjamas: shirt with buttons + trousers, swaying on a little line
    const sw = Math.sin(t * 1.4) * .05;
    line([[-100, -76], [100, -76]], 2.5, '#868e96');
    x.save(); x.translate(-42, -76); x.rotate(sw);
    poly([[-26, 4], [26, 4], [56, 26], [46, 46], [30, 36], [30, 120], [-30, 120], [-30, 36], [-46, 46], [-56, 26]], '#74c0fc', 3.5);
    poly([[-12, 4], [0, 20], [12, 4]], '#fff', 2.5);
    [40, 64, 88].forEach(b => circ(0, b, 4, '#fff', INK, 1.8)); line([[0, 22], [0, 118]], 2, 'rgba(29,53,87,.5)');
    [[-18, 56], [16, 102], [-14, 98], [18, 60]].forEach(([a, c]) => star5(a, c, 7, '#fff3bf', 1.4));
    eyes(-12, 74, 12, 74, 3.4, t, .5); smile(0, 80, 5, 2.2);
    x.restore();
    x.save(); x.translate(50, -76); x.rotate(-sw);
    poly([[-30, 4], [30, 4], [34, 118], [6, 118], [0, 46], [-6, 118], [-34, 118]], '#74c0fc', 3.5); line([[-30, 16], [30, 16]], 2.5);
    [[-18, 60], [18, 90], [-20, 104], [16, 40]].forEach(([a, c]) => star5(a, c, 7, '#fff3bf', 1.4));
    x.restore();
    [-62, -22, 30, 70].forEach(a => box(a - 4, -84, 8, 16, 3, '#ffd23f', 2));
  },
  kitten(t) {   // orange kitten curled up asleep in a basket, breathing
    const br = 1 + Math.sin(t * 1.6) * .03;
    ell(0, 44, 92, 32, '#c8915a', INK, 4);
    for (let i = -3; i <= 3; i++) line([[i * 24, 20], [i * 26, 72]], 2, 'rgba(90,50,20,.5)');
    x.save(); x.translate(0, 18); x.scale(br, br);
    ell(10, 0, 62, 34, '#ffa94d', INK, 4);
    [-20, 4, 28].forEach(a => line([[a, -32], [a + 6, -16]], 3, '#e8590c'));
    x.fillStyle = '#ffa94d'; st(4); x.beginPath(); x.moveTo(60, 16); x.quadraticCurveTo(70, -26, 30, -30); x.lineTo(30, -20); x.quadraticCurveTo(58, -16, 48, 16); x.closePath(); x.fill(); x.stroke();
    circ(-46, -12, 30, '#ffa94d', INK, 4);
    poly([[-70, -28], [-72, -56], [-54, -38]], '#ffa94d', 3.5); poly([[-36, -38], [-24, -60], [-20, -30]], '#ffa94d', 3.5);
    sleepy(-58, -12, -36, -12, 5); circ(-47, -2, 3, '#ff8fab'); cheek(-64, 2, 4.5); cheek(-28, 2, 4.5);
    x.restore();
    x.fillStyle = '#e8c07d'; st(3.5); x.beginPath(); x.moveTo(-92, 40); x.quadraticCurveTo(0, 62, 92, 40); x.lineTo(90, 52); x.quadraticCurveTo(0, 76, -90, 52); x.closePath(); x.fill(); x.stroke();
    zs(t, 40, -30);
  },
  lamp(t) {   // bedside lamp with a soft glow and a pull-string
    const gl = .55 + .2 * Math.sin(t * 1.5);
    const g = x.createRadialGradient(0, -20, 10, 0, -20, 110); g.addColorStop(0, `rgba(255,224,102,${gl})`); g.addColorStop(1, 'rgba(255,224,102,0)'); x.fillStyle = g; x.fillRect(-110, -100, 220, 200);
    box(-6, 4, 12, 56, 4, '#a0673f', 3); ell(0, 66, 46, 12, '#a0673f', INK, 3.5);
    poly([[-34, -70], [34, -70], [64, 8], [-64, 8]], '#ffd43b', 4);
    for (let i = -2; i <= 2; i++) circ(i * 22, 0, 4, '#ff922b');
    const pl = Math.sin(t * 2) * 3; line([[40, 8], [40 + pl, 40]], 2); circ(40 + pl, 44, 5, '#ff922b', INK, 2);
    face(0, -30, .9, t, 2.7);
  },
  moon(t) {   // sleepy crescent moon rocking among twinkling stars
    const r = Math.sin(t * .9) * .1;
    [[-70, -56, 0], [72, -60, 1], [80, 40, 2], [-80, 50, 3]].forEach(([a, b, i]) => { x.save(); x.globalAlpha *= .5 + .5 * Math.sin(t * 2.2 + i * 1.7); sparkle(a, b, 10, '#fcc419'); x.restore(); });
    x.save(); x.rotate(r); crescent(-8, 0, 70, '#ffe066', 4);
    sleepy(-48, -6, -34, -6, 6, 3); smile(-42, 16, 6, 2.5); cheek(-56, 22, 5);
    x.restore(); zs(t, 40, -30, 3, '#5f3dc4');
  },
  nightcap(t) {   // long striped nightcap with a swinging pompom
    const sw = Math.sin(t * 1.8) * .3;
    x.fillStyle = '#ffffff'; st(4); x.beginPath(); x.moveTo(-70, 50); x.quadraticCurveTo(-60, -50, 10, -60); x.quadraticCurveTo(60, -60, 70, -30); x.lineTo(70, 50); x.closePath(); x.fill(); x.stroke();
    x.save(); x.beginPath(); x.moveTo(-70, 50); x.quadraticCurveTo(-60, -50, 10, -60); x.quadraticCurveTo(60, -60, 70, -30); x.lineTo(70, 50); x.closePath(); x.clip();
    for (let i = 0; i < 6; i++) { x.fillStyle = '#4dabf7'; x.save(); x.translate(-80 + i * 34, 0); x.rotate(.5); x.fillRect(-8, -100, 16, 220); x.restore(); } x.restore();
    x.save(); x.translate(64, -38); x.rotate(sw); x.fillStyle = '#4dabf7'; st(4); x.beginPath(); x.moveTo(-8, -8); x.quadraticCurveTo(28, -2, 30, 58); x.lineTo(14, 58); x.quadraticCurveTo(10, 16, -6, 12); x.closePath(); x.fill(); x.stroke();
    for (let k = 0; k < 7; k++) { const a = k * TAU / 7; circ(22 + Math.cos(a) * 10, 66 + Math.sin(a) * 10, 9, '#fff', INK, 2.5); } circ(22, 66, 12, '#fff'); x.restore();
    box(-80, 40, 160, 30, 15, '#fff', 4);
    face(0, 56, .55, t, 1.9);
  },
  owl(t) {   // little brown owl on a branch, head tilting, big blinking eyes
    line([[-96, 62], [96, 54]], 10, '#8d5a34'); line([[40, 58], [70, 40]], 6, '#8d5a34'); ell(76, 36, 12, 6, '#69db7c', INK, 2);
    const tl = Math.sin(t * 1.2) * .12;
    x.save(); x.translate(0, 0); x.rotate(tl * .3);
    ell(0, 10, 50, 56, '#a47148', INK, 4); ell(0, 22, 32, 36, '#f1d3b3', null);
    for (let r = 0; r < 3; r++) for (let c = -1; c <= 1; c++) { const a = c * 14 + (r % 2) * 7 - 3, b = 8 + r * 14; x.beginPath(); x.arc(a, b, 5, .2, Math.PI - .2); st(2); x.stroke(); }
    [-1, 1].forEach(d => { x.save(); x.translate(d * 46, 16); x.rotate(d * .25); ell(0, 0, 14, 34, '#8d5a34', INK, 3.5); x.restore(); });
    x.restore();
    x.save(); x.translate(0, -44); x.rotate(tl);
    poly([[-36, -22], [-46, -50], [-18, -34]], '#8d5a34', 3); poly([[36, -22], [46, -50], [18, -34]], '#8d5a34', 3);
    ell(0, 0, 46, 36, '#a47148', INK, 4);
    circ(-18, -2, 16, '#fff', INK, 2.5); circ(18, -2, 16, '#fff', INK, 2.5); eyes(-18, -2, 18, -2, 8, t, 3.1);
    poly([[-6, 10], [6, 10], [0, 22]], '#ffa94d', 2.5);
    x.restore();
    [-14, 14].forEach(a => { for (let k = -1; k <= 1; k++) line([[a, 62], [a + k * 6, 70]], 3, '#ffa94d'); });
  },
  pillow(t) {   // fluffy pink pillow that squishes softly
    const sq = 1 + Math.sin(t * 1.6) * .04;
    x.save(); x.scale(sq, 2 - sq);
    x.fillStyle = '#ffdeeb'; st(4); x.beginPath(); x.moveTo(-92, -42); x.quadraticCurveTo(0, -60, 92, -42); x.quadraticCurveTo(80, 0, 92, 42); x.quadraticCurveTo(0, 60, -92, 42); x.quadraticCurveTo(-80, 0, -92, -42); x.closePath(); x.fill(); x.stroke();
    [[-92, -42], [92, -42], [92, 42], [-92, 42]].forEach(([a, b]) => circ(a, b, 6, '#ff8fab', INK, 2));
    x.setLineDash([6, 6]); x.beginPath(); x.moveTo(-76, -32); x.quadraticCurveTo(0, -46, 76, -32); x.quadraticCurveTo(66, 0, 76, 32); x.quadraticCurveTo(0, 46, -76, 32); x.quadraticCurveTo(-66, 0, -76, -32); x.strokeStyle = 'rgba(214,51,108,.55)'; x.lineWidth = 2; x.stroke(); x.setLineDash([]);
    sleepFace(0, -4, 1.3);
    x.restore();
  },
  quilt(t) {   // patchwork quilt with stitches, its edge rippling softly
    const cols = ['#ffc9c9', '#ffec99', '#b2f2bb', '#a5d8ff', '#d0bfff', '#ffd8a8'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const w0 = Math.sin(t * 1.5 + c * .8) * 3 * (r / 3), a = -90 + c * 36, b = -64 + r * 34 + w0;
      x.fillStyle = cols[(r * 5 + c * 2) % 6]; x.fillRect(a, b, 36, 34);
      if ((r + c) % 3 === 0) heart(a + 18, b + 19, .42, '#ff8787', 0); else if ((r + c) % 3 === 1) star5(a + 18, b + 17, 9, '#fff', 0); else circ(a + 18, b + 17, 7, '#fff');
    }
    x.setLineDash([5, 5]); x.strokeStyle = 'rgba(29,53,87,.45)'; x.lineWidth = 1.8;
    for (let c = 1; c < 5; c++) { x.beginPath(); x.moveTo(-90 + c * 36, -64); x.lineTo(-90 + c * 36, 72); x.stroke(); }
    for (let r = 1; r < 4; r++) { x.beginPath(); x.moveTo(-90, -64 + r * 34); x.lineTo(90, -64 + r * 34); x.stroke(); } x.setLineDash([]);
    st(4); x.beginPath(); x.moveTo(-90, -64); x.lineTo(90, -64); x.lineTo(90, 72 + Math.sin(t * 1.5 + 4 * .8) * 3); for (let a = 90; a >= -90; a -= 6) x.lineTo(a, 72 + Math.sin(t * 1.5 + (a + 90) / 36 * .8) * 3); x.closePath(); x.stroke();
    x.save(); x.translate(0, -2); box(-36, -16, 72, 32, 16, '#fff', 3); face(0, -2, .65, t, 3.4); x.restore();
  },
  rockingchair(t) {   // wooden rocking chair rocking, with a little cushion
    const rk = Math.sin(t * 1.3) * .14;
    x.save(); x.translate(0, 12); x.scale(.84, .84);
    x.save(); x.translate(0, 70); x.rotate(rk);
    x.beginPath(); x.arc(0, -150, 160, Math.PI * .36, Math.PI * .64); st(12); x.stroke(); x.beginPath(); x.arc(0, -150, 160, Math.PI * .36, Math.PI * .64); x.strokeStyle = '#c8915a'; x.lineWidth = 7; x.stroke();
    [[-48, -6], [44, -6]].forEach(([a, b]) => box(a - 6, -54, 12, 50, 4, '#c8915a', 3));
    box(-60, -64, 120, 16, 6, '#a0673f', 3.5);
    box(30, -170, 14, 112, 5, '#a0673f', 3.5); box(-24, -164, 14, 104, 5, '#a0673f', 3.5);
    for (let i = 0; i < 3; i++) box(-14, -152 + i * 26, 46, 8, 3, '#c8915a', 2.5);
    box(-50, -80, 96, 20, 10, '#e599f7', 3);
    x.restore();
    x.save(); x.translate(10, -56); box(-30, -14, 60, 28, 14, '#fff', 3); face(0, -1, .6, t, 1.2); x.restore();
    x.restore();
  },
  slippers(t) {   // two pink bunny slippers taking turns to hop
    [[-46, 0], [46, 1]].forEach(([a, i]) => { const hp = Math.max(0, Math.sin(t * 3 + i * Math.PI)) * 10;
      x.save(); x.translate(a, 20 - hp);
      [-14, 14].forEach((e, k) => { x.save(); x.translate(e, -40); x.rotate((k ? .2 : -.2) + Math.sin(t * 3 + i) * .05); ell(0, -20, 10, 26, '#ffc9de', INK, 3.5); ell(0, -18, 5, 16, '#fff0f6', null); x.restore(); });
      ell(0, 0, 40, 46, '#ffc9de', INK, 4); ell(0, 16, 26, 22, '#fff0f6', 'rgba(29,53,87,.4)', 2);
      eyes(-11, -16, 11, -16, 3.8, t, i * 1.3); circ(0, -6, 4, '#ff8fab'); cheek(-22, -4, 4); cheek(22, -4, 4);
      x.restore(); });
    ell(0, 74, 100, 6, 'rgba(0,0,0,.08)', null);
  },
  teddy(t) {   // teddy bear sitting and waving
    const wv = Math.sin(t * 3) * .4;
    [-30, 30].forEach(a => ell(a, 66, 20, 14, '#c8915a', INK, 3.5));
    ell(0, 34, 48, 46, '#c8915a', INK, 4); ell(0, 40, 28, 28, '#f1d3b3', null);
    x.save(); x.translate(-42, 20); x.rotate(.5); ell(0, 14, 14, 26, '#c8915a', INK, 3.5); x.restore();
    x.save(); x.translate(42, 14); x.rotate(-2.4 + wv); ell(0, 22, 14, 28, '#c8915a', INK, 3.5); x.restore();
    [-30, 30].forEach(a => { circ(a, -66, 16, '#c8915a', INK, 3.5); circ(a, -66, 8, '#f1d3b3'); });
    circ(0, -34, 40, '#c8915a', INK, 4); ell(0, -22, 16, 12, '#f1d3b3', null); circ(0, -26, 5, INK);
    eyes(-14, -42, 14, -42, 4.5, t, 2.5); smile(0, -20, 5, 2.2); cheek(-26, -26, 5); cheek(26, -26, 5);
    poly([[-14, 2], [0, 10], [14, 2], [14, 16], [0, 10], [-14, 16]], '#e63946', 2.5);
  },
  unicorn(t) {   // soft-toy unicorn with a golden swirly horn and a pastel mane
    const nod = Math.sin(t * 1.4) * .06;
    x.save(); x.translate(4, 14); x.scale(.88, .88);
    ell(16, 44, 56, 34, '#ffffff', INK, 4);
    [-14, 44].forEach(a => box(a - 10, 60, 22, 22, 8, '#ffffff', 3.5));
    ['#ffc9de', '#d0bfff', '#a5d8ff'].forEach((c, i) => { x.save(); x.translate(72, 30 + i * 8); x.rotate(.6 + i * .2 + Math.sin(t * 2 + i) * .1); ell(0, 14, 8, 20, c, INK, 2.5); x.restore(); });
    x.save(); x.translate(-20, -10); x.rotate(nod);
    ['#ffc9de', '#d0bfff', '#a5d8ff', '#ffec99'].forEach((c, i) => circ(26 - i * 4, -36 + i * 18, 16, c, INK, 2.5));
    ell(-10, -8, 38, 46, '#ffffff', INK, 4); ell(-24, 22, 26, 18, '#ffe3ec', INK, 3);
    x.fillStyle = '#ffd43b'; st(3.5); x.beginPath(); x.moveTo(-22, -50); x.lineTo(-10, -100); x.lineTo(4, -48); x.closePath(); x.fill(); x.stroke();
    for (let k = 0; k < 3; k++) line([[-20 + k * 3, -58 - k * 13], [0 - k * 3, -54 - k * 14]], 2);
    poly([[6, -40], [18, -64], [20, -36]], '#ffffff', 3);
    eyes(-24, -10, 2, -10, 4.4, t, 1.7); circ(-30, 22, 2.5, INK); circ(-18, 22, 2.5, INK); cheek(-38, 4, 5); cheek(10, 4, 5);
    x.restore();
    x.save(); x.globalAlpha *= .5 + .5 * Math.sin(t * 2.4); sparkle(64, -50, 10); x.restore();
    x.restore();
  },
  van(t) {   // little toy van with a smile, rolling to and fro
    const mv = Math.sin(t * 1.2) * 12;
    x.save(); x.translate(mv, 0);
    box(-86, -40, 150, 76, 16, '#38d9a9', 4);
    x.fillStyle = '#38d9a9'; st(4); x.beginPath(); x.moveTo(60, -40); x.lineTo(80, -40); x.quadraticCurveTo(96, -38, 98, -6); x.lineTo(98, 36); x.lineTo(60, 36); x.closePath(); x.fill(); x.stroke();
    box(66, -32, 24, 28, 6, '#d0ebff', 3);
    box(-74, -30, 42, 26, 6, '#d0ebff', 3); box(-24, -30, 42, 26, 6, '#d0ebff', 3);
    line([[-86, 12], [96, 12]], 3, 'rgba(255,255,255,.8)');
    eyes(-20, 2, 4, 2, 4, t, 1.1); smile(-8, 12, 6, 2.4); cheek(-32, 14, 4.5);
    circ(92, 22, 5, '#fff3bf', INK, 2);
    [-50, 60].forEach(a => { circ(a, 40, 18, INK); circ(a, 40, 8, '#dee2e6'); });
    x.restore();
    line([[-100, 60], [100, 60]], 3, 'rgba(29,53,87,.4)');
  },
  window(t) {   // a window at night: moon + stars, curtains swaying
    box(-74, -74, 148, 148, 10, '#2b2f77', 5);
    x.save(); rr(-70, -70, 140, 140, 8); x.clip();
    crescent(28, -24, 26, '#ffe066', 0);
    [[-40, -40, 0], [-20, 30, 1], [36, 34, 2], [-46, 10, 3], [10, -50, 4]].forEach(([a, b, i]) => { x.save(); x.globalAlpha *= .5 + .5 * Math.sin(t * 2.6 + i * 1.4); sparkle(a, b, 7, '#fff3bf'); x.restore(); });
    x.restore();
    line([[0, -74], [0, 74]], 6, '#ffffff'); line([[-74, 0], [74, 0]], 6, '#ffffff'); st(5); x.strokeRect(-74, -74, 148, 148);
    box(-86, 70, 172, 14, 5, '#ffffff', 3.5);
    const sw = Math.sin(t * 1.2) * 5;
    [-1, 1].forEach(d => { x.fillStyle = '#ffa8a8'; st(3.5); x.beginPath(); x.moveTo(d * 96, -86); x.lineTo(d * 58, -86); x.quadraticCurveTo(d * (56 + sw), 0, d * (72 + sw), 66); x.lineTo(d * 96, 66); x.closePath(); x.fill(); x.stroke(); });
    line([[-100, -86], [100, -86]], 6, '#a0673f');
    x.save(); x.translate(-24, 24); box(-26, -13, 52, 26, 13, '#fff', 2.5); face(0, -1, .55, t, .2); x.restore();
  },
  xkiss(t) {   // a little love note: a big red X (a kiss!) and small hearts
    x.save(); x.rotate(-.08 + Math.sin(t * 1.3) * .04);
    box(-84, -64, 168, 128, 12, '#fff9db', 4);
    x.setLineDash([4, 6]); line([[-70, 40], [70, 40]], 2, 'rgba(29,53,87,.35)'); line([[-70, 52], [40, 52]], 2, 'rgba(29,53,87,.35)'); x.setLineDash([]);
    const k = 1 + Math.max(0, Math.sin(t * 3)) * .1;
    x.save(); x.translate(0, -6); x.scale(k, k);
    [[1, 1], [1, -1]].forEach(([a, b]) => { x.save(); x.rotate(b * .78); box(-46, -11, 92, 22, 11, '#e63946', 3.5); x.restore(); });
    x.restore();
    x.font = C.FONT(30); x.fillStyle = '#e63946'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('x  x', 52, -44);
    heart(-56, -40, .5, '#ff8fab', 2);
    x.restore();
    floatHearts(t, 40, -56);
  },
  yawn(t) {   // a sleepy little bear stretching with a big yawn
    const yw = Math.max(0, Math.sin(t * 1.1)), up = yw * 14;
    ell(0, 52, 50, 34, '#c8915a', INK, 4);
    [-1, 1].forEach(d => { x.save(); x.translate(d * 34, 36); x.rotate(-d * (2.3 + yw * .35)); ell(0, 26, 13, 30, '#c8915a', INK, 3.5); ell(0, 46, 8, 7, '#f1d3b3', null); x.restore(); });
    [-30, 30].forEach(a => { circ(a, -52 - up * .3, 15, '#c8915a', INK, 3.5); circ(a, -52 - up * .3, 7, '#f1d3b3'); });
    circ(0, -14 - up * .3, 44, '#c8915a', INK, 4);
    sleepy(-16, -24 - up * .3, 16, -24 - up * .3, 6, 3);
    ell(0, 4 - up * .3, 12 + yw * 4, 5 + yw * 14, '#7a2e3a', INK, 3); ell(0, 8 + yw * 6 - up * .3, 6, 3 + yw * 4, '#ff8fab', null);
    cheek(-28, -4 - up * .3, 5); cheek(28, -4 - up * .3, 5);
  },
  zzz(t) {   // a little puppy fast asleep on a cushion, big Z's floating up
    const br = 1 + Math.sin(t * 1.4) * .03;
    ell(0, 52, 90, 24, '#b197fc', INK, 4);
    x.save(); x.translate(-6, 30); x.scale(br, br);
    ell(10, 0, 56, 28, '#f8f9fa', INK, 4); circ(24, -6, 10, '#ced4da');
    x.fillStyle = '#f8f9fa'; st(3.5); x.beginPath(); x.moveTo(62, 4); x.quadraticCurveTo(84, -8, 78, -24); x.quadraticCurveTo(70, -6, 58, -4); x.closePath(); x.fill(); x.stroke();
    circ(-42, -10, 28, '#f8f9fa', INK, 4);
    x.save(); x.translate(-62, -14); x.rotate(.3); ell(0, 10, 12, 22, '#ced4da', INK, 3); x.restore();
    x.save(); x.translate(-24, -18); x.rotate(-.5); ell(0, 10, 12, 22, '#ced4da', INK, 3); x.restore();
    sleepy(-52, -12, -34, -12, 4.5); circ(-44, 0, 4, INK); cheek(-58, 4, 4);
    x.restore();
    for (let i = 0; i < 3; i++) { const k = (t * .3 + i / 3) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); x.font = C.FONT(26 + i * 10); x.fillStyle = '#5f3dc4'; x.strokeStyle = '#fff'; x.lineWidth = 4; x.textAlign = 'center'; x.textBaseline = 'middle';
      const zx = 0 + i * 30 + k * 16, zy = -24 - k * 50 - i * 6; x.strokeText('Z', zx, zy); x.fillText('Z', zx, zy); x.restore(); }
  },
};

const L = [
  ['Alarm clock', '#e63946', 'alarmclock', 'tick'], ['Bath', '#3a86ff', 'bath', 'splash'], ['Cup', '#1c7ed6', 'cup', 'blub'], ['Duck', '#e09f3e', 'duck', 'quack'],
  ['Elephant', '#5c7cfa', 'elephant', 'trumpet'], ['Flashlight', '#2f9e44', 'flashlight', 'lampclick'], ['Glow stars', '#5f3dc4', 'glowstars', 'twinkle'], ['Hug', '#d6336c', 'hug', 'kiss'],
  ['I love you', '#e63946', 'iloveyou', 'twinkle'], ['Jammies', '#1c7ed6', 'jammies', 'swish'], ['Kitten', '#e8590c', 'kitten', 'purr'], ['Lamp', '#e09f3e', 'lamp', 'lampclick'],
  ['Moon', '#e09f3e', 'moon', 'twinkle'], ['Nightcap', '#1c7ed6', 'nightcap', 'boing'], ['Owl', '#8d5a34', 'owl', 'hoot'], ['Pillow', '#d6336c', 'pillow', 'puf'],
  ['Quilt', '#7048e8', 'quilt', 'swish'], ['Rocking chair', '#a0673f', 'rockingchair', 'creak'], ['Slippers', '#d6336c', 'slippers', 'tiptoe'], ['Teddy', '#a0673f', 'teddy', 'squeak'],
  ['Unicorn', '#9c36b5', 'unicorn', 'arp'], ['Van', '#0ca678', 'van', 'beep'], ['Window', '#3a86ff', 'window', 'twinkle'], ['X is a kiss', '#e63946', 'xkiss', 'kiss'],
  ['Yawn', '#e8590c', 'yawn', 'yawn'], ['Zzz', '#5f3dc4', 'zzz', 'snore'],
];

// ---------- learning UI (night colours) ----------
function abcStrip(curIdx, k = 1) {
  if (TB || k <= 0) return;
  const w = 880, x0 = W / 2 - w / 2, step = w / 26;
  x.save(); x.globalAlpha *= k; x.fillStyle = 'rgba(255,255,255,.95)'; x.strokeStyle = INK; x.lineWidth = 3; rr(x0 - 10, 18, w + 20, 46, 22); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { const cx = x0 + step * (i + .5), on = i === curIdx, done = i < curIdx;
    if (on) circ(cx, 41, 18, '#e5dbff', INK, 2.5);
    x.font = C.FONT(on ? 28 : 21); x.fillStyle = on ? '#5f3dc4' : done ? INK : 'rgba(29,53,87,.4)'; x.fillText(ABC[i], cx, 43); }
  x.restore();
}
function letterBlock(Lt, cx, cy, s, col, k, t) {   // soft block with a little moon and star in the corners
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = s * (.6 + .4 * ease(k)); x.scale(sc, sc); x.rotate(-.04);
  x.fillStyle = 'rgba(0,0,0,.22)'; x.beginPath(); x.ellipse(0, 112, 110, 12, 0, 0, 7); x.fill();
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 5; rr(-100, -100, 200, 200, 26); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.94)'; rr(-80, -80, 160, 160, 18); x.fill();
  crescent(-72, -70, 20, '#ffe066', 3); x.save(); x.globalAlpha *= .6 + .4 * Math.sin((t || 0) * 2.5); star5(76, 74, 16, '#ffe066', 3); x.restore();
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT(112); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK;
  x.strokeText(Lt + Lt.toLowerCase(), 0, 10); x.fillText(Lt + Lt.toLowerCase(), 0, 10);
  x.restore();
}
function cardStars(t) { for (let i = 0; i < 7; i++) { x.save(); x.globalAlpha *= .35 + .35 * Math.sin(t * 2 + i * 1.9); sparkle(-96 + hash(i + 5) * 192, -80 + hash(i + 17) * 160, 4 + (i % 3) * 2, '#b197fc'); x.restore(); } }
function pictureCard(name, cx, cy, k, t) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = .6 + .4 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-110, -92, 220, 184, 30); x.fill(); x.stroke();
  x.save(); rr(-108, -90, 216, 180, 28); x.clip(); const g = x.createLinearGradient(0, -92, 0, 92); g.addColorStop(0, '#edeaff'); g.addColorStop(1, '#fff4f7'); x.fillStyle = g; x.fillRect(-110, -92, 220, 184);
  cardStars(t);
  x.translate(0, 2); x.scale(.82, .82); V[name](t); x.restore();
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

// ---------- the quiet street at dusk ----------
const HOUSES = [[300, 70, 62, '#8c7fc4'], [380, 86, 70, '#9d8fd1'], [560, 64, 60, '#8c7fc4'], [640, 92, 74, '#a495d6'], [740, 70, 58, '#8c7fc4'], [830, 80, 66, '#9d8fd1']];
const WINS = []; HOUSES.forEach(([hx, hw, hh], hi) => { for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) WINS.push([hx + 12 + c * (hw - 36), 0, hi, r, WINS.length]); });
// each window switches off at its own moment during the alphabet (11 s … 140 s), a few stay on
const OFF = WINS.map((_, i) => (hash(i + 90) < .2 ? 1e9 : 16 + hash(i + 60) * 128));
function street(t) {
  const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#3b3a7a'); g.addColorStop(.55, '#7b6bb5'); g.addColorStop(.9, '#f4a7b9'); g.addColorStop(1, '#ffd6a5');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { const sx2 = hash(i + 200) * W, sy = 74 + hash(i + 230) * 170; if (sx2 > 440 && sx2 < 880 && sy > 90 && sy < 380) continue;
    x.globalAlpha = .45 + .45 * Math.sin(t * (1 + hash(i) * 1.5) + i * 2); sparkle(sx2, sy, 2.5 + (i % 3) * 1.5, '#fff8dc'); }
  x.globalAlpha = 1;
  // big soft moon (top left, below the alphabet strip)
  circ(100, 126, 66, 'rgba(255,240,190,.16)'); circ(100, 126, 46, 'rgba(255,240,190,.22)'); circ(100, 126, 34, '#fff3bf');
  circ(90, 118, 6, 'rgba(230,200,120,.5)'); circ(110, 136, 4, 'rgba(230,200,120,.5)');
  // a few slow clouds
  for (let i = 0; i < 3; i++) { const cx = ((hash(i + 21) * 1200 + t * (3 + i * 2)) % 1200) - 120, cy = 120 + hash(i + 31) * 80;
    x.fillStyle = 'rgba(255,230,240,.35)'; x.beginPath(); [[0, 0, 16], [20, -8, 22], [42, 0, 16], [62, 4, 10]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
  // far hill with little houses whose windows go dark one by one
  x.fillStyle = '#5d4f96'; x.beginPath(); x.moveTo(0, 360); for (let a = 0; a <= W; a += 10) x.lineTo(a, 336 + Math.sin(a * .006 + 1) * 18 + Math.sin(a * .019) * 6); x.lineTo(W, 420); x.lineTo(0, 420); x.fill();
  HOUSES.forEach(([hx, hw, hh, col], hi) => { const by = 340 + Math.sin((hx + hw / 2) * .006 + 1) * 18 + 6;
    x.fillStyle = col; x.fillRect(hx, by - hh, hw, hh); x.beginPath(); x.moveTo(hx - 6, by - hh); x.lineTo(hx + hw / 2, by - hh - 30); x.lineTo(hx + hw + 6, by - hh); x.closePath(); x.fillStyle = '#5a4a8f'; x.fill();
    x.fillStyle = '#6c5fa8'; x.fillRect(hx + hw - 18, by - hh - 26, 10, 18);
    WINS.filter(w => w[2] === hi).forEach(([wx, , , r, wi]) => { const on = clamp((OFF[wi] - t) / 1.2); const wy = by - hh + 12 + r * (hh / 2 - 4);
      x.fillStyle = '#4b3f7e'; x.fillRect(wx, wy, 14, 16); if (on > 0) { x.fillStyle = `rgba(255,214,120,${on})`; x.fillRect(wx, wy, 14, 16); } }); });
  // near lawn + pavement + road
  x.fillStyle = '#4a4380'; x.beginPath(); x.moveTo(0, 392); for (let a = 0; a <= W; a += 12) x.lineTo(a, 386 + Math.sin(a * .012 + 2) * 6); x.lineTo(W, ROAD); x.lineTo(0, ROAD); x.fill();
  x.fillStyle = '#6e6a92'; x.fillRect(0, ROAD - 14, W, 14);
  x.fillStyle = '#4d4f68'; x.fillRect(0, ROAD, W, 70);
  x.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 13; i++) x.fillRect(i * 80, ROAD + 33, 44, 5);
  x.fillStyle = '#3a3760'; x.fillRect(0, ROAD + 70, W, H - ROAD - 70);
  // street lamp (right) with a soft glow and a little moth
  const lx = 920; x.fillStyle = '#2c2a4a'; x.fillRect(lx - 4, 230, 8, ROAD - 230); x.fillRect(lx - 14, ROAD - 10, 28, 10);
  const lg = x.createRadialGradient(lx, 228, 4, lx, 228, 90); lg.addColorStop(0, 'rgba(255,230,150,.55)'); lg.addColorStop(1, 'rgba(255,230,150,0)'); x.fillStyle = lg; x.fillRect(lx - 90, 140, 180, 180);
  x.fillStyle = '#2c2a4a'; x.beginPath(); x.moveTo(lx - 18, 222); x.lineTo(lx + 18, 222); x.lineTo(lx + 10, 206); x.lineTo(lx - 10, 206); x.closePath(); x.fill(); circ(lx, 228, 9, '#ffe8a3');
  const mx = lx + Math.cos(t * 2.3) * 26, my = 216 + Math.sin(t * 3.1) * 14; x.fillStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.ellipse(mx - 3, my, 4, 2.5 + Math.abs(Math.sin(t * 20)) * 2, .4, 0, 7); x.ellipse(mx + 3, my, 4, 2.5 + Math.abs(Math.sin(t * 20)) * 2, -.4, 0, 7); x.fill();
}
const scene = (t) => street(t);
function truck(t, o = {}) { const r = T.truck(Object.assign({ t, dist: 0, moving: false, bx: BX, happy: true, night: 1 }, o)); T.headlight(r, o.light ?? .55); return r; }

// ---------- timeline ----------
const INTRO = 11, ABC_D = 26 * SEG;
const abcSays = [], abcSfx = [];
L.forEach(([word, col, obj, snd], i) => {
  const s = i * SEG;
  abcSfx.push([s + .5, `chime:${CHIME[i % 7]}`, .45]);
  if (snd) abcSfx.push([s + 1.3, snd, snd === 'trumpet' ? .12 : snd === 'yawn' ? .2 : .28]);
  const txt = word === 'X is a kiss' ? 'X is a kiss!' : word === 'I love you' ? 'I is for I love you!' : `${ABC[i]} is for ${word}!`;
  abcSays.push(['toet', txt, s + 1.6, s + 4.5, BX + 30, 236, txt.length > 19 ? 22 : txt.length > 16 ? 24 : 27]);
});

St.episode({
  title: ['Bedtime ABC', 76], sub: 'with Little Truck Toet', accent: '#5f3dc4', cardBg: '#f6f3ff',
  end: ['Sweet dreams!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'bedtimeabc', shift: 0 },
  thumb: ['Bedtime ABC', 'with Little Truck Toet'],
  shots: [
    // 1 – Toet drives along the quiet street at dusk and stops under the moon
    { d: INTRO, draw: (u, c) => {
        const k = ease(clamp((u - 1) / 5)), bx = lerp(-300, BX, k);
        scene(c.t);
        truck(c.t, { bx, moving: k < 1 && u > 1, dist: k * 400, mouth: c.talk('toet') });
        abcStrip(-1, clamp((u - 8.6) / .6));
      },
      says: [['toet', 'It is almost bedtime!', 5.8, 8.4, BX + 50, 236, 27], ["toet", "Let's learn the ABC!", 8.6, 10.8, BX + 40, 236, 27]],
      sfx: [[5.4, 'honk', .25], [6.4, 'hoot', .3]] },

    // 2 – A to Z
    { d: ABC_D, draw: (u, c) => {
        const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i];
        scene(c.t);
        const out = clamp((SEG - .35 - v) / .35);
        truck(c.t, { dist: 400, mouth: c.talk('toet') });
        abcStrip(i);
        const dy = TB ? 70 : 0;
        letterBlock(ABC[i], 488, 212 + dy, .7, col, clamp((v - .4) / .45) * out, c.t);
        pictureCard(obj, 764, 186 + dy, clamp((v - .8) / .45) * out, c.t);
        wordCard(word, 764, 330 + dy, col, clamp((v - 1.1) / .4) * out);
      },
      says: abcSays, sfx: abcSfx },

    // 3 – recap
    { d: 18, draw: (u, c) => {
        scene(c.t);
        truck(c.t, { dist: 400, mouth: c.talk('toet') });
        x.fillStyle = 'rgba(246,243,255,.95)'; x.fillRect(0, 0, W, 540);
        C.bigText('A to Z – all together!', W / 2, 74, win(u, .3, 17.6, .4), 50, '#5f3dc4');
        const cols = ['#e63946', '#2f9e44', '#e9a800', '#3a86ff', '#9b5de5', '#ff7a45'];
        for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9), cc = i % 9, n = r === 2 ? 8 : 9;
          const cx = W / 2 + (cc - (n - 1) / 2) * 92, cy = 170 + r * 96, t0 = 1.6 + i * .5, k = clamp((u - t0) / .3), on = u >= t0 && u < t0 + .5;
          x.save(); x.globalAlpha = .25 + .75 * k; x.translate(cx, cy); const sc = on ? 1.14 : 1; x.scale(sc, sc);
          if (on) circ(0, 0, 46, 'rgba(255,214,90,.6)');
          x.fillStyle = k > 0 ? cols[i % 6] : '#c9c9c9'; x.strokeStyle = INK; x.lineWidth = 3; rr(-34, -34, 68, 68, 12); x.fill(); x.stroke();
          x.font = C.FONT(44); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ABC[i], 0, 4); x.restore(); }
        C.bigText('Well done!', W / 2, 482, win(u, 15.2, 17.8, .3), 46, '#2f9e44');
      },
      sfx: Array.from({ length: 26 }, (_, i) => [1.6 + i * .5, `chime:${CHIME[i % 7]}`, .3]).concat([[15.2, 'cheer', .3]]) },

    // 4 – goodnight: Toet yawns and rolls home before the subscribe pill appears (pill from u = 5.5)
    { d: 12, draw: (u, c) => {
        const k = ease(clamp((u - 3.4) / 2.3)), bx = lerp(BX, 1150, k);
        scene(c.t);
        truck(c.t, { bx, moving: u > 3.4 && k < 1, dist: 400 + k * 900, mouth: c.talk('toet'), sleepy: clamp((u - 2.6) / .6) * .7 * (1 - clamp((u - 3.4) / .4)) });
      },
      says: [['toet', 'Goodnight, everyone!', .6, 2.8, BX + 50, 236, 27]],
      sfx: [[2.7, 'yawn', .2], [3.6, 'hoot', .25]] },
  ],
});
