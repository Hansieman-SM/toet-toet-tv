// Calm "Dancing Fruit Friends" (90-min calm series; approved colour sensory idea 2026-11-08, 2nd use). Periodic with P seconds (seamless loop).
// A cosy pastel kitchen on a soft snowy December afternoon (winter, no Christmas items): a big window with gently falling snow, snowy hills,
// a snowy pine and a bird feeder where a little round blue bird pecks and bobs its tail; pink polka-dot curtains swaying a little; a sleepy
// kitten curled up on the windowsill (breathing, ear flick, peeks with one eye now and then); a smiling wall clock and a framed sun drawing.
// On the gingham table: a big fruit bowl (grapes, banana, orange inside) and fruit friends around it (pineapple, pear, apple, kiwi at the back;
// strawberry, three little blueberries, clementine, two cherries at the front), a smiling teapot and a teacup with soft steam curls.
// Everyone sways gently; in turn each fruit friend does a little solo (soft hops, arms up, happy eyes), and once per loop all dance together.
const C = require('../lib/common');
const { x, W, H, clamp, lerp, hash, mix } = C;
const P = 240, TAU = Math.PI * 2;
const DUR = +(process.env.DUR || P);
const T0 = +(process.env.T0 || 0);
const TB = !!process.env.THUMBBG;
const ph = (t, m = 1, o = 0) => Math.sin(TAU * m * t / P + o);
const frac = v => v - Math.floor(v);
const sstep = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const INKE = '#4a3b52';
const OUTL = 'rgba(80,60,70,.35)';
const edge = (w = 1.4) => { x.strokeStyle = OUTL; x.lineWidth = w; x.stroke(); };
function glow(cx, cy, r, col, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0));
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
// blink period must divide 240 so the loop stays seamless
function eye(cx, cy, r, t, o = 0, every = 6) {
  const blink = ((t + o * 1.37) % every) < .17;
  if (blink) { x.strokeStyle = INKE; x.lineWidth = r * .5; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r * .8, .2, Math.PI - .2); x.stroke(); return; }
  C.circ(cx, cy, r, INKE); C.circ(cx + r * .35, cy - r * .38, r * .4, '#ffffff');
}
const happyEye = (cx, cy, r) => { x.strokeStyle = INKE; x.lineWidth = Math.max(1.6, r * .5); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy + r * .4, r, Math.PI + .35, TAU - .35); x.stroke(); };
const sleepEye = (cx, cy, r) => { x.strokeStyle = INKE; x.lineWidth = Math.max(1.4, r * .45); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy - r * .3, r, .35, Math.PI - .35); x.stroke(); };
const smile = (cx, cy, r, w = 2.2, open = 0) => {
  if (open > .5) { x.fillStyle = '#b34a5c'; x.beginPath(); x.arc(cx, cy, r, .15, Math.PI - .15); x.closePath(); x.fill(); C.circ(cx, cy + r * .55, r * .35, '#ff9fb0'); return; }
  x.strokeStyle = INKE; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.stroke();
};
const cheek = (cx, cy, r) => C.circ(cx, cy, r, 'rgba(255,120,150,.4)');
function face(cx, cy, s, t, o, d) {
  const er = 3.6 * s;
  if (d > .5) { happyEye(cx - 9 * s, cy, er); happyEye(cx + 9 * s, cy, er); }
  else { eye(cx - 9 * s, cy, er, t, o, 6); eye(cx + 9 * s, cy, er, t, o + .02, 6); }
  cheek(cx - 15 * s, cy + 7 * s, 4 * s); cheek(cx + 15 * s, cy + 7 * s, 4 * s);
  smile(cx, cy + 6 * s, 5 * s, 2, d);
}
// little stick arms with round hands; up 0 = resting down, 1 = raised and waving
function arms(lx, ly, rx, ry, len, up, t, col, o) {
  const wave = Math.sin(TAU * t / 1.0 + o) * .35 * up;
  [[lx, ly, -1], [rx, ry, 1]].forEach(([sx, sy, sd]) => {
    // resting points down-outwards, raised points up-outwards
    const ang = sd > 0 ? lerp(.9, -1.0, up) + wave : lerp(Math.PI - .9, Math.PI + 1.0, up) - wave;
    const ex = sx + Math.cos(ang) * len, ey = sy + Math.sin(ang) * len;
    x.strokeStyle = col; x.lineWidth = 3.4; x.lineCap = 'round';
    x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo((sx + ex) / 2 + sd * 3, (sy + ey) / 2 - 2, ex, ey); x.stroke();
    C.circ(ex, ey, 3.6, col);
  });
}
function feet(dx, col) { [-dx, dx].forEach(f => { x.fillStyle = col; x.beginPath(); x.ellipse(f, -2, 7, 4, 0, 0, 7); x.fill(); }); }

// ---------- fruit friends (local coords, standing on y = 0) ----------
const F = {
  pineapple(t, d, o) {
    feet(12, '#c98a3c');
    // crown
    for (let i = -2; i <= 2; i++) { const sw = Math.sin(TAU * t / 4 + i) * .06 + i * .28;
      x.save(); x.translate(0, -86); x.rotate(sw); x.fillStyle = i % 2 ? '#6fbf73' : '#86d08a';
      x.beginPath(); x.moveTo(-6, 4); x.quadraticCurveTo(-4, -22 - (2 - Math.abs(i)) * 8, 0, -30 - (2 - Math.abs(i)) * 9); x.quadraticCurveTo(4, -22, 6, 4); x.closePath(); x.fill(); x.restore(); }
    x.fillStyle = '#ffd36b'; x.beginPath(); x.ellipse(0, -46, 30, 42, 0, 0, 7); x.fill(); edge();
    x.save(); x.beginPath(); x.ellipse(0, -46, 30, 42, 0, 0, 7); x.clip();
    x.strokeStyle = 'rgba(214,150,60,.6)'; x.lineWidth = 1.6;
    for (let k = -6; k <= 6; k++) { x.beginPath(); x.moveTo(k * 12 - 40, -100); x.lineTo(k * 12 + 40, 0); x.stroke(); x.beginPath(); x.moveTo(k * 12 + 40, -100); x.lineTo(k * 12 - 40, 0); x.stroke(); }
    x.restore();
    arms(-28, -44, 28, -44, 20, d, t, '#d99a45', o);
    face(0, -52, 1, t, o, d);
  },
  pear(t, d, o) {
    feet(12, '#9bb35a');
    x.fillStyle = '#d4e68e'; x.beginPath(); x.arc(0, -32, 30, 0, 7); x.fill(); x.beginPath(); x.arc(0, -66, 18, 0, 7); x.fill();
    x.beginPath(); x.moveTo(-18, -66); x.lineTo(-28, -40); x.lineTo(28, -40); x.lineTo(18, -66); x.closePath(); x.fill();
    x.beginPath(); x.arc(0, -32, 30, .2, Math.PI - .2); edge();
    x.strokeStyle = '#8a6a4a'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, -83); x.quadraticCurveTo(2, -92, 6, -96); x.stroke();
    x.fillStyle = '#7cc47f'; x.beginPath(); x.ellipse(14, -92, 10, 5, -.4 + Math.sin(TAU * t / 6) * .1, 0, 7); x.fill();
    C.circ(-12, -44, 6, 'rgba(255,255,255,.35)');
    arms(-26, -38, 26, -38, 19, d, t, '#a5bc5f', o);
    face(0, -40, 1, t, o, d);
  },
  grapes(t, d, o) {
    const cols = ['#b99be8', '#a586de', '#c7adf0'];
    const pts = [[-24, -78], [0, -82], [24, -78], [-14, -58], [12, -58], [-26, -52], [26, -52], [0, -36], [-14, -24], [14, -24], [0, -10]];
    pts.forEach(([a, b], i) => { C.circ(a, b, 13, cols[i % 3]); C.circ(a - 4, b - 4, 3.5, 'rgba(255,255,255,.45)'); });
    x.strokeStyle = '#8a6a4a'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -94); x.lineTo(2, -104); x.stroke();
    x.fillStyle = '#86cf8a'; x.beginPath(); x.ellipse(-12, -100, 13, 6, .3 + Math.sin(TAU * t / 5) * .1, 0, 7); x.fill();
    C.circ(0, -56, 18, '#c2a6ef');
    arms(-36, -60, 36, -60, 18, d, t, '#9576cf', o);
    face(0, -58, .95, t, o, d);
  },
  banana(t, d, o) {
    x.fillStyle = '#ffe680';
    x.beginPath(); x.moveTo(-4, -2); x.bezierCurveTo(-34, -30, -34, -80, -8, -104); x.lineTo(-2, -100);
    x.bezierCurveTo(-16, -76, -6, -34, 22, -10); x.quadraticCurveTo(12, 2, -4, -2); x.closePath(); x.fill(); edge();
    x.fillStyle = '#9a7a4a'; x.beginPath(); x.ellipse(-5, -103, 4, 3, .5, 0, 7); x.fill();
    x.strokeStyle = 'rgba(214,170,60,.6)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-14, -84); x.bezierCurveTo(-24, -60, -18, -32, 6, -10); x.stroke();
    arms(-26, -54, -2, -50, 17, d, t, '#d9b84a', o);
    face(-13, -58, .9, t, o, d);
  },
  orange(t, d, o) {
    feet(12, '#e08a3a');
    C.circ(0, -34, 32, '#ffb04a'); x.beginPath(); x.arc(0, -34, 32, 0, 7); edge();
    for (let i = 0; i < 14; i++) C.circ(hash(i + 7) * 44 - 22, -34 + hash(i + 17) * 44 - 22, 1.3, 'rgba(220,120,40,.45)');
    C.circ(-12, -46, 6, 'rgba(255,255,255,.35)');
    x.fillStyle = '#76c27a'; x.beginPath(); x.ellipse(9, -68, 11, 5, -.5 + Math.sin(TAU * t / 6 + 1) * .12, 0, 7); x.fill();
    C.circ(0, -66, 3, '#8a6a4a');
    arms(-30, -34, 30, -34, 19, d, t, '#e0913f', o);
    face(0, -36, 1, t, o, d);
  },
  apple(t, d, o) {
    feet(12, '#d9606a');
    x.fillStyle = '#ff8f8f'; x.beginPath(); x.moveTo(0, -60);
    x.bezierCurveTo(-20, -72, -40, -58, -36, -34); x.bezierCurveTo(-32, -8, -12, 0, 0, -6); x.bezierCurveTo(12, 0, 32, -8, 36, -34); x.bezierCurveTo(40, -58, 20, -72, 0, -60); x.fill(); edge();
    C.circ(-16, -46, 6, 'rgba(255,255,255,.4)');
    x.strokeStyle = '#8a6a4a'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, -60); x.quadraticCurveTo(-2, -72, 2, -78); x.stroke();
    x.fillStyle = '#7cc47f'; x.beginPath(); x.ellipse(13, -74, 11, 5, -.3 + Math.sin(TAU * t / 5 + 2) * .12, 0, 7); x.fill();
    arms(-34, -34, 34, -34, 19, d, t, '#e06a72', o);
    face(0, -36, 1, t, o, d);
  },
  kiwi(t, d, o) {
    feet(12, '#8a6a4a');
    x.fillStyle = '#a4825c'; x.beginPath(); x.ellipse(0, -36, 30, 36, 0, 0, 7); x.fill(); edge();
    x.fillStyle = '#9edc6a'; x.beginPath(); x.ellipse(0, -36, 25, 31, 0, 0, 7); x.fill();
    x.fillStyle = '#f4f7d8'; x.beginPath(); x.ellipse(0, -36, 15, 17, 0, 0, 7); x.fill();
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; x.fillStyle = INKE; x.beginPath(); x.ellipse(Math.cos(a) * 19.5, -36 + Math.sin(a) * 24, 1.2, 2.2, a, 0, 7); x.fill(); }
    arms(-29, -34, 29, -34, 18, d, t, '#8a6a4a', o);
    face(0, -38, .72, t, o, d);
  },
  strawberry(t, d, o) {
    feet(10, '#d9566a');
    x.fillStyle = '#ff7b8f'; x.beginPath(); x.moveTo(0, -2);
    x.bezierCurveTo(-30, -16, -36, -58, -16, -64); x.quadraticCurveTo(0, -68, 16, -64); x.bezierCurveTo(36, -58, 30, -16, 0, -2); x.fill(); edge();
    [[-12, -50], [0, -52], [12, -50], [-18, -38], [18, -38], [-12, -26], [12, -26], [0, -16], [-5, -42], [5, -30]].forEach(([a, b]) => { if (Math.abs(a) < 14 && b > -46 && b < -24) return; x.fillStyle = '#fff1a6'; x.beginPath(); x.ellipse(a, b, 1.5, 2.3, 0, 0, 7); x.fill(); });
    for (let i = 0; i < 5; i++) { x.save(); x.translate(0, -64); x.rotate((i - 2) * .5 + Math.sin(TAU * t / 4 + i) * .05); x.fillStyle = '#6fbf73'; x.beginPath(); x.ellipse(0, -8, 5, 11, 0, 0, 7); x.fill(); x.restore(); }
    arms(-27, -36, 27, -36, 17, d, t, '#e0607a', o);
    face(0, -38, .95, t, o, d);
  },
  blueberries(t, d, o) {
    [[-22, 0], [22, .9], [0, 1.8]].forEach(([bx, off], i) => {
      const hop = d > 0 ? Math.abs(Math.sin(TAU * t / 1.0 + off)) * 10 * d : Math.abs(Math.sin(TAU * t / 4 + off)) * 2;
      const by = (i === 2 ? -26 : 0) - hop;
      x.save(); x.translate(bx, by);
      C.circ(0, -17, 17, '#7f9be6'); x.beginPath(); x.arc(0, -17, 17, 0, 7); edge(1.2);
      C.circ(-6, -24, 4, 'rgba(255,255,255,.4)');
      x.fillStyle = '#56679e'; x.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU - Math.PI / 2; x.lineTo(Math.cos(a) * 4, -33 + Math.sin(a) * 2.5); } x.closePath(); x.fill();
      const er = 2.6;
      if (d > .5) { happyEye(-5, -18, er); happyEye(5, -18, er); } else { eye(-5, -18, er, t, o + i, 6); eye(5, -18, er, t, o + i + .02, 6); }
      cheek(-10, -12, 2.6); cheek(10, -12, 2.6); smile(0, -13, 3, 1.5, d);
      x.restore();
    });
  },
  clementine(t, d, o) {
    feet(11, '#e07a30');
    x.fillStyle = '#ffa24a'; x.beginPath(); x.ellipse(0, -28, 30, 26, 0, 0, 7); x.fill(); edge();
    for (let i = 0; i < 10; i++) C.circ(hash(i + 70) * 40 - 20, -28 + hash(i + 80) * 32 - 16, 1.2, 'rgba(220,110,30,.45)');
    C.circ(-12, -38, 5, 'rgba(255,255,255,.35)');
    [[-.7, -8], [.6, 8]].forEach(([r, dx], j) => { x.fillStyle = j ? '#86d08a' : '#6fbf73'; x.beginPath(); x.ellipse(dx, -58, 10, 4.5, r + Math.sin(TAU * t / 6 + j) * .12, 0, 7); x.fill(); });
    arms(-29, -28, 29, -28, 18, d, t, '#e08a3a', o);
    face(0, -30, .95, t, o, d);
  },
  cherries(t, d, o) {
    const sw = Math.sin(TAU * t / 4) * .05;
    x.strokeStyle = '#6a9a4a'; x.lineWidth = 2.6; x.lineCap = 'round';
    x.beginPath(); x.moveTo(-17, -30); x.quadraticCurveTo(-10, -64, 2, -78); x.moveTo(17, -30); x.quadraticCurveTo(14, -60, 2, -78); x.stroke();
    x.save(); x.translate(2, -78); x.rotate(sw); x.fillStyle = '#7cc47f'; x.beginPath(); x.ellipse(12, -4, 13, 6, -.3, 0, 7); x.fill(); x.restore();
    [[-17, 0], [17, 1]].forEach(([cx, j]) => {
      const hop = d > 0 ? Math.abs(Math.sin(TAU * t / 1.0 + j * 1.5)) * 6 * d : 0;
      C.circ(cx, -16 - hop, 16, '#f0566e'); x.beginPath(); x.arc(cx, -16 - hop, 16, 0, 7); edge(1.2);
      C.circ(cx - 6, -22 - hop, 4, 'rgba(255,255,255,.4)');
      const er = 2.6;
      if (d > .5) { happyEye(cx - 5, -17 - hop, er); happyEye(cx + 5, -17 - hop, er); } else { eye(cx - 5, -17 - hop, er, t, o + j, 6); eye(cx + 5, -17 - hop, er, t, o + j + .02, 6); }
      smile(cx, -11 - hop, 3, 1.5, d);
    });
  },
};
// [name, x, base y, scale, flip, layer] – layer 0 = back row, 1 = in the bowl, 2 = front row
const FRIENDS = [
  ['pineapple', 178, 382, 1.0, false, 0], ['pear', 288, 384, 1.0, true, 0],
  ['grapes', 414, 424, .92, false, 1], ['banana', 494, 420, .95, false, 1], ['orange', 560, 424, .9, true, 1],
  ['apple', 680, 384, 1.0, false, 0], ['kiwi', 792, 382, 1.0, true, 0],
  ['strawberry', 168, 508, 1.0, false, 2], ['blueberries', 300, 510, 1.0, false, 2], ['clementine', 662, 508, 1.0, true, 2], ['cherries', 796, 510, 1.0, false, 2],
];
// solo schedule: 12 slots of 20 s; slot i = solo of friend i (8 s), slot 11 = everybody dances together (10 s)
function danceOf(i, t) {
  if (TB) return [1, 2, 5, 9].includes(i) ? 1 : 0;
  const c = ((t - (i * 20 + 6)) % P + P) % P;
  const solo = c < 8 ? sstep(Math.min(c / 1.2, (8 - c) / 1.2)) : 0;
  const cg = ((t - 226) % P + P) % P;
  const all = cg < 10 ? sstep(Math.min(cg / 1.5, (10 - cg) / 1.5)) * .85 : 0;
  return Math.max(solo, all);
}
function friend(fr, i, t) {
  const [name, px, py, s, flip] = fr;
  const d = danceOf(i, t);
  const sway = ph(t, 60, i * .7) * .055 * (1 - d * .4) + Math.sin(TAU * t / 2 + i) * .09 * d;
  const hop = name === 'blueberries' || name === 'cherries' ? 0 : Math.abs(Math.sin(TAU * t / 1.0 + i)) * 12 * d;
  const breathe = 1 + ph(t, 60, i + 1) * .015;
  // soft shadow on the table
  x.fillStyle = 'rgba(120,80,90,.16)'; x.beginPath(); x.ellipse(px, py, (34 - hop * .6) * s, 6 * s, 0, 0, 7); x.fill();
  x.save(); x.translate(px, py - hop); x.rotate(sway); x.scale((flip ? -1 : 1) * s, s * breathe);
  F[name](t, d, i * 1.7);
  x.restore();
}

// ---------- room ----------
const WIN = { x0: 268, y0: 62, x1: 692, y1: 272 };
function wall() {
  const g = x.createLinearGradient(0, -120, 0, 340);
  g.addColorStop(0, '#fbe3e8'); g.addColorStop(1, '#fff3e6');
  x.fillStyle = g; x.fillRect(0, -120, W, 470);
  // soft wallpaper stripes with little dots
  for (let i = 0; i < 24; i++) { x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(i * 42, -120, 14, 470); }
  for (let i = 0; i < 24; i++) for (let j = 0; j < 11; j++) C.circ(i * 42 + 28, -100 + j * 42 + (i % 2) * 21, 2.2, 'rgba(240,170,190,.45)');
}
function outside(t) {
  const { x0, y0, x1, y1 } = WIN;
  x.save(); x.beginPath(); x.rect(x0, y0, x1 - x0, y1 - y0); x.clip();
  const g = x.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#c9d4f0'); g.addColorStop(.6, '#e8dff2'); g.addColorStop(1, '#fbe9e6');
  x.fillStyle = g; x.fillRect(x0, y0, x1 - x0, y1 - y0);
  glow(380, 210, 120, 'rgba(255,225,200,A)', .55);
  C.circ(380, 206, 24, '#ffe8cf');
  // far snowy hills
  x.fillStyle = '#f1f0fa'; x.beginPath(); x.moveTo(x0, y1);
  for (let px = x0; px <= x1; px += 10) x.lineTo(px, 212 - Math.sin(px / 70) * 12 - Math.sin(px / 23) * 3); x.lineTo(x1, y1); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(x0, y1);
  for (let px = x0; px <= x1; px += 10) x.lineTo(px, 238 - Math.sin(px / 90 + 2) * 10); x.lineTo(x1, y1); x.fill();
  // little snowy house far away with a lit window
  x.fillStyle = '#e9b8b0'; x.fillRect(588, 214, 34, 22); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(582, 216); x.lineTo(605, 198); x.lineTo(628, 216); x.closePath(); x.fill();
  x.fillStyle = '#ffe9a8'; x.fillRect(598, 221, 9, 8);
  // snowy pine
  const px0 = 318;
  [[0, 34, 30], [-22, 26, 24], [-42, 18, 18]].forEach(([dy, w, h]) => {
    x.fillStyle = '#8fbfa6'; x.beginPath(); x.moveTo(px0 - w, 236 + dy); x.lineTo(px0, 236 + dy - h - 10); x.lineTo(px0 + w, 236 + dy); x.closePath(); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px0 - w * .55, 236 + dy - h * .45); x.lineTo(px0, 236 + dy - h - 10); x.lineTo(px0 + w * .55, 236 + dy - h * .45); x.quadraticCurveTo(px0, 236 + dy - h * .3, px0 - w * .55, 236 + dy - h * .45); x.fill();
  });
  // bird feeder hanging from a branch at the top + a little round blue bird
  x.strokeStyle = '#a07a5a'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(x1 + 10, 84); x.quadraticCurveTo(560, 92, 470, 80); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(560, 86, 30, 4, 0, 0, 7); x.fill();
  const fs = Math.sin(TAU * t / 8) * .05;
  x.save(); x.translate(536, 90); x.rotate(fs);
  x.strokeStyle = '#8a6a4a'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 22); x.stroke();
  x.fillStyle = '#d98f7a'; x.beginPath(); x.moveTo(-22, 34); x.lineTo(0, 20); x.lineTo(22, 34); x.closePath(); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-23, 34); x.lineTo(0, 19); x.lineTo(23, 34); x.lineTo(18, 31); x.lineTo(0, 22); x.lineTo(-18, 31); x.closePath(); x.fill();
  x.fillStyle = '#f3d9b0'; x.fillRect(-16, 34, 32, 22); x.fillStyle = '#c99a6a'; x.fillRect(-18, 56, 36, 5);
  x.fillStyle = '#e8c48a'; for (let i = 0; i < 6; i++) C.circ(-12 + i * 5, 52 - (i % 2) * 2, 2, '#d8a868');
  x.strokeStyle = '#8a6a4a'; x.lineWidth = 2; x.beginPath(); x.moveTo(-26, 64); x.lineTo(26, 64); x.stroke();
  // bird on the perch: pecks now and then, tail bob, head turn (all periodic)
  const pc = t % 6, peck = pc > 4.6 && pc < 5.4 ? Math.sin(Math.PI * (pc - 4.6) / .8) : 0;
  const turn = ((t % 24) > 12 && (t % 24) < 18);
  x.save(); x.translate(10, 62); x.scale(turn ? -1 : 1, 1);
  x.fillStyle = '#8fb3e8'; x.beginPath(); x.moveTo(-14, -8); x.lineTo(-24, -4 + Math.sin(TAU * t / 3) * 2); x.lineTo(-12, -2); x.fill();
  C.circ(0, -10, 11, '#8fb3e8'); C.circ(2, -6, 7, '#ffd9c2');
  x.save(); x.translate(4, -18); x.rotate(peck * .6); C.circ(0, -2, 8, '#8fb3e8');
  x.fillStyle = '#f2b35a'; x.beginPath(); x.moveTo(7, -3); x.lineTo(13, -1); x.lineTo(7, 1); x.closePath(); x.fill();
  eye(3, -4, 1.8, t, 4, 5); x.restore();
  x.strokeStyle = '#d98f5a'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(-3, 0); x.lineTo(-3, 3); x.moveTo(3, 0); x.lineTo(3, 3); x.stroke();
  x.restore();
  x.restore();
  // falling snow (periodic)
  for (let i = 0; i < 70; i++) {
    const n = 3 + (i % 4), k = frac(hash(i + 400) + t * n / P);
    const sx = x0 + hash(i + 460) * (x1 - x0) + Math.sin(TAU * (2 + i % 3) * t / P + i) * 14, sy = y0 - 10 + k * (y1 - y0 + 20);
    C.circ(sx, sy, 1.4 + (i % 3) * .7, 'rgba(255,255,255,.9)');
  }
  x.restore();
}
function windowFrame(t) {
  const { x0, y0, x1, y1 } = WIN;
  x.strokeStyle = '#ffffff'; x.lineWidth = 14; x.strokeRect(x0, y0, x1 - x0, y1 - y0);
  x.lineWidth = 8; x.beginPath(); x.moveTo((x0 + x1) / 2, y0); x.lineTo((x0 + x1) / 2, y1); x.moveTo(x0, (y0 + y1) / 2 - 10); x.lineTo(x1, (y0 + y1) / 2 - 10); x.stroke();
  x.strokeStyle = 'rgba(180,140,150,.35)'; x.lineWidth = 1.5; x.strokeRect(x0 - 7, y0 - 7, x1 - x0 + 14, y1 - y0 + 14);
  // frost corners
  x.fillStyle = 'rgba(255,255,255,.55)';
  [[x0 + 4, y1 - 4, 1], [x1 - 4, y1 - 4, -1]].forEach(([cx, cy, sd]) => { x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + sd * 30, cy - 4, cx + sd * 46, cy); x.lineTo(cx, cy); x.quadraticCurveTo(cx + 4 * sd, cy - 30, cx, cy - 40); x.fill(); });
  // sill
  x.fillStyle = '#f6ddc8'; C.rr(x0 - 30, y1 + 4, x1 - x0 + 60, 14, 5); x.fill(); x.fillStyle = '#e8c6ad'; x.fillRect(x0 - 26, y1 + 16, x1 - x0 + 52, 5);
}
function curtains(t) {
  const { x0, y0, y1 } = WIN, x1 = WIN.x1;
  x.fillStyle = '#e6b3c2'; C.rr(x0 - 44, y0 - 30, x1 - x0 + 88, 10, 5); x.fill();
  [[x0 - 40, 1], [x1 + 40, -1]].forEach(([cx, sd], j) => {
    const sw = ph(t, 12, j * 2) * 4;
    x.fillStyle = '#ffc8d6'; x.beginPath(); x.moveTo(cx, y0 - 22); x.lineTo(cx + sd * 74, y0 - 22);
    x.quadraticCurveTo(cx + sd * 40 + sw, (y0 + y1) / 2 - 20, cx + sd * 30 + sw, (y0 + y1) / 2 + 6);
    x.quadraticCurveTo(cx + sd * 50 + sw * 1.4, y1 - 20, cx + sd * 66 + sw * 1.6, y1 + 2); x.lineTo(cx, y1 + 2); x.closePath(); x.fill();
    x.save(); x.clip(); for (let i = 0; i < 26; i++) C.circ(cx + sd * (6 + (i % 4) * 18 + (Math.floor(i / 4) % 2) * 9), y0 - 10 + Math.floor(i / 4) * 34, 3.2, '#ffffff'); x.restore();
    x.strokeStyle = 'rgba(200,120,150,.35)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(cx + sd * 20, y0 - 20); x.quadraticCurveTo(cx + sd * 16 + sw * .5, (y0 + y1) / 2, cx + sd * 22 + sw, y1); x.stroke();
    // tie-back ribbon
    x.fillStyle = '#ff9fb6'; C.rr(cx + sd * 18 - 10 + sw * .5, (y0 + y1) / 2, 24, 8, 4); x.fill();
  });
}
function kitten(t) {
  // sleepy kitten curled up on the right end of the sill
  const cx = 642, cy = WIN.y1 + 2, br = 1 + ph(t, 60) * .03;
  const c = t % 40, peek = c > 30 && c < 33.5;
  const ear = (t % 12) > 7 && (t % 12) < 7.4 ? .25 : 0;
  x.save(); x.translate(cx, cy);
  x.fillStyle = 'rgba(120,80,90,.18)'; x.beginPath(); x.ellipse(0, 1, 46, 5, 0, 0, 7); x.fill();
  // tail curling around the front, tip twitching
  x.strokeStyle = '#f2c79a'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(34, -8); x.quadraticCurveTo(44, 2, 10, 0); x.quadraticCurveTo(-18, -1, -26 + ph(t, 40) * 4, -6); x.stroke();
  x.save(); x.scale(1, br); x.fillStyle = '#f7d2aa'; x.beginPath(); x.ellipse(4, -18, 38, 18, 0, 0, 7); x.fill();
  x.strokeStyle = 'rgba(214,150,100,.6)'; x.lineWidth = 3; [-4, 10, 24].forEach(a => { x.beginPath(); x.moveTo(a, -34); x.quadraticCurveTo(a + 4, -26, a, -20); x.stroke(); });
  x.restore();
  // head resting on the paws
  x.fillStyle = '#f7d2aa'; x.beginPath(); x.ellipse(-26, -20, 18, 15, 0, 0, 7); x.fill();
  [[-38, -1], [-16, 1]].forEach(([ex, sd], j) => { x.save(); x.translate(ex, -30); x.rotate(sd * .3 + (j ? ear : 0)); x.fillStyle = '#f7d2aa'; x.beginPath(); x.moveTo(-6, 2); x.lineTo(0, -12); x.lineTo(6, 2); x.closePath(); x.fill(); x.fillStyle = '#ffb3c1'; x.beginPath(); x.moveTo(-3, 1); x.lineTo(0, -7); x.lineTo(3, 1); x.closePath(); x.fill(); x.restore(); });
  x.fillStyle = '#fff1e2'; x.beginPath(); x.ellipse(-32, -6, 9, 5, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(-16, -6, 9, 5, 0, 0, 7); x.fill();
  sleepEye(-33, -21, 3.2);
  if (peek) eye(-20, -22, 2.8, 0, 0, 999); else sleepEye(-20, -21, 3.2);
  C.circ(-26, -15, 1.8, '#e88aa0'); cheek(-38, -13, 3); cheek(-14, -13, 3);
  x.restore();
  // little z z when fully asleep
  if (!peek) {
    x.textAlign = 'center'; x.fillStyle = '#9a7ab0';
    [0, 1].forEach(j => { const v = frac(t / 4 + j / 2); x.globalAlpha = Math.sin(v * Math.PI) * .7; x.font = C.FONT(10 + v * 8); x.fillText('z', cx - 40 - v * 16, cy - 42 - v * 26); });
    x.globalAlpha = 1;
  }
}
function plant(t) {
  // little herb pot on the left end of the sill
  const cx = 318, cy = WIN.y1 + 4;
  for (let i = 0; i < 7; i++) { const a = (i - 3) * .32 + ph(t, 12, i) * .05;
    x.save(); x.translate(cx, cy - 26); x.rotate(a); x.strokeStyle = '#6fae6c'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -26); x.stroke();
    x.fillStyle = i % 2 ? '#86cf8a' : '#74bf78'; x.beginPath(); x.ellipse(0, -28, 6, 9, 0, 0, 7); x.fill(); x.restore(); }
  x.fillStyle = '#f2a48c'; x.beginPath(); x.moveTo(cx - 20, cy - 30); x.lineTo(cx + 20, cy - 30); x.lineTo(cx + 15, cy); x.lineTo(cx - 15, cy); x.closePath(); x.fill();
  x.fillStyle = '#e88f78'; C.rr(cx - 22, cy - 34, 44, 8, 3); x.fill();
  eye(cx - 7, cy - 16, 2.4, t, 7, 8); eye(cx + 7, cy - 16, 2.4, t, 7.02, 8); smile(cx, cy - 11, 3.4, 1.4);
}
function clock(t) {
  const cx = 104, cy = 168;
  C.circ(cx, cy + 3, 46, 'rgba(160,110,120,.18)');
  C.circ(cx, cy, 46, '#b9e3d6'); C.circ(cx, cy, 38, '#fffaf2');
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; C.circ(cx + Math.cos(a) * 31, cy + Math.sin(a) * 31, i % 3 ? 1.6 : 2.8, '#c9a0b0'); }
  eye(cx - 11, cy + 8, 3, t, 5, 8); eye(cx + 11, cy + 8, 3, t, 5.02, 8); smile(cx, cy + 15, 5, 1.8); cheek(cx - 19, cy + 15, 3.5); cheek(cx + 19, cy + 15, 3.5);
  const mA = TAU * t / P * 2 - Math.PI / 2, hA = TAU * t / P / 6 - Math.PI / 2 + 1;
  x.strokeStyle = INKE; x.lineCap = 'round';
  x.lineWidth = 3; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(hA) * 16, cy + Math.sin(hA) * 16); x.stroke();
  x.lineWidth = 2; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(mA) * 26, cy + Math.sin(mA) * 26); x.stroke();
  C.circ(cx, cy, 3, '#ff9fb6');
}
function picture(t) {
  // framed child-style drawing of a smiling sun over a hill
  const cx = 860, cy = 160;
  x.fillStyle = 'rgba(160,110,120,.18)'; C.rr(cx - 50, cy - 40, 104, 88, 6); x.fill();
  x.fillStyle = '#f2c79a'; C.rr(cx - 52, cy - 44, 104, 88, 6); x.fill();
  x.fillStyle = '#fffdf6'; x.fillRect(cx - 42, cy - 34, 84, 68);
  x.fillStyle = '#bfe3a8'; x.beginPath(); x.moveTo(cx - 42, cy + 34); x.quadraticCurveTo(cx, cy, cx + 42, cy + 34); x.fill();
  const r = TAU * t / P * 4;
  x.save(); x.translate(cx + 10, cy - 8); x.rotate(r); x.strokeStyle = '#ffc94a'; x.lineWidth = 2.5;
  for (let i = 0; i < 8; i++) { x.rotate(TAU / 8); x.beginPath(); x.moveTo(15, 0); x.lineTo(21, 0); x.stroke(); } x.restore();
  C.circ(cx + 10, cy - 8, 12, '#ffd96a'); eye(cx + 6, cy - 10, 1.6, t, 8, 6); eye(cx + 14, cy - 10, 1.6, t, 8.02, 6); smile(cx + 10, cy - 6, 3, 1.2);
}
function table() {
  // gingham tablecloth from y 330 down past the bottom (extends below the frame for the outro lift)
  const top = 330;
  x.fillStyle = '#fff8f0'; x.fillRect(0, top, W, H + 200 - top);
  x.save(); x.beginPath(); x.rect(0, top, W, H + 200 - top); x.clip();
  x.fillStyle = 'rgba(150,215,200,.35)';
  for (let i = -2; i < 26; i++) { const xa = i * 44 - 40, xb = (i * 44 - 40 - 480) * 1.9 + 480; x.beginPath(); x.moveTo(xa, top); x.lineTo(xa + 20, top); x.lineTo(xb + 38, H + 200); x.lineTo(xb, H + 200); x.closePath(); x.fill(); }
  let y = top; let h = 12; while (y < H + 200) { x.fillRect(0, y, W, h * .45); y += h; h *= 1.16; }
  x.restore();
  x.fillStyle = 'rgba(200,140,150,.25)'; x.fillRect(0, top, W, 3);
}
function teapot(t) {
  const cx = 70, cy = 372;
  x.fillStyle = 'rgba(120,80,90,.16)'; x.beginPath(); x.ellipse(cx, cy, 44, 6, 0, 0, 7); x.fill();
  x.strokeStyle = '#a7d8f0'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.arc(cx + 34, cy - 30, 14, -1.3, 1.3); x.stroke();
  x.fillStyle = '#a7d8f0'; x.beginPath(); x.moveTo(cx - 30, cy - 30); x.quadraticCurveTo(cx - 52, cy - 46, cx - 58, cy - 58); x.lineTo(cx - 50, cy - 60); x.quadraticCurveTo(cx - 42, cy - 44, cx - 26, cy - 40); x.fill();
  x.beginPath(); x.ellipse(cx, cy - 28, 36, 28, 0, 0, 7); x.fill(); edge();
  x.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) C.circ(cx - 22 + i * 11, cy - 16 - (i % 2) * 6, 3, 'rgba(255,255,255,.75)');
  x.fillStyle = '#8cc9e6'; x.beginPath(); x.ellipse(cx, cy - 54, 20, 6, 0, 0, 7); x.fill(); C.circ(cx, cy - 62, 5, '#ffb3c6');
  eye(cx - 9, cy - 34, 2.8, t, 2, 6); eye(cx + 9, cy - 34, 2.8, t, 2.02, 6); smile(cx, cy - 28, 4, 1.6); cheek(cx - 16, cy - 27, 3.5); cheek(cx + 16, cy - 27, 3.5);
  steam(cx, cy - 70, t, 0);
}
function teacup(t) {
  const cx = 892, cy = 380;
  x.fillStyle = '#ffe3ec'; x.beginPath(); x.ellipse(cx, cy, 34, 7, 0, 0, 7); x.fill();
  x.strokeStyle = '#ffc2d4'; x.lineWidth = 5; x.beginPath(); x.arc(cx + 24, cy - 18, 8, -1.4, 1.4); x.stroke();
  x.fillStyle = '#ffc2d4'; x.beginPath(); x.moveTo(cx - 24, cy - 32); x.lineTo(cx + 24, cy - 32); x.quadraticCurveTo(cx + 22, cy - 4, cx, cy - 3); x.quadraticCurveTo(cx - 22, cy - 4, cx - 24, cy - 32); x.fill();
  x.fillStyle = '#d9a37a'; x.beginPath(); x.ellipse(cx, cy - 32, 24, 5, 0, 0, 7); x.fill();
  eye(cx - 7, cy - 21, 2.2, t, 3, 5); eye(cx + 7, cy - 21, 2.2, t, 3.02, 5); smile(cx, cy - 16, 3, 1.3);
  steam(cx, cy - 40, t, 1);
}
function steam(sx, sy, t, o) {
  for (let i = 0; i < 3; i++) {
    const k = frac(t / 6 + i / 3 + o * .17), yy = sy - k * 46, a = Math.sin(k * Math.PI) * .8;
    x.strokeStyle = `rgba(190,170,200,${a * .55})`; x.lineWidth = 3.6; x.lineCap = 'round';
    x.beginPath(); x.moveTo(sx + Math.sin(k * 6 + i) * 6, yy); x.quadraticCurveTo(sx + 8 + Math.sin(k * 6 + i + 1) * 6, yy - 8, sx + Math.sin(k * 6 + i + 2) * 6, yy - 16); x.stroke();
  }
}
function bowlBack() {
  x.fillStyle = '#7fc8b5'; x.beginPath(); x.ellipse(486, 404, 128, 22, 0, 0, 7); x.fill();
  x.fillStyle = '#5fae9b'; x.beginPath(); x.ellipse(486, 406, 116, 16, 0, 0, 7); x.fill();
}
function bowlFront() {
  x.fillStyle = 'rgba(120,80,90,.16)'; x.beginPath(); x.ellipse(486, 470, 96, 8, 0, 0, 7); x.fill();
  x.fillStyle = '#9fdccb'; x.beginPath(); x.moveTo(358, 404); x.quadraticCurveTo(372, 466, 444, 468); x.lineTo(528, 468); x.quadraticCurveTo(600, 466, 614, 404);
  x.quadraticCurveTo(486, 430, 358, 404); x.fill(); edge(1.5);
  x.fillStyle = '#7fc8b5'; C.rr(452, 464, 68, 8, 4); x.fill();
  // little painted flowers + dots on the bowl
  [[400, 430], [486, 446], [572, 430]].forEach(([fx, fy]) => { for (let p = 0; p < 5; p++) { const a = p / 5 * TAU; C.circ(fx + Math.cos(a) * 6, fy + Math.sin(a) * 6, 4, '#ffffff'); } C.circ(fx, fy, 3.5, '#ffd36b'); });
  [[440, 440], [530, 440], [380, 416], [592, 416]].forEach(([a, b]) => C.circ(a, b, 2.5, '#ffffff'));
}
function crumbs(t) {
  // a few soft light specks drifting in the warm room air
  for (let i = 0; i < 12; i++) {
    const k = frac(hash(i + 600) + t * (2 + i % 3) / P), sx = 40 + hash(i + 640) * 880 + Math.sin(TAU * 3 * t / P + i) * 20, sy = 320 - k * 260;
    x.globalAlpha = Math.sin(k * Math.PI) * .45; C.circ(sx, sy, 1.8 + (i % 2), '#fff6d8');
  }
  x.globalAlpha = 1;
}

function draw(t0) {
  const lt = t0, t = TB ? +(process.env.STILL || 0) % P : (t0 + T0) % P;
  // SUBSCRIBE outro: the pill + badge fade in at DUR-6.5 s (top ≈ y 432). From DUR-9.5 s the whole scene eases up by 104 px
  // so the front-row fruit friends stand fully above the pill.
  const lift = process.env.SUBSCRIBE ? 104 * sstep((lt - (DUR - 9.5)) / 3) : 0;
  x.save(); if (lift) x.translate(0, -lift);
  wall();
  outside(t);
  curtains(t);
  windowFrame(t);
  plant(t);
  kitten(t);
  clock(t);
  picture(t);
  crumbs(t);
  table();
  teapot(t);
  teacup(t);
  FRIENDS.forEach((f, i) => { if (f[5] === 0) friend(f, i, t); });
  bowlBack();
  FRIENDS.forEach((f, i) => { if (f[5] === 1) friend(f, i, t); });
  bowlFront();
  FRIENDS.forEach((f, i) => { if (f[5] === 2) friend(f, i, t); });
  x.restore();
  const fin = process.env.FADE || process.env.FADEIN, fout = process.env.FADE || process.env.FADEOUT;
  const f = Math.max(fin ? clamp(1 - lt / 3) : 0, fout ? clamp((lt - (DUR - 6)) / 6) : 0);
  if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, W, H); }
}
if (require.main === module) C.run(draw, DUR, {});
