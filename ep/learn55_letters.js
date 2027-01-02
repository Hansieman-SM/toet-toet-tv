// Learning series #55 (THEMES #53) – Can You Find It? (letters): Letter Hunt in the Snow with Little Truck Toet.
// One calm look-and-find picture: a snowy village corner on a bright January morning – a snowman, a big snowy tree, a little
// red house with a round sign over the door, a birdhouse on a pole with a little bird, a red mailbox and a kite in the sky.
// Six letters are hiding in the picture, each on the thing it starts: H on the house sign, S on the snowman's belly, T carved
// in the tree trunk, M on the mailbox, K on the kite, B on the birdhouse. Round by round a letter tile appears:
// "Can you find the letter H?" + slow 3-dot pause → the rest of the picture dims, a round light on the letter, it wiggles and
// glows, "H is for House!" (word with the coloured first letter). Recap: six tiles letter + thing + word. Evening, the house
// windows light up, Toet waves and drives home. Learning: letter recognition (upper case), first sounds, looking closely.
// New music letters_long (lib/audio_letters.py, SAMPLED instruments via lib/sfsynth.py): curious, light 3/4 in D –
// piccolo lead with a bassoon answer, jazz-guitar off-beat chords, bassoon bass, bongos + claves; new sfx findglow, tiletap.
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash, INK } = C;
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;
const G = 430;                       // snowy ground line of the picture
const TS = .62, TX = 62, TY = 470;   // little Toet in the corner (scaled)
const TOETB = [170, 336];

// ---------- the picture ----------
function sky(t, ev = 0) {
  const g = x.createLinearGradient(0, 0, 0, G);
  g.addColorStop(0, C.mix('#8ec5ff', '#414a8f', ev)); g.addColorStop(1, C.mix('#e7f5ff', '#f3c6b8', ev));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // soft sun (sets in the evening)
  const sy = lerp(96, 300, ev);
  circ(760, sy, 58, `rgba(255,240,200,${(.35 - .2 * ev).toFixed(3)})`); circ(760, sy, 34, C.mix('#fff3bf', '#ffc9a8', ev));
  // drifting clouds
  [[120, 86, 1], [420, 150, .8], [760, 70, .9]].forEach(([a, b, s], i) => { const px = ((a + t * 4 * s) % (W + 200)) - 100;
    x.fillStyle = `rgba(255,255,255,${(.9 - .4 * ev).toFixed(3)})`; x.beginPath(); x.ellipse(px, b, 56 * s, 16 * s, 0, 0, 7); x.ellipse(px - 28 * s, b + 6, 34 * s, 12 * s, 0, 0, 7); x.ellipse(px + 30 * s, b + 4, 38 * s, 13 * s, 0, 0, 7); x.fill(); });
  if (ev > .3) for (let i = 0; i < 24; i++) circ(hash(i + 3) * W, 20 + hash(i + 9) * 170, 1.4, `rgba(255,250,225,${((ev - .3) * (.6 + .4 * Math.sin(t * 2 + i))).toFixed(3)})`);
  // far hills (hazy) + near snow
  x.fillStyle = C.mix('#cfe0f5', '#8f8fc2', ev); x.beginPath(); x.moveTo(0, 360);
  for (let i = 0; i <= W; i += 12) x.lineTo(i, 330 + Math.sin(i * .009 + 1.3) * 22); x.lineTo(W, G); x.lineTo(0, G); x.fill();
  x.fillStyle = C.mix('#dfeaf8', '#a9a7d6', ev); x.beginPath(); x.moveTo(0, 390);
  for (let i = 0; i <= W; i += 12) x.lineTo(i, 372 + Math.sin(i * .013 + .4) * 12); x.lineTo(W, G); x.lineTo(0, G); x.fill();
  for (let i = 0; i < 9; i++) { const px = 30 + i * 112 + hash(i) * 30, s = .5 + hash(i + 4) * .3; farFir(px, 372 + Math.sin(px * .013 + .4) * 12 + 6, s, ev); }
  const gg = x.createLinearGradient(0, G - 20, 0, H); gg.addColorStop(0, C.mix('#f8fbff', '#d6d3f0', ev)); gg.addColorStop(1, C.mix('#e3edf9', '#bdb8e3', ev));
  x.fillStyle = gg; x.beginPath(); x.moveTo(0, G); for (let i = 0; i <= W; i += 10) x.lineTo(i, G - 4 + Math.sin(i * .02) * 3); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  // a little path of footprints
  for (let k = 0; k < 9; k++) C.ell(250 + k * 46, 470 + (k % 2) * 10, 7, 3, 'rgba(120,140,190,.28)');
}
function farFir(px, py, s, ev) {
  x.fillStyle = C.mix('#9fb8cf', '#7b7bb0', ev); x.beginPath(); x.moveTo(px, py - 70 * s); x.lineTo(px - 26 * s, py); x.lineTo(px + 26 * s, py); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.moveTo(px, py - 70 * s); x.lineTo(px - 10 * s, py - 44 * s); x.lineTo(px + 10 * s, py - 44 * s); x.closePath(); x.fill();
}
// the six hiding places; each draw(t, o) in world coordinates, o.glow = letter highlight 0..1, o.wig = wiggle
const LET = {
  H: { word: 'House', col: '#e03131', spot: [690, 300, 64], letter: [690, 288] },
  S: { word: 'Snowman', col: '#1c7ed6', spot: [340, 388, 56], letter: [340, 396] },
  T: { word: 'Tree', col: '#2f9e44', spot: [500, 392, 48], letter: [500, 392] },
  M: { word: 'Mailbox', col: '#7048e8', spot: [890, 372, 40], letter: [890, 372] },
  K: { word: 'Kite', col: '#e8590c', spot: [170, 160, 60], letter: [170, 158] },
  B: { word: 'Birdhouse', col: '#c2255c', spot: [828, 296, 50], letter: [828, 306] },
};
function letterMark(L, px, py, t, o = {}) {
  const g = o.glow || 0, wig = o.wig || 0, s = (o.s || 1) * (1 + .22 * g * Math.abs(Math.sin(t * 5)) * wig);
  x.save(); x.translate(px, py); x.rotate((o.rot || 0) + Math.sin(t * 9) * .12 * wig); x.scale(s, s);
  if (g > 0) circ(0, 0, 26, `rgba(255,243,191,${(.8 * g).toFixed(3)})`);
  x.font = C.FONT(o.size || 34); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  x.lineWidth = 5; x.strokeStyle = o.ink || '#ffffff'; x.strokeText(L, 0, 2); x.fillStyle = LET[L].col; x.fillText(L, 0, 2);
  x.restore();
}
function eyes(cx, cy, gap, r, t, off) {
  const bl = (t + off) % 4.2 > 4.05;
  [-gap / 2, gap / 2].forEach(d => { if (bl) { x.strokeStyle = INK; x.lineWidth = 2.2; x.beginPath(); x.moveTo(cx + d - r, cy); x.lineTo(cx + d + r, cy); x.stroke(); }
    else { circ(cx + d, cy, r, INK); circ(cx + d + r * .3, cy - r * .35, r * .35, '#fff'); } });
}
function snowman(t, o = {}) {
  const [px] = [340]; x.save(); x.lineJoin = 'round';
  C.ell(px, G + 2, 50, 7, 'rgba(90,110,170,.2)');
  circ(px, G - 38, 44, '#ffffff', INK, 3); circ(px, G - 104, 32, '#ffffff', INK, 3);
  // arms
  x.strokeStyle = '#6b4423'; x.lineWidth = 4; x.lineCap = 'round'; const wv = Math.sin(t * 1.6) * .25;
  x.beginPath(); x.moveTo(px - 30, G - 92); x.lineTo(px - 66, G - 118 - wv * 20); x.moveTo(px - 56, G - 112 - wv * 16); x.lineTo(px - 64, G - 128 - wv * 16); x.stroke();
  x.beginPath(); x.moveTo(px + 30, G - 92); x.lineTo(px + 64, G - 112); x.stroke();
  // scarf + hat
  x.fillStyle = '#4dabf7'; x.strokeStyle = INK; x.lineWidth = 2.5; rr(px - 30, G - 80, 60, 14, 6); x.fill(); x.stroke();
  x.save(); x.translate(px - 24, G - 74); x.rotate(.35 + Math.sin(t * 1.3) * .08); rr(-6, 0, 14, 34, 5); x.fill(); x.stroke(); x.restore();
  x.fillStyle = '#343a40'; rr(px - 30, G - 140, 60, 8, 3); x.fill(); x.stroke(); rr(px - 20, G - 174, 40, 36, 5); x.fill(); x.stroke();
  x.fillStyle = '#e64980'; x.fillRect(px - 20, G - 148, 40, 7);
  eyes(px, G - 112, 18, 3.6, t, 1.2);
  x.fillStyle = '#ff922b'; x.beginPath(); x.moveTo(px - 2, G - 104); x.lineTo(px + 18, G - 100); x.lineTo(px - 2, G - 97); x.closePath(); x.fill();
  x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.arc(px, G - 98, 9, .4, Math.PI - .4); x.stroke();
  x.restore();
  letterMark('S', ...LET.S.letter, t, { glow: o.glow, wig: o.wig, ink: '#e7f5ff' });
}
function tree(t, o = {}) {
  const px = 500; x.save(); x.lineJoin = 'round';
  C.ell(px, G + 2, 70, 8, 'rgba(90,110,170,.2)');
  x.fillStyle = '#8d5a3b'; x.strokeStyle = INK; x.lineWidth = 3;
  x.beginPath(); x.moveTo(px - 28, G); x.quadraticCurveTo(px - 18, G - 60, px - 16, G - 130); x.lineTo(px + 16, G - 130); x.quadraticCurveTo(px + 18, G - 60, px + 28, G); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(70,40,20,.35)'; x.lineWidth = 2; [[-8, -110, -6, -70], [9, -100, 7, -60]].forEach(([a, b, c2, d]) => { x.beginPath(); x.moveTo(px + a, G + b); x.lineTo(px + c2, G + d); x.stroke(); });
  // crown: three round green puffs with snow caps, gently swaying
  const sw = Math.sin(t * .9) * 2;
  [[-46, -158, 42], [44, -154, 40], [0, -188, 50]].forEach(([a, b, r]) => { circ(px + a + sw, G + b, r, '#5c9e5c', INK, 3); });
  [[-46, -158, 42], [44, -154, 40], [0, -188, 50]].forEach(([a, b, r]) => { x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px + a + sw, G + b - r * .62, r * .78, r * .3, 0, 0, 7); x.fill(); });
  circ(px - 30 + sw, G - 142, 6, '#ff6b6b', INK, 1.5); circ(px + 34 + sw, G - 170, 6, '#ff6b6b', INK, 1.5);
  x.restore();
  // the carved T on the trunk (light wood so it reads on the bark)
  x.save(); x.translate(LET.T.letter[0], LET.T.letter[1]); C.ell(0, 0, 17, 21, '#f1c999', INK, 2); x.restore();
  letterMark('T', ...LET.T.letter, t, { glow: o.glow, wig: o.wig, size: 30, ink: '#fff4e6' });
}
function house(t, o = {}) {
  const px = 690, ev = o.ev || 0; x.save(); x.lineJoin = 'round';
  C.ell(px, G + 2, 110, 8, 'rgba(90,110,170,.2)');
  x.fillStyle = '#ff8787'; x.strokeStyle = INK; x.lineWidth = 3; x.fillRect(px - 92, G - 110, 184, 110); x.strokeRect(px - 92, G - 110, 184, 110);
  // roof with snow
  x.fillStyle = '#6741d9'; x.beginPath(); x.moveTo(px - 112, G - 104); x.lineTo(px, G - 188); x.lineTo(px + 112, G - 104); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px - 112, G - 104); x.lineTo(px, G - 188); x.lineTo(px + 112, G - 104); x.quadraticCurveTo(px + 60, G - 124, px + 30, G - 112); x.quadraticCurveTo(px - 10, G - 130, px - 50, G - 114); x.quadraticCurveTo(px - 90, G - 122, px - 112, G - 104); x.fill(); x.stroke();
  // chimney (no smoke – a little warm glow instead)
  x.fillStyle = '#c92a2a'; rr(px + 44, G - 178, 24, 36, 3); x.fill(); x.stroke(); x.fillStyle = '#ffffff'; rr(px + 40, G - 184, 32, 9, 4); x.fill(); x.stroke();
  // windows (light up in the evening) with little faces of curtains
  [[-58, -70], [58, -70]].forEach(([a, b]) => { x.fillStyle = C.mix('#d0ebff', '#ffe066', ev); rr(px + a - 20, G + b - 18, 40, 36, 5); x.fill(); x.stroke();
    if (ev > .2) circ(px + a, G + b, 30, `rgba(255,230,120,${(.25 * ev).toFixed(3)})`);
    x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(px + a, G + b - 18); x.lineTo(px + a, G + b + 18); x.moveTo(px + a - 20, G + b); x.lineTo(px + a + 20, G + b); x.stroke(); x.lineWidth = 3; });
  // door
  x.fillStyle = '#8d5a3b'; rr(px - 22, G - 64, 44, 64, 10); x.fill(); x.stroke(); circ(px + 12, G - 32, 3.5, '#ffd43b', INK, 1.5);
  // round sign over the door with the H
  x.fillStyle = '#fff4e6'; circ(px, G - 142, 0.1); C.ell(LET.H.letter[0], LET.H.letter[1], 22, 22, '#fff4e6', INK, 2.5);
  x.restore();
  letterMark('H', ...LET.H.letter, t, { glow: o.glow, wig: o.wig, size: 32 });
}
function birdhouse(t, o = {}) {
  const px = 828; x.save(); x.lineJoin = 'round';
  x.fillStyle = '#a9743f'; x.strokeStyle = INK; x.lineWidth = 3; rr(px - 6, G - 110, 12, 110, 3); x.fill(); x.stroke();
  x.fillStyle = '#ffd43b'; rr(px - 30, G - 164, 60, 56, 6); x.fill(); x.stroke();
  x.fillStyle = '#2b8a3e'; x.beginPath(); x.moveTo(px - 40, G - 160); x.lineTo(px, G - 196); x.lineTo(px + 40, G - 160); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px - 40, G - 160); x.lineTo(px, G - 196); x.lineTo(px + 40, G - 160); x.quadraticCurveTo(px + 10, G - 172, px - 40, G - 160); x.fill(); x.stroke();
  circ(px, G - 148, 10, '#5c3a1e', INK, 2);
  // little bird peeking out of the hole now and then
  const pk = clamp(Math.sin(t * .7) * 2 - .6);
  if (pk > 0) { x.save(); x.beginPath(); x.arc(px, G - 148, 10, 0, 7); x.clip(); circ(px, G - 148 + (1 - pk) * 14, 9, '#74c0fc'); circ(px - 3, G - 151 + (1 - pk) * 14, 1.8, INK); circ(px + 3, G - 151 + (1 - pk) * 14, 1.8, INK); x.restore(); }
  // a robin sitting on the roof
  const hop = Math.abs(Math.sin(t * 2.2)) * (Math.sin(t * .5) > .6 ? 4 : 0);
  x.save(); x.translate(px + 18, G - 186 - hop); circ(0, 0, 10, '#8d5a3b', INK, 2); circ(3, 3, 6, '#ff8787'); circ(4, -3, 1.8, INK);
  x.fillStyle = '#ffa94d'; x.beginPath(); x.moveTo(9, -1); x.lineTo(16, 1); x.lineTo(9, 3); x.closePath(); x.fill(); x.restore();
  x.restore();
  letterMark('B', ...LET.B.letter, t, { glow: o.glow, wig: o.wig, size: 28 });
}
function mailbox(t, o = {}) {
  const px = 890; x.save(); x.lineJoin = 'round';
  C.ell(px, G + 2, 34, 6, 'rgba(90,110,170,.2)');
  x.fillStyle = '#495057'; x.strokeStyle = INK; x.lineWidth = 3; rr(px - 5, G - 60, 10, 60, 3); x.fill(); x.stroke();
  x.fillStyle = '#e03131'; x.beginPath(); x.moveTo(px - 30, G - 56); x.lineTo(px - 30, G - 96); x.quadraticCurveTo(px - 30, G - 118, px, G - 118); x.quadraticCurveTo(px + 30, G - 118, px + 30, G - 96); x.lineTo(px + 30, G - 56); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px, G - 116, 24, 6, 0, 0, 7); x.fill();
  // flag goes up and down slowly
  const fl = .5 + .5 * Math.sin(t * .8);
  x.save(); x.translate(px - 30, G - 80); x.scale(-1, 1); x.rotate(-fl * 1.2); x.fillStyle = '#ffd43b'; x.fillRect(0, -3, 24, 6); x.strokeRect(0, -3, 24, 6); x.fillRect(18, -12, 10, 12); x.strokeRect(18, -12, 10, 12); x.restore();
  x.fillStyle = '#ffffff'; rr(px - 18, G - 94, 36, 40, 8); x.fill(); x.stroke();
  x.restore();
  letterMark('M', ...LET.M.letter, t, { glow: o.glow, wig: o.wig, size: 30 });
}
function kite(t, o = {}) {
  const [kx, ky] = LET.K.letter, sw = Math.sin(t * .9) * 6, rot = Math.sin(t * .9) * .08;
  // string down to the snow behind the snowman
  x.strokeStyle = 'rgba(29,53,87,.55)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(kx + sw, ky + 40); x.quadraticCurveTo(kx + 90, ky + 160, 300, G - 4); x.stroke();
  x.save(); x.translate(kx + sw, ky); x.rotate(rot); x.lineJoin = 'round';
  // tail with bows
  x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 44);
  for (let k = 1; k <= 5; k++) x.lineTo(Math.sin(t * 2 + k) * 10, 44 + k * 18); x.stroke();
  for (let k = 1; k <= 4; k++) { const bx2 = Math.sin(t * 2 + k) * 10, by2 = 44 + k * 18; x.fillStyle = ['#ffd43b', '#74c0fc', '#ff8787', '#8ce99a'][k - 1];
    x.beginPath(); x.moveTo(bx2, by2); x.lineTo(bx2 - 9, by2 - 5); x.lineTo(bx2 - 9, by2 + 5); x.closePath(); x.moveTo(bx2, by2); x.lineTo(bx2 + 9, by2 - 5); x.lineTo(bx2 + 9, by2 + 5); x.closePath(); x.fill(); }
  x.fillStyle = '#ffa94d'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -46); x.lineTo(34, 0); x.lineTo(0, 46); x.lineTo(-34, 0); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#ffd8a8'; x.beginPath(); x.moveTo(0, -46); x.lineTo(34, 0); x.lineTo(0, 0); x.closePath(); x.moveTo(0, 46); x.lineTo(-34, 0); x.lineTo(0, 0); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(29,53,87,.5)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, -46); x.lineTo(0, 46); x.moveTo(-34, 0); x.lineTo(34, 0); x.stroke();
  x.restore();
  letterMark('K', kx + sw, ky, t, { glow: o.glow, wig: o.wig, rot, size: 32 });
}
const DRAW = { S: snowman, T: tree, H: house, B: birdhouse, M: mailbox, K: kite };
function picture(t, o = {}) {
  const ev = o.ev || 0;
  sky(t, ev);
  kite(t, o.g && o.g.K || {});
  ['H', 'B', 'M', 'T', 'S'].forEach(L => DRAW[L](t, Object.assign({ ev }, (o.g && o.g[L]) || {})));
  snowfall(t, 12, .4);
}
function snowfall(t, n = 14, a = .45) {
  for (let i = 0; i < n; i++) { const sp = 10 + hash(i + 3) * 14, r = 1.2 + hash(i + 9) * 1.6;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = (hash(i + 1) * (W + 40) + Math.sin(t * .8 + i) * 14) % (W + 40) - 20;
    x.fillStyle = `rgba(255,255,255,${(a * (.55 + hash(i + 5) * .45)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}
function toet(t, o = {}) {
  x.save(); x.translate(o.sx ?? TX, TY); x.scale(TS, TS); x.translate(-98, -460);
  T.truck(Object.assign({ t, dist: o.dist || 0, moving: !!o.moving, bx: 98, happy: true }, o.tk || {}));
  x.restore();
}
// spotlight: dim everything except a round light on (sx, sy)
function spot(px, py, r, k) {
  if (k <= 0) return;
  x.save(); x.fillStyle = `rgba(20,24,60,${(.5 * k).toFixed(3)})`; x.beginPath(); x.rect(0, 0, W, H); x.arc(px, py, r * (1.25 - .25 * ease(k)), 0, Math.PI * 2, true); x.fill('evenodd');
  x.strokeStyle = `rgba(255,236,153,${(.9 * k).toFixed(3)})`; x.lineWidth = 4; x.beginPath(); x.arc(px, py, r * (1.25 - .25 * ease(k)), 0, 7); x.stroke(); x.restore();
}
function tile(L, px, py, k, s = 1) {
  if (k <= 0) return;
  const sc = s * (.6 + .4 * ease(clamp(k * 1.6)));
  x.save(); x.globalAlpha *= clamp(k * 2); x.translate(px, py); x.scale(sc, sc);
  x.fillStyle = 'rgba(40,40,90,.18)'; rr(-38, -34, 80, 80, 18); x.fill();
  x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-40, -40, 80, 80, 18); x.fill(); x.stroke();
  x.strokeStyle = LET[L].col; x.lineWidth = 3; rr(-33, -33, 66, 66, 13); x.stroke();
  x.font = C.FONT(62); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = LET[L].col; x.fillText(L, 0, 4);
  x.restore();
}
// "H is for House" with the first letter of the word coloured
function wordLine(L, py, k, size = 50) {
  if (k <= 0) return;
  const w = LET[L].word + '!', a = `${L} is for `, s = .6 + .4 * ease(clamp(k * 2));
  x.save(); x.globalAlpha = clamp(k * 2); x.font = C.FONT(size); x.textBaseline = 'middle'; x.lineJoin = 'round';
  const wa = x.measureText(a).width, w1 = x.measureText(w[0]).width, wr = x.measureText(w.slice(1)).width, tot = wa + w1 + wr;
  x.translate(W / 2, py); x.scale(s, s); let px = -tot / 2; x.textAlign = 'left';
  [[a, '#ffffff', wa], [w[0], LET[L].col, w1], [w.slice(1), '#ffffff', wr]].forEach(([tx, col, ww]) => {
    x.lineWidth = size / 7; x.strokeStyle = INK; x.strokeText(tx, px, 0); x.lineWidth = size / 16; x.strokeStyle = '#fff'; x.strokeText(tx, px, 0);
    x.fillStyle = col; x.fillText(tx, px, 0); px += ww; });
  x.restore();
}
function dots(u, c, qT, ansT, py = 120, cx = W / 2 + 160) {
  if (TB) return;
  const kp = clamp((u - qT - 1.5) / .3) * clamp((ansT - .1 - u) / .2);
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 3; rr(cx - 62, py - 20, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = qT + 1.6 + k * .8; if (u < a || u > ansT - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(c.t * 6 + k));
    C.ell(cx - 34 + k * 34, py, r, r, INK); }
}
const dotSfx = qT => [0, 1, 2].map(k => [qT + 1.6 + k * .8, 'tick', .3]);

// ---------- rounds ----------
const ORDER = ['H', 'S', 'T', 'M', 'K', 'B'];
const OK = { H: 'You found it!', S: 'Hello, Snowman!', T: 'Well done!', M: 'Great looking!', K: 'Up in the sky!', B: 'Tweet, tweet!' };
const NOTE = { H: 'D6', S: 'E6', T: 'F#6', M: 'A6', K: 'B6', B: 'D7' };
const RD = 16, QT = .8, AT = 6.0;
function roundShot(i) {
  const L = ORDER[i], [spx, spy, sr] = LET[L].spot;
  const sk = u => TB ? 0 : clamp((u - AT) / .5) * clamp((RD - .7 - u) / .5);
  return {
    d: RD, draw: (u, c) => {
      const g = {}; g[L] = { glow: sk(u), wig: u > AT && u < AT + 2.4 ? 1 : 0 };
      picture(c.t, { g });
      toet(c.t, { tk: { mouth: c.talk('toet') } });
      spot(spx, spy, sr, sk(u));
      if (u > AT && u < AT + 1.6) C.sparkles(spx, spy, c.t, 9, sr + 10, '#ffd43b');
    },
    after: (u, c) => {
      if (TB) return;
      const qk = win(u, QT, AT - .1, .3), ak = win(u, AT, RD - .6, .3);
      C.bigText('Can you find the letter…', W / 2, 46, qk, 38, '#ffffff');
      tile(L, W / 2, 120, win(u, QT + .3, RD - .6, .3));
      dots(u, c, QT, AT);
      wordLine(L, 46, ak, 48);
    },
    says: NOTB([['toet', OK[L], AT + 4.6, RD - .8, ...TOETB, 26]]),
    sfx: [[QT, 'tiletap', .35], [QT + .3, 'chime:' + NOTE[L], .3], ...dotSfx(QT), [AT, 'findglow', .4, (spx - 480) / 600], [AT + .05, 'chime:' + NOTE[L], .45], [AT + .1, 'tada', .2],
          ...(L === 'B' ? [[AT + .8, 'tweet', .25, .6]] : [])],
  };
}

St.episode({
  title: ['Letter Hunt!', 76], sub: 'Can You Find It?', accent: '#1c7ed6', cardBg: '#e7f5ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'letters', shift: 0 },
  shots: [
    // 1 – Toet drives into the snowy picture
    { d: 15, draw: (u, c) => {
        const k = ease(clamp((u - 1.0) / 4.5));
        picture(c.t);
        toet(c.t, { sx: lerp(-180, TX, k), moving: u > 1.0 && k < 1, dist: k * 400, tk: { mouth: c.talk('toet') } });
      },
      says: [['toet', 'Letters are hiding!', 5.8, 9.0, ...TOETB, 26], ["toet", "Can you find them?", 9.4, 13.8, ...TOETB, 26]],
      big: NOTB([['Letter Hunt!', 9.6, 14.2, W / 2, 70, 66, '#1c7ed6']]),
      sfx: [[5.6, 'honk', .25], [9.6, 'chime:D6', .3], [9.8, 'twinkle:A6', .2]] },
    ...ORDER.map((L, i) => roundShot(i)),
    // 8 – recap: the six letters
    { d: 17, draw: (u, c) => { picture(c.t); toet(c.t);
        x.fillStyle = 'rgba(231,245,255,.95)'; x.fillRect(0, 0, W, H);
        ORDER.forEach((L, j) => { const t0 = 1.6 + j * 1.7, kk = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.7, px = 130 + j * 140;
          if (kk <= 0) return; if (on) circ(px, 250, 64, 'rgba(255,210,63,.4)');
          tile(L, px, 212, kk, on ? 1.08 : 1);
          if (!TB) { x.save(); x.globalAlpha = kk; x.font = C.FONT(26); x.textAlign = 'center'; x.textBaseline = 'middle';
            const w = LET[L].word; x.fillStyle = LET[L].col; const ww = x.measureText(w).width, w1 = x.measureText(w[0]).width;
            x.textAlign = 'left'; x.fillText(w[0], px - ww / 2, 300); x.fillStyle = INK; x.fillText(w.slice(1), px - ww / 2 + w1, 300); x.restore(); }
        });
      },
      after: (u) => { if (TB) return; C.bigText('You found them all!', W / 2, 96, win(u, .4, 16.6, .4), 54, '#1c7ed6');
        C.bigText('H  S  T  M  K  B', W / 2, 400, win(u, 12.2, 16.6, .3), 44, '#7048e8'); C.bigText('Well done!', W / 2, 466, win(u, 13.0, 16.6, .3), 40, '#2f9e44'); },
      sfx: ORDER.map((L, j) => [1.6 + j * 1.7, 'chime:' + NOTE[L], .35]).concat([[12.2, 'tiletap', .3], [13.0, 'cheer', .3]]) },
    // 9 – evening: windows light up, Toet waves and drives home
    { d: 14, draw: (u, c) => {
        const ev = ease(clamp((u - .3) / 6)) * .85;
        picture(c.t, { ev });
        const dk = ease(clamp((u - 7.4) / 3.0));
        toet(c.t, { sx: lerp(TX, 1100, dk), moving: u > 7.4 && dk < 1, dist: dk * 900, tk: { mouth: c.talk('toet'), night: ev } });
      },
      says: [['toet', 'Bye-bye, letters!', 1.6, 4.4, ...TOETB, 26], ['toet', 'See you soon!', 4.8, 7.2, ...TOETB, 26]],
      sfx: [[1.4, 'twinkle:D6', .2], [7.4, 'honk', .25]] },
  ],
});
