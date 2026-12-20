// Learning series #42 (THEMES #40) – Counting (December, Christmas): 10 Little Elves and their bells, with The Big Four.
// A still blue-green winter evening on the snowy savanna edge. In the middle stands a big snowy fir tree that is a little house: a round
// red door and warm round windows. One by one ten little elves (own original design: round face, pointy ears, floppy pointed hat with a
// pompom, tunic with a zigzag collar, striped stockings, curly shoes – each its own colour, hair and skin tone) trot out of the door to
// their own place in ONE long row at the front and ring a little golden hand bell – ten bells, ten notes going up.
// Tray of 10 (hats) at the top, big numeral + number word. At TEN the elves play a small original melody together on their bells, recap
// 1–10, lights on the tree, then the elf parade trots off before the subscribe pill.
// New music elves_long (lib/audio_elves.py): soft hurdy-gurdy lead (new), hammered strings (new), wooden-clog taps (new), pizzicato bass, D.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash } = C;

const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#2a2440';
const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['D5', 'E5', 'F#5', 'G5', 'A5', 'B5', 'C#6', 'D6', 'E6', 'F#6'];   // D major, matches the music
const COL = ['#e63946', '#2f9e44', '#f59f00', '#3a86ff', '#9b5de5', '#f06595', '#12a5a5', '#ff7a1a', '#74b816', '#4c56d8'];
const COL2 = ['#ffe3e3', '#fff3bf', '#d0333f', '#e7f5ff', '#ffe066', '#fff0f6', '#fff3bf', '#fff4e6', '#d6336c', '#ffd8a8'];
const SKIN = ['#ffd9b8', '#8d5524', '#f1c27d', '#a56a3c', '#ffe0c7', '#c68642', '#e0ac69', '#b07848', '#ffd9b8', '#95603a'];
const HAIR = ['#b5651d', '#1b1b1b', '#e9b949', '#141414', '#c0392b', '#3a2417', '#5a3825', '#1b1b1b', '#f1d27a', '#2a1a12'];
const POS = { elephant: [86, .6, true], lion: [226, .64, true], rhino: [736, .58, false], buffalo: [872, .58, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const BUBX = { elephant: 170, lion: 262, rhino: 716, buffalo: 800 }, BUBY = 262;
const SEG = 7, OUT0 = .35, ARR = 2.7, LAND = 3.0, ES = 1.16;
const SLOT = i => [75 + i * 90, 518];
const DOOR = [480, 436];

const walk = (u, a, b, x0, x1) => u < a ? x0 : u > b ? x1 : lerp(x0, x1, ease((u - a) / (b - a)));
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;

// ---------- evening sky, fir wood, tree house ----------
function sky(t, night = 0) {
  const g = x.createLinearGradient(0, 0, 0, 380);
  g.addColorStop(0, C.mix('#2f6f9f', '#1b2a5e', night)); g.addColorStop(.6, C.mix('#79b8c9', '#3f5a96', night)); g.addColorStop(1, C.mix('#f6dcc0', '#8fa3cc', night));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 34; i++) { const tw = .5 + .5 * Math.sin(t * 1.4 + i * 2.1);
    circ(hash(i + 31) * W, 14 + hash(i + 77) * 210, 1 + hash(i) * 1.4, `rgba(255,250,225,${((.35 + .5 * night) * (.5 + .5 * tw)).toFixed(3)})`); }
}
function fir(px, py, s, c1 = '#2f6b5a', snow = true) {
  x.save(); x.translate(px, py); x.scale(s, s); x.fillStyle = '#6e4a32'; x.fillRect(-7, -14, 14, 16);
  [[0, 62, 66], [-40, 50, 58], [-76, 36, 50]].forEach(([y, w, h]) => { x.fillStyle = c1; x.beginPath(); x.moveTo(0, y - h - 8); x.quadraticCurveTo(w * .4, y - 30, w, y - 8); x.quadraticCurveTo(0, y + 4, -w, y - 8); x.quadraticCurveTo(-w * .4, y - 30, 0, y - h - 8); x.fill();
    if (snow) { x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.moveTo(0, y - h - 8); x.quadraticCurveTo(w * .2, y - h * .6, w * .42, y - h * .42); x.quadraticCurveTo(w * .1, y - h * .5, -w * .3, y - h * .36); x.quadraticCurveTo(-w * .12, y - h * .7, 0, y - h - 8); x.fill(); } });
  x.restore();
}
function treeHouse(t, open = 0, lights = 0) {
  const [cx, by] = DOOR;
  x.save(); x.translate(cx, by); x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round';
  x.fillStyle = 'rgba(80,110,160,.25)'; x.beginPath(); x.ellipse(0, 2, 132, 11, 0, 0, 7); x.fill();
  // trunk house
  x.fillStyle = '#8a5a38'; x.beginPath(); x.moveTo(-58, 0); x.quadraticCurveTo(-48, -50, -46, -92); x.lineTo(46, -92); x.quadraticCurveTo(48, -50, 58, 0); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(60,35,20,.35)'; x.lineWidth = 2; [-44, 44].forEach(a => { x.beginPath(); x.moveTo(a, -8); x.quadraticCurveTo(a * .9, -40, a * .86, -74); x.stroke(); });
  // branches: three snowy tiers
  [[-62, 118, 78], [-114, 92, 68], [-160, 64, 66]].forEach(([y, w, h], k) => {
    x.fillStyle = ['#2b7a5d', '#318a68', '#389a73'][k]; x.strokeStyle = INK; x.lineWidth = 3;
    x.beginPath(); x.moveTo(0, y - h); x.quadraticCurveTo(w * .42, y - 30, w, y);
    for (let j = 0; j < 6; j++) { const a = w - (j + .5) * w / 3, b = w - (j + 1) * w / 3; x.quadraticCurveTo(a, y + 15, b, y + 1); }
    x.quadraticCurveTo(-w * .42, y - 30, 0, y - h); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, y - h + 1); x.quadraticCurveTo(w * .22, y - h * .62, w * .5, y - h * .36);
    x.quadraticCurveTo(w * .3, y - h * .3, w * .16, y - h * .46); x.quadraticCurveTo(0, y - h * .26, -w * .18, y - h * .44); x.quadraticCurveTo(-w * .34, y - h * .26, -w * .5, y - h * .36); x.quadraticCurveTo(-w * .22, y - h * .62, 0, y - h + 1); x.fill();
    // little lamps along the edge
    for (let j = 0; j < 7; j++) { const q = (j / 6 - .5) * 1.72, lx = q * w, ly = y - 4 - Math.abs(q) * 3 + (1 - Math.abs(q)) * 4, on = clamp(lights * 1.4 - hash(j + k * 9) * .4) * (.75 + .25 * Math.sin(t * 1.8 + j * 1.7 + k));
      const lc = COL[(j + k * 3) % 10]; if (on > 0) circ(lx, ly, 11, `rgba(255,236,160,${(.4 * on).toFixed(3)})`); circ(lx, ly, 4.6, on > .1 ? lc : C.mix(lc, '#3a4a5a', .45), INK, 1.4); } });
  // round windows
  [[-30, -100], [30, -100]].forEach(([a, b]) => { circ(a, b, 16, 'rgba(255,225,130,.35)'); circ(a, b, 11, '#ffe08a', INK, 2.6); x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(a - 11, b); x.lineTo(a + 11, b); x.moveTo(a, b - 11); x.lineTo(a, b + 11); x.stroke(); });
  // round door (opens to the left)
  circ(0, -31, 34, '#5a3822', INK, 3); circ(0, -31, 28, '#ffd98a');
  x.save(); x.beginPath(); x.arc(0, -31, 28, 0, 7); x.clip(); x.fillStyle = '#f3b65a'; x.fillRect(-30, -12, 60, 20); x.restore();
  x.save(); x.translate(-28, -31); x.scale(1 - .82 * open, 1); circ(28, 0, 28, '#c92a2a', INK, 2.6);
  x.strokeStyle = '#8f1d1d'; x.lineWidth = 2; [-12, 0, 12].forEach(a => { const hh = Math.sqrt(26 * 26 - a * a); x.beginPath(); x.moveTo(28 + a, -hh); x.lineTo(28 + a, hh); x.stroke(); });
  circ(28, -2, 8, '#2f9e44', INK, 2); circ(28, 7, 3, '#ffd23f', INK, 1.2); circ(47, 4, 3.4, '#ffd23f', INK, 1.4); x.restore();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(0, 1, 46, 7, 0, 0, 7); x.fill();
  x.restore();
  // star on top
  x.save(); x.translate(cx, by - 230); x.fillStyle = '#ffd23f'; x.strokeStyle = INK; x.lineWidth = 2.4; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 7 : 15; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.stroke(); x.restore();
}
function land(t, o = {}) {
  S.setT(t);
  x.fillStyle = '#b9d3e6'; x.beginPath(); x.moveTo(0, 330); for (let i = 0; i <= W; i += 12) x.lineTo(i, 322 + Math.sin(i * .009 + .6) * 14); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  [[30, 344, .9], [120, 340, .62], [196, 342, .78], [282, 338, .56], [676, 338, .58], [762, 342, .8], [846, 340, .62], [930, 344, .92]].forEach(([a, b, s], i) => fir(a, b, s, i % 2 ? '#4d8a86' : '#3f7a78'));
  x.fillStyle = '#eef5fb'; x.beginPath(); x.moveTo(0, 384); for (let i = 0; i <= W; i += 12) x.lineTo(i, 374 + Math.sin(i * .007 + 2) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  treeHouse(t, o.open || 0, o.lights || 0);
  // trodden path from the door to the front
  x.fillStyle = 'rgba(140,170,205,.28)'; x.beginPath(); x.moveTo(440, 440); x.quadraticCurveTo(400, 480, 250, 500); x.lineTo(710, 500); x.quadraticCurveTo(560, 480, 520, 440); x.closePath(); x.fill();
}
function front() {
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, 492); for (let i = 0; i <= W; i += 16) x.lineTo(i, 490 + Math.sin(i * .02) * 3); x.lineTo(W, H + 100); x.lineTo(0, H + 100); x.fill();
  x.fillStyle = 'rgba(150,180,215,.28)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(50 + i * 110, 531, 46, 4, 0, 0, 7); x.fill(); }
}
function snowfall(t, n = 26, a = .8) {
  for (let i = 0; i < n; i++) { const sp = 12 + hash(i + 3) * 16, r = 1.3 + hash(i + 9) * 2;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = ((hash(i) * W + Math.sin(t * .6 + i * 1.7) * 14) % W + W) % W;
    x.fillStyle = `rgba(255,255,255,${(a * (.6 + hash(i + 1) * .4)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}

// ---------- a little elf (origin = between the feet; about 78 high). o.trot, o.ring 0..1 (bell swings), o.up 0..1 (bell arm lifted), o.wave ----------
function hat(i, t, s = 1) {   // floppy pointed hat, origin = middle of the brim
  x.save(); x.scale(s, s); x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 2;
  const d = i % 2 ? 1 : -1, sw = Math.sin(t * 2.2 + i) * 1.6;
  x.fillStyle = COL[i]; x.beginPath(); x.moveTo(-16, 0); x.quadraticCurveTo(-11, -20, d * 4, -25); x.quadraticCurveTo(d * 13, -28, d * 18 + sw, -18); x.quadraticCurveTo(d * 11, -17, d * 9, -12); x.quadraticCurveTo(d * 14, -6, 16, 0);
  if (d < 0) { x.beginPath(); x.moveTo(16, 0); x.quadraticCurveTo(11, -20, -4, -25); x.quadraticCurveTo(-13, -28, -18 + sw, -18); x.quadraticCurveTo(-11, -17, -10, -13); x.quadraticCurveTo(-15, -6, -16, 0); }
  x.closePath(); x.fill(); x.stroke();
  const P2 = COL2[i]; if (i % 3 === 0) { x.save(); x.clip(); x.strokeStyle = P2; x.lineWidth = 3; [-8, -15].forEach(y => { x.beginPath(); x.moveTo(-18, y); x.lineTo(18, y - 1); x.stroke(); }); x.restore(); }
  else if (i % 3 === 1) [[-6, -7], [3, -12], [6, -5], [-2, -17]].forEach(([a, b]) => circ(a, b, 1.9, P2));
  x.strokeStyle = INK; circ(d * 18 + sw, -15, 4.4, P2, INK, 1.6);
  x.fillStyle = P2; rr(-18, -4, 36, 8, 4); x.fill(); x.strokeStyle = INK; x.lineWidth = 2; rr(-18, -4, 36, 8, 4); x.stroke();
  x.restore();
}
function bell(i, t, ring) {  // origin = the handle in the hand
  x.save(); x.rotate(Math.sin(t * 15) * .42 * ring);
  x.strokeStyle = '#7a4a24'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 3); x.lineTo(0, -5); x.stroke();
  circ(Math.sin(t * 15 + 1) * 3 * ring, -27, 3, '#b8860b', INK, 1.2);
  x.fillStyle = '#ffd23f'; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-5, -5); x.lineTo(5, -5); x.quadraticCurveTo(8, -20, 14, -26); x.lineTo(-14, -26); x.quadraticCurveTo(-8, -20, -5, -5); x.closePath();
  x.fill(); x.stroke(); x.restore();
}
function elf(px, py, i, t, o = {}) {
  const s = o.s ?? ES, a = o.alpha ?? 1; if (a <= 0 || s <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(px, py - (o.bob || 0)); x.scale(s * (o.flip ? -1 : 1), s); x.lineCap = 'round'; x.lineJoin = 'round';
  if (!o.noShadow) { x.fillStyle = 'rgba(70,100,150,.25)'; x.beginPath(); x.ellipse(0, (o.bob || 0) / s + 1, 17, 3.6, 0, 0, 7); x.fill(); }
  const tr = o.trot ? Math.sin(t * 16 + i) : 0;
  // legs: striped stockings + curly shoes
  [-1, 1].forEach(d => { x.save(); x.translate(d * 5.5, -16); x.rotate(-d * .04 + tr * d * .5);
    x.strokeStyle = INK; x.lineWidth = 8; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 12); x.stroke(); x.strokeStyle = '#ffffff'; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 12); x.stroke();
    x.strokeStyle = COL[i]; x.lineWidth = 2.4; x.lineCap = 'butt'; [2, 6.5, 11].forEach(y => { x.beginPath(); x.moveTo(-2.5, y); x.lineTo(2.5, y); x.stroke(); }); x.lineCap = 'round';
    x.fillStyle = C.mix(COL[i], '#20203a', .35); x.strokeStyle = INK; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-4, 12); x.lineTo(4, 12); x.quadraticCurveTo(d > 0 ? 12 : 5, 13, d > 0 ? 11 : 4, 8); if (d < 0) { x.moveTo(4, 12); x.lineTo(-4, 12); x.quadraticCurveTo(-12, 13, -11, 8); x.quadraticCurveTo(-13, 17, -4, 17); x.lineTo(4, 17); } else { x.quadraticCurveTo(13, 17, 4, 17); x.lineTo(-4, 17); } x.closePath(); x.fill(); x.stroke(); x.restore(); });
  // free arm (left) – can wave
  const wv = o.wave || 0;
  x.save(); x.translate(-10, -34); x.rotate(.5 + wv * (1.7 + .35 * Math.sin(t * 8 + i))); x.strokeStyle = INK; x.lineWidth = 8; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 11); x.stroke(); x.strokeStyle = COL[i]; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 11); x.stroke(); circ(0, 14, 3.6, SKIN[i], INK, 1.4); x.restore();
  // tunic
  x.fillStyle = COL[i]; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-9, -38); x.lineTo(9, -38); x.quadraticCurveTo(14, -24, 16, -14); x.lineTo(10, -17); x.lineTo(5, -12); x.lineTo(0, -17); x.lineTo(-5, -12); x.lineTo(-10, -17); x.lineTo(-16, -14); x.quadraticCurveTo(-14, -24, -9, -38); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#5a3822'; x.fillRect(-12.2, -26, 24.4, 4); x.fillStyle = '#ffd23f'; x.fillRect(-3, -27, 6, 6); x.lineWidth = 1.2; x.strokeRect(-3, -27, 6, 6);
  // head
  const hy = -50; x.save(); x.translate(0, hy); x.rotate(Math.sin(t * 1.4 + i) * .04);
  [-1, 1].forEach(d => { x.fillStyle = SKIN[i]; x.strokeStyle = INK; x.lineWidth = 1.8; x.beginPath(); x.moveTo(d * 13, -5); x.quadraticCurveTo(d * 20, -11, d * 26, -9); x.quadraticCurveTo(d * 23, 1, d * 13, 5); x.closePath(); x.fill(); x.stroke(); });
  if (i % 2) { x.fillStyle = HAIR[i]; [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 13.5, 5, 5, 9, d * -.2, 0, 7); x.fill(); x.lineWidth = 1.4; x.stroke(); }); }
  circ(0, 0, 15.5, SKIN[i], INK, 2);
  x.fillStyle = HAIR[i]; x.beginPath(); x.arc(0, 0, 14.6, Math.PI * 1.08, Math.PI * 1.92); x.quadraticCurveTo(6, -5, 0, -8); x.quadraticCurveTo(-7, -5, -13.8, -4); x.closePath(); x.fill();
  const bl = (t + i * .77) % 4.4 > 4.25; x.strokeStyle = INK; x.lineWidth = 1.7;
  [-5.4, 5.4].forEach(e => { if (bl) { x.beginPath(); x.arc(e, 0, 2.2, .2, Math.PI - .2); x.stroke(); } else { circ(e, 0, 2.5, INK); circ(e + .8, -.9, .9, '#fff'); } });
  if (i === 6 || i === 8) { x.lineWidth = 1.5; [-5.4, 5.4].forEach(e => { x.beginPath(); x.arc(e, 0, 4.9, 0, 7); x.stroke(); }); x.beginPath(); x.moveTo(-.6, 0); x.lineTo(.6, 0); x.stroke(); }
  x.fillStyle = 'rgba(255,90,110,.4)'; [-9.5, 9.5].forEach(e => { x.beginPath(); x.arc(e, 5, 2.8, 0, 7); x.fill(); });
  circ(0, 3.6, 1.9, 'rgba(225,90,80,.75)');
  if (o.sing > 0) { x.fillStyle = '#7a2e3e'; x.beginPath(); x.ellipse(0, 9, 2.8, 1 + 2.6 * o.sing, 0, 0, 7); x.fill(); } else { x.lineWidth = 1.7; x.beginPath(); x.arc(0, 5.5, 4.6, .35, Math.PI - .35); x.stroke(); }
  x.translate(0, -10); hat(i, t); x.restore();
  // bell arm (right): hangs down or is lifted
  const up = o.up ?? 0; x.save(); x.translate(10, -34);
  const ang = lerp(-.45, -1.25, up) + (o.ring || 0) * Math.sin(t * 15) * .08, hx = -Math.sin(ang) * 12, hyy = Math.cos(ang) * 12;
  x.strokeStyle = INK; x.lineWidth = 8; x.beginPath(); x.moveTo(0, 0); x.lineTo(hx, hyy); x.stroke(); x.strokeStyle = COL[i]; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 0); x.lineTo(hx, hyy); x.stroke();
  x.translate(hx, hyy + 1); x.save(); x.scale(.82, -.82); bell(i, t, o.ring || 0); x.restore(); circ(0, 0, 3.7, SKIN[i], INK, 1.4); x.restore();
  x.restore();
  if (o.ring > 0 && !o.quiet) { const bx = px + 25 * s, by = py - (o.bob || 0) - 12 * s; x.strokeStyle = `rgba(255,214,90,${(.9 * o.ring).toFixed(3)})`; x.lineWidth = 2.4; x.lineCap = 'round';
    for (let k = 0; k < 2; k++) { const r = 17 + ((t * 26 + k * 12) % 24); x.globalAlpha = clamp(1 - (r - 17) / 24); x.beginPath(); x.arc(bx, by, r, -.2, 1.1); x.stroke(); x.beginPath(); x.arc(bx, by, r, Math.PI - 1.1, Math.PI + .2); x.stroke(); } x.globalAlpha = 1; }
}
function row(n, t, f = () => ({})) { for (let i = 0; i < n; i++) { const [a, b] = SLOT(i); elf(a - 4, b, i, t, f(i)); } }

// ---------- the friends ----------
const sayLevel = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };
function friends(c, st = {}) {
  ORDER.forEach((k, i) => { const [px0, sc, fl] = POS[k], X = st.x || {}, M = st.mv || {}, L = st.lift || {};
    x.save(); x.translate(0, -18); S.actor(ANI[k], X[k] ?? px0, !!M[k], sayLevel(c, k), sc, { flip: st.flipX ? st.flipX[k] : fl, blinkOff: i * .8, phase: i, lift: L[k] || 0 }); x.restore(); });
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.94)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 18, w, 68, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 52;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 27, `rgba(255,210,63,${(.6 * glow).toFixed(3)})`); x.save(); x.translate(cx, cy + 13); hat(i, 0, 1.22); x.restore(); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 18, null, 'rgba(42,36,64,.35)', 3); x.setLineDash([]); } }
  x.restore();
}

// ---------- counting timeline ----------
const COUNT_D = 10 * SEG + 1;
const SAY = { 0: ['lion', 'Hello, little elf!', LAND + .4], 1: ['rhino', 'Ding, ding!', LAND + .4], 3: ['elephant', 'What a pretty bell!', LAND + .4], 4: ['buffalo', 'Here comes one more!', .4], 6: ['lion', 'So many bells!', LAND + .4], 7: ['elephant', 'Who is next?', .3], 9: ['rhino', 'The last little elf!', .3] };
const countSfx = [], countSays = [];
for (let i = 0; i < 10; i++) { const s = i * SEG, pan = (SLOT(i)[0] - 480) / 600;
  countSfx.push([s + .1, 'door', .3, 0], [s + OUT0 + .1, 'trot:' + (ARR - OUT0 - .1).toFixed(2), .22, pan * .5], [s + LAND, `elfbell:${NOTES[i]}`, .5, pan]);
  if (SAY[i]) { const [who, txt, a] = SAY[i]; countSays.push([who, txt, s + a, s + a + 2.7, BUBX[who], BUBY, 26]); } }
// the bells' own little tune at TEN (original; elf number 1..10, beat)
const TUNE = [[1, 0], [3, 1], [5, 2], [8, 3], [6, 4], [5, 5], [3, 6], [4, 8], [6, 9], [9, 10], [7, 11], [5, 12], [7, 13], [8, 14], [10, 16], [9, 17], [8, 18], [6, 19], [5, 20], [3, 21], [2, 22], [1, 24]];
const TB0 = 1.0, TBE = .42;
const tuneAt = u => i => { let r = 0; for (const [n, b] of TUNE) if (n === i + 1) { const d = u - (TB0 + b * TBE); if (d >= 0 && d < .8) r = Math.max(r, 1 - d / .8); } return r; };

St.episode({
  title: ['10 Little Elves', 70], sub: 'Count with The Big Four', accent: '#c92a2a', cardBg: '#fff9ec',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'elves', shift: 0 },
  shots: [
    // 1 – the friends find a tree with a little door
    { d: 14, draw: (u, c) => {
        sky(c.t); land(c.t, { open: 0 });
        const X = { elephant: walk(u, 1.4, 5.5, -170, POS.elephant[0]), lion: walk(u, 1.8, 5.7, -120, POS.lion[0]), rhino: walk(u, 1.6, 5.5, W + 140, POS.rhino[0]), buffalo: walk(u, 1.9, 5.8, W + 170, POS.buffalo[0]) };
        friends(c, { x: X, mv: { elephant: u > 1.4 && u < 5.5, lion: u > 1.8 && u < 5.7, rhino: u > 1.6 && u < 5.5, buffalo: u > 1.9 && u < 5.8 } });
        front(); snowfall(c.t); if (u > 12.0) tray(0, 0, c.t);
      },
      says: [['elephant', 'A tree with a little door!', 6.2, 9.0, BUBX.elephant + 40, BUBY, 28], ['buffalo', 'Who lives here?', 9.2, 11.4, BUBX.buffalo, BUBY, 28], ['lion', "Let's count and see!", 11.6, 13.9, BUBX.lion, BUBY, 28]],
      sfx: [[6.3, 'trumpet', .1], [9.3, 'bellow', .1], [11.2, 'door', .25], [11.6, 'roar', .07]] },

    // 2 – counting: an elf trots out of the door to its own place and rings its bell
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), w = u - cur * SEG, i = Math.min(cur, 9), on = cur <= 9;
        const open = on ? ease(clamp(w / .35)) * (1 - ease(clamp((w - 1.3) / .5))) : 0;
        const L = {}; if (on && w >= LAND && w < LAND + .5) ORDER.forEach((k, j) => { if (j === i % 4) L[k] = Math.sin((w - LAND) / .5 * Math.PI) * 9; });
        sky(c.t, .1 + .05 * i); land(c.t, { open });
        const [ex, ey] = SLOT(i), k = ease(clamp((w - OUT0) / (ARR - OUT0)));
        const px = lerp(DOOR[0], ex - 4, Math.pow(k, .85)), py = lerp(DOOR[1] + 4, ey, clamp(k * 1.25)), moving = on && w < ARR;
        // the elf starts behind the friends and comes to the front once on the path
        const me = () => elf(px, py, i, c.t, { s: lerp(.74, ES, clamp(k * 1.25)), alpha: clamp((w - OUT0) / .2), trot: moving ? 1 : 0, bob: moving ? hop(c.t, 16, 3) : 0, flip: moving && ex < DOOR[0] });
        friends(c, { lift: L }); front();
        if (on && moving && w > OUT0) me();
        row(on ? i : 10, c.t);
        if (on && !moving) { const r = clamp((w - LAND + .1) / .15) * clamp((LAND + 1.7 - w) / .5); elf(ex - 4, ey, i, c.t, { up: clamp((w - ARR) / .3) * clamp((SEG - .4 - w) / .5), ring: r, sing: w >= LAND && w < LAND + .7 ? .8 : 0, bob: w >= LAND && w < LAND + .5 ? Math.sin((w - LAND) / .5 * Math.PI) * 7 : 0 }); }
        snowfall(c.t, 20);
        tray(on ? i + (w >= LAND ? 1 : 0) : 10, on && w >= LAND ? clamp(1 - (w - LAND) / 4) : 0, c.t);
        if (on) { const kk = win(w, LAND, SEG - .5, .3); C.bigText(String(i + 1), 480 - 84, 142, kk, 84, COL[i]); C.bigText(NUM[i], 480 + 78, 144, kk, 46, '#ffffff'); }
      },
      says: countSays, sfx: countSfx },

    // 3 – TEN little elves play their bells together
    { d: 15, draw: (u, c) => {
        const r = tuneAt(u), all = u > TB0 + 25.5 * TBE ? clamp((14.4 - u) / .5) : 0;
        sky(c.t, .6); land(c.t, { lights: clamp((u - 1) / 6) });
        const L = {}; ORDER.forEach((k, j) => { L[k] = u > 1 && u < 12 ? hop(c.t + j * .7, 3.74, 5) : 0; });
        friends(c, { lift: L }); front();
        row(10, c.t, i => { const q = TB ? (i % 3 === 0 ? .9 : .3) : Math.max(r(i), all); return { up: TB ? 1 : clamp(q * 2.2), ring: q, sing: q > .4 ? .7 : 0, bob: TB ? (i % 2) * 5 : Math.sin(q * Math.PI) * 8, quiet: false }; });
        snowfall(c.t, 20);
        if (!TB) { tray(10, clamp(1 - u / 3), c.t); C.bigText('10', 480 - 74, 142, win(u, .2, 14.6, .3), 84, COL[0]); C.bigText('TEN', 480 + 80, 144, win(u, .2, 14.6, .3), 46, '#ffffff'); }
      },
      says: TB ? [] : [['buffalo', 'Ten little elves!', .9, 3.9, BUBX.buffalo - 30, BUBY, 28], ['lion', 'Listen to the bells!', 4.6, 7.8, BUBX.lion, BUBY, 28]],
      sfx: TUNE.map(([n, b], k) => [TB0 + b * TBE, `elfbell:${NOTES[n - 1]}:0`, .42, (n - 5.5) / 8, k ? 0 : 12]).concat([[12.0, 'elfbell:D5', .3, -.4], [12.05, 'elfbell:A5', .3, 0], [12.1, 'elfbell:F#6', .25, .4]]) },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#fff9ec'); g.addColorStop(1, '#ffe8d6'); x.fillStyle = g; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 70, win(u, .4, 16.6, .4), 54, '#c92a2a');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25; if (k <= 0) continue;
          const cx = 110 + (i % 5) * 180, cy = 226 + Math.floor(i / 5) * 170;
          if (on) circ(cx, cy - 46, 62 * ease(k), 'rgba(255,215,90,.45)');
          elf(cx - 4, cy, i, c.t, { s: 1.32 * (.5 + .5 * ease(k)) * (on ? 1.05 : 1), alpha: k, up: on ? 1 : 0, ring: on ? clamp((t0 + 1.1 - u) / .5) : 0 });
          C.bigText(String(i + 1), cx + 66, cy - 66, k, 46, COL[i]); }
        C.bigText('Well done!', W / 2, 478, win(u, 14.6, 16.8, .3), 48, '#2f9e44');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `elfbell:${NOTES[i]}:0`, .5]).concat([[14.6, 'cheer', .3]]) },

    // 5 – the tree lights glow; the elves wave, then the elf parade trots off to the right; the friends wave goodbye
    { d: 19, draw: (u, c) => {
        // the whole scene gently lifts before the subscribe pill so the little door stays free
        const up = 66 * ease(clamp((u - 10.6) / 1.8));
        x.save(); x.translate(0, -up); sky(c.t, 1); x.translate(0, 0); land(c.t, { lights: 1 });
        const L = {}; ORDER.forEach((k, j) => { L[k] = u > 5 && u < 10 ? hop(c.t + j * .7, 3.4, 5) : 0; });
        friends(c, { lift: L }); front();
        const go = u - 6.2;
        for (let i = 9; i >= 0; i--) { const [a, b] = SLOT(i), g = Math.max(0, go - (9 - i) * .16), dx = g * 170; if (a + dx > W + 70) continue;
          elf(a - 4 + dx, b, i, c.t, { trot: g > 0 ? 1 : 0, bob: g > 0 ? hop(c.t + i, 8, 3) : 0, wave: g > 0 ? 0 : clamp((u - 1) / .5), ring: g > 0 ? .45 : 0, quiet: true }); }
        x.restore();
        snowfall(c.t, 26);
      },
      says: [['elephant', 'Thank you, little elves!', .8, 3.8, BUBX.elephant + 50, BUBY, 28], ['rhino', 'Bye-bye!', 4.2, 6.6, BUBX.rhino, BUBY, 28], ['lion', 'Merry Christmas!', 8.2, 11.6, BUBX.lion, BUBY, 28]],
      sfx: [[1.0, 'twinkle', .2], [6.3, 'trot:2.4', .22, .2], [8.6, 'trot:2.4', .16, .6], [6.4, 'elfbell:D6', .18, .2], [7.4, 'elfbell:A5', .16, .4], [8.6, 'elfbell:F#5', .14, .6], [9.8, 'elfbell:D5', .12, .8]] },
  ],
});
