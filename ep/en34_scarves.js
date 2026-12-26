// The Big Four – Long or Short? (English story episode). A bright, windy winter morning on the snowy savanna. The friends walk in
// shivering: "Brrr! It's so cold!" Under the big acacia stands a wicker basket full of knitted scarves – Little Mouse pops out:
// "Scarves for everyone!" Round by round two scarves float out of the basket onto a white card, lined up at the left edge so you
// can compare them, and we ask slowly with a 3-dot pause: Ella – "Which scarf is LONG?" (red long / green short) – the long one wraps
// round her neck; Mouse – "Which scarf is SHORT?" (blue short / orange long) – just right for a tiny mouse; Nico – "Which scarf is
// LONG?" (purple long / pink short). Then Leo: "Is there one for me?" – one scarf is left: he pulls and pulls (One! Two! Three! Four!
// Five!) – "The longest scarf!" – it is so long that Leo shares it with Boris: one scarf for two friends, stretched across the snow.
// "Warm and cozy!" Recap card LONG / SHORT, bye-bye, the friends walk off before the subscribe pill.
// Learning moments: long and short (comparing lengths side by side), counting 1–5, sharing.
// New music scarves_long (lib/audio_scarves.py): cosy 3/4 waltz in A – nyckelharpa-like keyed fiddle lead (new), oud-like
// fretless plucked chords (new), balalaika-like plucked bass (new), knitting-needle clicks (new); new sfx yarnpull, scarfwrap.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo, mouse: S.mouse };
const INK = '#1d3557', G = S.GROUND;
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;

const SC = { elephant: .6, lion: .56, rhino: .56, buffalo: .56, mouse: 1.5 };
const HOFF = { elephant: 82, lion: 58, rhino: 78, buffalo: 74 };
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4, mouse: 3.1 };
const STAND = { lion: [82, true], rhino: [192, true], elephant: [776, false], buffalo: [880, false], mouse: [552, false] };
const HBY = { lion: 300, rhino: 300, elephant: 268, buffalo: 296, mouse: 316 };
const MLIFT = 58;                                   // Mouse sits on the basket rim
const QY = 70;
const say = (c, who, k = .45) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * k) : 0; };
const hopH = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const ell = (cx, cy, rx, ry, f, s, lw = 3) => C.ell(cx, cy, rx, ry, f, s, lw);
const standHead = who => STAND[who][0] + (STAND[who][1] ? 1 : -1) * HOFF[who] * SC[who];
const bubX = who => who === 'mouse' ? 520 : standHead(who) + (STAND[who][1] ? 70 : -70);

// ---------- windy winter morning ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, 360);
  g.addColorStop(0, '#74c0fc'); g.addColorStop(.6, '#cfe9ff'); g.addColorStop(1, '#fff6e0');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  ell(800, 96, 58, 58, 'rgba(255,244,200,.45)'); ell(800, 96, 34, 34, '#fff3bf', '#ffd43b', 2);
  for (let i = 0; i < 4; i++) { const px = ((hash(i + 3) * 1300 + t * (14 + i * 4)) % 1300) - 170, py = 50 + hash(i + 11) * 90;
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); [[0, 0, 20], [24, -10, 27], [52, 0, 20]].forEach(([a, b, r]) => { x.moveTo(px + a + r, py + b); x.arc(px + a, py + b, r, 0, 7); }); x.fill(); }
}
function snowyAcacia(px, py, s) {
  S.acacia(px, py, s);
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px - 6 * s, py - 104 * s, 62 * s, 8 * s, 0, 0, 7); x.ellipse(px + 22 * s, py - 101 * s, 36 * s, 6 * s, 0, 0, 7); x.fill();
}
function land(t) {
  S.mountain();
  x.fillStyle = '#e7eef8'; x.beginPath(); x.moveTo(0, 342);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 330 + Math.sin(i * .012 + 1) * 7); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyAcacia(760, 352, .4); snowyAcacia(210, 350, .38);
  x.fillStyle = '#fbfdff'; x.beginPath(); x.moveTo(0, 384);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 376 + Math.sin(i * .008 + .5) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyAcacia(480, 360, .62);
  snowyAcacia(36, 398, .95); snowyAcacia(934, 402, .8);
  ell(W / 2, G + 12, 640, 40, '#eef4fb');
}
// sideways blowing snow (the wind)
function wind(t, n = 24, k = 1) {
  if (k <= 0) return;
  for (let i = 0; i < n; i++) { const sp = 60 + hash(i + 2) * 50, r = 1.3 + hash(i + 4) * 1.7;
    const fx = ((hash(i + 30) * (W + 80) + t * sp) % (W + 80)) - 40, fy = (hash(i + 8) * 520 + t * (8 + hash(i) * 8) + Math.sin(t * 2 + i) * 10) % 540;
    ell(fx, fy, r, r, `rgba(255,255,255,${(.95 * k).toFixed(3)})`, `rgba(110,140,190,${(.35 * k).toFixed(3)})`, 1); }
  if (k > .5) for (let i = 0; i < 3; i++) { const q = ((t * .35 + i / 3) % 1), px = q * (W + 300) - 150, py = 160 + i * 90;
    x.save(); x.globalAlpha = .35 * Math.sin(q * Math.PI); x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.lineCap = 'round';
    x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 40, py - 12, px + 80, py); x.quadraticCurveTo(px + 110, py + 8, px + 120, py - 6); x.stroke(); x.restore(); }
}

// ---------- scarves ----------
const SCARF = {
  red: ['#e03131', '#fff5f5'], green: ['#2f9e44', '#d3f9d8'], blue: ['#1c7ed6', '#d0ebff'], orange: ['#f76707', '#fff4e6'],
  purple: ['#7048e8', '#e5dbff'], pink: ['#e64980', '#ffdeeb'], rainbow: ['#e03131', '#ffffff'],
};
const RAINBOW = ['#e03131', '#f76707', '#fcc419', '#37b24d', '#1c7ed6', '#7048e8'];
// a knitted scarf along a polyline: outline, colour, stripes across, fringe at both ends
function scarfPath(pts, w, col, t, o = {}) {
  if (pts.length < 2) return;
  const [c1, c2] = Array.isArray(col) ? col : SCARF[col];
  x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
  const trace = () => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); };
  trace(); x.strokeStyle = INK; x.lineWidth = w + 5; x.stroke();
  // segments with alternating colour bands (rainbow scarf) or plain + stripes
  let acc = 0; const step = o.step || w * 1.4;
  for (let i = 1; i < pts.length; i++) {
    const [a0, b0] = pts[i - 1], [a1, b1] = pts[i], L = Math.hypot(a1 - a0, b1 - b0); if (L < .01) continue;
    const ux = (a1 - a0) / L, uy = (b1 - b0) / L;
    x.lineCap = 'butt';
    x.strokeStyle = o.rainbow ? RAINBOW[Math.floor(acc / (step * 2)) % 6] : c1; x.lineWidth = w; x.beginPath(); x.moveTo(a0, b0); x.lineTo(a1 + ux * .6, b1 + uy * .6); x.stroke();
    if (o.rainbow) { let d0 = step * 2 - (acc % (step * 2)); while (d0 < L) { const k = Math.floor((acc + d0 + .1) / (step * 2)) % 6; x.strokeStyle = RAINBOW[k]; x.beginPath(); x.moveTo(a0 + ux * d0, b0 + uy * d0); x.lineTo(a1 + ux * .6, b1 + uy * .6); x.stroke(); d0 += step * 2; } }
    else { let d = step - (acc % step); x.strokeStyle = c2; x.lineWidth = Math.max(2, w * .3);
      while (d < L) { const px = a0 + ux * d, py = b0 + uy * d; x.beginPath(); x.moveTo(px - uy * w * .42, py + ux * w * .42); x.lineTo(px + uy * w * .42, py - ux * w * .42); x.stroke(); d += step; } }
    acc += L;
  }
  x.lineCap = 'round';
  // fringe
  if (!o.noFringe) [[pts[0], pts[1]], [pts[pts.length - 1], pts[pts.length - 2]]].forEach(([e, n], j) => {
    if (o.fringe === 'end' && j === 0) return;
    const L = Math.hypot(e[0] - n[0], e[1] - n[1]) || 1, ux = (e[0] - n[0]) / L, uy = (e[1] - n[1]) / L, fl = w * .55;
    for (let k = -2; k <= 2; k++) { const px = e[0] + (-uy) * k * w * .2, py = e[1] + ux * k * w * .2, sw = Math.sin(t * 5 + k + j) * 1.5;
      x.strokeStyle = INK; x.lineWidth = 3.6; x.beginPath(); x.moveTo(px, py); x.lineTo(px + ux * fl - uy * sw, py + uy * fl + ux * sw); x.stroke();
      x.strokeStyle = o.rainbow ? RAINBOW[(k + 2 + j * 3) % 6] : c1; x.lineWidth = 2; x.beginPath(); x.moveTo(px, py); x.lineTo(px + ux * fl - uy * sw, py + uy * fl + ux * sw); x.stroke(); }
  });
  x.restore();
}
// flat scarf lying on the card: left end at x0, length len, a soft wave
function scarfFlat(x0, y, len, col, t, o = {}) {
  const pts = []; const n = Math.max(6, Math.round(len / 14));
  for (let i = 0; i <= n; i++) { const q = i / n; pts.push([x0 + q * len, y + Math.sin(q * len / 70 + t * 2.2) * 3]); }
  scarfPath(pts, o.w || 30, col, t, o);
}
// worn scarf: local points in the animal's own coordinates (as drawn, facing left) -> world
const NECK = {
  lion: { collar: [[-100, -52], [-80, -38], [-58, -33], [-36, -38], [-18, -50]], tail: [-42, -38], w: 22 },
  elephant: { collar: [[-116, -100], [-98, -90], [-76, -88], [-52, -94], [-30, -104]], tail: [-56, -92], w: 24 },
  rhino: { collar: [[-52, -102], [-40, -88], [-36, -68], [-40, -48]], tail: [-40, -54], w: 22 },
  buffalo: { collar: [[-46, -106], [-36, -90], [-33, -70], [-38, -52]], tail: [-38, -58], w: 22 },
  mouse: { collar: [[-24, -9], [-17, -5.5], [-9, -5.5], [-2, -9]], tail: [-11, -6], w: 6 },
};
const toW = (who, px, lift, flip) => ([a, b]) => [px + (flip ? -1 : 1) * SC[who] * a, G - lift + SC[who] * b];
function worn(who, px, flip, lift, len, col, t, o = {}) {
  const N = NECK[who], tw = toW(who, px, lift, flip), [ax, ay] = N.tail, sw = k => Math.sin(t * 2.4 + k + px) * (who === 'mouse' ? 1 : 4);
  let tail;
  if (len === 'short') tail = [[ax, ay], [ax + 3 + sw(1), ay + (who === 'mouse' ? 3 : 18)], [ax + 1 + sw(2), ay + (who === 'mouse' ? 5.5 : 32)]];
  else tail = [[ax, ay], [ax + 4 + sw(1), ay * .55], [ax + 2 + sw(2), -4], [ax - 26, -2], [ax - 58 + sw(3) * .5, -3]];
  const k = o.alpha ?? 1; if (k <= 0) return;
  x.save(); x.globalAlpha *= k;
  scarfPath(tail.map(tw), N.w * SC[who], col, t, { fringe: 'end', rainbow: o.rainbow });
  scarfPath(N.collar.map(tw), N.w * SC[who] * 1.15, col, t, { noFringe: true, rainbow: o.rainbow });
  x.restore();
}

// the wicker basket (in front of the acacia)
const BK = [480, G];
function basket(t, o = {}) {
  const [cx, by] = BK;
  x.save(); x.translate(cx, by); x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round';
  ell(0, 4, 100, 9, 'rgba(90,110,150,.22)');
  // scarf ends sticking out (only those still in the basket)
  (o.inside || []).forEach(([col, a, h], k) => { const sw = Math.sin(t * 3 + k) * 4;
    scarfPath([[a, -54], [a + sw * .5, -54 - h * .5], [a + sw, -54 - h]], 18, col, t, { fringe: 'end', rainbow: col === 'rainbow' }); });
  x.fillStyle = '#c98b4a'; x.beginPath(); x.moveTo(-82, -60); x.lineTo(82, -60); x.lineTo(70, 0); x.lineTo(-70, 0); x.closePath(); x.fill(); x.stroke();
  x.save(); x.clip(); x.strokeStyle = '#9c6230'; x.lineWidth = 3;
  for (let i = -6; i <= 6; i++) { x.beginPath(); x.moveTo(i * 14, -62); x.lineTo(i * 12, 2); x.stroke(); }
  for (let j = 0; j < 4; j++) { x.beginPath(); for (let i = -90; i <= 90; i += 7) x.lineTo(i, -48 + j * 14 + Math.sin(i * .45 + j * 1.6) * 2.5); x.stroke(); }
  x.restore();
  x.fillStyle = '#b5773c'; rr(-88, -66, 176, 14, 7); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(-30, -66, 40, 4, 0, 0, 7); x.ellipse(40, -66, 30, 3, 0, 0, 7); x.fill();
  x.restore();
}
const INSIDE0 = [['red', -56, 26], ['green', -30, 18], ['blue', -6, 22], ['orange', 18, 30], ['purple', 40, 20], ['pink', 60, 16], ['rainbow', 4, 10]];

// ---------- the Big Four + Mouse ----------
function walker(who, px, flip, c, o = {}) {
  if (who !== 'mouse') ell(px, G + 3, 90 * SC[who], 7, 'rgba(90,100,140,.2)');
  S.actor(ANI[who], px, !!o.moving, o.act ?? say(c, who), SC[who], { flip, blinkOff: BLINK[who], phase: BLINK[who], lift: o.lift || 0, noShadow: true, alpha: o.alpha });
}
const shiver = (t, on) => on ? Math.abs(Math.sin(t * 22)) * 2.2 : 0;

// 3-dot pause pill under a question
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

// rounds: who, which is asked, the two scarves [colour, length], top row first
const ROUNDS = [
  { who: 'elephant', ask: 'long', A: ['red', 'long'], B: ['green', 'short'], find: 'I want a scarf too!', happy: 'Long and warm!' },
  { who: 'mouse', ask: 'short', A: ['orange', 'long'], B: ['blue', 'short'], find: 'Me next, please!', happy: 'Just right for me!' },
  { who: 'rhino', ask: 'long', A: ['pink', 'short'], B: ['purple', 'long'], find: 'Can I have one?', happy: 'So cozy!' },
];
const LEN = { long: 380, short: 140 };
const CARD = [250, 156, 460, 184], ROWY = [214, 290], X0 = 290;
// who wears what after round i (index of rounds done)
function wearList(done) {
  const out = []; ROUNDS.forEach((r, j) => { if (j < done) { const pick = r.A[1] === r.ask ? r.A : r.B; out.push([r.who, pick[1], pick[0]]); } }); return out;
}
function cast(c, done, o = {}) {
  const wl = wearList(done), lift = o.lift || {}, sh = o.shiver || {};
  ['lion', 'rhino', 'elephant', 'buffalo'].forEach(w => {
    const px = (o.x && o.x[w]) ?? STAND[w][0], L = (lift[w] || 0) + shiver(c.t + px, sh[w]);
    walker(w, px, STAND[w][1], c, { lift: L, moving: o.mv && o.mv[w] });
    wl.filter(q => q[0] === w).forEach(([, len, col]) => worn(w, px, STAND[w][1], L, len, col, c.t, { alpha: o.wa && o.wa[w] !== undefined ? o.wa[w] : 1 }));
    if (o.extra) o.extra(w, px, L);
  });
}
function mouseOnBasket(c, done, o = {}) {
  const lift = MLIFT + (o.lift || 0), a = o.alpha ?? 1; if (a <= 0) return;
  walker('mouse', STAND.mouse[0], false, c, { lift, alpha: a });
  wearList(done).filter(q => q[0] === 'mouse').forEach(([, len, col]) => worn('mouse', STAND.mouse[0], false, lift, len, col, c.t, { alpha: (o.wa ?? 1) * a }));
}
function scene(t) { S.setT(t); sky(t); land(t); }
function inBasket(done, finale = 0) {
  const taken = new Set(); ROUNDS.forEach((r, j) => { if (j < done) { taken.add(r.A[0]); taken.add(r.B[0]); } });
  return INSIDE0.filter(([col]) => col === 'rainbow' ? !finale : !taken.has(col));
}

// one round (16 s): friend asks → two scarves float onto the card → question + dots → answer → it flies to the friend's neck
const RD = 16, QT = 3.8, AT = 8.6;
function roundShot(i) {
  const r = ROUNDS[i], who = r.who, flip = STAND[who][1];
  const rows = [r.A, r.B], pickRow = r.A[1] === r.ask ? 0 : 1, pick = rows[pickRow];
  const neckW = () => { const N = NECK[who], lift = who === 'mouse' ? MLIFT : 0; return toW(who, STAND[who][0], lift, flip)(N.tail); };
  return {
    d: RD, draw: (u, c) => {
      scene(c.t);
      basket(c.t, { inside: inBasket(i).filter(([col]) => u < 2.6 || (col !== r.A[0] && col !== r.B[0])) });
      const hop = u > AT + .2 && u < AT + 1.6 ? hopH(c.t, 6, 7) : 0, hop2 = u > 12.2 && u < 13.6 ? hopH(c.t, 6, 6) : 0;
      cast(c, i, { lift: { [who]: hop + hop2 }, wa: { [who]: 1 } });
      mouseOnBasket(c, i, { lift: who === 'mouse' ? hop + hop2 : 0 });
      if (i < 3 && u > 12.0) worn(who, STAND[who][0], flip, (who === 'mouse' ? MLIFT : 0) + hop2, pick[1], pick[0], c.t, { alpha: clamp((u - 12.0) / .4) });
      if (u > 12.0 && u < 13.6) { const [a, b] = neckW(); C.sparkles(a, b, c.t, 7, 34, '#ffd43b'); }
      wind(c.t, 14, .6);
    },
    after: (u, c) => {
      // the card with the two scarves
      const ck = TB ? 1 : clamp((u - 2.7) / .35) * clamp((11.6 - u) / .4);
      if (ck > 0) { x.save(); x.globalAlpha = ck; x.fillStyle = 'rgba(255,255,255,.95)'; x.strokeStyle = INK; x.lineWidth = 4; rr(...CARD, 26); x.fill(); x.stroke();
        x.strokeStyle = 'rgba(29,53,87,.25)'; x.setLineDash([6, 6]); x.lineWidth = 2; x.beginPath(); x.moveTo(X0 - 2, CARD[1] + 18); x.lineTo(X0 - 2, CARD[1] + CARD[3] - 18); x.stroke(); x.setLineDash([]); x.restore(); }
      rows.forEach(([col, len], j) => {
        const isPick = j === pickRow, y = ROWY[j], L = LEN[len];
        if (TB) { scarfFlat(X0, y, L, col, c.t); return; }
        const fk = clamp((u - (2.6 + j * .35)) / .85); if (fk <= 0) return;
        // out of the basket onto the card
        let cx = lerp(BK[0] - 20, X0, ease(fk)), cy = lerp(BK[1] - 70, y, ease(fk)) - Math.sin(fk * Math.PI) * 50, s = lerp(.25, 1, ease(fk)), a = 1;
        if (u > 11.2) { const k = ease(clamp((u - 11.2) / .9));
          if (isPick) { const [nx, ny] = neckW(); cx = lerp(X0, nx - L * .5 * lerp(1, .2, k), k); cy = lerp(y, ny, k); s = lerp(1, .2, k); a = 1 - clamp((u - 11.8) / .3); }
          else { cx = lerp(X0, BK[0] - L * .1, k); cy = lerp(y, BK[1] - 60, k) - Math.sin(k * Math.PI) * 40; s = lerp(1, .2, k); a = 1 - clamp((u - 11.7) / .4); } }
        if (a <= 0) return;
        const glow = isPick && u > AT && u < 11.4 ? clamp((u - AT) / .3) : 0, shake = !isPick && u > AT && u < AT + .8 ? Math.sin(c.t * 30) * 3 : 0;
        x.save(); x.globalAlpha *= a * (ck > 0 || u > 11 ? 1 : clamp(fk * 3));
        if (glow > 0) { x.fillStyle = `rgba(255,212,59,${(.45 * glow).toFixed(3)})`; rr(cx - 14, cy - 26, L * s + 30, 52, 26); x.fill(); }
        x.translate(cx, cy + shake); x.scale(s, s); scarfFlat(0, 0, L, col, c.t); x.restore();
        if (glow > 0 && u < AT + 1.4) C.sparkles(cx + L / 2, cy, c.t, 8, L * .45, '#ffd43b');
      });
      dots(u, c, QT, AT);
    },
    big: NOTB([big(`Which scarf is ${r.ask.toUpperCase()}?`, QT, AT - .15, '#1971c2', 50), big(r.ask === 'long' ? 'This one is LONG!' : 'This one is SHORT!', AT, 11.4, r.ask === 'long' ? '#e8590c' : '#0c8599', 54)]),
    says: NOTB([[who, r.find, .3, 2.6, bubX(who), HBY[who], 28], [who, r.happy, 12.3, 15.4, bubX(who), HBY[who], 28]]),
    sfx: [[.3, who === 'elephant' ? 'trumpet' : who === 'rhino' ? 'snort' : 'squeak', who === 'mouse' ? .2 : .08, (STAND[who][0] - 480) / 600],
          [2.6, 'yarnpull', .3], [2.95, 'yarnpull', .25], [QT, 'twinkle:A6', .25], ...dotSfx(QT), [AT, 'chime:A6', .45], [AT + .05, 'tada', .25],
          [11.3, 'whoosh', .2], [12.0, 'scarfwrap', .45, (STAND[who][0] - 480) / 600], [12.1, 'twinkle:E7', .2], [12.4, 'cheer', .15]],
  };
}

// ---------- finale: Leo pulls the very last scarf – it is the longest! – and shares it with Boris ----------
const PULL = [4.2, 5.6, 7.0, 8.4, 9.8];
const leoX = u => { let px = u < .6 ? 82 : u < 3.2 ? lerp(82, 330, ease((u - .6) / 2.6)) : 330; PULL.forEach(p => { px -= 49.6 * ease(clamp((u - p) / .7)); }); return px; };
const LEO_NECK = () => toW('lion', 82, 0, true)(NECK.lion.tail), BOR_NECK = () => toW('buffalo', 880, 0, false)(NECK.buffalo.tail);
function groundScarf(u, t) {      // from the basket over the snow to Leo's mouth
  const lx = leoX(u), mouth = [lx + 58 * SC.lion + 4, G - 74 * SC.lion + 6];
  const pts = [[BK[0] - 30, BK[1] - 62], [BK[0] - 60, BK[1] - 30], [BK[0] - 86, G - 4]];
  for (let gx = BK[0] - 120; gx > mouth[0] + 26; gx -= 34) pts.push([gx, G - 2 + Math.sin(gx * .09 + t * 1.5) * 3]);
  pts.push([mouth[0] + 14, G - 14], mouth);
  return pts;
}
function swag(t) {
  const [a, b] = LEO_NECK(), [c2, d] = BOR_NECK(), pts = [];
  for (let i = 0; i <= 40; i++) { const q = i / 40; pts.push([lerp(a, c2, q), lerp(b, d, q) + Math.sin(q * Math.PI) * 30 + Math.sin(q * 18 + t * 2) * 2]); }
  return pts;
}
function finale() {
  return {
    d: 28, draw: (u, c) => {
      scene(c.t);
      basket(c.t, { inside: u < 3.6 ? inBasket(3) : [] });
      const lx = leoX(u), pulling = PULL.some(p => u > p && u < p + .7), walking = u > .6 && u < 3.2;
      const sk = clamp((u - 16.6) / 1.4);                  // 0 = lying on the snow, 1 = shared swag
      const hop = k => u > 21.6 && u < 26.4 ? hopH(c.t + k, 5, 7) : 0;
      // everyone except Leo
      ['rhino', 'elephant', 'buffalo'].forEach((w, k) => { const L = hop(k + 1);
        walker(w, STAND[w][0], STAND[w][1], c, { lift: L });
        wearList(3).filter(q => q[0] === w).forEach(([, len, col]) => worn(w, STAND[w][0], STAND[w][1], L, len, col, c.t)); });
      mouseOnBasket(c, 3, { lift: u > 21.6 && u < 26.4 ? hopH(c.t + 4, 6, 6) : 0 });
      // the long rainbow scarf
      if (u > 3.6 && sk < 1) { x.save(); x.globalAlpha = 1 - sk; scarfPath(groundScarf(u, c.t), 18, 'red', c.t, { rainbow: true, fringe: 'end' }); x.restore(); }
      walker('lion', lx, true, c, { moving: walking || pulling, lift: hop(0) });
      if (sk > 0) { x.save(); x.globalAlpha = sk;
        scarfPath(swag(c.t).map(([a, b], i, arr) => [a, b - (i < 20 ? hop(0) * (1 - i / 20) : hop(3) * ((i - 20) / 20))]), 13, 'red', c.t, { rainbow: true, noFringe: true });
        worn('lion', 82, true, hop(0), 'short', 'red', c.t, { rainbow: true }); worn('buffalo', 880, false, hop(3), 'short', 'red', c.t, { rainbow: true });
        x.restore();
        if (u < 18.6) { const [a, b] = LEO_NECK(), [c2, d] = BOR_NECK(); C.sparkles(a, b, c.t, 6, 30, '#ffd43b'); C.sparkles(c2, d, c.t, 6, 30, '#ffd43b'); } }
      if (u > 11.2 && u < 12.6) C.sparkles(300, 440, c.t, 10, 170, '#ffd43b');
      wind(c.t, 14, .5);
    },
    big: NOTB([...['One!', 'Two!', 'Three!', 'Four!', 'Five!'].map((w, k) => big(w, PULL[k], PULL[k] + 1.3, '#e8590c', 66)),
               big('The longest scarf!', 11.2, 15.4, '#7048e8', 60), big('Warm and cozy!', 21.8, 26.8, '#e03131', 64)]),
    says: NOTB([['lion', 'Is there one for me?', .4, 3.4, (u, c) => Math.max(leoX(u) + 90, 200), HBY.lion, 28],
                ['buffalo', "It's sooo long!", 12.0, 15.0, bubX('buffalo'), HBY.buffalo, 28],
                ['lion', "Let's share, Boris!", 15.4, 18.0, bubX('lion') + 40, HBY.lion, 28],
                ['buffalo', 'Thank you, Leo!', 18.4, 21.2, bubX('buffalo'), HBY.buffalo, 28]]),
    sfx: [[.4, 'roar', .04, -.5], ...PULL.flatMap((p, k) => [[p, 'yarnpull', .4, -.2], [p + .1, `chime:${['A5', 'B5', 'C#6', 'E6', 'F#6'][k]}`, .35, 0]]),
          [11.2, 'tada', .35], [11.4, 'twinkle:A6', .3], [12.0, 'bellow', .05, .6], [15.4, 'roar', .04, -.6], [16.8, 'scarfwrap', .45, -.6], [17.2, 'scarfwrap', .4, .6],
          [17.3, 'twinkle:E7', .25], [18.4, 'bellow', .05, .6], [21.8, 'cheer', .3], [22.0, 'laugh', .2]],
  };
}

const ALLWEAR = (w, px, L, t, o = {}) => {
  if (w === 'lion' || w === 'buffalo') worn(w, px, STAND[w][1], L, 'short', 'red', t, { rainbow: true, alpha: o.alpha });
};

St.episode({
  title: ['Long or Short?', 76], sub: 'The Big Four', accent: '#1971c2', cardBg: '#f1f8ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'scarves', shift: 0 },
  thumb: ['Long or Short?', 'The Big Four'],
  shots: [
    // 0 – windy winter morning: the friends walk in shivering and find a basket; Mouse pops out
    { d: 16, draw: (u, c) => {
        scene(c.t);
        basket(c.t, { inside: inBasket(0) });
        const wk = ease(clamp(u / 4.0)), mv = u < 4.0, sh = u > 4.0 && u < 9.5;
        const X = { lion: lerp(-120, STAND.lion[0], wk), rhino: lerp(-60, STAND.rhino[0], wk), elephant: lerp(1100, STAND.elephant[0], wk), buffalo: lerp(1180, STAND.buffalo[0], wk) };
        cast(c, 0, { x: X, mv: { lion: mv, rhino: mv, elephant: mv, buffalo: mv }, shiver: { lion: sh, rhino: sh, elephant: sh, buffalo: sh } });
        const pk = ease(clamp((u - 9.8) / .6));
        if (pk > 0) mouseOnBasket(c, 0, { lift: -30 * (1 - pk), alpha: pk });
        if (u > 9.8 && u < 11.2) C.sparkles(BK[0], BK[1] - 70, c.t, 8, 70, '#ffffff');
        wind(c.t, 26, 1);
      },
      says: NOTB([['elephant', "Brrr! It's so cold!", 4.4, 7.0, bubX('elephant'), HBY.elephant, 28], ['lion', 'Look! A basket!', 7.2, 9.6, bubX('lion') + 20, HBY.lion, 28],
                  ['mouse', 'Scarves for everyone!', 10.2, 13.0, bubX('mouse'), HBY.mouse, 28], ['buffalo', 'Ooh, scarves!', 13.2, 15.6, bubX('buffalo'), HBY.buffalo, 28]]),
      sfx: [[.2, 'gust:3.5', .3], [.3, 'crunch', .25, -.6], [.9, 'crunch', .25, .6], [1.5, 'crunch', .25, -.5], [2.1, 'crunch', .25, .5], [2.7, 'crunch', .2, -.4], [3.3, 'crunch', .2, .4],
            [4.4, 'shiver', .3, .4], [4.5, 'trumpet', .07, .5], [7.2, 'roar', .04, -.6], [9.8, 'pop', .3, .1], [10.0, 'squeak', .25, .1], [10.2, 'twinkle:A6', .25], [13.2, 'bellow', .05, .6]] },

    // 1 – "Long or short?"
    { d: 10, draw: (u, c) => {
        scene(c.t);
        basket(c.t, { inside: inBasket(0) });
        cast(c, 0, { shiver: { lion: true, rhino: true, elephant: true, buffalo: true } });
        mouseOnBasket(c, 0, { lift: u > 1 && u < 2.4 ? hopH(c.t, 6, 6) : 0 });
        wind(c.t, 20, .8);
      },
      big: NOTB([big('Long or short?', .8, 5.0, '#1971c2', 64)]),
      says: NOTB([['mouse', "Let's find the right one!", 5.4, 8.6, bubX('mouse'), HBY.mouse, 28]]),
      sfx: [[.8, 'twinkle:E6', .25], [1.0, 'chime:A5', .3], [5.4, 'squeak', .2, .1]] },

    roundShot(0), roundShot(1), roundShot(2),
    finale(),

    // 6 – recap: LONG / SHORT
    { d: 14, draw: (u, c) => {
        scene(c.t); basket(c.t);
        ['rhino', 'elephant'].forEach(w => { walker(w, STAND[w][0], STAND[w][1], c); wearList(3).filter(q => q[0] === w).forEach(([, len, col]) => worn(w, STAND[w][0], STAND[w][1], 0, len, col, c.t)); });
        scarfPath(swag(c.t), 13, 'red', c.t, { rainbow: true, noFringe: true });
        ['lion', 'buffalo'].forEach(w => { walker(w, STAND[w][0], STAND[w][1], c); ALLWEAR(w, STAND[w][0], 0, c.t); });
        mouseOnBasket(c, 3);
        wind(c.t, 10, .4);
      },
      after: (u, c) => {
        if (TB) return;
        const k = win(u, .5, 13.2, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,255,255,.97)'; x.strokeStyle = INK; x.lineWidth = 4; rr(150, 120, 660, 300, 32); x.fill(); x.stroke(); x.restore();
        C.bigText('Long and short!', W / 2, 66, k, 56, '#1971c2');
        [['red', 'long', 'LONG', '#e8590c', 214], ['blue', 'short', 'SHORT', '#0c8599', 338]].forEach(([col, len, word, wc, y], j) => {
          const kk = clamp((u - 1.4 - j * 3.0) / .5) * k; if (kk <= 0) return;
          const on = u > 1.4 + j * 3.0 && u < 4.4 + j * 3.0;
          x.save(); x.globalAlpha = kk;
          if (on) { x.fillStyle = 'rgba(255,212,59,.35)'; rr(206, y - 30, LEN[len] + 36, 60, 30); x.fill(); }
          scarfFlat(224, y, LEN[len], col, c.t); x.restore();
          C.bigText(word, 224 + LEN[len] + 40 + (len === 'long' ? 60 : 70), y, kk, 46, wc);
        });
      },
      sfx: [[1.4, 'chime:E6', .4, -.2], [4.4, 'chime:A5', .4, .2], [8.0, 'twinkle:A6', .25]] },

    // 7 – bye-bye: everyone waves, then the friends walk off (Mouse hops back into the basket)
    { d: 13, draw: (u, c) => {
        scene(c.t);
        const ex = ease(clamp((u - 5.4) / 3.6)), exm = u > 5.4 && ex < 1;
        const hop = k => u > .6 && u < 3.6 ? hopH(c.t + k, 5, 7) : 0;
        const X = { lion: lerp(STAND.lion[0], -300, ex), rhino: lerp(STAND.rhino[0], -200, ex), elephant: lerp(STAND.elephant[0], 1240, ex), buffalo: lerp(STAND.buffalo[0], 1320, ex) };
        basket(c.t);
        ['rhino', 'elephant'].forEach((w, k) => { walker(w, X[w], STAND[w][1], c, { moving: exm, lift: hop(k + 1) }); wearList(3).filter(q => q[0] === w).forEach(([, len, col]) => worn(w, X[w], STAND[w][1], hop(k + 1), len, col, c.t)); });
        // Leo and Boris drop the shared scarf into the basket before they go
        const sk = 1 - clamp((u - 4.0) / .8);
        if (sk > 0) { x.save(); x.globalAlpha = sk; scarfPath(swag(c.t), 13, 'red', c.t, { rainbow: true, noFringe: true }); x.restore(); }
        ['lion', 'buffalo'].forEach((w, k) => { walker(w, X[w], STAND[w][1], c, { moving: exm, lift: hop(k * 3) }); ALLWEAR(w, X[w], hop(k * 3), c.t, { alpha: sk }); });
        const mk = clamp((u - 7.6) / .6);
        if (mk < 1) mouseOnBasket(c, 3, { lift: -34 * ease(mk), alpha: 1 - mk });
        wind(c.t, 14, .6);
      },
      says: NOTB([['elephant', 'Bye-bye, friends!', .6, 3.2, bubX('elephant'), HBY.elephant, 28], ['mouse', 'Stay warm!', 2.8, 5.2, bubX('mouse'), HBY.mouse, 28]]),
      sfx: [[.6, 'trumpet', .08, .5], [1.0, 'cheer', .2], [2.8, 'squeak', .2, .1], [4.1, 'scarfwrap', .3], [5.6, 'crunch', .25, -.5], [6.2, 'crunch', .25, .5], [6.8, 'crunch', .25, -.5], [7.4, 'crunch', .25, .5], [7.7, 'pop', .25, .1]] },
  ],
});
