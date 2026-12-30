// Learning series #52 (THEMES #50) – Can You Find It? (memory game): What's Missing? with Little Truck Toet.
// A calm winter afternoon in the village park: Little Truck Toet parks next to a little wooden puppet theatre (pastel frame, star
// garland, red velvet curtains). Round by round the curtains open and 3, 4 and then 5 friendly everyday things (own designs with
// faces, each with its name: ball, mitten, teddy, duck, star, apple, boot, mug, hat, book) pop onto the stage. "Look closely!"
// – "Close your eyes!" – Toet closes his eyes, the curtains close… open again: one thing is gone (dashed outline + "?").
// "What is missing?" + slow 3-dot pause → the thing pops back in its place with a sparkle and its name: "The TEDDY!"
// Recap: "You found them all!" – the five missing things in a row with their names. Evening, the curtains close, Toet waves bye-bye.
// Learning: visual memory, paying attention, naming everyday things, counting 3–5 things.
// New music missing_long (lib/audio_missing.py, SAMPLED instruments via lib/sfsynth.py): curious, light 4/4 in G – vibraphone lead
// with an oboe answer, pizzicato strings, fingered bass, woodblock + brush hat; new sfx curtain, popin.
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash, INK } = C;
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;
const BX = 98, SKY = .22, QY = 70;
const ST = { x0: 384, x1: 928, top: 212, floor: 398 };          // the stage opening of the puppet theatre
const TOETB = [292, 228];

// ---------- the things (origin = bottom centre, ~70 high), all with a little face ----------
function face(cx, cy, s = 1, blink = false) {
  [-6, 6].forEach(d => { if (blink) { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(cx + d * s - 3, cy); x.lineTo(cx + d * s + 3, cy); x.stroke(); }
    else { circ(cx + d * s, cy, 3.2, INK); circ(cx + d * s + .9, cy - 1, 1.1, '#fff'); } });
  x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy + 5, 4.5, .3, Math.PI - .3); x.stroke();
  x.fillStyle = 'rgba(255,110,130,.45)'; [-11, 11].forEach(d => { x.beginPath(); x.arc(cx + d * s, cy + 5, 2.6, 0, 7); x.fill(); });
}
const ITEM = {
  ball: { name: 'BALL', col: '#e03131', draw: (t, b) => { circ(0, -34, 32, '#ff6b6b', INK, 3); x.save(); x.beginPath(); x.arc(0, -34, 32, 0, 7); x.clip();
      x.fillStyle = '#ffffff'; x.fillRect(-40, -44, 80, 12); x.fillStyle = '#ffd43b'; x.fillRect(-40, -18, 80, 9); x.restore(); circ(0, -34, 32, null, INK, 3); face(0, -38, 1, b); } },
  mitten: { name: 'MITTEN', col: '#1c7ed6', draw: (t, b) => { x.fillStyle = '#4dabf7'; x.strokeStyle = INK; x.lineWidth = 3;
      x.beginPath(); x.moveTo(-22, -10); x.lineTo(-24, -46); x.quadraticCurveTo(-24, -72, 0, -72); x.quadraticCurveTo(24, -72, 22, -46); x.lineTo(22, -10); x.closePath(); x.fill(); x.stroke();
      x.beginPath(); x.ellipse(-26, -40, 10, 16, -.5, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#ffffff'; rr(-26, -14, 52, 14, 5); x.fill(); x.stroke();
      x.fillStyle = '#4dabf7'; x.beginPath(); x.ellipse(-20, -46, 8, 10, -.5, 0, 7); x.fill(); face(2, -44, 1, b); } },
  teddy: { name: 'TEDDY', col: '#a0522d', draw: (t, b) => { const c = '#c98b4a';
      [[-18, -64], [18, -64]].forEach(([a, d]) => { circ(a, d, 10, c, INK, 3); circ(a, d, 5, '#f1c999'); });
      circ(0, -18, 22, c, INK, 3); circ(0, -16, 12, '#f1c999'); circ(0, -48, 22, c, INK, 3); circ(0, -42, 9, '#f1c999', INK, 2); circ(0, -45, 3, INK);
      [-1, 1].forEach(d => { circ(d * 22, -22, 8, c, INK, 2.5); });
      [-7, 7].forEach(d => { if (b) { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(d - 3, -54); x.lineTo(d + 3, -54); x.stroke(); } else circ(d, -54, 3, INK); });
      x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.arc(0, -40, 4, .3, Math.PI - .3); x.stroke();
      x.fillStyle = '#e64980'; x.beginPath(); x.moveTo(0, -28); x.lineTo(-10, -34); x.lineTo(-10, -22); x.closePath(); x.moveTo(0, -28); x.lineTo(10, -34); x.lineTo(10, -22); x.closePath(); x.fill(); x.lineWidth = 1.6; x.stroke(); } },
  duck: { name: 'DUCK', col: '#e0a800', draw: (t, b) => { x.fillStyle = '#ffd43b'; x.strokeStyle = INK; x.lineWidth = 3;
      x.beginPath(); x.moveTo(-32, -26); x.quadraticCurveTo(-30, 0, 0, 0); x.quadraticCurveTo(30, 0, 30, -22); x.quadraticCurveTo(14, -30, 0, -24); x.quadraticCurveTo(-18, -36, -32, -26); x.closePath(); x.fill(); x.stroke();
      circ(8, -44, 18, '#ffd43b', INK, 3); x.fillStyle = '#ff922b'; x.beginPath(); x.ellipse(28, -40, 10, 5, 0, 0, 7); x.fill(); x.stroke();
      if (b) { x.lineWidth = 2; x.beginPath(); x.moveTo(8, -48); x.lineTo(14, -48); x.stroke(); } else { circ(11, -48, 3.2, INK); circ(12, -49, 1.1, '#fff'); }
      x.fillStyle = 'rgba(255,110,130,.45)'; x.beginPath(); x.arc(16, -38, 3, 0, 7); x.fill();
      x.strokeStyle = '#e0a800'; x.lineWidth = 3; x.beginPath(); x.moveTo(-14, -18); x.quadraticCurveTo(-2, -10, 8, -18); x.stroke(); } },
  star: { name: 'STAR', col: '#e8590c', draw: (t, b) => { x.fillStyle = '#ffd43b'; x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round'; x.beginPath();
      for (let k = 0; k < 10; k++) { const r = k % 2 ? 15 : 36, a = -Math.PI / 2 + k * Math.PI / 5; x.lineTo(Math.cos(a) * r, -36 + Math.sin(a) * r); } x.closePath(); x.fill(); x.stroke(); face(0, -36, .9, b); } },
  apple: { name: 'APPLE', col: '#2f9e44', draw: (t, b) => { x.fillStyle = '#51cf66'; x.strokeStyle = INK; x.lineWidth = 3;
      x.beginPath(); x.moveTo(0, -56); x.bezierCurveTo(-40, -76, -44, -4, -8, -2); x.quadraticCurveTo(0, 2, 8, -2); x.bezierCurveTo(44, -4, 40, -76, 0, -56); x.closePath(); x.fill(); x.stroke();
      x.lineWidth = 4; x.beginPath(); x.moveTo(0, -56); x.lineTo(3, -70); x.stroke(); x.fillStyle = '#2f9e44'; x.lineWidth = 2; x.beginPath(); x.ellipse(13, -68, 10, 5, -.4, 0, 7); x.fill(); x.stroke(); face(0, -32, 1, b); } },
  boot: { name: 'BOOT', col: '#f08c00', draw: (t, b) => { x.fillStyle = '#ffa94d'; x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round';
      x.beginPath(); x.moveTo(-16, -72); x.lineTo(14, -72); x.lineTo(14, -26); x.quadraticCurveTo(36, -24, 38, -8); x.lineTo(38, 0); x.lineTo(-20, 0); x.lineTo(-20, -40); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#ffffff'; rr(-20, -76, 38, 10, 4); x.fill(); x.stroke(); x.fillStyle = INK; x.fillRect(-20, -5, 58, 5); face(-2, -46, .9, b); } },
  mug: { name: 'MUG', col: '#7048e8', draw: (t, b) => { x.strokeStyle = INK; x.lineWidth = 6; x.beginPath(); x.arc(28, -32, 12, -1.2, 1.2); x.stroke(); x.strokeStyle = '#9775fa'; x.lineWidth = 3; x.stroke();
      x.fillStyle = '#9775fa'; x.strokeStyle = INK; x.lineWidth = 3; rr(-26, -58, 54, 58, 10); x.fill(); x.stroke();
      x.fillStyle = '#8d5a3b'; x.beginPath(); x.ellipse(1, -58, 25, 6, 0, 0, 7); x.fill(); x.stroke(); circ(-6, -62, 6, '#ffffff', INK, 1.5); circ(8, -63, 5, '#ffe3e3', INK, 1.5);
      for (let k = 0; k < 2; k++) { const q = (t * .5 + k * .5) % 1; x.strokeStyle = `rgba(255,255,255,${(.8 * Math.sin(q * Math.PI)).toFixed(3)})`; x.lineWidth = 3; x.beginPath(); x.moveTo(-6 + k * 12, -70 - q * 20); x.quadraticCurveTo(0 + k * 12, -78 - q * 20, -6 + k * 12, -86 - q * 20); x.stroke(); }
      face(1, -30, 1, b); } },
  hat: { name: 'HAT', col: '#c2255c', draw: (t, b) => { x.fillStyle = '#f06595'; x.strokeStyle = INK; x.lineWidth = 3;
      x.beginPath(); x.moveTo(-34, -14); x.quadraticCurveTo(-34, -60, 0, -60); x.quadraticCurveTo(34, -60, 34, -14); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = '#ffdeeb'; x.lineWidth = 3; [-14, 0, 14].forEach(a => { x.beginPath(); x.moveTo(a, -56); x.lineTo(a, -18); x.stroke(); });
      x.fillStyle = '#ffffff'; x.strokeStyle = INK; rr(-38, -18, 76, 18, 8); x.fill(); x.stroke(); circ(0, -66 + Math.sin(t * 3) * 1.5, 11, '#ffffff', INK, 2.5); face(0, -36, 1, b); } },
  book: { name: 'BOOK', col: '#0c8599', draw: (t, b) => { x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 3; rr(-30, -64, 60, 64, 4); x.fill(); x.stroke();
      x.fillStyle = '#22b8cf'; rr(-34, -68, 62, 64, 6); x.fill(); x.stroke(); x.fillStyle = '#ffd43b'; rr(-20, -58, 36, 12, 4); x.fill(); x.lineWidth = 2; x.stroke();
      x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(-26, -68); x.lineTo(-26, -4); x.stroke(); face(0, -28, 1, b); } },
};
function item(k, px, py, t, o = {}) {
  const a = o.alpha ?? 1, s = o.s ?? 1; if (a <= 0 || s <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(px, py - (o.bob || 0)); x.scale(s * 1.12, s * 1.12); x.lineCap = 'round'; x.lineJoin = 'round';
  x.fillStyle = 'rgba(60,30,20,.18)'; x.beginPath(); x.ellipse(0, 1, 34, 5, 0, 0, 7); x.fill();
  ITEM[k].draw(t, (t + hash(k.length * 7) * 3) % 4.1 > 3.95);
  x.restore();
}
function label(k, px, py, a = 1, big = false) {
  if (a <= 0 || TB) return;
  const txt = ITEM[k].name, w = txt.length * (big ? 19 : 15) + 22, h = big ? 38 : 32;
  x.save(); x.globalAlpha *= a; x.fillStyle = 'rgba(255,255,255,.95)'; x.strokeStyle = INK; x.lineWidth = 2.5; rr(px - w / 2, py - h / 2, w, h, h / 2); x.fill(); x.stroke(); x.restore();
  C.bigText(txt, px, py + 1, a, big ? 28 : 23, ITEM[k].col);
}
function ghost(px, py, a) {
  if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.setLineDash([7, 7]); x.strokeStyle = 'rgba(29,53,87,.55)'; x.lineWidth = 3; rr(px - 38, py - 80, 76, 80, 16); x.stroke(); x.setLineDash([]); x.restore();
  C.bigText('?', px, py - 40, a, 52, '#7048e8');
}

// ---------- the puppet theatre ----------
function theatre(t, cl = 0, lights = 0) {        // cl: 0 = curtains open, 1 = closed
  const { x0, x1, top, floor } = ST, cx = (x0 + x1) / 2;
  x.save(); x.lineJoin = 'round';
  // legs + body
  x.fillStyle = '#8d5a3b'; x.strokeStyle = INK; x.lineWidth = 3; [x0 + 10, x1 - 30].forEach(a => { rr(a, floor + 40, 20, 46, 4); x.fill(); x.stroke(); });
  x.fillStyle = '#e599f7'; rr(x0 - 28, floor - 4, x1 - x0 + 56, 50, 10); x.fill(); x.stroke();
  for (let i = 0; i < 9; i++) circ(x0 + 8 + i * ((x1 - x0 - 16) / 8), floor + 21, 6, i % 2 ? '#ffd43b' : '#ffffff', INK, 1.5);
  // back wall of the stage
  x.fillStyle = '#fff4e6'; x.fillRect(x0, top, x1 - x0, floor - top);
  x.fillStyle = '#ffe8cc'; for (let i = 0; i < 8; i++) x.fillRect(x0 + i * 70, top, 35, floor - top);
  x.fillStyle = '#d8a874'; x.fillRect(x0, floor - 8, x1 - x0, 12);
  // frame
  x.fillStyle = '#b197fc'; x.beginPath(); x.rect(x0 - 28, top - 50, x1 - x0 + 56, floor - top + 52); x.rect(x0, top, x1 - x0, floor - top); x.fill('evenodd'); x.stroke();
  x.beginPath(); x.rect(x0, top, x1 - x0, floor - top); x.stroke();
  // arch top with a star
  x.fillStyle = '#9775fa'; x.beginPath(); x.moveTo(cx - 116, top - 50); x.quadraticCurveTo(cx, top - 92, cx + 116, top - 50); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#ffd43b'; x.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 8 : 18, a = -Math.PI / 2 + k * Math.PI / 5; x.lineTo(cx + Math.cos(a) * r, top - 64 + Math.sin(a) * r); } x.closePath(); x.fill(); x.lineWidth = 2; x.stroke();
  // little light bulbs along the frame
  for (let i = 0; i < 12; i++) { const a = x0 - 14 + i * ((x1 - x0 + 28) / 11), on = .5 + .5 * Math.sin(t * 2 + i);
    if (lights > 0) circ(a, top - 30, 10, `rgba(255,236,153,${(.35 * lights * on).toFixed(3)})`); circ(a, top - 30, 5, C.mix('#fff3bf', '#ffd43b', on), INK, 1.5); }
  x.restore();
}
function curtains(t, cl) {
  const { x0, x1, top, floor } = ST, cx = (x0 + x1) / 2, hw = (x1 - x0) / 2;
  x.save(); x.beginPath(); x.rect(x0, top, x1 - x0, floor - top + 4); x.clip(); x.lineJoin = 'round';
  [-1, 1].forEach(d => {
    const wOpen = 46, w = lerp(wOpen, hw + 4, cl), edge = d < 0 ? x0 + w : x1 - w, sw = Math.sin(t * 1.3 + d) * 3 * (1 - cl);
    x.fillStyle = '#e03131'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath();
    if (d < 0) { x.moveTo(x0, top); x.lineTo(edge, top); x.quadraticCurveTo(edge - (1 - cl) * 20 + sw, (top + floor) / 2, edge + sw, floor + 4); x.lineTo(x0, floor + 4); }
    else { x.moveTo(x1, top); x.lineTo(edge, top); x.quadraticCurveTo(edge + (1 - cl) * 20 + sw, (top + floor) / 2, edge + sw, floor + 4); x.lineTo(x1, floor + 4); }
    x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = 'rgba(120,10,20,.45)'; x.lineWidth = 3;
    const n = Math.max(2, Math.round(w / 34)); for (let i = 1; i < n; i++) { const a = d < 0 ? x0 + i * w / n : x1 - i * w / n; x.beginPath(); x.moveTo(a, top + 4); x.lineTo(a + sw * .5, floor); x.stroke(); }
  });
  // valance
  x.fillStyle = '#c92a2a'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(x0, top);
  for (let i = 0; i <= 8; i++) { const a = x0 + i * (x1 - x0) / 8; x.quadraticCurveTo(a - (x1 - x0) / 16, top + 28, a, top); } x.closePath(); x.fill(); x.stroke();
  x.restore();
}
function scene(t, o = {}) { return T.world({ t, dist: o.dist || 0, skyP: o.skyP ?? SKY, near: 'trees', snow: 1, afterSky: () => {}, behindRoad: () => {} }); }
function snowfall(t, n = 14, a = .45) {
  for (let i = 0; i < n; i++) { const sp = 12 + hash(i + 3) * 16, r = 1.2 + hash(i + 9) * 1.8;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = (hash(i + 1) * (W + 40) + Math.sin(t * .8 + i) * 14) % (W + 40) - 20;
    x.fillStyle = `rgba(255,255,255,${(a * (.55 + hash(i + 5) * .45)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: 0, moving: false, bx: BX, happy: true }, o)); }
function dots(u, c, qT, ansT) {
  if (TB) return;
  const kp = clamp((u - qT - 1.5) / .3) * clamp((ansT - .1 - u) / .2);
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 3; rr(W / 2 - 62, 108, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = qT + 1.6 + k * .8; if (u < a || u > ansT - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(c.t * 6 + k));
    C.ell(W / 2 - 34 + k * 34, 128, r, r, INK); }
}
const dotSfx = qT => [0, 1, 2].map(k => [qT + 1.6 + k * .8, 'tick', .3]);
const big = (txt, a, b, col, size = 56, y = QY) => [txt, a, b, W / 2, y, size, col];

// ---------- rounds ----------
const ROUNDS = [
  { items: ['ball', 'mitten', 'teddy'], miss: 2, ok: 'Yes! The teddy!' },
  { items: ['duck', 'star', 'apple'], miss: 1, ok: 'You found the star!' },
  { items: ['boot', 'mug', 'ball', 'hat'], miss: 1, ok: 'Well done!' },
  { items: ['book', 'teddy', 'boot', 'star'], miss: 0, ok: 'Great looking!' },
  { items: ['hat', 'duck', 'apple', 'mug', 'mitten'], miss: 0, ok: 'Wow! You did it!' },
];
const NUMW = ['', '', '', 'Three', 'Four', 'Five'];
const RD = 21, POP = 1.2, LOOK = 3.8, CLOSE = 7.2, CL0 = 7.8, CL1 = 8.6, OP0 = 10.0, OP1 = 10.8, QT = 11.0, AT = 15.2;
const slotX = (n, j) => { const cx = (ST.x0 + ST.x1) / 2, gap = n === 5 ? 104 : n === 4 ? 124 : 150; return cx + (j - (n - 1) / 2) * gap; };
const ITY = ST.floor - 46;
function roundShot(ri) {
  const r = ROUNDS[ri], n = r.items.length, mk = r.items[r.miss];
  const curt = u => TB ? 0 : u < .2 ? 1 : u < 1.0 ? 1 - ease((u - .2) / .8) : u < CL0 ? 0 : u < CL1 ? ease((u - CL0) / (CL1 - CL0)) : u < OP0 ? 1 : u < OP1 ? 1 - ease((u - OP0) / (OP1 - OP0)) : u < RD - .9 ? 0 : ease(clamp((u - (RD - .9)) / .8));
  const asleep = u => TB ? 0 : clamp((u - CLOSE) / .6) * clamp((OP1 + .2 - u) / .5);
  return {
    d: RD, draw: (u, c) => {
      scene(c.t);
      theatre(c.t, 0, .6);
      const cv = curt(u); if (cv <= 0) curtains(c.t, 0);
      r.items.forEach((k, j) => {
        const px = slotX(n, j), pk = TB ? 1 : ease(clamp((u - POP - j * .45) / .35));
        const gone = !TB && j === r.miss && u > CL1 && u < AT;
        const back = j === r.miss && u >= AT ? ease(clamp((u - AT) / .4)) : 1;
        const hop = !TB && j === r.miss && u > AT && u < AT + 1.6 ? Math.abs(Math.sin(c.t * 7)) * 8 : 0;
        if (gone) ghost(px, ITY + 34, clamp((u - OP1 + .3) / .4));
        else { if (j === r.miss && u >= AT && u < AT + 2.4) circ(px, ITY - 4, 52, `rgba(255,212,59,${(.4 * clamp((AT + 2.4 - u) / .6)).toFixed(3)})`);
          item(k, px, ITY + 34, c.t, { s: pk * (j === r.miss && u >= AT ? (.6 + .4 * back) * (1 + .1 * Math.sin(clamp((u - AT) / .5) * Math.PI)) : 1), bob: hop }); }
      });
      if (cv > 0) curtains(c.t, cv);
      truck(c.t, { mouth: c.talk('toet'), sleepy: asleep(u) });
      snowfall(c.t);
    },
    after: (u, c) => {
      if (TB) return;
      // name labels under the things (not while the curtains are closed / the missing one is gone)
      r.items.forEach((k, j) => { const px = slotX(n, j), la = clamp((u - POP - j * .45 - .3) / .3) * clamp((CL0 - u) / .3);
        label(k, px, ST.floor + 24, la); });
      if (u > OP1) r.items.forEach((k, j) => { if (j !== r.miss) label(k, slotX(n, j), ST.floor + 24, clamp((u - OP1) / .3) * clamp((RD - 1 - u) / .4)); });
      if (u >= AT) label(mk, slotX(n, r.miss), ST.floor + 24, clamp((u - AT) / .3) * clamp((RD - 1 - u) / .4), true);
      if (u > AT && u < AT + 1.4) C.sparkles(slotX(n, r.miss), ITY - 10, c.t, 9, 60, '#ffd43b');
      dots(u, c, QT, AT);
    },
    big: NOTB([big(`${NUMW[n]} things!`, LOOK, CLOSE - .2, '#1c7ed6', 54), big('Close your eyes!', CLOSE, OP1 - .1, '#7048e8', 56),
               big('What is missing?', QT, AT - .15, '#e8590c', 54), big(`The ${ITEM[mk].name}!`, AT, RD - 1.2, ITEM[mk].col, 62)]),
    says: NOTB([['toet', ri === 0 ? 'Look closely!' : ri === 4 ? 'Five things now!' : 'Look again!', POP, LOOK - .1, ...TOETB, 26],
                ['toet', 'Peek! Open your eyes!', OP0 - .2, QT - .1, ...TOETB, 24], ['toet', r.ok, AT + 2.0, RD - .9, ...TOETB, 26]]),
    sfx: [[.2, 'curtain', .35], ...r.items.map((k, j) => [POP + j * .45, 'popin:' + ['G5', 'B5', 'D6', 'E6', 'G6'][j], .32, (slotX(n, j) - 480) / 600]),
          [LOOK, 'twinkle:D6', .2], [CLOSE, 'yawn', .1, -.5], [CL0, 'curtain', .35], [9.0, 'pzslide', .12, .2], [OP0, 'curtain', .35], [OP1, 'twinkle:G6', .2],
          ...dotSfx(QT), [AT, 'popin:G6', .4, (slotX(n, r.miss) - 480) / 600], [AT + .05, 'chime:D6', .45], [AT + .1, 'tada', .22], [RD - .9, 'curtain', .25]],
  };
}

St.episode({
  title: ["What's Missing?", 74], sub: 'Can You Find It? with Little Truck Toet', accent: '#7048e8', cardBg: '#f3f0ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'missing', shift: 0 },
  shots: [
    // 1 – Toet drives up to the little puppet theatre in the snowy park
    { d: 15, draw: (u, c) => {
        const k = ease(clamp((u - 1.0) / 5)), bx = lerp(-330, BX, k), mv = u > 1.0 && u < 6.0;
        scene(c.t, { dist: k * 560 });
        theatre(c.t, 0, clamp((u - 6) / 1.5)); curtains(c.t, 1);
        truck(c.t, { bx, moving: mv, dist: k * 560, mouth: c.talk('toet') });
        snowfall(c.t);
      },
      says: [['toet', 'A little theatre!', 6.4, 9.2, ...TOETB, 26], ["toet", "Let's play a memory game!", 9.6, 14.2, ...TOETB, 26]],
      big: NOTB([big("What's missing?", 10.0, 14.4, '#7048e8', 62)]),
      sfx: [[6.2, 'honk', .25], [7.0, 'twinkle:G6', .2], [10.0, 'chime:G5', .3]] },
    roundShot(0), roundShot(1), roundShot(2), roundShot(3), roundShot(4),
    // 7 – recap: the five missing things
    { d: 15, draw: (u, c) => { scene(c.t); theatre(c.t, 0, 1); curtains(c.t, 0); truck(c.t);
        x.fillStyle = 'rgba(243,240,255,.95)'; x.fillRect(0, 0, W, H);
        ROUNDS.forEach((r, j) => { const k = r.items[r.miss], t0 = 2 + j * 1.8, kk = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.8, px = 140 + j * 170;
          if (kk <= 0) return; if (on) circ(px, 260, 70, 'rgba(255,210,63,.4)');
          item(k, px, 300, c.t, { s: 1.4 * (.5 + .5 * ease(kk)) * (on ? 1.06 : 1) }); label(k, px, 368, kk, true); });
      },
      after: (u) => { if (TB) return; C.bigText('You found them all!', W / 2, 92, win(u, .4, 14.6, .4), 54, '#7048e8'); C.bigText('Well done!', W / 2, 470, win(u, 11.4, 14.6, .3), 44, '#2f9e44'); },
      sfx: [0, 1, 2, 3, 4].map(j => [2 + j * 1.8, 'popin:' + ['G5', 'B5', 'D6', 'E6', 'G6'][j], .4]).concat([[11.4, 'cheer', .3]]) },
    // 8 – evening: the curtains close, the lights glow, Toet waves and rolls away
    { d: 16, draw: (u, c) => {
        const p = lerp(SKY, .5, ease(clamp((u - .3) / 6)));
        const n = scene(c.t, { skyP: p });
        theatre(c.t, 0, 1); curtains(c.t, ease(clamp((u - 1.0) / 1.2)));
        const dk = ease(clamp((u - 7.6) / 2.6));
        truck(c.t, { bx: BX + dk * 1100, moving: u > 7.6 && dk < 1, dist: dk * 1100, mouth: c.talk('toet'), night: n });
        snowfall(c.t, 16, .5);
      },
      says: [['toet', 'The show is over!', 1.4, 4.0, ...TOETB, 26], ['toet', 'Bye-bye, friends!', 4.4, 7.4, ...TOETB, 26]],
      sfx: [[1.0, 'curtain', .35], [2.4, 'clap', .3], [7.6, 'honk', .25]] },
  ],
});
