// Learning series – ABC #8: Ocean ABC with The Big Four.
// The Big Four visit the seaside: soft morning sky, a gentle turquoise sea with rolling foam lines, a little striped lighthouse on a
// rock far away, a sailboat drifting along the horizon, warm sand with shells and a starfish.
// Per letter (5 s): alphabet strip at the top lights the current letter, a sea-glass letter tile (upper + lower case, wave band at
// the bottom), a round brass PORTHOLE with a gently moving original sea drawing (every one has eyes + a smile) and a word card
// with the coloured first letter; one of the Big Four says "A is for Anchor!" (they take turns), a soft chime + a matching sound
// now and then, and a little wave washes a tiny copy of the thing onto the sand, so two rows fill up along the waterline.
// Recap: 26 tiles light up one by one, "Well done!"; goodbye: a big wave carries the little sea friends home and the friends wave
// and walk off before the subscribe pill.
// New music: oceanabc_long (beach stroll in B-flat: FM tine lead, warm pad, bongos, rain stick, wave washes, a far-away gull).
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5;
const CHIME = ['C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'D6'];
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
const bubbleDot = (cx, cy, r, a = 1) => { x.save(); x.globalAlpha *= a; circ(cx, cy, r, 'rgba(255,255,255,.55)', 'rgba(255,255,255,.95)', 1.5); circ(cx - r * .35, cy - r * .35, r * .25, '#fff'); x.restore(); };
const bubbles = (t, bx, by, n = 3, sp = .6) => { for (let i = 0; i < n; i++) { const k = (t * sp + i / n) % 1; bubbleDot(bx + Math.sin(t * 2 + i * 2) * 5, by - k * 60, 3 + i * 1.3, 1 - k); } };
const waveLine = (y, amp, t, col = '#ffffff', lw = 3, w = 90) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); for (let a = -w; a <= w; a += 4) x.lineTo(a, y + Math.sin(a * .09 + t * 2.4) * amp); x.stroke(); };

// ---------- 26 original sea pictures (centred on 0,0, inside a ±85 circle) ----------
const V = {
  anchor(t) {   // anchor swinging on a short rope, face on the round crown
    const sw = Math.sin(t * 1.5) * .12; line([[0, -88], [0, -60]], 4, '#a0673f');
    x.save(); x.translate(0, -60); x.rotate(sw); x.translate(0, 60);
    circ(0, -52, 11, null, '#56657a', 0); x.strokeStyle = INK; x.lineWidth = 9.5; x.beginPath(); x.arc(0, -52, 11, 0, 7); x.stroke(); x.strokeStyle = '#7d8fa6'; x.lineWidth = 5; x.stroke();
    box(-8, -42, 16, 92, 6, '#7d8fa6'); box(-36, -26, 72, 13, 6, '#7d8fa6', 3);
    x.strokeStyle = INK; x.lineWidth = 13; x.beginPath(); x.arc(0, 18, 46, .15 * Math.PI, .85 * Math.PI); x.stroke(); x.strokeStyle = '#7d8fa6'; x.lineWidth = 7; x.stroke();
    [[-44, 26, -1], [44, 26, 1]].forEach(([a, b, d]) => poly([[a - 8 * d, b + 8], [a + 4 * d, b - 14], [a + 12 * d, b + 6]], '#7d8fa6', 3));
    face(0, 2, .7, t, .2); x.restore();
  },
  boat(t) {   // little sailboat with a red sail bobbing on the waves
    const b = Math.sin(t * 1.8) * 5, r = Math.sin(t * 1.8 + .6) * .06;
    x.save(); x.translate(0, b); x.rotate(r);
    line([[0, 26], [0, -70]], 4, '#a0673f');
    poly([[4, -66], [4, 14], [56, 14]], '#ff5d5d'); poly([[-4, -52], [-4, 14], [-40, 14]], '#fff8ec');
    poly([[0, -70], [16, -64], [0, -58]], '#ffd23f', 2);
    x.fillStyle = '#3a86ff'; st(3.5); x.beginPath(); x.moveTo(-62, 18); x.lineTo(62, 18); x.quadraticCurveTo(52, 48, 0, 48); x.quadraticCurveTo(-52, 48, -62, 18); x.closePath(); x.fill(); x.stroke();
    face(0, 30, .8, t, 1.1); x.restore();
    waveLine(56, 4, t, '#3a9fd8', 4, 80);
  },
  crab(t) {   // orange crab side-stepping, claws snipping
    const dx = Math.sin(t * 1.6) * 14, sn = Math.abs(Math.sin(t * 4)) * .35; x.save(); x.translate(dx, 10);
    ell(0, 44, 60, 6, 'rgba(0,0,0,.12)', null);
    for (let i = 0; i < 3; i++) { const w = Math.sin(t * 8 + i) * 4; line([[-30, 14 + i * 6], [-56, 30 + i * 6 + w], [-62, 44 + i * 2]], 4); line([[30, 14 + i * 6], [56, 30 + i * 6 - w], [62, 44 + i * 2]], 4); }
    [-1, 1].forEach(d => { line([[d * 34, -2], [d * 52, -30]], 5);
      x.save(); x.translate(d * 56, -40); x.rotate(d * (.2 + sn)); ell(0, -8, 16, 12, '#ff7b39', INK, 3); x.restore();
      x.save(); x.translate(d * 56, -40); x.rotate(d * (-.5 - sn)); ell(0, -4, 12, 8, '#ff7b39', INK, 3); x.restore(); });
    line([[-12, -16], [-14, -38]], 3); line([[12, -16], [14, -38]], 3);
    ell(0, 10, 44, 28, '#ff7b39', INK, 3.5);
    eyes(-14, -40, 14, -40, 6, t, .5); smile(0, 14, 9); cheek(-26, 14); cheek(26, 14);
    x.restore();
  },
  dolphin(t) {   // dolphin leaping in an arc over a wave
    const k = (t * .45) % 1, a = lerp(-1.1, 1.1, k), px = Math.sin(a) * 50, py = 10 - Math.cos(a) * 42 + 14;
    waveLine(52, 6, t, '#3a9fd8', 5, 85);
    x.save(); x.translate(px, py); x.rotate(a * .9);
    x.fillStyle = '#6fa8dc'; st(3.5); x.beginPath(); x.moveTo(-56, 6); x.quadraticCurveTo(-30, -30, 20, -22); x.quadraticCurveTo(48, -18, 60, -4); x.lineTo(74, 0); x.lineTo(58, 6); x.quadraticCurveTo(20, 24, -40, 12); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#eaf4ff'; x.beginPath(); x.moveTo(-36, 10); x.quadraticCurveTo(10, 22, 56, 6); x.quadraticCurveTo(14, 12, -36, 10); x.fill();
    poly([[-6, -24], [4, -44], [14, -22]], '#6fa8dc', 3); poly([[-56, 6], [-76, -10], [-72, 6], [-78, 20]], '#6fa8dc', 3);
    poly([[8, 10], [0, 24], [20, 12]], '#6fa8dc', 2.5);
    eyes(36, -10, 36, -10, 4, t, .9); smile(56, -2, 5, 2); cheek(42, 2, 3);
    x.restore();
    if (k > .82 || k < .1) for (let i = 0; i < 4; i++) circ(-50 + i * 10 + (k > .5 ? 100 : 0) - 50, 44 - i % 2 * 8, 4, '#bfe6ff', INK, 1.5);
  },
  eel(t) {   // spotted green eel wiggling out of a rock
    poly([[-80, 60], [-70, 10], [-30, -10], [10, 0], [26, 30], [30, 60]], '#a7a9ac');
    ell(-24, 22, 22, 18, '#3c3f45', null);
    x.strokeStyle = INK; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath();
    const pts = []; for (let i = 0; i <= 14; i++) { const s = i / 14; pts.push([-24 + s * 90, 20 - s * 60 + Math.sin(t * 2.5 - s * 5) * 12 * s]); }
    pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); x.strokeStyle = '#7bc96f'; x.lineWidth = 15; x.stroke();
    pts.forEach(([a, b], i) => { if (i % 3 === 1 && i < 13) circ(a, b - 2, 2.5, '#ffd23f'); });
    const [hx, hy] = pts[14]; circ(hx, hy, 16, '#7bc96f', INK, 3); eyes(hx - 5, hy - 5, hx + 7, hy - 5, 3.2, t, 1.7); smile(hx + 1, hy + 3, 5, 2);
  },
  fish(t) {   // round striped fish swimming with a flapping tail
    const b = Math.sin(t * 1.6) * 6, fl = Math.sin(t * 7) * .35; x.save(); x.translate(Math.sin(t * .8) * 8, b);
    x.save(); x.translate(-40, 0); x.rotate(fl); poly([[0, 0], [-34, -26], [-28, 0], [-34, 26]], '#3a86ff', 3.5); x.restore();
    ell(0, 0, 48, 36, '#ffd23f', INK, 3.5);
    x.save(); x.beginPath(); x.ellipse(0, 0, 46, 34, 0, 0, 7); x.clip(); [-18, 4].forEach(a => { x.fillStyle = '#3a86ff'; x.fillRect(a, -40, 11, 80); }); x.restore();
    ell(0, 0, 48, 36, null, INK, 3.5);
    poly([[-6, -34], [10, -50], [22, -32]], '#3a86ff', 3); poly([[0, 14], [14, 28], [18, 12]], '#ff9f1c', 2.5);
    eyes(26, -8, 26, -8, 5, t, 1.3); smile(34, 6, 6); cheek(26, 10, 3.5);
    x.restore(); bubbles(t, 60, -10, 3, .7);
  },
  gull(t) {   // seagull on a wooden post, head tilt + wing stretch
    const tilt = Math.sin(t * 1.3) * .15, wing = Math.max(0, Math.sin(t * .9)) ** 4;
    box(-14, 20, 28, 70, 6, '#b5793c', 3); line([[-14, 40], [14, 40]], 2, 'rgba(58,36,20,.5)');
    [-8, 8].forEach(a => line([[a, 8], [a, 22]], 3, '#ff9f1c'));
    x.save(); x.translate(-10, -14); x.rotate(-.4 - wing * .9); ell(-22, 0, 30, 12, '#cfd8e3', INK, 3); ell(-44, 0, 10, 8, '#3a3f4b', null); x.restore();
    ell(0, -10, 32, 22, '#ffffff', INK, 3.5); poly([[-28, -14], [-50, -2], [-28, 0]], '#cfd8e3', 3);
    x.save(); x.translate(20, -34); x.rotate(tilt); circ(0, 0, 18, '#ffffff', INK, 3.5);
    poly([[14, -2], [36, 2], [14, 8]], '#ffb703', 2.5); circ(28, 3, 2, '#ff5d5d'); eyes(2, -5, 2, -5, 3.5, t, .4); cheek(6, 6, 3); smile(9, 4, 4, 2); x.restore();
    x.save(); x.translate(10, -12); x.rotate(.3 + wing * .4); ell(-16, 0, 24, 11, '#cfd8e3', INK, 3); x.restore();
  },
  hermitcrab(t) {   // hermit crab carrying a spiral shell, peeking out
    const dx = Math.sin(t * 1.2) * 12, peek = (Math.sin(t * 1.4) + 1) / 2; x.save(); x.translate(dx, 6);
    ell(0, 50, 54, 6, 'rgba(0,0,0,.12)', null);
    for (let i = 0; i < 3; i++) line([[24, 30 + i * 4], [44 + i * 6, 46 + Math.sin(t * 9 + i) * 3]], 4);
    x.save(); x.translate(26 + peek * 8, 6); line([[0, 0], [8, -28]], 3); line([[10, 0], [22, -26]], 3); circ(8, -30, 6, '#fff', INK, 2.5); circ(22, -28, 6, '#fff', INK, 2.5); circ(9, -30, 3, INK); circ(23, -28, 3, INK);
    ell(16, 10, 18, 14, '#ff8fab', INK, 3); ell(34, 4, 12, 9, '#ff8fab', INK, 2.5); smile(16, 12, 5, 2); x.restore();
    ell(-10, 4, 46, 40, '#f4d6a0', INK, 3.5);
    x.strokeStyle = '#c98a4f'; x.lineWidth = 4; x.beginPath(); for (let a = 0; a < 13; a += .2) { const r = 36 - a * 2.6; x.lineTo(-10 + Math.cos(a) * r, 4 + Math.sin(a) * r * .86); } x.stroke();
    circ(-24, -18, 5, '#fff8ec', null); x.restore();
  },
  island(t) {   // tiny island with a palm tree swaying and a little sun
    circ(52, -56, 16, '#ffd23f', INK, 2.5); smile(52, -54, 6, 2); eyes(46, -60, 58, -60, 2, t, 2.2);
    ell(0, 54, 86, 14, '#7cc6ee', null); waveLine(54, 3, t, '#ffffff', 3, 80);
    x.fillStyle = '#f6d78b'; st(3.5); x.beginPath(); x.moveTo(-70, 54); x.quadraticCurveTo(-30, 14, 10, 18); x.quadraticCurveTo(54, 22, 70, 54); x.closePath(); x.fill(); x.stroke();
    const sw = Math.sin(t * 1.4) * .1;
    x.save(); x.translate(-4, 22); x.rotate(sw);
    x.strokeStyle = INK; x.lineWidth = 12; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-10, -40, 8, -76); x.stroke(); x.strokeStyle = '#a0673f'; x.lineWidth = 7; x.stroke();
    [[-1, -.2], [-.6, .4], [.3, .6], [1, -.1], [.1, -.9]].forEach(([d, e], i) => { x.save(); x.translate(8, -76); x.rotate(Math.atan2(e, d) + Math.sin(t * 2 + i) * .08);
      x.fillStyle = '#4caf50'; st(3); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(22, -14, 46, 2); x.quadraticCurveTo(22, 2, 0, 0); x.fill(); x.stroke(); x.restore(); });
    circ(4, -70, 6, '#8d5524', INK, 2); circ(14, -72, 6, '#8d5524', INK, 2); x.restore();
    face(16, 38, .6, t, 1.0);
  },
  jellyfish(t) {   // pink jellyfish pulsing and drifting up
    const p = (Math.sin(t * 2.2) + 1) / 2, b = Math.sin(t * 1.1) * 10; x.save(); x.translate(0, b - 10);
    for (let i = 0; i < 5; i++) { const a = -28 + i * 14; x.strokeStyle = ['#ff8fab', '#c8b6ff'][i % 2]; x.lineWidth = 4; x.beginPath(); x.moveTo(a, 8);
      for (let k = 1; k <= 8; k++) x.lineTo(a + Math.sin(t * 3 + k * .8 + i) * 6, 8 + k * 8 + p * 4); x.stroke(); }
    const w = 46 + p * 6, h = 38 - p * 5;
    x.fillStyle = '#ffb3c8'; st(3.5); x.beginPath(); x.moveTo(-w, 8); x.quadraticCurveTo(-w, -h * 1.5, 0, -h * 1.5); x.quadraticCurveTo(w, -h * 1.5, w, 8);
    for (let k = 0; k <= 6; k++) x.quadraticCurveTo(w - (k + .5) * w / 3, 16, w - (k + 1) * w / 3, 8); x.closePath(); x.fill(); x.stroke();
    [[-20, -26], [16, -36], [26, -14]].forEach(([a, c]) => circ(a, c, 4, 'rgba(255,255,255,.7)'));
    face(0, -12, .9, t, .7); x.restore();
  },
  kelp(t) {   // three kelp ribbons swaying, the middle one with a face
    poly([[-70, 70], [-60, 50], [60, 50], [70, 70]], '#c9b089', 2.5);
    [[-34, '#5e9e4a', 0, .9], [32, '#7cb342', 1.4, .85], [0, '#4caf50', .7, 1]].forEach(([a, col, ph, h], j) => {
      x.fillStyle = col; st(3); x.beginPath(); const L = 120 * h;
      const pt = s => [a + Math.sin(t * 1.6 + ph - s * 3) * 14 * s, 54 - s * L];
      for (let i = 0; i <= 12; i++) { const [p, q] = pt(i / 12); x.lineTo(p - 10 * (1 - i / 14), q); }
      for (let i = 12; i >= 0; i--) { const [p, q] = pt(i / 12); x.lineTo(p + 10 * (1 - i / 14), q); }
      x.closePath(); x.fill(); x.stroke();
      if (j === 2) { const [p, q] = pt(.55); eyes(p - 6, q - 4, p + 6, q - 4, 3, t, 2.6); smile(p, q + 3, 4, 2); }
    });
    bubbles(t, 54, 20, 3, .5);
  },
  lighthouse(t) {   // red-white lighthouse on a rock with a turning light beam
    const a = t * 1.2, k = Math.cos(a);
    x.save(); x.globalAlpha *= .35 + .25 * Math.abs(k); x.fillStyle = '#fff3a0'; x.beginPath(); x.moveTo(0, -60); x.lineTo(k * 95, -84); x.lineTo(k * 95, -40); x.closePath(); x.fill(); x.restore();
    poly([[-56, 76], [-40, 48], [40, 48], [56, 76]], '#a7a9ac');
    x.fillStyle = '#ffffff'; st(3.5); x.beginPath(); x.moveTo(-26, 50); x.lineTo(-16, -44); x.lineTo(16, -44); x.lineTo(26, 50); x.closePath(); x.fill();
    x.save(); x.clip(); x.fillStyle = '#e63946'; [30, -10].forEach(y => x.fillRect(-30, y, 60, 18)); x.restore();
    x.beginPath(); x.moveTo(-26, 50); x.lineTo(-16, -44); x.lineTo(16, -44); x.lineTo(26, 50); x.closePath(); x.stroke();
    box(-22, -50, 44, 8, 3, '#3a3f4b', 2.5); box(-13, -72, 26, 22, 4, '#fff3a0', 2.5); poly([[-18, -72], [0, -90], [18, -72]], '#e63946', 2.5);
    box(-6, 32, 12, 18, 6, '#a0673f', 2); face(0, 12, .7, t, 1.5);
  },
  manta(t) {   // manta ray gliding with slow wing flaps
    const f = Math.sin(t * 1.8) * 16, b = Math.sin(t * .9) * 8; x.save(); x.translate(0, b);
    x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 20); x.quadraticCurveTo(-10 + Math.sin(t * 2) * 6, 56, 6, 80); x.stroke();
    x.fillStyle = '#5c7cfa'; st(3.5); x.beginPath(); x.moveTo(0, -30); x.quadraticCurveTo(-40, -26, -84, -4 - f); x.quadraticCurveTo(-40, 10, 0, 26);
    x.quadraticCurveTo(40, 10, 84, -4 - f); x.quadraticCurveTo(40, -26, 0, -30); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#dbe4ff'; x.beginPath(); x.ellipse(0, 4, 20, 14, 0, 0, 7); x.fill();
    [-14, 14].forEach(a => { x.save(); x.translate(a, -30); x.rotate(a > 0 ? .3 : -.3); ell(0, -6, 5, 10, '#5c7cfa', INK, 2.5); x.restore(); });
    eyes(-12, -14, 12, -14, 4, t, .3); smile(0, -4, 6); cheek(-22, -4); cheek(22, -4); x.restore();
  },
  narwhal(t) {   // narwhal with a spiral tusk bobbing in the waves
    const b = Math.sin(t * 1.5) * 6, r = Math.sin(t * 1.5 + .7) * .06; x.save(); x.translate(0, b); x.rotate(r);
    poly([[18, -24], [74, -70], [26, -14]], '#fff8ec', 3); for (let i = 1; i < 5; i++) line([[18 + i * 11, -24 - i * 9], [24 + i * 11, -18 - i * 9]], 2);
    x.fillStyle = '#90a4c4'; st(3.5); x.beginPath(); x.moveTo(-60, 4); x.quadraticCurveTo(-50, -34, 4, -32); x.quadraticCurveTo(46, -30, 48, 4); x.quadraticCurveTo(44, 34, -10, 32); x.quadraticCurveTo(-46, 30, -60, 4); x.closePath(); x.fill(); x.stroke();
    poly([[-60, 4], [-82, -16], [-78, 4], [-84, 22]], '#90a4c4', 3);
    [[-30, -16], [-12, -22], [-36, 4]].forEach(([a, c]) => circ(a, c, 3.5, '#6f86a8'));
    x.fillStyle = '#e3ecf7'; x.beginPath(); x.ellipse(4, 16, 32, 12, 0, 0, 7); x.fill();
    eyes(12, -8, 30, -8, 4, t, 2.0); smile(22, 2, 6); cheek(8, 6); cheek(38, 4); x.restore();
    waveLine(44, 5, t, '#3a9fd8', 4, 85);
  },
  octopus(t) {   // coral-orange octopus with spots, eight curly arms, swimming with a pulse
    const p = Math.sin(t * 2), b = p * 6; x.save(); x.translate(0, b - 6);
    for (let i = 0; i < 8; i++) { const a0 = -42 + i * 12, side = a0 < 0 ? -1 : 1, cur = 1 + .4 * Math.sin(t * 2.4 + i);
      x.strokeStyle = INK; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(a0 * .7, 18);
      x.bezierCurveTo(a0 * 1.2, 40 - p * 4, a0 * 1.6 + side * 6, 58, a0 * 1.5 + side * 12 * cur, 50 + 4 * cur); x.stroke();
      x.strokeStyle = '#ff8c5a'; x.lineWidth = 7; x.stroke(); circ(a0 * 1.5 + side * 12 * cur, 50 + 4 * cur, 3, '#ffd0b5'); }
    x.fillStyle = '#ff8c5a'; st(3.5); x.beginPath(); x.moveTo(-40, 20); x.bezierCurveTo(-52, -40, -24, -70, 0, -70); x.bezierCurveTo(24, -70, 52, -40, 40, 20); x.quadraticCurveTo(0, 30, -40, 20); x.fill(); x.stroke();
    [[-20, -44, 6], [14, -52, 5], [26, -30, 4], [-6, -60, 3.5]].forEach(([a, c, r]) => circ(a, c, r, '#ffb48a'));
    eyes(-14, -12, 14, -12, 6, t, 1.8); smile(0, 2, 7); cheek(-26, 2); cheek(26, 2); x.restore();
    bubbles(t, -60, 0, 2, .5);
  },
  pufferfish(t) {   // pufferfish slowly puffing up and down, spikes popping out
    const p = (Math.sin(t * 1.4) + 1) / 2, r = 34 + p * 16;
    x.save(); x.translate(-r - 4, 0); x.rotate(Math.sin(t * 6) * .3); poly([[0, 0], [-20, -14], [-20, 14]], '#ffc94a', 3); x.restore();
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; if (Math.cos(a) < -.85) continue;
      poly([[Math.cos(a - .1) * r * .96, Math.sin(a - .1) * r * .96], [Math.cos(a) * (r + 6 + p * 8), Math.sin(a) * (r + 6 + p * 8)], [Math.cos(a + .1) * r * .96, Math.sin(a + .1) * r * .96]], '#fff3b0', 2); }
    circ(0, 0, r, '#ffc94a', INK, 3.5); x.save(); x.beginPath(); x.arc(0, 0, r - 2, 0, 7); x.clip(); ell(0, r * .55, r, r * .5, '#fff3b0', null); x.restore();
    circ(0, 0, r, null, INK, 3.5);
    eyes(-10, -8, 14, -8, 4 + p * 2, t, .6); x.beginPath(); x.ellipse(2, 8 + p * 2, 4 + p * 3, 3 + p * 3, 0, 0, 7); st(2.5); x.stroke(); cheek(-20, 6); cheek(24, 6);
  },
  conch(t) {   // queen conch shell with a pink lip, wobbling, sparkle
    const wb = Math.sin(t * 1.6) * .08; x.save(); x.translate(0, 8); x.rotate(wb);
    x.fillStyle = '#f7d9b9'; st(3.5); x.beginPath(); x.moveTo(-58, -6); x.quadraticCurveTo(-46, -46, 2, -54); x.lineTo(62, -42); x.lineTo(30, -24); x.quadraticCurveTo(56, 12, 20, 42); x.quadraticCurveTo(-30, 52, -58, -6); x.closePath(); x.fill(); x.stroke();
    for (let i = 0; i < 4; i++) poly([[-40 + i * 20, -36 - i * 4], [-34 + i * 20, -58 - i * 4], [-26 + i * 20, -40 - i * 4]], '#f7d9b9', 2.5);
    x.fillStyle = '#ff9fb2'; st(3); x.beginPath(); x.moveTo(-20, 10); x.quadraticCurveTo(10, -20, 30, -20); x.quadraticCurveTo(46, 10, 18, 34); x.quadraticCurveTo(-10, 38, -20, 10); x.fill(); x.stroke();
    line([[-40, 0], [-6, -30]], 2, 'rgba(160,103,63,.6)'); line([[-46, 16], [-14, 26]], 2, 'rgba(160,103,63,.6)');
    face(-26, -14, .7, t, 2.4); x.restore();
    const s = (Math.sin(t * 3) + 1) / 2; x.save(); x.translate(50, -60); x.scale(.5 + s * .5, .5 + s * .5); poly([[0, -12], [3, -3], [12, 0], [3, 3], [0, 12], [-3, 3], [-12, 0], [-3, -3]], '#ffd23f', 2); x.restore();
  },
  rowboat(t) {   // wooden rowboat with two oars rowing
    const b = Math.sin(t * 1.6) * 4, ro = Math.sin(t * 2.2); x.save(); x.translate(0, b);
    [[-1, 0], [1, Math.PI]].forEach(([d]) => { x.save(); x.translate(d * 28, 2); x.rotate(d * (.55 + ro * .25)); line([[0, 0], [d * 66, 30]], 4, '#a0673f'); ell(d * 72, 33, 12, 6, '#d9a066', INK, 2.5); x.restore(); });
    x.fillStyle = '#d9a066'; st(3.5); x.beginPath(); x.moveTo(-74, -6); x.lineTo(74, -6); x.quadraticCurveTo(62, 34, 0, 34); x.quadraticCurveTo(-62, 34, -74, -6); x.closePath(); x.fill(); x.stroke();
    line([[-66, 8], [66, 8]], 2, 'rgba(58,36,20,.5)'); box(-74, -12, 148, 10, 5, '#a0673f', 3);
    circ(26, -22, 6, '#ff5d5d', INK, 2); line([[26, -28], [26, -12]], 2);
    face(0, 18, .75, t, .8); x.restore();
    waveLine(44, 4, t, '#3a9fd8', 4, 85);
  },
  seahorse(t) {   // yellow seahorse bobbing, little fin fluttering
    const b = Math.sin(t * 1.5) * 8; x.save(); x.translate(0, b);
    x.fillStyle = '#ffd23f'; st(3.5); x.beginPath(); x.moveTo(-6, -54); x.quadraticCurveTo(26, -50, 22, -18); x.quadraticCurveTo(30, 12, 10, 34);
    x.quadraticCurveTo(-4, 50, 10, 62); x.quadraticCurveTo(26, 70, 24, 54); x.quadraticCurveTo(14, 54, 16, 46); x.quadraticCurveTo(6, 36, -10, 30); x.quadraticCurveTo(-24, 6, -14, -24); x.quadraticCurveTo(-26, -40, -6, -54); x.closePath(); x.fill(); x.stroke();
    for (let i = 0; i < 5; i++) line([[-12 + i, -14 + i * 9], [2, -12 + i * 9]], 2, 'rgba(160,103,63,.55)');
    box(-46, -48, 34, 12, 6, '#ffd23f', 3);
    for (let i = 0; i < 4; i++) poly([[-2 + i * 6, -56], [2 + i * 6, -68], [6 + i * 6, -54]], '#ff9f1c', 2);
    x.save(); x.translate(22, -4); x.rotate(Math.sin(t * 10) * .25); poly([[0, -8], [18, -2], [0, 10]], '#ffe8a3', 2.5); x.restore();
    eyes(2, -36, 2, -36, 4.5, t, .1); cheek(-6, -26); smile(-28, -38, 4, 2); x.restore();
    bubbles(t, -50, -20, 3, .55);
  },
  turtle(t) {   // green sea turtle swimming with flippers
    const f = Math.sin(t * 2) * .4, b = Math.sin(t * 1) * 5; x.save(); x.translate(0, b);
    [[-36, -24, -1, f], [36, -24, 1, -f], [-30, 30, -1, -f * .6], [30, 30, 1, f * .6]].forEach(([a, c, d, r]) => { x.save(); x.translate(a, c); x.rotate(d * (.6 + r)); ell(d * 22, 0, 26, 10, '#8bc34a', INK, 3); x.restore(); });
    circ(0, -62, 18, '#8bc34a', INK, 3); eyes(-7, -66, 7, -66, 3.5, t, 1.2); smile(0, -58, 5, 2); cheek(-12, -57, 3); cheek(12, -57, 3);
    ell(0, 2, 46, 52, '#4e8f3a', INK, 3.5);
    [[0, -18], [-20, 6], [20, 6], [0, 30]].forEach(([a, c]) => { x.fillStyle = '#7cb342'; st(2.5); x.beginPath(); for (let k = 0; k < 6; k++) { const an = k / 6 * Math.PI * 2; x.lineTo(a + Math.cos(an) * 13, c + Math.sin(an) * 13); } x.closePath(); x.fill(); x.stroke(); });
    x.restore(); bubbles(t, 56, -30, 2, .5);
  },
  urchin(t) {   // round purple sea urchin with soft wiggly spikes on a rock
    poly([[-74, 70], [-56, 42], [56, 42], [74, 70]], '#a7a9ac');
    for (let i = 0; i < 22; i++) { const a = Math.PI + i / 21 * Math.PI, w = Math.sin(t * 3 + i) * .06, L = 66 + (i % 2) * 8;
      line([[Math.cos(a) * 34, 12 + Math.sin(a) * 34], [Math.cos(a + w) * L, 12 + Math.sin(a + w) * L]], 5, INK); line([[Math.cos(a) * 34, 12 + Math.sin(a) * 34], [Math.cos(a + w) * (L - 2), 12 + Math.sin(a + w) * (L - 2)]], 2.5, '#b388eb');
      circ(Math.cos(a + w) * L, 12 + Math.sin(a + w) * L, 3, '#e0c3ff'); }
    x.fillStyle = '#9b5de5'; st(3.5); x.beginPath(); x.arc(0, 30, 44, Math.PI, 0); x.quadraticCurveTo(0, 54, -44, 30); x.closePath(); x.fill(); x.stroke();
    face(0, 18, .9, t, 2.1);
  },
  volleyball(t) {   // beach volleyball bouncing on the sand
    const k = Math.abs(Math.sin(t * 2.6)), y = -k * 40 + 14; ell(0, 62, 40 - k * 14, 6, 'rgba(0,0,0,.15)', null);
    x.save(); x.translate(0, y); x.rotate(Math.sin(t * 1.3) * .4);
    circ(0, 0, 44, '#ffffff', INK, 3.5);
    x.save(); x.beginPath(); x.arc(0, 0, 43, 0, 7); x.clip();
    x.fillStyle = '#ffd23f'; x.beginPath(); x.moveTo(-44, -10); x.quadraticCurveTo(0, -36, 44, -10); x.lineTo(44, -50); x.lineTo(-44, -50); x.fill();
    x.fillStyle = '#3a86ff'; x.beginPath(); x.moveTo(-10, 44); x.quadraticCurveTo(-36, 0, -10, -44); x.lineTo(-50, -44); x.lineTo(-50, 44); x.fill();
    st(2.5); x.beginPath(); x.moveTo(-44, -10); x.quadraticCurveTo(0, -36, 44, -10); x.moveTo(-10, 44); x.quadraticCurveTo(-36, 0, -10, -44); x.moveTo(44, 10); x.quadraticCurveTo(10, 10, 6, 44); x.stroke(); x.restore();
    circ(0, 0, 44, null, INK, 3.5); face(10, 8, .85, t, .5); x.restore();
  },
  whale(t) {   // big blue whale with a water spout
    const b = Math.sin(t * 1.2) * 5, sp = (Math.sin(t * 1.6) + 1) / 2; x.save(); x.translate(0, b + 6);
    for (let i = -2; i <= 2; i++) { const h = 20 + sp * 30; line([[0, -36], [i * 8 * (1 + sp), -36 - h + Math.abs(i) * 6]], 3, '#7cc6ee'); circ(i * 8 * (1 + sp), -36 - h + Math.abs(i) * 6, 4, '#bfe6ff', INK, 1.5); }
    poly([[-60, 0], [-86, -26], [-80, 0], [-88, 20]], '#4c7bd9', 3);
    x.fillStyle = '#4c7bd9'; st(3.5); x.beginPath(); x.moveTo(-66, 4); x.quadraticCurveTo(-40, -40, 20, -38); x.quadraticCurveTo(70, -34, 72, 10); x.quadraticCurveTo(66, 40, 0, 40); x.quadraticCurveTo(-50, 38, -66, 4); x.fill(); x.stroke();
    x.save(); x.beginPath(); x.moveTo(-50, 20); x.quadraticCurveTo(0, 50, 70, 16); x.lineTo(70, 46); x.lineTo(-50, 46); x.clip(); ell(10, 30, 66, 22, '#cfe0ff', null); for (let i = 0; i < 6; i++) line([[-24 + i * 14, 24], [-24 + i * 14, 40]], 2, 'rgba(76,123,217,.6)'); x.restore();
    eyes(26, -6, 46, -6, 4.5, t, 1.4); smile(40, 8, 7); cheek(20, 8); cheek(58, 6); x.restore();
    waveLine(52, 4, t, '#3a9fd8', 4, 85);
  },
  xmarks(t) {   // treasure map with a dotted path and a red X that pulses
    const wv = Math.sin(t * 1.2) * .04; x.save(); x.rotate(wv);
    x.fillStyle = '#f5e1b0'; st(3.5); x.beginPath(); x.moveTo(-74, -50); x.quadraticCurveTo(-36, -60, 0, -50); x.quadraticCurveTo(36, -40, 74, -50); x.lineTo(74, 52); x.quadraticCurveTo(36, 42, 0, 52); x.quadraticCurveTo(-36, 62, -74, 52); x.closePath(); x.fill(); x.stroke();
    ell(-36, -18, 18, 12, '#9be7c4', INK, 2); line([[-36, -30], [-38, -42]], 2, '#a0673f');
    x.strokeStyle = '#a0673f'; x.lineWidth = 3; x.setLineDash([6, 7]); x.lineDashOffset = -t * 12; x.beginPath(); x.moveTo(-52, 34); x.quadraticCurveTo(-10, 40, -6, 8); x.quadraticCurveTo(0, -24, 40, -10); x.stroke(); x.setLineDash([]);
    const p = 1 + Math.sin(t * 4) * .12; x.save(); x.translate(44, -8); x.scale(p, p); line([[-12, -12], [12, 12]], 7, INK); line([[12, -12], [-12, 12]], 7, INK); line([[-12, -12], [12, 12]], 4, '#e63946'); line([[12, -12], [-12, 12]], 4, '#e63946'); x.restore();
    face(-34, 26, .6, t, .9); x.restore();
  },
  yacht(t) {   // white yacht with two sails and a fluttering flag
    const b = Math.sin(t * 1.4) * 5, r = Math.sin(t * 1.4 + 1) * .05; x.save(); x.translate(0, b); x.rotate(r);
    line([[-4, 20], [-4, -76]], 4, '#a0673f');
    poly([[0, -72], [0, 12], [54, 12]], '#fff8ec'); poly([[-8, -60], [-8, 12], [-50, 12]], '#bde0fe');
    x.fillStyle = '#ff5d8f'; x.beginPath(); x.moveTo(-4, -76); for (let i = 0; i <= 4; i++) x.lineTo(-4 + i * 6, -76 + Math.sin(t * 8 + i) * 2.5); for (let i = 4; i >= 0; i--) x.lineTo(-4 + i * 6, -64 + Math.sin(t * 8 + i) * 2.5); x.closePath(); x.fill(); st(2); x.stroke();
    x.fillStyle = '#ffffff'; st(3.5); x.beginPath(); x.moveTo(-74, 16); x.lineTo(74, 16); x.lineTo(56, 44); x.lineTo(-62, 44); x.closePath(); x.fill(); x.stroke();
    line([[-66, 30], [64, 30]], 4, '#3a86ff'); [-36, 36].forEach(a => circ(a, 22, 4, '#bde0fe', INK, 1.5));
    face(0, 34, .7, t, 2.8); x.restore();
    waveLine(52, 4, t, '#3a9fd8', 4, 85);
  },
  zebrafish(t) {   // two little striped zebrafish swimming together
    [[-6, -22, 1, 0], [18, 28, .8, 1.3]].forEach(([a, c, s, ph]) => {
      const dx = Math.sin(t * 1.2 + ph) * 14, fl = Math.sin(t * 8 + ph) * .3;
      x.save(); x.translate(a + dx, c + Math.sin(t * 2 + ph) * 4); x.scale(s, s);
      x.save(); x.translate(-50, 0); x.rotate(fl); poly([[0, 0], [-24, -16], [-24, 16]], '#9ec5ff', 3); x.restore();
      ell(0, 0, 54, 20, '#fff3b0', INK, 3.5);
      x.save(); x.beginPath(); x.ellipse(0, 0, 52, 18, 0, 0, 7); x.clip(); [-12, 4].forEach(y => { x.fillStyle = '#3a6fd8'; x.fillRect(-60, y - 2, 120, 8); }); x.restore();
      ell(0, 0, 54, 20, null, INK, 3.5);
      eyes(34, -4, 34, -4, 4, t, ph); smile(42, 6, 4, 2); x.restore(); });
    bubbles(t, 66, -30, 2, .6);
  },
};

// word, colour, picture, sound effect (optional)
const L = [
  ['Anchor', '#56657a', 'anchor', 'clank'], ['Boat', '#e63946', 'boat', 'toot'], ['Crab', '#f3722c', 'crab', 'tick'], ['Dolphin', '#3a86ff', 'dolphin', 'splash'],
  ['Eel', '#43a047', 'eel'], ['Fish', '#2a6fdb', 'fish', 'blub'], ['Gull', '#5c6b7a', 'gull', 'gull'], ['Hermit crab', '#d6336c', 'hermitcrab'],
  ['Island', '#2e9e4f', 'island'], ['Jellyfish', '#e64980', 'jellyfish', 'twinkle'], ['Kelp', '#2b8a3e', 'kelp', 'blub'], ['Lighthouse', '#e03131', 'lighthouse', 'twinkle'],
  ['Manta ray', '#4c6ef5', 'manta', 'swish'], ['Narwhal', '#5f7fa8', 'narwhal', 'splash'], ['Octopus', '#f76707', 'octopus', 'blub'], ['Pufferfish', '#e0a800', 'pufferfish', 'pop'],
  ['Queen conch', '#d6336c', 'conch', 'twinkle'], ['Rowboat', '#a0673f', 'rowboat', 'splash'], ['Seahorse', '#e0a800', 'seahorse'], ['Turtle', '#2f9e44', 'turtle'],
  ['Urchin', '#7b2cbf', 'urchin', 'pop'], ['Volleyball', '#1c7ed6', 'volleyball', 'boing'], ['Whale', '#3b5bdb', 'whale', 'splash'], ['X marks the spot', '#e03131', 'xmarks', 'tada'],
  ['Yacht', '#1971c2', 'yacht', 'swish'], ['Zebrafish', '#3a6fd8', 'zebrafish', 'blub'],
];

// ---------- learning UI (sea colours) ----------
function abcStrip(curIdx, k = 1) {
  if (process.env.THUMBBG || k <= 0) return;
  const w = 880, x0 = W / 2 - w / 2, step = w / 26;
  x.save(); x.globalAlpha *= k; x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 3; rr(x0 - 10, 18, w + 20, 46, 22); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { const cx = x0 + step * (i + .5), on = i === curIdx, done = i < curIdx;
    if (on) circ(cx, 41, 18, '#b2f2ff', INK, 2.5);
    x.font = C.FONT(on ? 28 : 21); x.fillStyle = on ? '#0b7285' : done ? INK : 'rgba(29,53,87,.4)'; x.fillText(ABC[i], cx, 43); }
  x.restore();
}
function letterTile(Lt, cx, cy, s, col, k, t) {   // sea-glass tile with a wave band and a tiny shell
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy + Math.sin(t * 1.5) * 3); const sc = s * (.6 + .4 * ease(k)); x.scale(sc, sc); x.rotate(.03);
  x.fillStyle = 'rgba(0,0,0,.15)'; x.beginPath(); x.ellipse(0, 112, 104, 12, 0, 0, 7); x.fill();
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 5; rr(-100, -100, 200, 200, 40); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.94)'; rr(-82, -82, 164, 164, 30); x.fill();
  x.save(); rr(-82, -82, 164, 164, 30); x.clip();
  x.fillStyle = 'rgba(102,217,232,.45)'; x.beginPath(); x.moveTo(-90, 90); for (let a = -90; a <= 90; a += 6) x.lineTo(a, 52 + Math.sin(a * .07 + t * 2.2) * 7); x.lineTo(90, 90); x.closePath(); x.fill();
  x.restore();
  x.save(); x.translate(72, -72); x.rotate(.5); x.fillStyle = '#ffd8a8'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 14); x.lineTo(-16, -8); x.quadraticCurveTo(0, -20, 16, -8); x.closePath(); x.fill(); x.stroke();
  [-8, 0, 8].forEach(a => { x.beginPath(); x.moveTo(0, 12); x.lineTo(a, -12); x.lineWidth = 1.5; x.stroke(); }); x.restore();
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT(104); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK;
  x.strokeText(Lt + Lt.toLowerCase(), 0, 4); x.fillText(Lt + Lt.toLowerCase(), 0, 4);
  x.restore();
}
function porthole(name, cx, cy, k, t) {   // round brass porthole with a view of the picture
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = (.6 + .4 * ease(k)) * .88; x.scale(sc, sc);
  circ(0, 0, 100, '#e0b04a', INK, 4); circ(0, 0, 100, null, '#f6d67a', 3);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 8; circ(Math.cos(a) * 91, Math.sin(a) * 91, 4.5, '#b9862a', INK, 1.5); }
  x.save(); x.beginPath(); x.arc(0, 0, 82, 0, 7); x.clip();
  const g = x.createLinearGradient(0, -82, 0, 82); g.addColorStop(0, '#e8f9ff'); g.addColorStop(1, '#c5f0fa'); x.fillStyle = g; x.fillRect(-90, -90, 180, 180);
  x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.moveTo(-60, -82); x.lineTo(-20, -82); x.lineTo(-82, -20); x.lineTo(-82, -60); x.fill();
  x.scale(.78, .78); V[name](t); x.restore();
  circ(0, 0, 82, null, INK, 4);
  x.restore();
}
function wordCard(txt, cx, cy, col, k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.font = C.FONT(txt.length > 12 ? 36 : 42); const w = x.measureText(txt).width + 56;
  x.translate(cx, cy); const sc = .7 + .3 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-w / 2, -31, w, 62, 30); x.fill(); x.stroke();
  x.textAlign = 'left'; x.textBaseline = 'middle'; const lw = x.measureText(txt[0]).width; const px = -w / 2 + 28;
  x.fillStyle = col; x.fillText(txt[0], px, 3); x.fillStyle = INK; x.fillText(txt.slice(1), px + lw, 3);
  x.restore();
}
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const say = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };

// ---------- the seaside ----------
const SEA = 292, SHORE = 384;
function seaside(t) {
  // soft morning sky
  const g = x.createLinearGradient(0, 0, 0, SEA); g.addColorStop(0, '#9fd8f5'); g.addColorStop(.7, '#d9f1fb'); g.addColorStop(1, '#fff1df'); x.fillStyle = g; x.fillRect(0, 0, W, SEA + 2);
  circ(150, 118, 64, 'rgba(255,240,180,.35)'); circ(150, 118, 42, '#ffe28a');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 3) * 1200 + t * (5 + i * 2)) % 1200) - 120, cy = 92 + hash(i + 11) * 110;
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); [[0, 0, 20], [24, -10, 26], [50, 0, 20], [74, 4, 14]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
  // gulls far away
  x.strokeStyle = 'rgba(58,36,20,.55)'; x.lineWidth = 2;
  for (let i = 0; i < 3; i++) { const bx = ((t * 22 + i * 120) % 1150) - 100, by = 150 + i * 16 + Math.sin(t * 1.5 + i) * 6, f = Math.sin(t * 5 + i) * 4;
    x.beginPath(); x.moveTo(bx - 9, by - f); x.quadraticCurveTo(bx - 3, by - 4, bx, by); x.quadraticCurveTo(bx + 3, by - 4, bx + 9, by - f); x.stroke(); }
  // sea
  const sg = x.createLinearGradient(0, SEA, 0, SHORE + 10); sg.addColorStop(0, '#4fb6d8'); sg.addColorStop(1, '#8fe0e6'); x.fillStyle = sg; x.fillRect(0, SEA, W, SHORE - SEA + 20);
  x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(0, SEA, W, 2);
  // lighthouse on a rock far right + sailboat on the horizon
  x.save(); x.translate(918, SEA + 4);
  x.fillStyle = '#8e9aa6'; x.beginPath(); x.moveTo(-34, 4); x.quadraticCurveTo(-20, -14, 0, -12); x.quadraticCurveTo(22, -14, 34, 4); x.closePath(); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-10, -10); x.lineTo(-6, -64); x.lineTo(6, -64); x.lineTo(10, -10); x.closePath(); x.fill();
  x.fillStyle = '#e8595f'; x.fillRect(-9, -30, 18, 9); x.fillRect(-7, -52, 14, 8);
  x.fillStyle = '#fff3a0'; x.fillRect(-5, -74, 10, 10); x.fillStyle = '#e8595f'; x.beginPath(); x.moveTo(-8, -74); x.lineTo(0, -82); x.lineTo(8, -74); x.fill();
  const lb = (Math.sin(t * 1.2) + 1) / 2; x.globalAlpha = .25 + .35 * lb; x.fillStyle = '#fff6b0'; x.beginPath(); x.moveTo(-4, -70); x.lineTo(-70, -86); x.lineTo(-70, -56); x.closePath(); x.fill(); x.restore();
  const sx = ((t * 9) % 1200) - 100; x.save(); x.translate(sx, SEA + 2 + Math.sin(t * 1.4) * 1.5);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, -4); x.lineTo(0, -30); x.lineTo(16, -4); x.closePath(); x.fill(); x.fillStyle = '#ff8a80'; x.beginPath(); x.moveTo(-2, -4); x.lineTo(-2, -24); x.lineTo(-12, -4); x.closePath(); x.fill();
  x.fillStyle = '#5a6b8c'; x.beginPath(); x.moveTo(-16, -3); x.lineTo(20, -3); x.lineTo(14, 3); x.lineTo(-10, 3); x.closePath(); x.fill(); x.restore();
  // rolling foam lines on the water
  for (let r = 0; r < 4; r++) { const y = SEA + 18 + r * 20, a = .35 + r * .12;
    x.strokeStyle = `rgba(255,255,255,${a})`; x.lineWidth = 2 + r * .6; x.lineCap = 'round';
    for (let s = 0; s < 6; s++) { const ox = ((hash(r * 7 + s) * W + t * (8 + r * 4) * (r % 2 ? -1 : 1)) % (W + 120) + W + 120) % (W + 120) - 60;
      x.beginPath(); for (let k = 0; k <= 10; k++) x.lineTo(ox + k * 7, y + Math.sin(k * .7 + t * 2 + s) * 2); x.stroke(); } }
  // sand + the wave washing up and drawing back
  const wash = Math.sin(t * .9) * 8;
  const sand = x.createLinearGradient(0, SHORE, 0, H); sand.addColorStop(0, '#f6dfae'); sand.addColorStop(1, '#ecc98a');
  x.fillStyle = '#e6c58c'; x.beginPath(); x.moveTo(0, SHORE + 6); for (let a = 0; a <= W; a += 10) x.lineTo(a, SHORE + 6 + Math.sin(a * .012 + 1) * 5); x.lineTo(W, H); x.lineTo(0, H); x.fill();   // wet sand
  x.fillStyle = 'rgba(143,224,230,.85)'; x.beginPath(); x.moveTo(0, SHORE - 4); for (let a = 0; a <= W; a += 8) x.lineTo(a, SHORE + 2 + wash + Math.sin(a * .02 + t * 1.5) * 4); x.lineTo(W, SHORE - 4); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 4; x.beginPath(); for (let a = 0; a <= W; a += 8) x.lineTo(a, SHORE + 2 + wash + Math.sin(a * .02 + t * 1.5) * 4); x.stroke();
  x.fillStyle = sand; x.beginPath(); x.moveTo(0, SHORE + 22); for (let a = 0; a <= W; a += 10) x.lineTo(a, SHORE + 20 + Math.sin(a * .008 + 2) * 6); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  // little shells and pebbles in the sand
  for (let i = 0; i < 16; i++) { const px = hash(i * 3 + 1) * W, py = SHORE + 34 + hash(i * 5 + 2) * 24;
    if (i % 3 === 0) { x.fillStyle = '#ffd8c2'; x.beginPath(); x.moveTo(px, py + 4); x.lineTo(px - 6, py - 3); x.quadraticCurveTo(px, py - 8, px + 6, py - 3); x.closePath(); x.fill(); }
    else ell(px, py, 3 + hash(i) * 2, 2, 'rgba(160,120,70,.35)', null); }
}
// front edge: dune grass at the corners, a starfish and a shell
function front(t) {
  x.fillStyle = '#e5bf7c'; x.fillRect(0, 512, W, 28);
  [[16, 1], [944, -1]].forEach(([px, d]) => { for (let i = 0; i < 7; i++) { const gx = px + d * i * 8, h = 34 + hash(i + px) * 26, sw = Math.sin(t * 1.6 + i) * 4;
    x.strokeStyle = i % 2 ? '#8aa856' : '#a4bf6a'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(gx, 540); x.quadraticCurveTo(gx + d * 4 + sw * .5, 540 - h * .6, gx + d * 10 + sw, 540 - h); x.stroke(); } });
  x.save(); x.translate(70, 524); x.rotate(Math.sin(t * .8) * .06); x.fillStyle = '#ff9f80'; x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 7 : 17; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.stroke();
  circ(-3, -2, 1.6, INK); circ(3, -2, 1.6, INK); x.restore();
  x.save(); x.translate(888, 526); x.fillStyle = '#fff0e0'; x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, 8); x.lineTo(-12, -6); x.quadraticCurveTo(0, -14, 12, -6); x.closePath(); x.fill(); x.stroke(); x.restore();
}
function friends(c, lift = () => 0, xs = {}) {
  ORDER.forEach((k, i) => { const [px, sc, fl] = FR[k]; const p = xs[k] !== undefined ? xs[k] : px;
    S.actor(ANI[k], p, !!(xs[k] !== undefined && xs.moving), say(c, k), sc, { flip: fl, blinkOff: i * .8, phase: i, lift: lift(k, i) }); });
}

// ---------- little sea friends washed onto the sand (two rows along the waterline) ----------
const SLOT = i => { const r = Math.floor(i / 13), cc = i % 13; return [480 - 6 * 26 + cc * 26, 470 + r * 34]; };
function shoreRow(t, n, landK = 1, away = 0) {
  if (process.env.THUMBBG) n = 26;
  for (let i = 0; i < n; i++) {
    const [cx, cy] = SLOT(i), k = i === n - 1 ? landK : 1; if (k <= 0) continue;
    const s = .16 + Math.floor(i / 13) * .02;
    // comes in from the waterline with a little bounce; at the very end a big wave carries everyone back to sea
    const e = ease(k), aw = ease(clamp(away * 1.4 - (i % 13) * .02));
    const py = lerp(SHORE + 4, cy, e) - Math.sin(e * Math.PI) * 18 - aw * (cy - SHORE + 30);
    x.save(); x.globalAlpha *= clamp(k * 3) * (1 - aw); x.translate(cx, py); x.scale(s, s); V[L[i][2]](t + i); x.restore();
    if (k < 1 && k > .05) { x.save(); x.globalAlpha *= 1 - k; for (let j = 0; j < 4; j++) circ(cx - 12 + j * 8, SHORE + 8 - Math.sin(k * Math.PI) * (6 + j % 2 * 6), 3, '#ffffff'); x.restore(); }
  }
}
function bigWave(t, k) {   // a soft foamy wave rolling over the sand and back (0..1)
  if (k <= 0 || k >= 1) return;
  const y = SHORE + Math.sin(k * Math.PI) * 120;
  x.save(); x.fillStyle = 'rgba(143,224,230,.8)'; x.beginPath(); x.moveTo(0, SHORE - 4);
  for (let a = 0; a <= W; a += 8) x.lineTo(a, y + Math.sin(a * .03 + t * 3) * 6); x.lineTo(W, SHORE - 4); x.fill();
  x.strokeStyle = '#ffffff'; x.lineWidth = 6; x.beginPath(); for (let a = 0; a <= W; a += 8) x.lineTo(a, y + Math.sin(a * .03 + t * 3) * 6); x.stroke(); x.restore();
}

// ---------- timeline ----------
const INTRO = 12, ABC_D = 26 * SEG, BY = 106;
const abcSays = [], abcSfx = [];
const EXTRA = { 4: 'Like me!' };
const WHO = i => ORDER[i % 4];
L.forEach(([word, col, obj, snd], i) => {
  const s = i * SEG, who = WHO(i);
  abcSfx.push([s + .5, `chime:${CHIME[i % 7]}`, .5]);
  if (snd) abcSfx.push([s + 1.3, snd, snd === 'tada' ? .25 : .32]);
  abcSfx.push([s + 3.3, 'swish', .18, (SLOT(i)[0] - 480) / 500]); abcSfx.push([s + 3.7, 'pop', .22, (SLOT(i)[0] - 480) / 500]);
  const txt = i === 23 ? 'X marks the spot!' : `${ABC[i]} is for ${word}!`;
  abcSays.push([who, txt, s + 1.6, s + 4.5, FR[who][0] + (who === 'elephant' ? 50 : who === 'buffalo' ? -10 : who === 'rhino' ? 50 : 0), BY, txt.length > 20 ? 24 : 28]);
});
const DY = process.env.THUMBBG ? 26 : 0;

St.episode({
  title: ['Ocean ABC', 72], sub: 'with The Big Four', accent: '#1098ad', cardBg: '#e8fbff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'oceanabc', shift: 0 },
  thumb: ['Ocean ABC', 'with The Big Four'],
  shots: [
    // 1 – the Big Four walk onto the beach; a wave washes in
    { d: INTRO, draw: (u, c) => {
        seaside(c.t);
        const k = ease(clamp((u - 1) / 4)), mv = u > 1 && u < 5;
        const xs = { elephant: lerp(-120, FR.elephant[0], k), lion: lerp(-60, FR.lion[0], k), rhino: lerp(1020, FR.rhino[0], k), buffalo: lerp(1080, FR.buffalo[0], k), moving: mv };
        friends(c, (kk, i) => u > 9 && u < 10.4 ? hop(c.t + i, 4, 6) : 0, xs);
        front(c.t);
        abcStrip(-1, clamp((u - 9.4) / .6));
      },
      says: [['lion', 'Look! The sea!', 5.4, 8.6, FR.lion[0], BY + 40, 28], ['elephant', "Let's learn the ocean ABC!", 8.9, 11.6, FR.elephant[0] + 50, BY + 40, 26]],
      big: [['A to Z!', 9.4, 11.6, 480, 250, 66, '#15aabf']],
      sfx: [[.4, 'wave', .5], [1.2, 'rustle', .25], [4.6, 'gull', .3], [5.4, 'roar', .22], [8.9, 'trumpet', .25], [9.4, 'arp', .4]] },

    // 2 – A to Z
    { d: ABC_D, draw: (u, c) => {
        const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i], who = WHO(i);
        seaside(c.t);
        const out = clamp((SEG - .35 - v) / .35);
        friends(c, (k, j) => k === who && v > 3.4 && v < 4.4 ? hop(c.t + j, 4.5, 8) : 0);
        shoreRow(c.t, i + (v > 3.2 ? 1 : 0), clamp((v - 3.2) / .7));
        front(c.t);
        abcStrip(i);
        letterTile(ABC[i], 345, 244 + DY, .62, col, clamp((v - .4) / .45) * out, c.t);
        porthole(obj, 604, 240 + DY, clamp((v - .8) / .45) * out, c.t);
        wordCard(word, 466, 368 + DY, col, clamp((v - 1.1) / .4) * out);
      },
      says: abcSays, sfx: abcSfx },

    // 3 – recap: 26 tiles light up one by one
    { d: 18, draw: (u, c) => {
        seaside(c.t); friends(c); front(c.t);
        x.fillStyle = 'rgba(232,251,255,.95)'; x.fillRect(0, 0, W, 540);
        C.bigText('The ocean from A to Z!', W / 2, 66, win(u, .3, 17.6, .4), 46, '#15aabf');
        for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9), cc = i % 9, n = r === 2 ? 8 : 9;
          const cx = W / 2 + (cc - (n - 1) / 2) * 96, cy = 164 + r * 104, t0 = 1.6 + i * .5, k = clamp((u - t0) / .3), on = u >= t0 && u < t0 + .5;
          x.save(); x.globalAlpha = .25 + .75 * k; x.translate(cx, cy); const sc = on ? 1.12 : 1; x.scale(sc, sc);
          if (on) circ(0, 0, 50, 'rgba(153,233,242,.7)');
          x.fillStyle = k > 0 ? '#ffffff' : '#dddddd'; x.strokeStyle = INK; x.lineWidth = 3; rr(-40, -44, 80, 88, 14); x.fill(); x.stroke();
          x.fillStyle = k > 0 ? L[i][1] : '#bbbbbb'; rr(-40, -44, 80, 30, 14); x.fill(); x.fillRect(-40, -26, 80, 12); rr(-40, -44, 80, 88, 14); x.stroke();
          x.font = C.FONT(26); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ABC[i], 0, -27);
          if (k > 0) { x.save(); x.beginPath(); x.rect(-38, -12, 76, 54); x.clip(); x.translate(0, 15); x.scale(.3, .3); V[L[i][2]](c.t); x.restore(); }
          x.restore(); }
        C.bigText('Well done!', W / 2, 488, win(u, 15.2, 17.8, .3), 46, '#ffd23f');
      },
      sfx: Array.from({ length: 26 }, (_, i) => [1.6 + i * .5, `chime:${CHIME[i % 7]}`, .32]).concat([[15.2, 'cheer', .4]]) },

    // 4 – goodbye: a big wave carries the little sea friends home, the friends wave and walk off before the subscribe pill
    { d: 13, draw: (u, c) => {
        seaside(c.t);
        const wk = clamp((u - 2.8) / 2.2);
        shoreRow(c.t, 26, 1, clamp((u - 3.6) / 1.0));
        bigWave(c.t, wk);
        const off = ease(clamp((u - 4.4) / 1.8)), mv = u > 4.4 && u < 6.2;
        const xs = off > 0 ? { elephant: lerp(FR.elephant[0], -170, off), lion: lerp(FR.lion[0], -130, off), rhino: lerp(FR.rhino[0], 1090, off), buffalo: lerp(FR.buffalo[0], 1130, off), moving: mv } : {};
        friends(c, (k, i) => u > 3.0 && u < 4.4 ? hop(c.t + i * .4, 4, 10) : 0, xs);
        front(c.t);
      },
      says: [['lion', 'Which sea friend do you like?', .6, 2.9, FR.lion[0] + 30, BY + 40, 24], ['rhino', 'Bye bye, sea friends!', 3.0, 5.4, FR.rhino[0] - 20, BY + 40, 26]],
      sfx: [[.6, 'roar', .22], [2.8, 'wave', .6], [3.0, 'snort', .28], [3.4, 'laugh', .3], [6.4, 'gull', .25]] },
  ],
});
