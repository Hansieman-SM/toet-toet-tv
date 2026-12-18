// Kiki the kitten (recurring character, design from ep/en07 / ep/en27) – shared drawing for new episodes.
const C = require('./common');
const { x, circ, ell, INK } = C;
const blinkAt = (t, off = 0) => (t + off) % 4.2 > 4.05;
const cheeks = (cx, cy, r) => { x.fillStyle = 'rgba(255,110,120,.45)'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
const ORANGE = '#ffa94d', STRIPE = '#e8782a';
// ---------- Kiki the kitten (same design as en07): origin = ground under her paws ----------
function kitten(px, gy, t, s, o = {}) {
  x.save(); x.translate(px, gy); x.scale(s * (o.flip ? -1 : 1), s);
  const wag = Math.sin(t * (o.tail || 2.4));
  x.lineCap = 'round'; x.lineJoin = 'round';
  const tailPath = () => { x.beginPath(); x.moveTo(16, -8); x.quadraticCurveTo(42, -10, 40 + wag * 4, -34); x.quadraticCurveTo(38 + wag * 8, -50, 30 + wag * 10, -52); };
  tailPath(); x.strokeStyle = INK; x.lineWidth = 13; x.stroke(); tailPath(); x.strokeStyle = ORANGE; x.lineWidth = 7.5; x.stroke();
  ell(0, -24, 22, 24, ORANGE, INK, 3);
  ell(0, -18, 12, 15, '#fff3e0');
  x.strokeStyle = STRIPE; x.lineWidth = 3; [[-19, -30], [19, -30], [-20, -20], [20, -20]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a + (a < 0 ? 6 : -6), b + 1); x.stroke(); });
  // paws (the right one can reach out to poke)
  ell(-9, -3, 7, 5, '#fff3e0', INK, 2.5);
  const pk = o.poke || 0; ell(9 + pk * 34, -3 - Math.sin(pk * Math.PI) * 8, 7, 5, '#fff3e0', INK, 2.5);
  x.save(); x.translate(0, -58); x.rotate((o.look || 0) * .12);
  [-1, 1].forEach(d => { x.fillStyle = ORANGE; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(d * 21, -6); x.lineTo(d * 17, -29); x.lineTo(d * 4, -17); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#ffc2d1'; x.beginPath(); x.moveTo(d * 17, -9); x.lineTo(d * 16, -22); x.lineTo(d * 9, -15); x.closePath(); x.fill(); });
  ell(0, 0, 25, 21, ORANGE, INK, 3);
  x.strokeStyle = STRIPE; x.lineWidth = 3; [-6, 0, 6].forEach(d => { x.beginPath(); x.moveTo(d, -19); x.lineTo(d, -12); x.stroke(); });
  ell(0, 9, 11, 7, '#fff3e0');
  const lk = (o.look || 0) * 2;
  [-9, 9].forEach(ex => {
    if (blinkAt(t, 1.3)) { x.fillStyle = INK; x.fillRect(ex - 5, -3, 10, 2.5); }
    else { circ(ex, -2, 5.2, '#7bd389', INK, 2); circ(ex + lk, -2, 3, INK); circ(ex + lk + 1.2, -3.6, 1.2, '#fff'); }
  });
  if (o.worried) { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-14, -11); x.lineTo(-5, -9); x.moveTo(14, -11); x.lineTo(5, -9); x.stroke(); }
  x.fillStyle = '#ff8fab'; x.beginPath(); x.moveTo(-3.5, 5); x.lineTo(3.5, 5); x.lineTo(0, 9); x.closePath(); x.fill();
  x.strokeStyle = INK; x.lineWidth = 2;
  if ((o.mouth || 0) > .05) { x.fillStyle = '#c2405a'; x.beginPath(); x.ellipse(0, 13, 4, 2 + o.mouth * 3.5, 0, 0, 7); x.fill(); x.stroke(); }
  else { x.beginPath(); x.moveTo(0, 9); x.quadraticCurveTo(-3, 13, -6, 11); x.moveTo(0, 9); x.quadraticCurveTo(3, 13, 6, 11); x.stroke(); }
  x.lineWidth = 1.5; [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([d, e]) => { x.beginPath(); x.moveTo(d * 12, 8 + e * 1.5); x.lineTo(d * 27, 6 + e * 4); x.stroke(); });
  cheeks(-15, 7, 3.5); cheeks(15, 7, 3.5);
  x.restore();
  x.restore();
}
module.exports = { kitten };
