// Santa (our own design from ep/learn22_presents.js) on his sleigh with one reindeer – shared drawing for new Christmas videos.
const C = require('./common');
const { x, lerp, rr, circ } = C;
const INK = '#2a2440';
// ---------- Santa on his sleigh with one reindeer (our own design) ----------
function santa(t, o = {}) {
  const talk = o.talk || 0, wave = o.wave || 0, toss = o.toss || 0;
  // sack behind him
  x.fillStyle = '#b5835a'; x.strokeStyle = INK; x.lineWidth = 2.5;
  x.beginPath(); x.moveTo(-58, -12); x.quadraticCurveTo(-70, -46, -46, -58); x.quadraticCurveTo(-30, -62, -24, -46); x.quadraticCurveTo(-18, -24, -26, -12); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = '#7a4f2e'; x.lineWidth = 3; x.beginPath(); x.moveTo(-50, -52); x.lineTo(-30, -50); x.stroke();
  // body
  circ(2, -26, 26, '#d62828', INK, 2.6);
  x.fillStyle = '#ffffff'; rr(-4, -50, 12, 36, 6); x.fill();
  // head + beard
  const hx = 4, hy = -60;
  x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 2.4; x.beginPath();
  [[-12, 6, 11], [0, 12, 13], [12, 6, 11], [-6, 18, 9], [7, 18, 9]].forEach(([a, b, r]) => { x.moveTo(hx + a + r, hy + b); x.arc(hx + a, hy + b, r, 0, 7); });
  x.fill(); x.stroke(); x.beginPath();
  [[-12, 6, 11], [0, 12, 13], [12, 6, 11], [-6, 18, 9], [7, 18, 9]].forEach(([a, b, r]) => { x.moveTo(hx + a + r - 1.5, hy + b); x.arc(hx + a, hy + b, r - 1.5, 0, 7); }); x.fill();
  circ(hx, hy - 4, 15, '#ffd9b8', INK, 2.4);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(hx + 13, hy + 5); x.ellipse(hx + 6, hy + 5, 7, 4, 0, 0, 7); x.moveTo(hx + 1, hy + 5); x.ellipse(hx - 6, hy + 5, 7, 4, 0, 0, 7); x.fill();
  if (talk > 0) { x.fillStyle = '#8a2b3a'; x.beginPath(); x.ellipse(hx, hy + 11, 4, 1.5 + talk * 3.5, 0, 0, 7); x.fill(); }
  else { x.strokeStyle = INK; x.lineWidth = 1.6; x.beginPath(); x.arc(hx, hy + 8.5, 3.5, .3, Math.PI - .3); x.stroke(); }
  circ(hx, hy + 1, 3.4, '#f29a8a');
  x.fillStyle = 'rgba(255,120,130,.45)'; [-10, 10].forEach(e => { x.beginPath(); x.arc(hx + e, hy + 1, 3.2, 0, 7); x.fill(); });
  const bl = (t + .4) % 3.6 > 3.45;
  x.strokeStyle = INK; x.lineWidth = 1.8;
  [-5.5, 5.5].forEach(e => { if (bl) { x.beginPath(); x.moveTo(hx + e - 2.5, hy - 5); x.lineTo(hx + e + 2.5, hy - 5); x.stroke(); }
    else { circ(hx + e, hy - 5, 2.5, INK); circ(hx + e + .8, hy - 6, .8, '#ffffff'); } });
  // hat bending back with a pompom
  x.fillStyle = '#d62828'; x.strokeStyle = INK; x.lineWidth = 2.4;
  const sw = Math.sin(t * 2.2) * 3;
  x.beginPath(); x.moveTo(hx - 15, hy - 16); x.quadraticCurveTo(hx - 6, hy - 48, hx - 26 + sw, hy - 42); x.quadraticCurveTo(hx + 4, hy - 38, hx + 15, hy - 16); x.closePath(); x.fill(); x.stroke();
  circ(hx - 28 + sw, hy - 42, 6, '#ffffff', INK, 2);
  x.fillStyle = '#ffffff'; rr(hx - 17, hy - 21, 34, 9, 4.5); x.fill(); x.stroke();
  // waving / tossing arm (shoulder at 18, -36)
  const ang = toss > 0 ? lerp(.9, -1.5, Math.sin(toss * Math.PI)) : lerp(.9, -1.05 + Math.sin(t * 8) * .35, wave);
  x.save(); x.translate(20, -38); x.rotate(ang);
  x.strokeStyle = INK; x.lineWidth = 13; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.lineTo(22, 0); x.stroke();
  x.strokeStyle = '#d62828'; x.lineWidth = 9; x.beginPath(); x.moveTo(0, 0); x.lineTo(22, 0); x.stroke();
  x.fillStyle = '#ffffff'; x.fillRect(19, -6, 5, 12);
  circ(29, 0, 6.5, '#2d2d3a', INK, 1.6);
  x.restore();
}
function reindeer(t, o = {}) {
  const gal = Math.sin(t * 5);
  x.save(); x.translate(112, -8);
  // legs (tucked, gently 'running' in the air)
  x.strokeStyle = '#7a4a26'; x.lineWidth = 5; x.lineCap = 'round';
  [[-18, 1], [-10, -1], [14, 1], [22, -1]].forEach(([lx, ph]) => { const a = .9 + gal * .35 * ph; x.beginPath(); x.moveTo(lx, 8); x.lineTo(lx + Math.cos(a) * 16 * (lx < 0 ? -1 : 1), 8 + Math.sin(a) * 14); x.stroke(); });
  // body + tail
  x.fillStyle = '#a0693c'; x.strokeStyle = INK; x.lineWidth = 2.4; x.beginPath(); x.ellipse(0, 0, 32, 15, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#f3e3cc'; x.beginPath(); x.ellipse(-32, -6, 6, 4, -.4, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#e9cfa8'; x.beginPath(); x.ellipse(4, 5, 18, 7, 0, 0, 7); x.fill();
  // collar with a gold bell
  x.strokeStyle = '#c92a2a'; x.lineWidth = 5; x.beginPath(); x.moveTo(22, -12); x.lineTo(30, 6); x.stroke();
  circ(31, 10, 4.5, '#ffd23f', INK, 1.6);
  // neck + head
  x.fillStyle = '#a0693c'; x.strokeStyle = INK; x.lineWidth = 2.4;
  x.beginPath(); x.moveTo(20, -8); x.quadraticCurveTo(30, -26, 38, -30); x.lineTo(46, -20); x.quadraticCurveTo(36, -10, 30, 4); x.closePath(); x.fill(); x.stroke();
  x.beginPath(); x.ellipse(46, -30, 14, 11, .2, 0, 7); x.fill(); x.stroke();
  x.fillStyle = '#c49066'; x.beginPath(); x.ellipse(57, -26, 7, 6, .2, 0, 7); x.fill(); x.stroke();
  circ(62, -27, 3.2, '#2d2d3a');
  // antlers
  x.strokeStyle = '#6b4423'; x.lineWidth = 3.2;
  [[40, -38, -1], [48, -40, 1]].forEach(([ax, ay, d]) => { x.beginPath(); x.moveTo(ax, ay); x.lineTo(ax - 6 + d * 3, ay - 16);
    x.moveTo(ax - 3 + d * 1.5, ay - 8); x.lineTo(ax - 12 + d * 2, ay - 12); x.moveTo(ax - 5 + d * 2.5, ay - 13); x.lineTo(ax + 2 + d * 4, ay - 20); x.stroke(); });
  // ear + eye
  x.fillStyle = '#a0693c'; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.ellipse(36, -38, 7, 3.5, -.6, 0, 7); x.fill(); x.stroke();
  const bl = (t + 1.3) % 3.4 > 3.25;
  if (bl) { x.strokeStyle = INK; x.lineWidth = 1.8; x.beginPath(); x.moveTo(45, -33); x.lineTo(51, -33); x.stroke(); }
  else { circ(48, -33, 3, INK); circ(49, -34, 1, '#ffffff'); }
  x.fillStyle = 'rgba(255,120,130,.45)'; x.beginPath(); x.arc(52, -26, 3, 0, 7); x.fill();
  x.restore();
}
function sleigh(cx, cy, t, o = {}) {
  x.save(); x.translate(cx, cy); const s = o.s || 1; x.scale(s, s); x.rotate(o.rot || 0);
  // harness
  x.strokeStyle = '#ffd23f'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(52, -14); x.quadraticCurveTo(80, -2, 112, -10); x.stroke();
  reindeer(t, o);
  santa(t, o);
  // sleigh body
  x.fillStyle = '#c1121f'; x.strokeStyle = INK; x.lineWidth = 2.8; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(-66, -40); x.quadraticCurveTo(-78, -40, -76, -28); x.quadraticCurveTo(-74, 6, -50, 14); x.lineTo(40, 14);
  x.quadraticCurveTo(62, 12, 62, -8); x.quadraticCurveTo(62, -20, 52, -20); x.quadraticCurveTo(46, -10, 34, -10); x.lineTo(-40, -10); x.quadraticCurveTo(-54, -12, -56, -30); x.quadraticCurveTo(-58, -40, -66, -40); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = '#ffd23f'; x.lineWidth = 3; x.beginPath(); x.moveTo(-64, -2); x.quadraticCurveTo(-8, 8, 50, 0); x.stroke();
  circ(-10, 2, 3, '#ffd23f'); circ(16, 3, 3, '#ffd23f');
  // runners
  x.strokeStyle = '#e0a800'; x.lineWidth = 3.4; x.lineCap = 'round';
  x.beginPath(); x.moveTo(-56, 28); x.lineTo(52, 28); x.quadraticCurveTo(72, 28, 70, 14); x.quadraticCurveTo(68, 6, 60, 10); x.stroke();
  x.lineWidth = 3; x.beginPath(); x.moveTo(-36, 14); x.lineTo(-36, 28); x.moveTo(28, 14); x.lineTo(28, 28); x.stroke();
  x.restore();
  // a few sparkles trailing behind
  if (o.trail) for (let k = 0; k < 6; k++) { const px = cx - 80 * s - k * 16 * s, py = cy + 20 * s + Math.sin(t * 5 + k) * 6;
    circ(px, py, (3 - k * .4) * s, `rgba(255,240,170,${(.8 - k * .12).toFixed(2)})`); }
}
module.exports = { santa, reindeer, sleigh, INK };
