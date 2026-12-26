// Learning series #48 (THEMES #46) – Counting (winter): 10 Little Owls, with The Big Four.
// A calm blue winter dusk on the snowy savanna. A big old acacia stretches ONE long snowy bough right across the picture; the
// friends stand underneath and look up. One by one ten little owls (own original design: round egg body, two soft ear tufts, big
// round eyes with sleepy lids, tiny beak, chevron belly feathers, little feet that grip the bough – each its own feather colour and
// its own little knitted bobble scarf) glide in from the moon with slow wing beats, land on their own spot on the bough and say
// "hoo" – ten hoots, ten notes going up. Tray of 10 (owl faces) at the top, big numeral + number word.
// At TEN the owls hoot a small original tune together and blink, recap 1–10, then the moon rises higher, the owls wave their wings and
// the friends say good night and walk off before the subscribe pill.
// New music owls_long (lib/audio_owls.py): slow 4/4 in B-flat – fujara-like overtone flute (new), bandura-like plucked strings (new),
// soft wing-brush swishes (new), bowed low string drone; new sfx owlhoot:NOTE, flap.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash } = C;

const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#22264a';
const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['A#4', 'C5', 'D5', 'D#5', 'F5', 'G5', 'A5', 'A#5', 'C6', 'D6'];   // B-flat major, matches the music
const BODY = ['#b07a4f', '#f1ece2', '#9aa0ab', '#d9773a', '#e9d3a6', '#6f4a33', '#a99ab8', '#cfa86a', '#8a5a44', '#a9bccc'];
const BELLY = ['#f3dcb8', '#ffffff', '#e4e7ec', '#fbd5b3', '#fff4dc', '#c9a487', '#e5dcef', '#f6e3bd', '#d8b49a', '#e3edf5'];
const SCARF = ['#e03131', '#1c7ed6', '#f59f00', '#2f9e44', '#e64980', '#fcc419', '#12b886', '#7048e8', '#ff922b', '#d6336c'];
const POS = { elephant: [96, .6, true], lion: [266, .62, true], rhino: [710, .58, false], buffalo: [866, .58, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const BUBX = { elephant: 190, lion: 310, rhino: 680, buffalo: 790 }, BUBY = 318;
const SEG = 7, FLY0 = .3, ARR = 2.7, LAND = 2.9, OS = 1.0;
const BOUGH = 252;
const SLOT = i => [72 + i * 90.6, BOUGH - 4 + Math.sin(i * .9) * 2];
const MOON = [892, 66];

const walk = (u, a, b, x0, x1) => u < a ? x0 : u > b ? x1 : lerp(x0, x1, ease((u - a) / (b - a)));
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;

// ---------- dusk sky, moon, the long snowy bough ----------
function sky(t, night = 0, moonUp = 0) {
  const g = x.createLinearGradient(0, 0, 0, 400);
  g.addColorStop(0, C.mix('#3b5b9a', '#1b2350', night)); g.addColorStop(.55, C.mix('#8aa6d6', '#40508e', night)); g.addColorStop(1, C.mix('#f3d6d9', '#8a8fc0', night));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 36; i++) { const tw = .5 + .5 * Math.sin(t * 1.3 + i * 2.3);
    circ(hash(i + 21) * W, 10 + hash(i + 57) * 220, 1 + hash(i) * 1.4, `rgba(255,250,225,${((.3 + .55 * night) * (.5 + .5 * tw)).toFixed(3)})`); }
  const [mx, my0] = MOON, my = my0 - 18 * moonUp;
  circ(mx, my, 46, 'rgba(255,246,210,.16)'); circ(mx, my, 34, 'rgba(255,246,210,.22)'); circ(mx, my, 26, '#fff6d6', '#f2d98a', 2);
  circ(mx - 8, my - 6, 4, 'rgba(230,210,150,.5)'); circ(mx + 9, my + 7, 5, 'rgba(230,210,150,.45)'); circ(mx + 5, my - 11, 2.6, 'rgba(230,210,150,.5)');
}
function land(t) {
  S.setT(t);
  S.mountain();
  x.fillStyle = '#c9d6ee'; x.beginPath(); x.moveTo(0, 344); for (let i = 0; i <= W; i += 12) x.lineTo(i, 334 + Math.sin(i * .011 + .4) * 9); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = '#eef3fb'; x.beginPath(); x.moveTo(0, 392); for (let i = 0; i <= W; i += 12) x.lineTo(i, 382 + Math.sin(i * .007 + 2) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  C.ell(W / 2, S.GROUND + 12, 640, 40, '#f3f6fc');
}
function bough(t) {
  x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
  // trunk in the middle that forks into two arms holding up the long bough
  const arm = (x0, x1) => { x.beginPath(); x.moveTo(480 + x0 * .3, 350); x.quadraticCurveTo(480 + x0 * .7, 300, x1, BOUGH + 12); };
  [[-30, 392], [30, 568]].forEach(([d, x1]) => { arm(d, x1); x.strokeStyle = INK; x.lineWidth = 27; x.stroke(); arm(d, x1); x.strokeStyle = '#6e4a32'; x.lineWidth = 21; x.stroke(); });
  x.fillStyle = '#6e4a32'; x.strokeStyle = INK; x.lineWidth = 3;
  x.beginPath(); x.moveTo(448, S.GROUND + 4); x.quadraticCurveTo(462, 400, 462, 344); x.lineTo(498, 344); x.quadraticCurveTo(498, 400, 512, S.GROUND + 4); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#6e4a32'; x.fillRect(463, 330, 34, 22);
  x.strokeStyle = 'rgba(40,25,15,.3)'; x.lineWidth = 2; [472, 488].forEach(a => { x.beginPath(); x.moveTo(a, S.GROUND - 4); x.quadraticCurveTo(a + 2, 400, a, 350); x.stroke(); });
  ell2(480, S.GROUND + 4, 44, 6, 'rgba(255,255,255,.95)');
  const path = () => { x.beginPath(); for (let px = 26; px <= 934; px += 12) { const py = BOUGH + 10 + Math.sin(px * .012) * 3 + Math.pow(Math.abs(px - 480) / 480, 2) * 4; px === 26 ? x.moveTo(px, py) : x.lineTo(px, py); } };
  path(); x.strokeStyle = INK; x.lineWidth = 21; x.stroke(); path(); x.strokeStyle = '#7d5638'; x.lineWidth = 16; x.stroke();
  // little icicles under the bough (they glint now and then)
  [118, 206, 300, 452, 512, 660, 748, 842].forEach((a, k) => { const yy = BOUGH + 18 + Math.sin(a * .012) * 3 + Math.pow(Math.abs(a - 480) / 480, 2) * 4, len = 9 + hash(k + 4) * 9;
    x.fillStyle = '#e7f5ff'; x.strokeStyle = 'rgba(34,38,74,.55)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(a - 4, yy - 2); x.lineTo(a + 4, yy - 2); x.lineTo(a, yy + len); x.closePath(); x.fill(); x.stroke();
    const g = Math.max(0, Math.sin(t * 1.1 + k * 2.3)); if (g > .9) C.sparkles(a, yy + len * .5, t + k, 3, 7, '#ffffff'); });
  // snow on top of the bough
  x.fillStyle = '#ffffff'; x.beginPath();
  for (let px = 26; px <= 934; px += 12) { const py = BOUGH + 2 + Math.sin(px * .012) * 3 + Math.pow(Math.abs(px - 480) / 480, 2) * 4 - 2 * Math.abs(Math.sin(px * .05)); px === 26 ? x.moveTo(px, py) : x.lineTo(px, py); }
  for (let px = 934; px >= 26; px -= 12) x.lineTo(px, BOUGH + 7 + Math.sin(px * .012) * 3 + Math.pow(Math.abs(px - 480) / 480, 2) * 4);
  x.closePath(); x.fill();
  x.restore();
}
const ell2 = (a, b, rx, ry, f) => C.ell(a, b, rx, ry, f);
function snowfall(t, n = 22, a = .75) {
  for (let i = 0; i < n; i++) { const sp = 10 + hash(i + 3) * 14, r = 1.2 + hash(i + 9) * 1.8;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = ((hash(i) * W + Math.sin(t * .6 + i * 1.7) * 14) % W + W) % W;
    x.fillStyle = `rgba(255,255,255,${(a * (.6 + hash(i + 1) * .4)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}

// ---------- a little owl (origin = where the feet grip; about 56 high). o.fly 0..1 (wings out + flapping), o.hoot 0..1, o.wave ----------
function owlFace(i, t, o = {}) {      // head drawn around (0,-34)
  const bl = o.sleep ? 1 : ((t + i * .73) % 4.6 > 4.42 ? 1 : 0) || (o.blink || 0);
  // ear tufts
  [-1, 1].forEach(d => { x.fillStyle = BODY[i]; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(d * 9, -52); x.quadraticCurveTo(d * 15, -64, d * 19, -66); x.quadraticCurveTo(d * 19, -56, d * 16, -48); x.closePath(); x.fill(); x.stroke(); });
  circ(0, -38, 18, BODY[i], INK, 2.2);
  // facial disc
  [-1, 1].forEach(d => circ(d * 7.5, -38, 8.6, BELLY[i], null));
  [-7.5, 7.5].forEach(e => { circ(e, -38, 6.4, '#ffffff', INK, 1.6);
    if (bl) { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.arc(e, -38, 4, .25, Math.PI - .25); x.stroke(); }
    else { circ(e + (o.look || 0), -37.5, 3.8, INK); circ(e + (o.look || 0) + 1.1, -38.8, 1.3, '#ffffff'); } });
  x.fillStyle = '#f2a83b'; x.strokeStyle = INK; x.lineWidth = 1.4; x.beginPath();
  if (o.hoot > .1) { x.ellipse(0, -29, 2.6, 2.2 + 2.2 * o.hoot, 0, 0, 7); x.fillStyle = '#6b2b2b'; x.fill(); x.stroke(); }
  else { x.moveTo(-3, -32); x.lineTo(3, -32); x.lineTo(0, -26); x.closePath(); x.fill(); x.stroke(); }
  x.fillStyle = 'rgba(255,110,130,.35)'; [-13, 13].forEach(e => { x.beginPath(); x.arc(e, -31, 2.6, 0, 7); x.fill(); });
}
function owl(px, py, i, t, o = {}) {
  const s = o.s ?? OS, a = o.alpha ?? 1; if (a <= 0 || s <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(px, py - (o.bob || 0)); x.scale(s * (o.flip ? -1 : 1), s); x.lineCap = 'round'; x.lineJoin = 'round';
  const fly = o.fly || 0, flap = fly > 0 ? Math.sin(t * 7 + i) : 0;
  // wings (behind the body when flying)
  if (fly > 0) [-1, 1].forEach(d => { x.save(); x.translate(d * 12, -26); x.rotate(d * (-.5 - flap * .6) * fly);
    x.fillStyle = C.mix(BODY[i], '#20203a', .18); x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -6); x.quadraticCurveTo(d * 34, -14, d * 40, 4); x.quadraticCurveTo(d * 30, 2, d * 26, 10); x.quadraticCurveTo(d * 18, 6, 0, 10); x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = 'rgba(30,30,60,.35)'; x.lineWidth = 1.2; [14, 22, 30].forEach(q => { x.beginPath(); x.moveTo(d * q, -2); x.lineTo(d * (q + 4), 6); x.stroke(); }); x.restore(); });
  // body
  x.fillStyle = BODY[i]; x.strokeStyle = INK; x.lineWidth = 2.2; x.beginPath(); x.ellipse(0, -20, 16, 21, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = BELLY[i]; x.beginPath(); x.ellipse(0, -16, 10, 14, 0, 0, 7); x.fill();
  x.strokeStyle = C.mix(BODY[i], '#20203a', .3); x.lineWidth = 1.3; [[-4, -20], [4, -20], [0, -14], [-5, -9], [5, -9]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a - 2.4, b - 1.4); x.lineTo(a, b + 1); x.lineTo(a + 2.4, b - 1.4); x.stroke(); });
  // folded wings at the sides (perched) – one can wave
  if (fly <= 0) [-1, 1].forEach(d => { x.save(); x.translate(d * 13, -26); x.rotate(d * (.12 + (d > 0 ? (o.wave || 0) * (1.2 + .35 * Math.sin(t * 8 + i)) : 0)));
    x.fillStyle = C.mix(BODY[i], '#20203a', .15); x.strokeStyle = INK; x.lineWidth = 1.8; x.beginPath(); x.ellipse(d * 2, 8, 6, 14, d * .15, 0, 7); x.fill(); x.stroke(); x.restore(); });
  // feet
  x.strokeStyle = '#e8a33d'; x.lineWidth = 2.6; [-5, 5].forEach(a => { x.beginPath(); x.moveTo(a, -2); x.lineTo(a - 2.5, fly > 0 ? 2 : 1); x.moveTo(a, -2); x.lineTo(a + 2.5, fly > 0 ? 2 : 1); x.stroke(); });
  // little knitted scarf with a bobble end
  x.strokeStyle = INK; x.lineWidth = 7; x.beginPath(); x.moveTo(-13, -21); x.quadraticCurveTo(0, -14, 13, -21); x.stroke();
  x.strokeStyle = SCARF[i]; x.lineWidth = 4.6; x.stroke();
  const sw = Math.sin(t * 2.4 + i) * 2; x.strokeStyle = INK; x.lineWidth = 6; x.beginPath(); x.moveTo(7, -18); x.lineTo(9 + sw, -7); x.stroke(); x.strokeStyle = SCARF[i]; x.lineWidth = 3.6; x.stroke();
  circ(9 + sw, -5, 3, '#ffffff', INK, 1.2);
  owlFace(i, t, o);
  x.restore();
  if (o.hoot > 0 && !o.quiet) { const hx = px + 22 * s, hy = py - (o.bob || 0) - 46 * s; x.strokeStyle = `rgba(255,236,170,${(.9 * o.hoot).toFixed(3)})`; x.lineWidth = 2.2;
    for (let k = 0; k < 2; k++) { const r = 10 + ((t * 20 + k * 9) % 18); x.globalAlpha = clamp(1 - (r - 10) / 18); x.beginPath(); x.arc(hx, hy, r, -.9, .5); x.stroke(); } x.globalAlpha = 1; }
}
function row(n, t, f = () => ({})) { for (let i = 0; i < n; i++) { const [a, b] = SLOT(i); owl(a, b, i, t, f(i)); } }

// ---------- the friends ----------
const sayLevel = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };
function friends(c, st = {}) {
  ORDER.forEach((k, i) => { const [px0, sc, fl] = POS[k], X = st.x || {}, M = st.mv || {}, L = st.lift || {};
    S.actor(ANI[k], X[k] ?? px0, !!M[k], sayLevel(c, k), sc, { flip: st.flipX ? st.flipX[k] : fl, blinkOff: i * .8, phase: i, lift: L[k] || 0 }); });
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.94)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 18, w, 68, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 52;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 27, `rgba(255,210,63,${(.6 * glow).toFixed(3)})`); x.save(); x.translate(cx, cy + 30); x.scale(.82, .82); owlFace(i, 0); x.restore(); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 18, null, 'rgba(34,38,74,.35)', 3); x.setLineDash([]); } }
  x.restore();
}

// ---------- counting timeline ----------
const COUNT_D = 10 * SEG + 1;
const SAY = { 0: ['lion', 'Hello, little owl!', LAND + .5], 1: ['buffalo', 'Hoo, hoo!', LAND + .5], 3: ['elephant', 'What a cozy scarf!', LAND + .5], 4: ['rhino', 'Here comes one more!', .3],
              6: ['lion', 'So many owls!', LAND + .5], 7: ['elephant', 'Who is next?', .3], 9: ['buffalo', 'The last little owl!', .3] };
const countSfx = [], countSays = [];
for (let i = 0; i < 10; i++) { const s = i * SEG, pan = (SLOT(i)[0] - 480) / 600;
  countSfx.push([s + FLY0 + .1, 'flap:' + (ARR - FLY0 - .2).toFixed(2), .3, .6], [s + LAND, `owlhoot:${NOTES[i]}`, .5, pan]);
  if (SAY[i]) { const [who, txt, a] = SAY[i]; countSays.push([who, txt, s + a, s + a + 2.7, BUBX[who], BUBY, 26]); } }
// the owls' own little tune at TEN (original; owl number 1..10, beat)
const TUNE = [[1, 0], [3, 1], [5, 2], [5, 3], [6, 4], [5, 5], [3, 6], [5, 8], [8, 9], [7, 10], [6, 11], [5, 12], [6, 13], [4, 14], [2, 16], [3, 17], [5, 18], [4, 19], [3, 20], [2, 21], [1, 22]];
const TB0 = 1.0, TBE = .5;
const tuneAt = u => i => { let r = 0; for (const [n, b] of TUNE) if (n === i + 1) { const d = u - (TB0 + b * TBE); if (d >= 0 && d < .9) r = Math.max(r, 1 - d / .9); } return r; };

St.episode({
  title: ['10 Little Owls', 70], sub: 'Count with The Big Four', accent: '#4c56d8', cardBg: '#f3f4ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'owls', shift: 0 },
  shots: [
    // 1 – the friends come to the big old tree at dusk
    { d: 14, draw: (u, c) => {
        sky(c.t); land(c.t); bough(c.t);
        const X = { elephant: walk(u, 1.2, 5.4, -170, POS.elephant[0]), lion: walk(u, 1.6, 5.6, -120, POS.lion[0]), rhino: walk(u, 1.4, 5.4, W + 140, POS.rhino[0]), buffalo: walk(u, 1.7, 5.7, W + 170, POS.buffalo[0]) };
        friends(c, { x: X, mv: { elephant: u > 1.2 && u < 5.4, lion: u > 1.6 && u < 5.6, rhino: u > 1.4 && u < 5.4, buffalo: u > 1.7 && u < 5.7 } });
        snowfall(c.t); if (u > 12.0) tray(0, 0, c.t);
      },
      says: [['elephant', 'What a long branch!', 6.0, 8.8, BUBX.elephant + 30, BUBY, 28], ['buffalo', 'Who sits up there?', 9.0, 11.4, BUBX.buffalo, BUBY, 28], ['lion', "Let's count and see!", 11.6, 13.9, BUBX.lion, BUBY, 28]],
      sfx: [[6.1, 'trumpet', .1], [9.1, 'bellow', .08], [10.6, 'hoot', .15, .7], [11.6, 'roar', .06]] },

    // 2 – counting: an owl glides in from the moon, lands on its own spot and hoots
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), w = u - cur * SEG, i = Math.min(cur, 9), on = cur <= 9;
        const L = {}; if (on && w >= LAND && w < LAND + .5) ORDER.forEach((k, j) => { if (j === i % 4) L[k] = Math.sin((w - LAND) / .5 * Math.PI) * 9; });
        sky(c.t, .08 + .05 * i); land(c.t); bough(c.t);
        friends(c, { lift: L });
        row(on ? i : 10, c.t);
        const [ex, ey] = SLOT(i), k = ease(clamp((w - FLY0) / (ARR - FLY0)));
        if (on && w > FLY0 && w < ARR) { const px = lerp(MOON[0] - 20, ex, k), py = lerp(MOON[1] + 40, ey, k) - Math.sin(k * Math.PI) * (40 + (ex < 480 ? 50 : 10));
          owl(px, py, i, c.t, { s: lerp(.55, OS, k), alpha: clamp((w - FLY0) / .3), fly: 1 - clamp((k - .85) / .15) * .7, flip: ex > MOON[0] - 20 }); }
        if (on && w >= ARR) { const hk = clamp((w - LAND + .05) / .15) * clamp((LAND + 1.6 - w) / .5);
          owl(ex, ey, i, c.t, { hoot: hk, bob: w < ARR + .3 ? Math.sin((w - ARR) / .3 * Math.PI) * 4 : 0, fly: w < ARR + .2 ? .3 : 0 }); }
        snowfall(c.t, 18);
        tray(on ? i + (w >= LAND ? 1 : 0) : 10, on && w >= LAND ? clamp(1 - (w - LAND) / 4) : 0, c.t);
        if (on) { const kk = win(w, LAND, SEG - .5, .3); C.bigText(String(i + 1), 480 - 84, 146, kk, 84, SCARF[i]); C.bigText(NUM[i], 480 + 78, 148, kk, 46, '#ffffff'); }
      },
      says: countSays, sfx: countSfx },

    // 3 – TEN little owls hoot a little tune together
    { d: 14, draw: (u, c) => {
        const r = tuneAt(u), all = u > TB0 + 23 * TBE ? clamp((13.4 - u) / .5) : 0;
        sky(c.t, .6, clamp(u / 14) * .4); land(c.t); bough(c.t);
        const L = {}; ORDER.forEach((k, j) => { L[k] = u > 1 && u < 11.6 ? hop(c.t + j * .7, 3.14, 5) : 0; });
        friends(c, { lift: L });
        row(10, c.t, i => { const q = TB ? (i % 3 === 0 ? .9 : 0) : Math.max(r(i), all); return { hoot: q, bob: TB ? (i % 2) * 3 : Math.sin(q * Math.PI) * 5 }; });
        snowfall(c.t, 18);
        if (!TB) { tray(10, clamp(1 - u / 3), c.t); C.bigText('10', 480 - 74, 146, win(u, .2, 13.6, .3), 84, SCARF[0]); C.bigText('TEN', 480 + 80, 148, win(u, .2, 13.6, .3), 46, '#ffffff'); }
      },
      says: TB ? [] : [['buffalo', 'Ten little owls!', .9, 3.9, BUBX.buffalo - 30, BUBY, 28], ['lion', 'Listen to them sing!', 4.6, 7.8, BUBX.lion, BUBY, 28]],
      sfx: TUNE.map(([n, b], k) => [TB0 + b * TBE, `owlhoot:${NOTES[n - 1]}:0.5`, .42, (n - 5.5) / 8, k ? 0 : 11]).concat([[12.2, 'owlhoot:A#4', .3, -.4], [12.25, 'owlhoot:F5', .28, 0], [12.3, 'owlhoot:D6', .24, .4]]) },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f3f4ff'); g.addColorStop(1, '#dfe6ff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 70, win(u, .4, 16.6, .4), 54, '#4c56d8');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25; if (k <= 0) continue;
          const cx = 110 + (i % 5) * 180, cy = 236 + Math.floor(i / 5) * 170;
          if (on) circ(cx, cy - 30, 58 * ease(k), 'rgba(255,215,90,.45)');
          x.strokeStyle = INK; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - 34, cy + 2); x.lineTo(cx + 34, cy + 2); x.stroke(); x.strokeStyle = '#7d5638'; x.lineWidth = 4; x.stroke();
          owl(cx, cy, i, c.t, { s: 1.55 * (.5 + .5 * ease(k)) * (on ? 1.05 : 1), alpha: k, hoot: on ? clamp((t0 + 1.1 - u) / .5) : 0, quiet: true });
          C.bigText(String(i + 1), cx + 62, cy - 70, k, 46, SCARF[i]); }
        C.bigText('Well done!', W / 2, 478, win(u, 14.6, 16.8, .3), 48, '#2f9e44');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `owlhoot:${NOTES[i]}:0.5`, .5]).concat([[14.6, 'cheer', .3]]) },

    // 5 – night: the moon climbs, the owls wave their wings, the friends say good night and walk off
    { d: 18, draw: (u, c) => {
        sky(c.t, 1, .4 + .6 * clamp(u / 10)); land(c.t);
        const up = 0;
        x.save(); x.translate(0, -up); bough(c.t); x.restore();
        const ex = ease(clamp((u - 7.0) / 4.2)), exm = u > 7.0 && ex < 1;
        friends(c, { x: { elephant: lerp(POS.elephant[0], -260, ex), lion: lerp(POS.lion[0], -200, ex), rhino: lerp(POS.rhino[0], 1160, ex), buffalo: lerp(POS.buffalo[0], 1240, ex) },
          mv: { elephant: exm, lion: exm, rhino: exm, buffalo: exm }, flipX: { elephant: false, lion: false, rhino: true, buffalo: true } });
        // the owls wave, then fly off one by one towards the moon (all gone before the end card)
        for (let i = 9; i >= 0; i--) { const [a, b] = SLOT(i), g = ease(clamp((u - 8.4 - (9 - i) * .22) / 1.7));
          if (g <= 0) { owl(a, b, i, c.t, { wave: u > .8 && u < 8.2 ? clamp((u - .8 - i * .12) / .4) * clamp((8.2 - u) / .4) : 0, hoot: u > 3.4 && u < 4.4 && i % 2 ? .6 : 0, quiet: true }); continue; }
          const px = lerp(a, MOON[0] - 30 + i * 3, g), py = lerp(b, MOON[1] + 30, g) - Math.sin(g * Math.PI) * 50;
          owl(px, py, i, c.t, { fly: 1, s: lerp(OS, .4, g), alpha: 1 - clamp((g - .7) / .3), flip: false }); }
        snowfall(c.t, 22);
      },
      says: [['elephant', 'Good night, little owls!', .8, 3.8, BUBX.elephant + 70, BUBY, 28], ['rhino', 'Hoo, hoo!', 4.2, 6.6, BUBX.rhino, BUBY, 28]],
      sfx: [[1.0, 'twinkle', .2], [3.4, 'owlhoot:F5:0.5', .25, -.3], [3.6, 'owlhoot:D5:0.5', .22, .3], [8.5, 'flap:2.6', .25, .4], [9.6, 'flap:2.4', .2, .6], [11.2, 'twinkle:D7', .2, .6], [7.2, 'crunch', .22, -.5], [7.8, 'crunch', .22, .5], [8.4, 'crunch', .2, -.5], [9.0, 'crunch', .2, .5]] },
  ],
});
