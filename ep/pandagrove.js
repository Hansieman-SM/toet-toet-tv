// Calm "Snowy Panda Grove" (90-min calm series). Periodic with P seconds (seamless loop).
// A soft pastel bamboo grove on a snowy winter evening: lilac-pink-peach sky with a big round sleepy moon, a few stars, soft misty
// mountains with snow caps and slow drifting mist bands; gentle snowfall all the time. Tall green bamboo stalks at both sides sway
// slowly. A quiet stream runs across the grove with a little wooden arched bridge and two softly glowing paper lanterns.
// Panda mama sits in the snow munching a leafy bamboo stalk (a bite every few seconds, then slow chewing); her cub sits next to her,
// waves now and then and twice per loop rolls slowly through the snow like a little ball and back; a red panda lies on a snowy
// plum-blossom branch, its striped tail swinging; a white crane stands on one leg in the stream and dips its head now and then;
// two little mandarin ducks glide down the stream under the bridge; a snow monkey sits in a steaming hot spring with snow on its
// head, eyes closed (opens them now and then); a tiny pika peeks out of a snow hole. Everything slow; eyes blink; no text.
// Own characters and drawings.
const C = require('../lib/common');
const { x, W, H, clamp, lerp, hash } = C;
const P = 240, TAU = Math.PI * 2;
const DUR = +(process.env.DUR || P);
const T0 = +(process.env.T0 || 0);
const TB = !!process.env.THUMBBG;
const ph = (t, m = 1, o = 0) => Math.sin(TAU * m * t / P + o);
const frac = v => v - Math.floor(v);
const sstep = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const INKE = '#3a3450';
const OUTL = 'rgba(58,48,80,.35)';
const edge = (w = 1.4) => { x.strokeStyle = OUTL; x.lineWidth = w; x.stroke(); };
function glow(cx, cy, r, rgb, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
// blink period must divide 240 so the loop stays seamless
function eye(cx, cy, r, t, o = 0, every = 6, col = INKE) {
  const blink = ((t + o * 1.37) % every) < .2;
  if (blink) { x.strokeStyle = col; x.lineWidth = Math.max(1.2, r * .5); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r * .8, .2, Math.PI - .2); x.stroke(); return; }
  C.circ(cx, cy, r, col); C.circ(cx + r * .35, cy - r * .38, r * .4, '#ffffff');
}
const sleepEye = (cx, cy, r, col = INKE) => { x.strokeStyle = col; x.lineWidth = Math.max(1.3, r * .45); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy - r * .3, r, .35, Math.PI - .35); x.stroke(); };
const smile = (cx, cy, r, w = 2) => { x.strokeStyle = INKE; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.stroke(); };
const cheek = (cx, cy, r) => C.circ(cx, cy, r, 'rgba(255,120,150,.42)');
const pulse = (t, every, a, len) => { const u = (t % every) - a; return u < 0 || u > len ? 0 : Math.sin(Math.PI * u / len); };
const ell = (cx, cy, rx, ry, col, rot = 0) => { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, 7); x.fill(); };
const HZ = 318;            // foot of the far mountains
const SY0 = 446, SY1 = 490; // stream band

// ---------- sky, moon, stars, mountains, mist ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#a3a3d6'); g.addColorStop(.5, '#e2b6d0'); g.addColorStop(1, '#ffdcc2');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 18; i++) { const sx = 90 + hash(i + 40) * 780, sy = 14 + hash(i + 80) * 110; C.circ(sx, sy, .9 + hash(i + 7) * 1, `rgba(255,250,230,${(.3 + .45 * (.5 + .5 * ph(t, 12 + i * 4, i))).toFixed(3)})`); }
  // big round sleepy moon
  const mx = 640, my = 96; glow(mx, my, 80, '255,246,215', .4);
  C.circ(mx, my, 34, '#fff7dc'); C.circ(mx + 9, my - 10, 6, 'rgba(230,215,190,.5)'); C.circ(mx - 14, my + 12, 4, 'rgba(230,215,190,.45)');
  sleepEye(mx - 11, my + 2, 3.6); sleepEye(mx + 11, my + 2, 3.6); smile(mx, my + 11, 4.5, 1.6); cheek(mx - 20, my + 10, 3.2); cheek(mx + 20, my + 10, 3.2);
}
function mountains(t) {
  const peaks = (col, cap, base, pts) => {
    x.fillStyle = col; x.beginPath(); x.moveTo(-20, base);
    pts.forEach(([px, py, w]) => { x.lineTo(px - w, base); x.quadraticCurveTo(px - w * .35, py - 6, px, py); x.quadraticCurveTo(px + w * .35, py - 6, px + w, base); });
    x.lineTo(W + 20, base); x.closePath(); x.fill();
    x.fillStyle = cap; pts.forEach(([px, py, w]) => { x.beginPath(); x.moveTo(px - w * .32, py + (base - py) * .28); x.quadraticCurveTo(px - w * .12, py - 4, px, py);
      x.quadraticCurveTo(px + w * .12, py - 4, px + w * .32, py + (base - py) * .28); x.quadraticCurveTo(px + w * .12, py + (base - py) * .2, px, py + (base - py) * .3);
      x.quadraticCurveTo(px - w * .12, py + (base - py) * .2, px - w * .32, py + (base - py) * .28); x.fill(); });
  };
  peaks('#c4b3d9', '#f6f0fb', HZ, [[120, 170, 150], [360, 150, 170], [820, 160, 170]]);
  // mist band in front of the far peaks (drifts slowly, periodic)
  for (let i = 0; i < 6; i++) { const cx = frac(hash(i + 31) + t / P) * (W + 400) - 200, cy = 236 + (i % 3) * 22;
    ell(cx, cy, 150, 14, 'rgba(255,240,246,.38)'); }
  peaks('#b2a6cf', '#f3eefa', HZ + 8, [[240, 212, 130], [560, 224, 150], [930, 214, 120]]);
  for (let i = 0; i < 5; i++) { const cx = frac(hash(i + 51) - 2 * t / P) * (W + 400) - 200, cy = 284 + (i % 2) * 16;
    ell(cx, cy, 180, 12, 'rgba(255,244,248,.45)'); }
}
// pale bamboo silhouettes far back
function farBamboo(t) {
  for (let i = 0; i < 16; i++) { const bx = 30 + i * 60 + hash(i + 3) * 30, top = 200 + hash(i + 13) * 60, sway = 3 * ph(t, 4 + (i % 3) * 2, i);
    x.strokeStyle = 'rgba(150,185,165,.45)'; x.lineWidth = 5; x.beginPath(); x.moveTo(bx, HZ + 30); x.quadraticCurveTo(bx, top + 60, bx + sway, top); x.stroke();
    for (let k = 0; k < 3; k++) { x.fillStyle = 'rgba(150,190,165,.4)'; x.beginPath(); x.ellipse(bx + sway + (k % 2 ? 10 : -10), top + 18 + k * 26, 12, 4, k % 2 ? .5 : -.5, 0, 7); x.fill(); } }
}
// ---------- snowy ground + stream ----------
function ground(t) {
  const g = x.createLinearGradient(0, HZ, 0, H); g.addColorStop(0, '#eee8f6'); g.addColorStop(1, '#fbf7ff');
  x.fillStyle = g; x.beginPath(); x.moveTo(0, HZ + 14); x.quadraticCurveTo(240, HZ - 4, 480, HZ + 10); x.quadraticCurveTo(720, HZ + 22, W, HZ + 6); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.fill();
  // soft blue snow shadows
  [[200, 400, 120], [690, 380, 150], [420, 520, 160]].forEach(([a, b, w]) => ell(a, b, w, 10, 'rgba(170,180,225,.22)'));
}
function stream(t) {
  const g = x.createLinearGradient(0, SY0, 0, SY1); g.addColorStop(0, '#a7c6e8'); g.addColorStop(1, '#8fb2de');
  x.fillStyle = g; x.beginPath(); x.moveTo(-10, SY0 + 4);
  for (let px = 0; px <= W + 10; px += 40) x.lineTo(px, SY0 + 4 * Math.sin(px * .02));
  for (let px = W + 10; px >= -10; px -= 40) x.lineTo(px, SY1 + 4 * Math.sin(px * .017 + 1));
  x.closePath(); x.fill();
  // snowy lips of the banks
  x.strokeStyle = '#ffffff'; x.lineWidth = 4; x.beginPath(); for (let px = -10; px <= W + 10; px += 40) { const y = SY0 + 4 * Math.sin(px * .02); px ? x.lineTo(px, y) : x.moveTo(px, y); } x.stroke();
  // flowing ripple lines (move right, periodic)
  for (let i = 0; i < 16; i++) { const a = frac(hash(i + 300) + 4 * t / P) * (W + 80) - 40, b = SY0 + 10 + hash(i + 330) * 30, w = 16 + hash(i + 360) * 22;
    x.strokeStyle = `rgba(255,255,255,${(.28 + .2 * ph(t, 20, i)).toFixed(3)})`; x.lineWidth = 1.8; x.beginPath(); x.moveTo(a - w / 2, b); x.quadraticCurveTo(a, b - 2, a + w / 2, b); x.stroke(); }
  // moon reflection
  for (let i = 0; i < 3; i++) { const y = SY0 + 12 + i * 10, w = 24 - i * 5 + 5 * ph(t, 24, i);
    x.strokeStyle = 'rgba(255,246,214,.55)'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(640 - w / 2, y); x.lineTo(640 + w / 2, y); x.stroke(); }
}
// ---------- bridge with paper lanterns ----------
const BRX = 330;
function bridge(t) {
  const l = BRX - 70, r = BRX + 70, top = SY0 - 34;
  // arch underside
  x.fillStyle = '#d98f7c'; x.beginPath(); x.moveTo(l - 10, SY0 + 6); x.quadraticCurveTo(BRX, top - 12, r + 10, SY0 + 6); x.lineTo(r + 2, SY0 + 10); x.quadraticCurveTo(BRX, top + 2, l - 2, SY0 + 10); x.closePath(); x.fill(); edge(1.3);
  // reflection of the arch
  x.strokeStyle = 'rgba(217,143,124,.3)'; x.lineWidth = 3; x.beginPath(); x.moveTo(l, SY1 - 6); x.quadraticCurveTo(BRX, SY1 + 18 + 2 * ph(t, 24), r, SY1 - 6); x.stroke();
  // railing posts + rail
  x.fillStyle = '#c97b69';
  for (let k = 0; k <= 4; k++) { const px = lerp(l, r, k / 4), py = SY0 + 2 - Math.sin(Math.PI * k / 4) * 38; x.fillRect(px - 2.5, py - 18, 5, 18); }
  x.strokeStyle = '#c97b69'; x.lineWidth = 4; x.beginPath(); x.moveTo(l, SY0 - 16); x.quadraticCurveTo(BRX, top - 34, r, SY0 - 16); x.stroke();
  // snow on the rail
  x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.beginPath(); x.moveTo(l + 4, SY0 - 19); x.quadraticCurveTo(BRX, top - 37, r - 4, SY0 - 19); x.stroke();
  // two lantern posts with glowing paper lanterns (soft pulse)
  [[l - 14, -1], [r + 14, 1]].forEach(([px], i) => {
    x.fillStyle = '#8c7a96'; x.fillRect(px - 2, SY0 - 58, 4, 58);
    x.strokeStyle = '#8c7a96'; x.lineWidth = 2; x.beginPath(); x.moveTo(px, SY0 - 58); x.lineTo(px + (i ? -12 : 12), SY0 - 58); x.lineTo(px + (i ? -12 : 12), SY0 - 52); x.stroke();
    const lx = px + (i ? -12 : 12), ly = SY0 - 40 + 1.5 * ph(t, 30, i), sw = .08 * ph(t, 24, i * 2);
    glow(lx, ly, 30, '255,214,150', .42 + .1 * ph(t, 20, i));
    x.save(); x.translate(lx, SY0 - 52); x.rotate(sw); x.translate(0, ly - (SY0 - 52));
    x.fillStyle = '#ffcf9e'; x.beginPath(); x.ellipse(0, 0, 9, 11, 0, 0, 7); x.fill(); edge(1);
    x.strokeStyle = 'rgba(200,120,90,.5)'; x.lineWidth = 1; [-4, 0, 4].forEach(dy => { x.beginPath(); x.moveTo(-8.4, dy); x.lineTo(8.4, dy); x.stroke(); });
    x.fillStyle = '#c97b69'; x.fillRect(-5, -13, 10, 3); x.fillRect(-5, 10, 10, 3);
    x.restore();
  });
}
// ---------- bamboo stalks at both sides ----------
function stalk(bx, by, h, t, i, thick = 12) {
  const sway = 8 * ph(t, 6 + (i % 3) * 2, i * 1.3);
  const segs = 6; let px = bx, py = by;
  for (let s = 0; s < segs; s++) {
    const k0 = s / segs, k1 = (s + 1) / segs;
    const ax = bx + sway * k0 * k0, ay = by - h * k0, cx2 = bx + sway * k1 * k1, cy2 = by - h * k1;
    x.strokeStyle = s % 2 ? '#86c29a' : '#7cb890'; x.lineWidth = thick; x.lineCap = 'butt'; x.beginPath(); x.moveTo(ax, ay); x.lineTo(cx2, cy2 + 2); x.stroke();
    x.strokeStyle = '#5e9c76'; x.lineWidth = thick + 2; x.beginPath(); x.moveTo(cx2 - .5, cy2 + 2); x.lineTo(cx2, cy2); x.stroke();
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(ax - thick * .25, ay - 4); x.lineTo(cx2 - thick * .25, cy2 + 6); x.stroke();
    // snow cap on the node
    if (s % 2 === 1) { x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(cx2, cy2 - 1, thick * .7, 3, 0, Math.PI, 0); x.fill(); }
    // leaf sprays
    if (s >= 2) { const d = (s + i) % 2 ? 1 : -1, lsw = .12 * ph(t, 8 + (s % 2) * 4, i + s);
      x.save(); x.translate(cx2, cy2); x.rotate(d * .5 + lsw);
      for (let q = 0; q < 3; q++) { x.fillStyle = q === 1 ? '#6fb386' : '#8ccc9f'; x.beginPath(); x.ellipse(d * 22, -6 + q * 7, 22, 5, d * (q - 1) * .25, 0, 7); x.fill(); }
      x.restore(); }
    px = cx2; py = cy2;
  }
  x.lineCap = 'round';
}
function bambooSides(t) {
  [[18, 556, 520, 14], [62, 548, 430, 11], [100, 552, 330, 9], [880, 556, 300, 9], [918, 552, 470, 12], [950, 560, 540, 14]].forEach(([a, b, h, th], i) => stalk(a, b, h, t, i, th));
}
// ---------- plum tree branch + red panda ----------
function plumTree(t) {
  x.strokeStyle = '#8c6a72'; x.lineCap = 'round';
  x.lineWidth = 18; x.beginPath(); x.moveTo(840, HZ + 40); x.quadraticCurveTo(830, 260, 846, 190); x.stroke();
  x.lineWidth = 11; x.beginPath(); x.moveTo(842, 214); x.quadraticCurveTo(780, 206, 704, 216); x.stroke();
  x.lineWidth = 6; x.beginPath(); x.moveTo(846, 196); x.quadraticCurveTo(870, 160, 900, 150); x.moveTo(760, 210); x.quadraticCurveTo(740, 180, 722, 172); x.stroke();
  // snow on top of the branch
  x.strokeStyle = '#ffffff'; x.lineWidth = 4; x.beginPath(); x.moveTo(836, 205); x.quadraticCurveTo(780, 198, 708, 208); x.stroke();
  // pink plum blossoms (gently pulsing)
  [[722, 172], [740, 186], [900, 150], [880, 162], [864, 180], [786, 204], [812, 202], [848, 236], [828, 262], [704, 214]].forEach(([a, b], i) => {
    const s = 1 + .08 * ph(t, 12, i);
    for (let k = 0; k < 5; k++) { const an = k / 5 * TAU + i; C.circ(a + Math.cos(an) * 4 * s, b + Math.sin(an) * 4 * s, 3.4 * s, '#ffc3d6'); }
    C.circ(a, b, 2, '#ffe08a'); });
}
function redPanda(t) {
  const cx = 778, cy = 202;
  // tail hanging down, swinging slowly, rings
  const sw = .28 * ph(t, 8);
  x.save(); x.translate(cx + 30, cy + 2); x.rotate(sw);
  for (let k = 0; k < 6; k++) { const yy = 6 + k * 10; ell(Math.sin(k * .4) * 2, yy, 8 - k * .4, 7, k % 2 ? '#f6e0c6' : '#d9734a'); }
  x.restore();
  // body lying along the branch
  ell(cx + 8, cy - 8, 30, 12, '#d9734a'); x.beginPath(); x.ellipse(cx + 8, cy - 8, 30, 12, 0, 0, 7); edge(1.1);
  // paws dangling
  [[-8, 0], [18, 1]].forEach(([d], k) => { x.fillStyle = '#5c4450'; x.beginPath(); x.ellipse(cx + d, cy + 6 + 2 * ph(t, 12, k), 4, 7, 0, 0, 7); x.fill(); });
  // head with lifting tilt every 30 s
  const tilt = .2 * pulse(t, 30, 12, 6);
  x.save(); x.translate(cx - 22, cy - 12); x.rotate(-tilt);
  [[-10, -12], [10, -12]].forEach(([a, b]) => { ell(a, b, 6, 7, '#d9734a'); ell(a, b + 1, 3, 4, '#fff4ea'); });
  ell(0, 0, 15, 12, '#d9734a'); x.beginPath(); x.ellipse(0, 0, 15, 12, 0, 0, 7); edge(1);
  ell(-6, 1, 5, 4, '#fff4ea'); ell(6, 1, 5, 4, '#fff4ea'); ell(0, 5, 6, 4, '#fff4ea');
  eye(-6, -2, 2.4, t, 5, 6); eye(6, -2, 2.4, t, 5.02, 6); C.circ(0, 3, 1.8, INKE); smile(0, 4, 2.4, 1.1);
  x.restore();
}
// ---------- hot spring with a snow monkey ----------
function hotSpring(t) {
  const cx = 150, cy = 402;
  // rocks around the pool
  [[-70, 2, 20], [-48, -12, 16], [-20, -18, 14], [12, -18, 15], [44, -14, 17], [70, 0, 19], [52, 14, 16], [-54, 14, 15]].forEach(([a, b, r]) => {
    ell(cx + a, cy + b, r, r * .75, '#b6abcc'); ell(cx + a, cy + b - r * .5, r * .7, r * .28, '#ffffff'); });
  // water
  ell(cx, cy + 2, 62, 14, '#9ec9e6'); ell(cx, cy, 50, 9, 'rgba(255,255,255,.25)');
  // steam curls rising (periodic)
  for (let i = 0; i < 4; i++) { const k = frac(4 * t / P + i / 4), a = (1 - k) * .45 * Math.sin(Math.PI * Math.min(1, k * 3));
    x.strokeStyle = `rgba(255,255,255,${a.toFixed(3)})`; x.lineWidth = 4; x.lineCap = 'round';
    const sx = cx - 40 + i * 26, sy = cy - 10 - k * 70;
    x.beginPath(); x.moveTo(sx, sy + 16); x.bezierCurveTo(sx - 10, sy + 8, sx + 10, sy, sx, sy - 8); x.stroke(); }
}
function snowMonkey(t) {
  const cx = 150, wl = 404, dip = 3 * pulse(t, 60, 40, 10), bob = 1 * ph(t, 40);
  x.save(); x.beginPath(); x.rect(cx - 80, wl - 90, 160, 90); x.clip();
  x.save(); x.translate(cx, wl + dip + bob);
  // shoulders (grey fur)
  ell(0, -4, 26, 14, '#b4adbf'); x.beginPath(); x.ellipse(0, -4, 26, 14, 0, Math.PI, 0); edge(1);
  // head: fluffy grey with a pink face
  C.circ(0, -28, 18, '#bdb6c8'); [-16, 16].forEach(d => C.circ(d, -26, 6, '#bdb6c8'));
  [-16, 16].forEach(d => C.circ(d, -26, 3.5, '#ffb9b0'));
  ell(0, -25, 12, 11, '#ffb9b0');
  // eyes: closed and relaxed, open now and then
  const open = pulse(t, 48, 20, 6) > .3;
  if (open) { eye(-5, -28, 2.2, t, 7, 6); eye(5, -28, 2.2, t, 7.02, 6); } else { sleepEye(-5, -27, 3); sleepEye(5, -27, 3); }
  C.circ(-2, -22, 1, INKE); C.circ(2, -22, 1, INKE); smile(0, -20, 3, 1.3); cheek(-9, -21, 2.4); cheek(9, -21, 2.4);
  // little pile of snow on the head
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(0, -44, 11, 6, 0, Math.PI, 0); x.fill(); C.circ(-3, -47, 4, '#ffffff'); C.circ(4, -46, 3.4, '#ffffff');
  x.restore(); x.restore();
  // ripples around the monkey
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.6; x.beginPath(); x.ellipse(cx, wl + 1, 30 + 3 * ph(t, 40), 4, 0, 0, Math.PI); x.stroke();
}
// ---------- pandas ----------
function pandaFace(t, o, r, sleepy) {
  // ears
  [-1, 1].forEach(d => C.circ(d * r * .72, -r * .72, r * .34, '#3f3a4f'));
  C.circ(0, 0, r, '#fbfaff'); x.beginPath(); x.arc(0, 0, r, 0, 7); edge(1.2);
  // eye patches (tilted ovals)
  [-1, 1].forEach(d => ell(d * r * .36, -r * .05, r * .24, r * .32, '#3f3a4f', d * -.5));
  if (sleepy) { sleepEye(-r * .36, 0, r * .12, '#ffffff'); sleepEye(r * .36, 0, r * .12, '#ffffff'); }
  else { eye(-r * .36, -r * .05, r * .11, t, o, 8, '#ffffff'); eye(r * .36, -r * .05, r * .11, t, o + .02, 8, '#ffffff');
    C.circ(-r * .36, -r * .05, r * .05, INKE); C.circ(r * .36, -r * .05, r * .05, INKE); }
  ell(0, r * .32, r * .13, r * .09, '#3f3a4f');
  cheek(-r * .62, r * .32, r * .13); cheek(r * .62, r * .32, r * .13);
}
function pandaMama(t) {
  const cx = 560, cy = 440;
  // bite every 8 s: head leans to the stalk, then chewing
  const u = t % 8, bite = u < 1.2 ? Math.sin(Math.PI * u / 1.2) : 0, chew = u > 1.2 && u < 5 ? Math.abs(Math.sin(TAU * u * 1.2)) : 0;
  const breathe = 1 + .015 * ph(t, 40);
  ell(cx, cy + 4, 70, 9, 'rgba(160,165,215,.3)');
  x.save(); x.translate(cx, cy);
  // legs (sitting, soles out)
  [-1, 1].forEach(d => { ell(d * 40, -12, 20, 16, '#3f3a4f'); ell(d * 46, -8, 10, 9, '#8a7d92'); [-5, 0, 5].forEach(q => C.circ(d * 46 + q, -16, 2.6, '#8a7d92')); });
  // body
  x.save(); x.scale(breathe, breathe);
  ell(0, -50, 50, 46, '#fbfaff'); x.beginPath(); x.ellipse(0, -50, 50, 46, 0, 0, 7); edge(1.3);
  // black shoulder band
  x.save(); x.beginPath(); x.ellipse(0, -50, 50, 46, 0, 0, 7); x.clip(); ell(0, -92, 60, 22, '#3f3a4f'); x.restore();
  x.restore();
  // bamboo stalk held in both paws (to the left of her face)
  const sx = -30, sy = -52;
  x.save(); x.translate(sx, sy); x.rotate(-.35);
  x.strokeStyle = '#7cb890'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 30); x.lineTo(0, -70); x.stroke();
  x.strokeStyle = '#5e9c76'; x.lineWidth = 8; [-8, -40].forEach(yy => { x.beginPath(); x.moveTo(-1, yy); x.lineTo(1, yy); x.stroke(); });
  [[-70, -1], [-62, 1], [-50, -1]].forEach(([yy, d], k) => { x.save(); x.translate(0, yy); x.rotate(d * (.7 + .1 * ph(t, 12, k))); ell(d * 14, 0, 15, 4, k % 2 ? '#6fb386' : '#8ccc9f'); x.restore(); });
  x.restore();
  // arms holding the stalk
  ell(-26, -46, 13, 22, '#3f3a4f', .6); ell(22, -44, 12, 20, '#3f3a4f', -.8);
  ell(-34, -60, 9, 8, '#3f3a4f'); ell(-14, -58, 9, 8, '#3f3a4f');
  // head (leans left for a bite)
  x.save(); x.translate(-8 * bite, -104 + 4 * bite); x.rotate(-.18 * bite);
  pandaFace(t, 1, 32, false);
  // mouth: chewing
  x.fillStyle = INKE; x.beginPath(); x.ellipse(0, 18, 3.5, 1.5 + chew * 2.2, 0, 0, 7); x.fill();
  x.restore();
  x.restore();
}
function pandaCub(t) {
  // sits at 650; twice per loop (period 120 s) it rolls slowly to 770 and back, like a ball
  const u = (t % 120) / 120;
  let k = 0;
  if (u > .25 && u < .45) k = sstep((u - .25) / .2); else if (u >= .45 && u < .55) k = 1; else if (u >= .55 && u < .75) k = 1 - sstep((u - .55) / .2);
  const rolling = (u > .25 && u < .45) || (u > .55 && u < .75);
  const cx = lerp(650, 740, k), R = 24;
  const rot = (k * 90) / R;          // angle rolled so far (rolls back the same way)
  const cy = 442;
  ell(cx, cy + 2, 30, 5, 'rgba(160,165,215,.3)');
  x.save(); x.translate(cx, cy - R - 2);
  if (rolling || k > 0) {
    x.rotate(rot);
    // curled-up ball: black legs wrapped around a white body, face peeks out
    C.circ(0, 0, R, '#fbfaff'); x.beginPath(); x.arc(0, 0, R, 0, 7); edge(1.2);
    [[-.9, 1], [.9, 1], [2.4, 1], [-2.4, 1]].forEach(([a]) => ell(Math.cos(a) * R * .8, Math.sin(a) * R * .8, 8, 6, '#3f3a4f', a));
    x.save(); x.translate(0, -R * .2); x.scale(.55, .55); pandaFace(t, 3, 26, false); x.restore();
    x.restore();
    if (rolling) for (let q = 0; q < 4; q++) { const sp = frac(t * .9 + q / 4); C.circ(cx - (k < 1 && u < .5 ? 1 : -1) * (R + sp * 18), cy - 4 - sp * 14, 3 - sp * 2, `rgba(255,255,255,${(.8 * (1 - sp)).toFixed(3)})`); }
    return;
  }
  // sitting cub; waves now and then
  const wave = pulse(t, 40, 8, 4), wv = wave > 0 ? Math.sin(TAU * t * 1.2) : 0;
  [-1, 1].forEach(d => ell(d * 16, R - 4, 10, 8, '#3f3a4f'));
  ell(0, 2, 22, 22, '#fbfaff'); x.beginPath(); x.ellipse(0, 2, 22, 22, 0, 0, 7); edge(1.1);
  x.save(); x.beginPath(); x.ellipse(0, 2, 22, 22, 0, 0, 7); x.clip(); ell(0, -18, 26, 9, '#3f3a4f'); x.restore();
  ell(-16, 4, 7, 11, '#3f3a4f', .4);
  x.save(); x.translate(15, -6); x.rotate(-.6 - wave * (1.6 + .4 * wv)); ell(0, 9, 6.5, 11, '#3f3a4f'); x.restore();
  x.save(); x.translate(0, -26 + .8 * ph(t, 30)); x.rotate(.12 * ph(t, 16)); pandaFace(t, 3, 19, false); smile(0, 9, 2.6, 1.2); x.restore();
  x.restore();
}
// ---------- crane in the stream ----------
function crane(t) {
  const cx = 800, cy = 478, dip = pulse(t, 60, 30, 6), sway = .04 * ph(t, 10);
  // reflection
  x.strokeStyle = 'rgba(255,255,255,.3)'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, cy + 2); x.lineTo(cx + 1, cy + 14); x.stroke();
  x.save(); x.translate(cx, cy); x.rotate(sway);
  // standing leg + tucked leg
  x.strokeStyle = '#6f6680'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -46); x.moveTo(2, -46); x.lineTo(10, -36); x.lineTo(2, -30); x.stroke();
  // body
  ell(4, -62, 24, 16, '#ffffff', -.15); x.beginPath(); x.ellipse(4, -62, 24, 16, -.15, 0, 7); edge(1.1);
  // dark tail feathers
  x.fillStyle = '#4a4458'; x.beginPath(); x.moveTo(22, -66); x.quadraticCurveTo(40, -60, 34, -50); x.quadraticCurveTo(26, -52, 18, -56); x.fill();
  // neck + head: dips down to the water once a minute
  const hx = lerp(-10, -26, dip), hy = lerp(-110, -40, dip);
  x.strokeStyle = '#ffffff'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(-10, -66); x.quadraticCurveTo(-14 - 6 * dip, -88 + 20 * dip, hx, hy + 6); x.stroke();
  x.strokeStyle = '#4a4458'; x.lineWidth = 6; x.beginPath(); x.moveTo(-12, -80 + 12 * dip); x.lineTo(hx + 1, hy + 4); x.stroke();
  C.circ(hx, hy, 8, '#ffffff'); C.circ(hx + 1, hy - 6, 3.5, '#ff8a8a');
  x.fillStyle = '#d9b66a'; x.beginPath(); x.moveTo(hx - 6, hy - 1); x.lineTo(hx - 20, hy + 3 + dip * 6); x.lineTo(hx - 6, hy + 3); x.closePath(); x.fill();
  eye(hx - 1, hy - 1, 1.8, t, 9, 6);
  x.restore();
  if (dip > .9) { x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 1.6; x.beginPath(); x.ellipse(cx - 30, cy - 2, 10, 2.5, 0, 0, 7); x.stroke(); }
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.6; x.beginPath(); x.ellipse(cx, cy, 12, 3, 0, 0, Math.PI); x.stroke();
}
// ---------- mandarin ducks gliding down the stream ----------
function ducks(t) {
  const base = frac(t / P);
  [[0, 0], [.035, 1]].forEach(([d, k]) => {
    const px = (base - d) * (W + 220) - 110 + (base - d < 0 ? W + 220 : 0), py = SY0 + 22 + k * 8 + 1.5 * Math.sin(TAU * t / 4 + k);
    x.save(); x.translate(px, py);
    x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-26, 4); x.lineTo(-8, 3); x.moveTo(-30, 8); x.lineTo(-12, 6); x.stroke();
    ell(0, 0, 16, 9, k ? '#c9a68e' : '#f2a86a'); x.beginPath(); x.ellipse(0, 0, 16, 9, 0, 0, 7); edge(1);
    ell(-2, -2, 9, 5, k ? '#b89480' : '#8fb2de', -.2);
    C.circ(12, -10, 7.5, k ? '#d4b8a6' : '#9b86c6'); ell(13, -9, 5, 3.4, k ? '#f4ece4' : '#fff6ea');
    x.fillStyle = k ? '#a08070' : '#ff8a5c'; x.beginPath(); x.moveTo(18, -9); x.lineTo(25, -8); x.lineTo(18, -6); x.closePath(); x.fill();
    eye(14, -11, 1.8, t, 10 + k, 6); cheek(16, -6, 1.6);
    x.restore();
  });
}
// ---------- pika peeking out of a snow hole ----------
function pika(t) {
  const cx = 470, cy = 522, up = sstep(pulse(t, 40, 14, 12) * 1.6);
  ell(cx, cy, 22, 7, '#c9c2e2');
  if (up > .02) {
    x.save(); x.beginPath(); x.rect(cx - 30, cy - 40, 60, 40); x.clip();
    x.save(); x.translate(cx, cy + 22 - 30 * up);
    ell(0, 0, 15, 13, '#c9a58a'); [-1, 1].forEach(d => { C.circ(d * 10, -11, 5, '#c9a58a'); C.circ(d * 10, -11, 2.6, '#f4c8bf'); });
    eye(-5, -2, 2, t, 12, 6); eye(5, -2, 2, t, 12.02, 6); C.circ(0, 3, 1.4, INKE); cheek(-9, 4, 2); cheek(9, 4, 2);
    x.restore(); x.restore();
  }
  ell(cx, cy + 4, 24, 5, '#ffffff');
}
// ---------- snowfall (periodic) ----------
function snow(t, front) {
  const n = front ? 26 : 40;
  for (let i = 0; i < n; i++) { const sp = (front ? 4 : 3) + (i % 3), r = front ? 2.2 + hash(i + 9) * 1.8 : 1.1 + hash(i + 19) * 1.2;
    const py = frac(hash(i + (front ? 500 : 600)) + sp * t / P) * (H + 20) - 10, px = hash(i + (front ? 520 : 620)) * W + 12 * ph(t, 12 + (i % 4) * 4, i);
    C.circ(px, py, r, `rgba(255,255,255,${front ? .85 : .6})`); }
}

function draw(t0) {
  const lt = t0, t = TB ? +(process.env.STILL || 0) % P : (t0 + T0) % P;
  const lift = process.env.SUBSCRIBE ? 96 * sstep((lt - (DUR - 9.5)) / 3) : 0;
  x.save();
  sky(t);   // sky + moon stay put during the subscribe lift
  x.save(); if (lift) x.translate(0, -lift);
  mountains(t); snow(t, false); farBamboo(t); ground(t);
  plumTree(t); redPanda(t);
  hotSpring(t); snowMonkey(t);
  stream(t); ducks(t); bridge(t);
  pandaMama(t); pandaCub(t); crane(t); pika(t);
  bambooSides(t); snow(t, true);
  x.restore();
  x.restore();
  const fin = process.env.FADE || process.env.FADEIN, fout = process.env.FADE || process.env.FADEOUT;
  const f = Math.max(fin ? clamp(1 - lt / 3) : 0, fout ? clamp((lt - (DUR - 6)) / 6) : 0);
  if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, W, H); }
}
if (require.main === module) C.run(draw, DUR, {});
