// Learning series – ABC #11: Music ABC with The Big Four.
// The Big Four meet at a little white bandstand on the savanna on a soft winter afternoon (a light dusting of snow on the grass,
// bunting with little flags, a row of gentle fairy lights, music notes drifting up from the bandstand, snowy acacias far away).
// Per letter (5 s): alphabet strip at the top lights the current letter, a letter tile with a stave + note band (upper + lower case),
// a round DRUM-HEAD frame with a gently moving original instrument drawing (every one has eyes + a smile) and a word card with the
// coloured first letter; one of the Big Four says "A is for Accordion!" (they take turns) and then we HEAR that instrument
// (own synthesized sounds: accordion, bell, cymbals, drum, egg shaker, flute, guitar, harp, jingle bells, kazoo, maracas…);
// a tiny copy of each instrument hops onto the bandstand steps, so two rows fill up.
// Letters: Accordion, Bell, Cymbals, Drum, Egg shaker, Flute, Guitar, Harp, Instruments, Jingle bells, Kazoo, Lullaby, Maracas, Notes,
// Ocarina, Piano, Quiet (shh!), Rattle, Saxophone, Triangle, Ukulele, Violin, Whistle, Xylophone, Yay! (clap your hands), Zither.
// Recap: 26 tiles light up one by one, "Well done!"; goodbye: the notes float away and the friends wave and walk off before the
// subscribe pill.
// New music: musicabc_long (calm 'little parade' in G – muted trombone lead, clavinet off-beats, pizz bass, brushes) + new sfx.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5;
const CHIME = ['G5', 'A5', 'B5', 'D6', 'E6', 'G6', 'A6'];
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const FR = { elephant: [102, .58, true], lion: [232, .62, true], rhino: [738, .62, false], buffalo: [858, .6, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
// ---------- helpers ----------
const st = (lw = 3.5) => { x.lineWidth = lw; x.strokeStyle = INK; x.lineJoin = 'round'; x.lineCap = 'round'; };
const box = (a, b, w, h, r, col, lw = 3.5) => { x.fillStyle = col; st(lw); rr(a, b, w, h, r); x.fill(); x.stroke(); };
const poly = (pts, col, lw = 3) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); if (col) { x.fillStyle = col; x.fill(); } if (lw) { st(lw); x.stroke(); } };
const line = (pts, lw = 3, col = INK) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
const eyes = (ax, ay, bx, by, r, t, off = 0) => {
  const bl = ((t + off) % 3.7) > 3.55;
  [[ax, ay], [bx, by]].forEach(([a, b]) => { if (bl) { x.beginPath(); x.moveTo(a - r, b); x.lineTo(a + r, b); st(2.5); x.stroke(); } else { circ(a, b, r, INK); circ(a + r * .3, b - r * .35, r * .36, '#fff'); } });
};
const smile = (cx, cy, r, lw = 2.5) => { x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); st(lw); x.stroke(); };
const cheek = (cx, cy, r = 4) => circ(cx, cy, r, 'rgba(255,110,140,.45)');
const face = (cx, cy, s, t, off = 0) => { eyes(cx - 10 * s, cy, cx + 10 * s, cy, 4 * s, t, off); smile(cx, cy + 5 * s, 6 * s, 2.5); cheek(cx - 17 * s, cy + 6 * s, 3.5 * s); cheek(cx + 17 * s, cy + 6 * s, 3.5 * s); };
const note8 = (cx, cy, s = 1, col = INK) => { x.save(); x.translate(cx, cy); x.scale(s, s); ell(0, 0, 9, 7, col, null); x.fillStyle = col; x.fillRect(6, -30, 3.5, 30); x.beginPath(); x.moveTo(9.5, -30); x.quadraticCurveTo(22, -22, 18, -10); x.quadraticCurveTo(18, -20, 9.5, -22); x.fill(); x.restore(); };
const hearts = (t, cx, cy, n = 3) => { for (let i = 0; i < n; i++) { const k = (t * .5 + i / n) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); note8(cx + Math.sin(t * 2 + i * 2) * 10 + i * 8, cy - k * 50, .55, ['#e63946', '#3a86ff', '#2f9e44'][i % 3]); x.restore(); } };
const vibes = (cx, cy, t, dir = 1, n = 3) => { for (let i = 0; i < n; i++) { const k = (t * 1.2 + i / n) % 1; x.save(); x.globalAlpha *= 1 - k; x.strokeStyle = INK; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, 14 + k * 26, -.6 + (dir < 0 ? Math.PI : 0), .6 + (dir < 0 ? Math.PI : 0)); x.stroke(); x.restore(); } };

// ---------- 26 original instrument pictures (centred on 0,0, inside a ±85 circle) ----------
const V = {
  accordion(t) {   // red accordion squeezing in and out
    const sq = 1 + Math.sin(t * 2.4) * .18;
    box(-86, -40, 30, 84, 8, '#e63946'); box(56, -40, 30, 84, 8, '#e63946');
    for (let i = 0; i < 4; i++) { circ(-71, -26 + i * 18, 4, '#fff', INK, 1.5); }
    for (let i = 0; i < 5; i++) { box(62, -32 + i * 14, 18, 9, 3, '#fff', 1.5); }
    const w = 112 * sq / 2;
    x.save(); x.beginPath(); x.rect(-56, -52, 112, 108); x.clip();
    for (let i = 0; i < 8; i++) { const a = -w + i * (w * 2 / 8); poly([[a, -36], [a + w / 8, -44], [a + w / 4, -36], [a + w / 4, 40], [a + w / 8, 48], [a, 40]], i % 2 ? '#fff1d6' : '#ffd8a8', 2.5); }
    x.restore();
    box(-40, -20, 80, 44, 20, '#fff', 3); face(0, -2, .8, t, .2);
  },
  bell(t) {   // golden hand bell swinging with sound rings
    const sw = Math.sin(t * 2.2) * .3;
    x.save(); x.translate(0, -70); x.rotate(sw);
    box(-9, -18, 18, 40, 7, '#a0673f');
    x.fillStyle = '#ffd23f'; st(3.5); x.beginPath(); x.moveTo(-20, 20); x.quadraticCurveTo(-24, 70, -58, 110); x.lineTo(58, 110); x.quadraticCurveTo(24, 70, 20, 20); x.quadraticCurveTo(0, 10, -20, 20); x.fill(); x.stroke();
    box(-64, 104, 128, 14, 7, '#f4b400', 3); circ(Math.sin(t * 2.2 + 1) * 10, 124, 10, '#a0673f', INK, 3);
    face(0, 66, .85, t, .5); x.restore();
    vibes(-70, -10, t, -1); vibes(70, -10, t, 1);
  },
  cymbals(t) {   // two brass cymbals that come together and part
    const g = 18 + Math.abs(Math.sin(t * 1.6)) * 26;
    [-1, 1].forEach(d => { x.save(); x.translate(d * g, 0); x.rotate(d * .12);
      ell(0, 0, 18, 72, '#f2c14e', INK, 3.5); ell(d * 2, 0, 9, 30, '#e0a800', INK, 2); circ(d * 4, 0, 6, '#a0673f', INK, 2); x.restore(); });
    [-1, 1].forEach(d => box(d * (g + 22) - 7, -12, 14, 24, 6, '#a0673f', 2.5));
    x.save(); x.translate(0, 64); box(-36, -16, 72, 34, 16, '#fff', 3); face(0, 0, .7, t, .9); x.restore();
    if (g < 22) { vibes(-40, 0, t * 2, -1); vibes(40, 0, t * 2, 1); }
  },
  drum(t) {   // red drum with white zigzag, sticks tapping
    const tap = Math.max(0, Math.sin(t * 5)) * .35;
    ell(0, 54, 78, 18, '#c92a2a', INK, 3.5); x.fillStyle = '#e03131'; x.fillRect(-78, -30, 156, 84); st(3.5); x.beginPath(); x.moveTo(-78, -30); x.lineTo(-78, 54); x.moveTo(78, -30); x.lineTo(78, 54); x.stroke();
    x.beginPath(); for (let i = 0; i <= 8; i++) x.lineTo(-78 + i * 19.5, i % 2 ? 40 : -16); x.strokeStyle = '#fff'; x.lineWidth = 4; x.stroke();
    ell(0, -30, 78, 18, '#fff8ec', INK, 3.5); face(0, 10, .8, t, 1.3);
    [-1, 1].forEach((d, i) => { x.save(); x.translate(d * 40, -34); x.rotate(d * (.9 - (i ? tap : Math.max(0, Math.sin(t * 5 + Math.PI)) * .35))); line([[0, 0], [0, -64]], 6, '#a0673f'); circ(0, -64, 6, '#e9c46a', INK, 2); x.restore(); });
  },
  eggshaker(t) {   // two little egg shakers wiggling
    [[-34, '#ffd23f', 0], [34, '#4cc9f0', 1]].forEach(([a, col, i]) => { const sh = Math.sin(t * 9 + i * 2) * .25;
      x.save(); x.translate(a, 10); x.rotate(sh); ell(0, 0, 30, 40, col, INK, 3.5); circ(-9, -16, 5, 'rgba(255,255,255,.8)');
      eyes(-9, -2, 9, -2, 3.4, t, i); smile(0, 7, 5, 2.2); cheek(-16, 8, 3); cheek(16, 8, 3); x.restore();
      for (let k = 0; k < 2; k++) line([[a + (k ? 32 : -32), -30], [a + (k ? 40 : -40), -40]], 3, INK); });
  },
  flute(t) {   // silver flute with notes floating out
    x.save(); x.rotate(-.25); box(-96, -10, 192, 20, 10, '#dee2e6'); box(-104, -12, 16, 24, 5, '#adb5bd', 2.5);
    for (let i = 0; i < 6; i++) circ(-50 + i * 22, 0, 5, '#868e96', INK, 1.5);
    x.restore(); x.save(); x.translate(-10, 44); box(-34, -18, 68, 36, 18, '#fff', 3); face(0, 0, .7, t, 1.6); x.restore();
    hearts(t, 70, -40);
  },
  guitar(t) {   // wooden guitar, strings shimmering
    x.save(); x.rotate(.35 + Math.sin(t * 1.4) * .05);
    box(-8, -96, 16, 80, 4, '#8d5a34'); box(-13, -110, 26, 22, 6, '#6b3f1f', 2.5);
    x.fillStyle = '#e09f3e'; st(3.5); x.beginPath(); x.ellipse(0, 6, 36, 30, 0, 0, 7); x.ellipse(0, 50, 46, 38, 0, 0, 7); x.fill();
    x.beginPath(); x.ellipse(0, 6, 36, 30, 0, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); x.beginPath(); x.ellipse(0, 50, 46, 38, 0, -Math.PI * .2, Math.PI * 1.2); x.stroke();
    x.beginPath(); x.moveTo(-36, 14); x.quadraticCurveTo(-30, 26, -42, 36); x.moveTo(36, 14); x.quadraticCurveTo(30, 26, 42, 36); x.stroke();
    circ(0, 22, 11, '#5a3a22', INK, 2.5); box(-14, 62, 28, 6, 3, '#5a3a22', 2);
    for (let i = -1; i <= 1; i++) line([[i * 3 + Math.sin(t * 20 + i) * .8, -104], [i * 3, 64]], 1, '#fff');
    eyes(-12, 36, 12, 36, 3.6, t, 2.1); smile(0, 44, 5, 2.2); x.restore();
  },
  harp(t) {   // golden harp with rainbow strings
    x.fillStyle = '#e9b949'; st(3.5); x.beginPath(); x.moveTo(-60, 80); x.lineTo(-48, -80); x.quadraticCurveTo(10, -110, 30, -60); x.quadraticCurveTo(50, -20, 66, -30); x.lineTo(60, -14); x.quadraticCurveTo(30, -10, 16, -46); x.quadraticCurveTo(0, -80, -34, -64); x.lineTo(-44, 70); x.closePath(); x.fill(); x.stroke();
    box(-70, 74, 60, 14, 6, '#c08a2a', 3);
    const cols = ['#e63946', '#f77f00', '#ffd23f', '#2f9e44', '#3a86ff', '#7b2cbf'];
    for (let i = 0; i < 6; i++) { const sx = -38 + i * 14, top = -66 + i * 2 + Math.max(0, i - 3) * 6, wob = Math.sin(t * 14 + i) * (i === Math.floor(t * 2) % 6 ? 1.6 : 0);
      x.strokeStyle = cols[i]; x.lineWidth = 2.5; x.beginPath(); x.moveTo(sx, top + 6); x.quadraticCurveTo(sx + wob, 10, sx + (i * .8), 74); x.stroke(); }
    box(-36, -18, 52, 34, 16, '#fff', 3); face(-10, -2, .6, t, 2.4);
  },
  instruments(t) {   // a little band: drum, maracas and a trumpet together
    x.save(); x.translate(-40, 24); x.scale(.48, .48); V.drum(t); x.restore();
    x.save(); x.translate(42, 30); x.scale(.42, .42); V.maracas(t + 1); x.restore();
    x.save(); x.translate(4, -40); x.scale(.5, .5); V.saxophone(t + 2); x.restore();
  },
  jinglebells(t) {   // a red ribbon with three jingle bells, jiggling
    const j = Math.sin(t * 6) * .15;
    x.strokeStyle = '#e63946'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(-80, -54); x.quadraticCurveTo(0, -10, 80, -54); x.stroke();
    poly([[-8, -40], [-30, -66], [-30, -36]], '#e63946', 2.5); poly([[8, -40], [30, -66], [30, -36]], '#e63946', 2.5); circ(0, -40, 8, '#c92a2a', INK, 2.5);
    [[-48, -16, 0], [0, 6, 1], [48, -16, 2]].forEach(([a, b, i]) => { x.save(); x.translate(a, b); x.rotate(j * (i % 2 ? -1 : 1)); line([[0, -18], [0, 4]], 3);
      circ(0, 26, 24, '#ffd23f', INK, 3.5); line([[-24, 26], [24, 26]], 2.5); circ(0, 38, 4, INK); eyes(-8, 16, 8, 16, 3, t, i); smile(0, 20, 4, 2); x.restore(); });
  },
  kazoo(t) {   // little purple kazoo humming
    x.save(); x.rotate(-.12 + Math.sin(t * 3) * .04);
    x.fillStyle = '#9b5de5'; st(3.5); x.beginPath(); x.moveTo(-96, -14); x.lineTo(60, -24); x.quadraticCurveTo(96, -20, 96, 0); x.quadraticCurveTo(96, 20, 60, 24); x.lineTo(-96, 14); x.closePath(); x.fill(); x.stroke();
    box(-6, -40, 34, 22, 8, '#c77dff', 3); ell(11, -40, 12, 4, '#fff', INK, 2);
    eyes(-50, -2, -30, -2, 3.6, t, .7); smile(-40, 4, 5, 2.2); x.restore();
    for (let i = 0; i < 3; i++) { const k = (t * .8 + i / 3) % 1; x.save(); x.globalAlpha *= 1 - k; line([[100 + k * 20, -10 + i * 10], [112 + k * 20, -14 + i * 10], [124 + k * 20, -6 + i * 10]], 3); x.restore(); }
  },
  lullaby(t) {   // sleepy crescent moon on a cloud, soft notes drifting
    circ(0, -6, 62, '#fff3b0', INK, 3.5); circ(30, -24, 52, '#e7f5ff', null); x.beginPath(); x.arc(30, -24, 52, 1.95, 4.15); st(3); x.stroke();
    x.beginPath(); x.arc(-26, -2, 6, .3, Math.PI - .3); st(3); x.stroke(); smile(-20, 18, 6, 2.4); cheek(-38, 14, 4);
    [[-50, 58, 26], [-18, 50, 32], [20, 56, 28], [48, 62, 20]].forEach(([a, b, r]) => circ(a, b, r, '#fff', INK, 3)); [[-50, 58, 26], [-18, 50, 32], [20, 56, 28], [48, 62, 20]].forEach(([a, b, r]) => circ(a, b, r - 2, '#fff'));
    for (let i = 0; i < 3; i++) { const k = (t * .3 + i / 3) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); note8(50 + i * 12, -10 - k * 60, .55, '#7048e8'); x.restore(); }
  },
  maracas(t) {   // two maracas shaking
    [[-28, '#2f9e44', -.35, 0], [28, '#f77f00', .35, 1]].forEach(([a, col, r, i]) => { const sh = Math.sin(t * 8 + i * Math.PI) * .2;
      x.save(); x.translate(a, 40); x.rotate(r + sh); box(-7, 0, 14, 56, 6, '#a0673f', 3); ell(0, -30, 30, 38, col, INK, 3.5);
      line([[-26, -26], [26, -26]], 4, '#ffd23f'); line([[-22, -12], [22, -12]], 4, '#fff');
      eyes(-9, -42, 9, -42, 3.4, t, i); smile(0, -36, 4.5, 2); x.restore(); });
  },
  notes(t) {   // music notes bouncing on a stave
    for (let i = 0; i < 5; i++) line([[-90, -40 + i * 18], [90, -40 + i * 18]], 2, 'rgba(29,53,87,.55)');
    [[-56, 14, '#e63946', 0], [-6, -4, '#3a86ff', 1], [46, 24, '#2f9e44', 2]].forEach(([a, b, col, i]) => { const by = b - Math.abs(Math.sin(t * 3 + i)) * 14;
      x.save(); x.translate(a, by); ell(0, 14, 18, 14, col, INK, 3); x.fillStyle = INK; x.fillRect(14, -52, 5, 66); x.beginPath(); x.moveTo(19, -52); x.quadraticCurveTo(40, -40, 34, -20); x.quadraticCurveTo(32, -34, 19, -36); x.fill();
      circ(-6, 12, 2.6, '#fff'); circ(6, 12, 2.6, '#fff'); x.beginPath(); x.arc(0, 16, 4, .3, Math.PI - .3); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke(); x.restore(); });
  },
  ocarina(t) {   // round blue ocarina with finger holes
    const b = Math.sin(t * 1.6) * 4;
    x.save(); x.translate(0, b); box(56, -16, 40, 26, 10, '#74c0fc', 3);
    ell(0, 4, 70, 50, '#74c0fc', INK, 3.5); [[-30, -18], [-8, -28], [16, -26], [-34, 22]].forEach(([a, c]) => circ(a, c, 6, '#1c7ed6', INK, 2));
    face(10, 10, .8, t, 3.1); x.restore();
    hearts(t + .4, 90, -40, 2);
  },
  piano(t) {   // little upright piano with keys pressing
    box(-84, -76, 168, 116, 10, '#5c3c24'); box(-74, -66, 148, 54, 6, '#7a5236', 2.5); face(0, -42, .85, t, .4);
    box(-84, 30, 168, 40, 4, '#fff', 3);
    const down = Math.floor(t * 4) % 8;
    for (let i = 0; i < 8; i++) { if (i === down) { x.fillStyle = '#ffe066'; x.fillRect(-84 + i * 21 + 1, 32, 19, 36); } if (i) line([[-84 + i * 21, 30], [-84 + i * 21, 70]], 2); }
    [1, 2, 4, 5, 6].forEach(i => box(-84 + i * 21 - 6, 30, 12, 22, 2, INK, 0));
    box(-78, 70, 12, 14, 3, '#5c3c24', 2.5); box(66, 70, 12, 14, 3, '#5c3c24', 2.5);
  },
  quiet(t) {   // a sleepy little mouse whispering "shh" – Q is for Quiet!
    ell(0, 40, 50, 40, '#ced4da', INK, 3.5); ell(0, 52, 28, 22, '#f1f3f5', null);
    circ(-34, -40, 22, '#ced4da', INK, 3.5); circ(34, -40, 22, '#ced4da', INK, 3.5); circ(-34, -40, 12, '#ffc9c9'); circ(34, -40, 12, '#ffc9c9');
    circ(0, -8, 40, '#dee2e6', INK, 3.5);
    x.beginPath(); x.arc(-14, -14, 6, .3, Math.PI - .3); st(3); x.stroke(); x.beginPath(); x.arc(14, -14, 6, .3, Math.PI - .3); x.stroke();
    circ(0, 4, 4, '#ff8fa3'); cheek(-24, 8, 4); cheek(24, 8, 4);
    box(-6, 4, 12, 34, 6, '#dee2e6', 3);   // paw in front of the mouth: shh
    for (let i = 0; i < 3; i++) { const k = (t * .35 + i / 3) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); x.font = C.FONT(18 + i * 4); x.fillStyle = '#7048e8'; x.textAlign = 'center'; x.fillText('z', 52 + k * 18, -30 - k * 40); x.restore(); }
  },
  rattle(t) {   // baby rattle with a ball on top, shaking
    x.save(); x.rotate(Math.sin(t * 7) * .2); box(-8, 0, 16, 80, 8, '#ff8fab'); circ(0, 84, 12, '#ffafcc', INK, 3);
    circ(0, -34, 48, '#ffd6e0', INK, 3.5); x.strokeStyle = '#ff8fab'; x.lineWidth = 6; x.beginPath(); x.arc(0, -34, 48, Math.PI * .1, Math.PI * .9); x.stroke(); x.beginPath(); x.arc(0, -34, 48, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
    x.beginPath(); x.arc(0, -34, 48, 0, 7); st(3.5); x.stroke(); face(0, -34, .9, t, .9); x.restore();
    for (let i = 0; i < 4; i++) { const a = i * 1.6 + t * 3; circ(Math.cos(a) * 70, -34 + Math.sin(a) * 50, 4, ['#ffd23f', '#4cc9f0', '#2f9e44', '#e63946'][i]); }
  },
  saxophone(t) {   // golden saxophone with a curly bell, swaying
    x.save(); x.rotate(Math.sin(t * 1.4) * .06);
    x.strokeStyle = INK; x.lineWidth = 30; x.lineCap = 'round'; x.beginPath(); x.moveTo(-20, -70); x.lineTo(-6, 30); x.quadraticCurveTo(0, 70, 30, 60); x.quadraticCurveTo(54, 50, 50, 10); x.stroke();
    x.strokeStyle = '#ffc43d'; x.lineWidth = 23; x.stroke();
    x.save(); x.translate(50, 6); x.rotate(-.3); x.fillStyle = '#ffc43d'; st(3.5); x.beginPath(); x.moveTo(-14, 8); x.lineTo(-24, -26); x.lineTo(24, -26); x.lineTo(14, 8); x.closePath(); x.fill(); x.stroke(); ell(0, -26, 24, 7, '#e0a800', INK, 3); x.restore();
    line([[-20, -70], [-40, -90]], 6, INK);
    for (let i = 0; i < 4; i++) circ(-14 + i * 3, -40 + i * 18, 5, '#fff3bf', INK, 1.5);
    box(-30, 18, 52, 32, 15, '#fff', 3); face(-4, 32, .6, t, 1.4); x.restore();
  },
  triangle(t) {   // silver triangle hanging from a string, beater tapping
    const sw = Math.sin(t * 1.8) * .1;
    line([[0, -96], [0, -66]], 2.5);
    x.save(); x.translate(0, -66); x.rotate(sw); x.strokeStyle = INK; x.lineWidth = 12; x.lineJoin = 'round'; x.beginPath(); x.moveTo(-6, 0); x.lineTo(-62, 100); x.lineTo(62, 100); x.lineTo(8, 4); x.stroke();
    x.strokeStyle = '#ced4da'; x.lineWidth = 6; x.stroke(); x.restore();
    const tap = Math.max(0, Math.sin(t * 4)) * .4; x.save(); x.translate(70, -10); x.rotate(-.6 - tap); line([[0, 0], [-60, 0]], 4, '#868e96'); x.restore();
    x.save(); x.translate(0, 72); box(-30, -14, 60, 30, 14, '#fff', 3); face(0, 0, .6, t, 2.2); x.restore();
    if (tap > .3) { vibes(-74, 20, t, -1, 2); }
  },
  ukulele(t) {   // small turquoise ukulele with a flower
    x.save(); x.rotate(-.4 + Math.sin(t * 1.6) * .05);
    box(-7, -92, 14, 64, 4, '#8d5a34'); box(-11, -104, 22, 18, 5, '#6b3f1f', 2.5);
    x.fillStyle = '#63e6be'; st(3.5); x.beginPath(); x.ellipse(0, -10, 28, 24, 0, 0, 7); x.ellipse(0, 26, 36, 30, 0, 0, 7); x.fill();
    x.beginPath(); x.ellipse(0, -10, 28, 24, 0, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); x.beginPath(); x.ellipse(0, 26, 36, 30, 0, -Math.PI * .25, Math.PI * 1.25); x.stroke();
    circ(0, 4, 8, '#2b8a3e', INK, 2.5); for (let i = -1; i <= 1; i += 2) line([[i * 3, -96], [i * 3, 46]], 1, '#fff');
    eyes(-10, 22, 10, 22, 3.4, t, 1.9); smile(0, 30, 4.5, 2);
    for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; circ(24 + Math.cos(a) * 7, 40 + Math.sin(a) * 7, 5, '#ff8fab'); } circ(24, 40, 4, '#ffd23f'); x.restore();
  },
  violin(t) {   // violin with a bow moving back and forth
    x.save(); x.rotate(-.5);
    box(-6, -100, 12, 56, 4, '#5a3a22'); circ(0, -104, 7, '#5a3a22', INK, 2);
    x.fillStyle = '#c0601c'; st(3.5); x.beginPath(); x.ellipse(0, -24, 30, 26, 0, 0, 7); x.ellipse(0, 26, 38, 32, 0, 0, 7); x.fill();
    x.beginPath(); x.ellipse(0, -24, 30, 26, 0, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); x.beginPath(); x.ellipse(0, 26, 38, 32, 0, -Math.PI * .2, Math.PI * 1.2); x.stroke();
    x.beginPath(); x.moveTo(-30, -16); x.quadraticCurveTo(-22, 0, -36, 10); x.moveTo(30, -16); x.quadraticCurveTo(22, 0, 36, 10); x.stroke();
    eyes(-12, 18, 12, 18, 3.4, t, 2.6); smile(0, 26, 5, 2); x.restore();
    const bw = Math.sin(t * 2) * 30; x.save(); x.translate(bw, 0); x.rotate(.35); line([[-90, 10], [90, 10]], 4, '#8d5a34'); line([[-86, 4], [86, 4]], 1.5, '#fff8e1'); x.restore();
  },
  whistle(t) {   // little red whistle puffing notes
    x.save(); x.rotate(-.15); box(-80, -18, 60, 30, 8, '#e63946'); circ(10, 6, 40, '#e63946', INK, 3.5); box(-50, -30, 18, 14, 4, '#c92a2a', 2.5); circ(-90, -2, 8, null, INK, 3);
    face(14, 6, .7, t, 3.4); x.restore();
    hearts(t + .7, 66, -30, 3);
  },
  xylophone(t) {   // rainbow xylophone with two mallets taking turns
    const cols = ['#e63946', '#f77f00', '#ffd23f', '#2f9e44', '#3a86ff', '#7b2cbf'];
    box(-92, 34, 184, 10, 4, '#a0673f', 2.5); box(-92, 8, 184, 10, 4, '#a0673f', 2.5);
    const hit = Math.floor(t * 3) % 6;
    for (let i = 0; i < 6; i++) { const h = 84 - i * 8, bx = -84 + i * 29, lift = i === hit ? -3 : 0; box(bx, -h / 2 + 22 + lift, 24, h, 6, cols[i], 3); circ(bx + 12, -h / 2 + 30 + lift, 2.5, '#fff'); circ(bx + 12, h / 2 + 14 + lift, 2.5, '#fff'); }
    eyes(-46, 26, -22, 26, 3.6, t, .3); smile(-34, 34, 5, 2.2);
    const hx = -72 + hit * 29; x.save(); x.translate(hx, -40); x.rotate(.5); line([[0, 0], [30, -40]], 4, '#a0673f'); circ(0, 0, 8, '#ffd8a8', INK, 2.5); x.restore();
  },
  yay(t) {   // two happy hands clapping – Yay!
    const c = Math.abs(Math.sin(t * 3)), g = 6 + c * 34;
    [-1, 1].forEach(d => { x.save(); x.translate(d * g, 10); x.rotate(d * .2); x.scale(d, 1);
      x.fillStyle = '#ffd8a8'; st(3.5); x.beginPath(); x.moveTo(0, 60); x.lineTo(0, -40); x.quadraticCurveTo(0, -60, 10, -60); x.quadraticCurveTo(22, -60, 22, -44); x.lineTo(30, -44); x.quadraticCurveTo(40, -44, 40, -30); x.lineTo(40, 30); x.quadraticCurveTo(40, 60, 16, 60); x.closePath(); x.fill(); x.stroke();
      line([[10, -46], [10, -20]], 2); line([[24, -40], [24, -16]], 2); x.restore(); });
    if (c < .3) { for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .45; line([[Math.cos(a) * 64, -30 + Math.sin(a) * 50], [Math.cos(a) * 82, -30 + Math.sin(a) * 64]], 4, '#ffb703'); } }
    x.save(); x.translate(0, 80); eyes(-10, -4, 10, -4, 3.4, t, 1.1); smile(0, 2, 6, 2.4); x.restore();
  },
  zither(t) {   // flat wooden zither with strings and a hand-drawn rosette
    x.fillStyle = '#d9a066'; st(3.5); x.beginPath(); x.moveTo(-94, -40); x.lineTo(70, -40); x.quadraticCurveTo(96, -10, 94, 40); x.lineTo(-94, 40); x.closePath(); x.fill(); x.stroke();
    circ(-30, 0, 18, '#8d5a34', INK, 2.5);
    for (let i = 0; i < 7; i++) { const yy = -30 + i * 10, wob = Math.sin(t * 16 + i) * (i === Math.floor(t * 3) % 7 ? 1.4 : 0); x.strokeStyle = '#fff8e1'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-86, yy); x.quadraticCurveTo(0, yy + wob, 80, yy + i * .6); x.stroke(); }
    box(14, -20, 56, 40, 18, '#fff', 3); face(42, 0, .6, t, 2.9);
  },
};

// word, colour, picture, sound effect (the instrument's own sound)
const L = [
  ['Accordion', '#e63946', 'accordion', 'reedchord:G3'], ['Bell', '#e0a800', 'bell', 'bell:A5'], ['Cymbals', '#c08a2a', 'cymbals', 'cymbal'], ['Drum', '#e03131', 'drum', 'drum'],
  ['Egg shaker', '#1c7ed6', 'eggshaker', 'shaker'], ['Flute', '#5c7cfa', 'flute', 'mflute:G5'], ['Guitar', '#c0601c', 'guitar', 'strum:G3'], ['Harp', '#c08a2a', 'harp', 'lyre:C5'],
  ['Instruments', '#7b2cbf', 'instruments', 'drum'], ['Jingle bells', '#e63946', 'jinglebells', 'sleigh'], ['Kazoo', '#9b5de5', 'kazoo', 'kazoo:D5'], ['Lullaby', '#7048e8', 'lullaby', 'xylo:G5'],
  ['Maracas', '#2f9e44', 'maracas', 'maraca'], ['Notes', '#3a86ff', 'notes', 'pianoup:C5'], ['Ocarina', '#1c7ed6', 'ocarina', 'mflute:D5'], ['Piano', '#5c3c24', 'piano', 'pianoup:G4'],
  ['Quiet', '#7048e8', 'quiet', null], ['Rattle', '#e64980', 'rattle', 'rattle'], ['Saxophone', '#e0a800', 'saxophone', 'reed:D4'], ['Triangle', '#868e96', 'triangle', 'tri'],
  ['Ukulele', '#0ca678', 'ukulele', 'strum:C4'], ['Violin', '#c0601c', 'violin', 'bow:A4'], ['Whistle', '#e03131', 'whistle', 'mflute:C6'], ['Xylophone', '#f77f00', 'xylophone', 'xylo:C5'],
  ['Yay!', '#f59f00', 'yay', 'clap'], ['Zither', '#a0673f', 'zither', 'lyre:G4'],
];

// ---------- learning UI (bandstand colours) ----------
function abcStrip(curIdx, k = 1) {
  if (process.env.THUMBBG || k <= 0) return;
  const w = 880, x0 = W / 2 - w / 2, step = w / 26;
  x.save(); x.globalAlpha *= k; x.fillStyle = 'rgba(255,255,255,.93)'; x.strokeStyle = INK; x.lineWidth = 3; rr(x0 - 10, 18, w + 20, 46, 22); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { const cx = x0 + step * (i + .5), on = i === curIdx, done = i < curIdx;
    if (on) circ(cx, 41, 18, '#e5dbff', INK, 2.5);
    x.font = C.FONT(on ? 28 : 21); x.fillStyle = on ? '#6741d9' : done ? INK : 'rgba(29,53,87,.4)'; x.fillText(ABC[i], cx, 43); }
  x.restore();
}
function letterTile(Lt, cx, cy, s, col, k, t) {   // tile with a little stave band and a note in the corner
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy + Math.sin(t * 1.5) * 3); const sc = s * (.6 + .4 * ease(k)); x.scale(sc, sc); x.rotate(-.03);
  x.fillStyle = 'rgba(0,0,0,.15)'; x.beginPath(); x.ellipse(0, 112, 104, 12, 0, 0, 7); x.fill();
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 5; rr(-100, -100, 200, 200, 34); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.94)'; rr(-82, -82, 164, 164, 26); x.fill();
  x.save(); rr(-82, -82, 164, 164, 26); x.clip();
  for (let i = 0; i < 5; i++) { x.strokeStyle = 'rgba(112,72,232,.28)'; x.lineWidth = 2; x.beginPath(); x.moveTo(-90, 50 + i * 8); x.lineTo(90, 50 + i * 8); x.stroke(); }
  x.restore();
  note8(68, -60, 1.1, '#7048e8');
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT(104); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK;
  x.strokeText(Lt + Lt.toLowerCase(), 0, 0); x.fillText(Lt + Lt.toLowerCase(), 0, 0);
  x.restore();
}
const FIT = { guitar: .78, ukulele: .8, violin: .8, flute: .82, piano: .85, zither: .84, kazoo: .84, accordion: .9, xylophone: .9, saxophone: .9, triangle: .9, harp: .92 };
function drumFrame(name, cx, cy, k, t) {   // round drum-head frame (red rim with lugs) showing the picture
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = (.6 + .4 * ease(k)) * .88; x.scale(sc, sc);
  circ(0, 0, 100, '#e03131', INK, 4); circ(0, 0, 100, null, '#ff8787', 3);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 8; x.save(); x.translate(Math.cos(a) * 91, Math.sin(a) * 91); x.rotate(a); rr(-6, -4, 12, 8, 3); x.fillStyle = '#dee2e6'; x.fill(); x.lineWidth = 1.5; x.strokeStyle = INK; x.stroke(); x.restore(); }
  x.save(); x.beginPath(); x.arc(0, 0, 82, 0, 7); x.clip();
  const g = x.createRadialGradient(-20, -30, 10, 0, 0, 90); g.addColorStop(0, '#fffdf6'); g.addColorStop(1, '#f3ead8'); x.fillStyle = g; x.fillRect(-90, -90, 180, 180);
  const fs = .78 * (FIT[name] || 1); x.scale(fs, fs); V[name](t); x.restore();
  circ(0, 0, 82, null, INK, 4);
  x.restore();
}
function wordCard(txt, cx, cy, col, k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.font = C.FONT(txt.length > 10 ? 38 : 42); const w = x.measureText(txt).width + 56;
  x.translate(cx, cy); const sc = .7 + .3 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-w / 2, -31, w, 62, 30); x.fill(); x.stroke();
  x.textAlign = 'left'; x.textBaseline = 'middle'; const lw = x.measureText(txt[0]).width; const px = -w / 2 + 28;
  x.fillStyle = col; x.fillText(txt[0], px, 3); x.fillStyle = INK; x.fillText(txt.slice(1), px + lw, 3);
  x.restore();
}
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const say = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };

// ---------- the bandstand on the savanna, soft winter afternoon ----------
const STEP1 = 456;
function acacia(px, py, s) {
  x.strokeStyle = '#8a6a50'; x.lineWidth = 4 * s; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); x.lineTo(px, py - 40 * s); x.moveTo(px, py - 30 * s); x.lineTo(px - 18 * s, py - 50 * s); x.moveTo(px, py - 34 * s); x.lineTo(px + 20 * s, py - 52 * s); x.stroke();
  x.fillStyle = '#7fa67a'; x.beginPath(); x.ellipse(px, py - 56 * s, 44 * s, 12 * s, 0, 0, 7); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px - 4 * s, py - 64 * s, 34 * s, 5 * s, 0, 0, 7); x.fill();
}
function bandstand(t) {
  // sky: soft lilac-peach winter afternoon
  const g = x.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, '#b7c7f0'); g.addColorStop(.7, '#e9e3f7'); g.addColorStop(1, '#ffe9df'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  circ(812, 112, 60, 'rgba(255,236,190,.4)'); circ(812, 112, 38, '#ffefc2');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 3) * 1200 + t * (4 + i * 2)) % 1200) - 120, cy = 90 + hash(i + 11) * 100;
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); [[0, 0, 18], [22, -9, 24], [46, 0, 18], [68, 4, 12]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
  // far savanna hills with snowy acacias
  x.fillStyle = '#e9e6dc'; x.beginPath(); x.moveTo(0, 330); for (let a = 0; a <= W; a += 10) x.lineTo(a, 316 + Math.sin(a * .007 + 1) * 14); x.lineTo(W, 420); x.lineTo(0, 420); x.fill();
  [[60, 330, .8], [176, 322, .6], [858, 326, .75], [930, 334, .55]].forEach(([a, b, s]) => acacia(a, b, s));
  // ground with a dusting of snow
  x.fillStyle = '#d9cfa8'; x.fillRect(0, 336, W, H); x.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 40; i++) { const px = hash(i * 7 + 2) * W, py = 350 + hash(i * 3 + 5) * 180; x.beginPath(); x.ellipse(px, py, 14 + hash(i) * 20, 3 + hash(i + 9) * 2, 0, 0, 7); x.fill(); }
  // bandstand: round platform, six posts, a domed roof with bunting and fairy lights
  const cx = 480;
  x.fillStyle = '#f1e7da'; x.strokeStyle = 'rgba(29,53,87,.5)'; x.lineWidth = 2.5; x.beginPath(); x.ellipse(cx, 410, 250, 30, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#e2d3c0'; x.fillRect(cx - 250, 410, 500, 26); x.beginPath(); x.ellipse(cx, 436, 250, 30, 0, 0, Math.PI); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(cx - 250, 410); x.lineTo(cx - 250, 436); x.moveTo(cx + 250, 410); x.lineTo(cx + 250, 436); x.stroke();
  // two steps in front (the little instruments hop on here)
  x.fillStyle = '#f7efe4'; x.fillRect(cx - 190, STEP1, 380, 18); x.strokeRect(cx - 190, STEP1, 380, 18);
  x.fillStyle = '#efe4d6'; x.fillRect(cx - 214, STEP1 + 18, 428, 22); x.strokeRect(cx - 214, STEP1 + 18, 428, 22);
  [-1, -.6, -.2, .2, .6, 1].forEach(f => { const px = cx + f * 226; x.fillStyle = '#ffffff'; x.fillRect(px - 5, 236, 10, 176); x.strokeRect(px - 5, 236, 10, 176); });
  // railing
  x.strokeStyle = 'rgba(29,53,87,.4)'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - 226, 382); x.quadraticCurveTo(cx, 396, cx + 226, 382); x.stroke();
  for (let i = 0; i < 23; i++) { const px = cx - 220 + i * 20; x.beginPath(); x.moveTo(px, 384 + Math.sin(i / 22 * Math.PI) * 7); x.lineTo(px, 408); x.stroke(); }
  // roof
  x.fillStyle = '#9775fa'; x.strokeStyle = 'rgba(29,53,87,.55)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(cx - 262, 240); x.quadraticCurveTo(cx - 120, 220, cx, 150); x.quadraticCurveTo(cx + 120, 220, cx + 262, 240); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(cx - 70, 196); x.quadraticCurveTo(cx - 30, 176, cx, 152); x.quadraticCurveTo(cx + 30, 176, cx + 70, 196); x.quadraticCurveTo(cx, 186, cx - 70, 196); x.fill();
  x.fillStyle = '#f3f0ff'; x.fillRect(cx - 262, 238, 524, 10); x.strokeRect(cx - 262, 238, 524, 10);
  line([[cx, 150], [cx, 128]], 3); x.save(); x.translate(cx, 126); x.rotate(Math.sin(t * 1.5) * .1); x.fillStyle = '#ff6b6b'; x.beginPath(); x.moveTo(0, 0); x.lineTo(22, 6); x.lineTo(0, 12); x.fill(); x.restore();
  // scalloped valance with fairy lights
  for (let i = 0; i < 13; i++) { const px = cx - 252 + i * 42; x.fillStyle = i % 2 ? '#ffd8a8' : '#ffc9c9'; x.beginPath(); x.moveTo(px, 248); x.quadraticCurveTo(px + 21, 270, px + 42, 248); x.fill();
    const b = .5 + .5 * Math.sin(t * 2 + i * 1.3); circ(px + 21, 262, 6, `rgba(255,236,150,${(.25 + .3 * b).toFixed(2)})`); circ(px + 21, 260, 3.2, ['#ffe066', '#ff8787', '#74c0fc', '#8ce99a'][i % 4]); }
  // music notes drifting up from the bandstand
  for (let i = 0; i < 6; i++) { const k = (t * .12 + i / 6) % 1, nx = cx - 150 + i * 60 + Math.sin(t + i) * 12, ny = 230 - k * 160;
    x.save(); x.globalAlpha *= Math.sin(k * Math.PI) * .7; note8(nx, ny, .6, ['#7048e8', '#e64980', '#1c7ed6'][i % 3]); x.restore(); }
}
function front(t) {
  x.fillStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.moveTo(0, 540); for (let a = 0; a <= W; a += 16) x.lineTo(a, 528 + Math.sin(a * .05 + 1) * 3); x.lineTo(W, 540); x.fill();
  [[22, 1], [938, -1]].forEach(([px, d]) => { for (let i = 0; i < 6; i++) { const gx = px + d * i * 8, h = 26 + hash(i + px) * 20, sw = Math.sin(t * 1.4 + i) * 3;
    x.strokeStyle = i % 2 ? '#b5a46a' : '#c9b97c'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(gx, 540); x.quadraticCurveTo(gx + d * 4 + sw * .5, 540 - h * .6, gx + d * 8 + sw, 540 - h); x.stroke(); } });
}
function friends(c, lift = () => 0, xs = {}) {
  ORDER.forEach((k, i) => { const [px, sc, fl] = FR[k]; const p = xs[k] !== undefined ? xs[k] : px;
    S.actor(ANI[k], p, !!(xs[k] !== undefined && xs.moving), say(c, k), sc, { flip: fl, blinkOff: i * .8, phase: i, lift: lift(k, i) }); });
}

// ---------- tiny instruments hopping onto the two front steps ----------
const SLOT = i => { const r = Math.floor(i / 13), cc = i % 13; return [480 - 6 * 27 + cc * 27, STEP1 + 4 + r * 22]; };
function stepRow(t, n, landK = 1, away = 0) {
  if (process.env.THUMBBG) n = 26;
  for (let i = 0; i < n; i++) {
    const [cx, cy] = SLOT(i), k = i === n - 1 ? landK : 1; if (k <= 0) continue;
    const s = .13 + Math.floor(i / 13) * .015;
    const e = ease(k), aw = ease(clamp(away * 1.4 - (i % 13) * .03));
    const py = cy - 10 - Math.sin(e * Math.PI) * 40 - aw * 60;
    x.save(); x.globalAlpha *= clamp(k * 3) * (1 - aw); x.translate(cx, lerp(cy - 60, py, e)); x.scale(s, s); V[L[i][2]](t + i); x.restore();
  }
}

// ---------- timeline ----------
const INTRO = 12, ABC_D = 26 * SEG, BY = 106;
const abcSays = [], abcSfx = [];
const WHO = i => ORDER[i % 4];
L.forEach(([word, col, obj, snd], i) => {
  const s = i * SEG, who = WHO(i);
  abcSfx.push([s + .5, `chime:${CHIME[i % 7]}`, .4]);
  if (snd) abcSfx.push([s + 2.0, snd, .42]);
  if (obj === 'instruments') { abcSfx.push([s + 2.5, 'maraca', .35]); abcSfx.push([s + 3.0, 'toot:0.8', .3]); }
  if (obj === 'quiet') abcSfx.push([s + 2.2, 'psss', .12]);
  abcSfx.push([s + 3.7, 'pop', .2, (SLOT(i)[0] - 480) / 500]);
  const txt = i === 16 ? 'Q is for Quiet... shh!' : i === 24 ? 'Y is for Yay! Clap!' : `${ABC[i]} is for ${word}!`;
  abcSays.push([who, txt, s + 1.4, s + 4.5, FR[who][0] + (who === 'elephant' ? 50 : who === 'buffalo' ? -10 : who === 'rhino' ? 50 : 0), BY, txt.length > 20 ? 24 : 28]);
});
const DY = process.env.THUMBBG ? 26 : 0;

St.episode({
  title: ['Music ABC', 74], sub: 'with The Big Four', accent: '#7048e8', cardBg: '#f3f0ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'musicabc', shift: 0 },
  thumb: ['Music ABC', 'with The Big Four'],
  shots: [
    // 1 – the Big Four walk to the bandstand
    { d: INTRO, draw: (u, c) => {
        bandstand(c.t);
        const k = ease(clamp((u - 1) / 4)), mv = u > 1 && u < 5;
        const xs = { elephant: lerp(-120, FR.elephant[0], k), lion: lerp(-60, FR.lion[0], k), rhino: lerp(1020, FR.rhino[0], k), buffalo: lerp(1080, FR.buffalo[0], k), moving: mv };
        friends(c, (kk, i) => u > 9 && u < 10.4 ? hop(c.t + i, 4, 6) : 0, xs);
        front(c.t);
        abcStrip(-1, clamp((u - 9.4) / .6));
      },
      says: [['lion', 'Listen! Music!', 5.4, 8.6, FR.lion[0], BY + 40, 28], ['elephant', "Let's learn the music ABC!", 8.9, 11.6, FR.elephant[0] + 50, BY + 40, 26]],
      big: [['A to Z!', 9.4, 11.6, 480, 330, 66, '#7048e8']],
      sfx: [[1.2, 'rustle', .2], [3.0, 'pianoup:G4', .3], [5.4, 'roar', .2], [8.9, 'trumpet', .25], [9.4, 'arp', .4]] },

    // 2 – A to Z
    { d: ABC_D, draw: (u, c) => {
        const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i], who = WHO(i);
        bandstand(c.t);
        const out = clamp((SEG - .35 - v) / .35);
        stepRow(c.t, i + (v > 3.2 ? 1 : 0), clamp((v - 3.2) / .7));
        friends(c, (k, j) => (k === who && v > 3.4 && v < 4.4) || (i === 24 && v > 2 && v < 4.4) ? hop(c.t + j, 4.5, 8) : 0);
        front(c.t);
        abcStrip(i);
        letterTile(ABC[i], 345, 244 + DY, .62, col, clamp((v - .4) / .45) * out, c.t);
        drumFrame(obj, 604, 240 + DY, clamp((v - .8) / .45) * out, c.t);
        wordCard(word, 466, 368 + DY, col, clamp((v - 1.1) / .4) * out);
      },
      says: process.env.THUMBBG ? [] : abcSays, sfx: abcSfx },

    // 3 – recap: 26 tiles light up one by one
    { d: 18, draw: (u, c) => {
        bandstand(c.t); friends(c); front(c.t);
        x.fillStyle = 'rgba(243,240,255,.95)'; x.fillRect(0, 0, W, 540);
        C.bigText('Music from A to Z!', W / 2, 66, win(u, .3, 17.6, .4), 46, '#7048e8');
        for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9), cc = i % 9, n = r === 2 ? 8 : 9;
          const cx = W / 2 + (cc - (n - 1) / 2) * 96, cy = 164 + r * 104, t0 = 1.6 + i * .5, k = clamp((u - t0) / .3), on = u >= t0 && u < t0 + .5;
          x.save(); x.globalAlpha = .25 + .75 * k; x.translate(cx, cy); const sc = on ? 1.12 : 1; x.scale(sc, sc);
          if (on) circ(0, 0, 50, 'rgba(208,191,255,.75)');
          x.fillStyle = k > 0 ? '#ffffff' : '#dddddd'; x.strokeStyle = INK; x.lineWidth = 3; rr(-40, -44, 80, 88, 14); x.fill(); x.stroke();
          x.fillStyle = k > 0 ? L[i][1] : '#bbbbbb'; rr(-40, -44, 80, 30, 14); x.fill(); x.fillRect(-40, -26, 80, 12); rr(-40, -44, 80, 88, 14); x.stroke();
          x.font = C.FONT(26); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ABC[i], 0, -27);
          if (k > 0) { x.save(); x.beginPath(); x.rect(-38, -12, 76, 54); x.clip(); x.translate(0, 15); x.scale(.28, .28); V[L[i][2]](c.t); x.restore(); }
          x.restore(); }
        C.bigText('Well done!', W / 2, 488, win(u, 15.2, 17.8, .3), 46, '#2f9e44');
      },
      sfx: Array.from({ length: 26 }, (_, i) => [1.6 + i * .5, `chime:${CHIME[i % 7]}`, .3]).concat([[15.2, 'cheer', .4]]) },

    // 4 – goodbye: the little instruments float away as notes, the friends wave and walk off before the subscribe pill
    { d: 13, draw: (u, c) => {
        bandstand(c.t);
        stepRow(c.t, 26, 1, clamp((u - 3.0) / 1.6));
        const off = ease(clamp((u - 4.4) / 1.8)), mv = u > 4.4 && u < 6.2;
        const xs = off > 0 ? { elephant: lerp(FR.elephant[0], -170, off), lion: lerp(FR.lion[0], -130, off), rhino: lerp(FR.rhino[0], 1090, off), buffalo: lerp(FR.buffalo[0], 1130, off), moving: mv } : {};
        friends(c, (k, i) => u > 3.0 && u < 4.4 ? hop(c.t + i * .4, 4, 10) : 0, xs);
        front(c.t);
      },
      says: [['lion', 'Which one do you like best?', .6, 2.9, FR.lion[0] + 30, BY + 40, 24], ['rhino', 'Bye bye, music friends!', 3.0, 5.4, FR.rhino[0] - 20, BY + 40, 26]],
      sfx: [[.6, 'roar', .2], [3.0, 'pianoup:C5', .3], [3.4, 'laugh', .3], [4.0, 'twinkle', .3]] },
  ],
});
