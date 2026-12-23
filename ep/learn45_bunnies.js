// Learning series #45 (THEMES #43) – Counting (December, winter): 10 Little Snow Bunnies with Little Truck Toet.
// A quiet snowy meadow at the edge of a birch wood on a soft lilac winter afternoon; a long snowy bank with round burrow holes runs
// along the road. One by one ten little bunnies (own original design: round body, long ears, twitching pink nose, blinking eyes,
// each its own fur – white, cream, grey, sandy, brown – and a coloured ribbon bow on one ear) peek out of a burrow, hop out in three
// soft hops (little snow puffs) to their own place in the line and twitch their nose.
// Tray of 10 at the top, big numeral + number word, rising chime per bunny. At TEN they all do a little bunny hop together; recap 1–10;
// the sky turns to a pink evening with a crescent moon, the bunnies wave bye-bye and Toet quietly rolls away before the subscribe pill.
// New music bunnies_long (lib/audio_bunnies.py): bouncy 2/4 in G – hulusi-like gourd-flute lead with a soft drone (new), sheng-like
// mouth-organ chords (new), tabla-like tuned hand drums (new), round felt bass. New sfx: bunhop (soft snowy hop), nosetwitch.
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash, INK } = C;

const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['G5', 'A5', 'B5', 'C6', 'D6', 'E6', 'F#6', 'G6', 'A6', 'B6'];   // G major, matches the music
const BX = 98;
const SKY = .4;
const BANK = 372;                                  // top of the snowy bank with the burrows
const HOLES = [920, 840];                          // burrow holes the bunnies come out of (x), right side
const SLOTS = [[384, 404], [468, 404], [552, 404], [636, 404], [720, 404], [426, 434], [510, 434], [594, 434], [678, 434], [762, 434]];
const FUR = ['#fdfcf8', '#d9d4cc', '#c9a27a', '#fff3dc', '#a8a29e', '#fdfcf8', '#e6c9a0', '#8d6e57', '#efe9e1', '#bfb3a6'];
const BOW = ['#e63946', '#ff8c1a', '#ffd23f', '#40c057', '#22b8cf', '#3a86ff', '#9b5de5', '#ff6fae', '#20c997', '#f08c00'];
const NCOL = ['#e63946', '#f08c00', '#e0a800', '#2f9e44', '#1098ad', '#3a86ff', '#9b5de5', '#e64980', '#0ca678', '#d9480f'];
const SEG = 7, PEEK = .4, OUT = 1.6, LAND = 3.4;
const RS = 1.5;                                    // bunny scale in the line

const darker = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = v => Math.round(v * k); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
// ---------- a little snow bunny (origin = feet, sitting, faces left a bit; o.hopUp, o.wave 0..1, o.twitch) ----------
function bunny(px, py, i, t, o = {}) {
  const s = (o.s ?? RS), a = o.alpha ?? 1;
  if (a <= 0) return;
  const fur = FUR[i], edge = darker(FUR[i], .72);
  x.save(); x.globalAlpha *= a; x.translate(px, py - (o.bob || 0)); x.scale(s, s);
  x.lineJoin = 'round'; x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = 1.8;
  if (!o.noShadow) { x.save(); x.translate(0, o.bob ? o.bob / s : 0); x.fillStyle = 'rgba(80,70,140,.16)'; x.beginPath(); x.ellipse(0, 1, 17, 3.5, 0, 0, 7); x.fill(); x.restore(); }
  const st = o.stretch || 0;                       // 0 sitting, 1 stretched mid-hop
  x.scale(1 - st * .08, 1 + st * .12);
  // tail
  x.fillStyle = '#ffffff'; x.beginPath(); x.arc(15, -12, 6, 0, 7); x.fill(); x.stroke();
  // big back foot
  x.fillStyle = fur; x.beginPath(); x.ellipse(4, -3, 13, 4.5, 0, 0, 7); x.fill(); x.stroke();
  // body
  x.fillStyle = fur; x.beginPath(); x.ellipse(0, -16, 15, 15, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(-5, -13, 7, 8, 0, 0, 7); x.fill();
  // front paws (one waves)
  x.fillStyle = fur; x.beginPath(); x.ellipse(-8, -4, 4.5, 3.5, 0, 0, 7); x.fill(); x.stroke();
  x.save(); x.translate(-6, -16); x.rotate(-(o.wave || 0) * (2.0 + .4 * Math.sin(t * 9 + i))); x.beginPath(); x.ellipse(0, 6, 3.6, 7, 0, 0, 7); x.fill(); x.stroke(); x.restore();
  // head
  x.save(); x.translate(-3, -36); x.rotate(Math.sin(t * 1.4 + i) * .05);
  // ears
  const ew = Math.sin(t * 2.1 + i * 1.7) * .06;
  [[-5, -.18 + ew], [5, .2 - ew]].forEach(([ex, r], k) => { x.save(); x.translate(ex, -9); x.rotate(r);
    x.fillStyle = fur; x.beginPath(); x.ellipse(0, -13, 4.6, 14, 0, 0, 7); x.fill(); x.stroke();
    x.fillStyle = '#ffc9d6'; x.beginPath(); x.ellipse(0, -12, 2.2, 10, 0, 0, 7); x.fill();
    if (k === 1) {   // ribbon bow at the root of the right ear
      x.fillStyle = BOW[i]; x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(0, -2); x.lineTo(-7, -7); x.lineTo(-7, 3); x.closePath(); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(0, -2); x.lineTo(7, -7); x.lineTo(7, 3); x.closePath(); x.fill(); x.stroke();
      x.beginPath(); x.arc(0, -2, 2.2, 0, 7); x.fill(); x.stroke(); x.lineWidth = 1.8; }
    x.restore(); });
  x.fillStyle = fur; x.beginPath(); x.ellipse(0, 0, 13, 11.5, 0, 0, 7); x.fill(); x.stroke();
  // muzzle + twitching nose
  const tw = o.twitch ? Math.abs(Math.sin(t * 22)) * o.twitch : (Math.sin(t * 3 + i) > .93 ? .6 : 0);
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(-4, 4.5, 5.5, 3.8, 0, 0, 7); x.fill();
  x.fillStyle = '#ff8fab'; x.beginPath(); x.ellipse(-4, 2.2 - tw * .8, 2.2 + tw * .5, 1.6, 0, 0, 7); x.fill();
  x.lineWidth = 1.2; x.beginPath(); x.moveTo(-4, 3.6); x.lineTo(-4, 5.2); x.arc(-5.6, 5.2, 1.6, 0, Math.PI * .9); x.moveTo(-4, 5.2); x.arc(-2.4, 5.2, 1.6, Math.PI, Math.PI * .1, true); x.stroke();
  x.strokeStyle = 'rgba(29,53,87,.5)'; x.lineWidth = .9; [[-1, -1], [-1, 1]].forEach(([d, e]) => { x.beginPath(); x.moveTo(-8, 4 + e); x.lineTo(-16, 3 + e * 2.5); x.stroke(); });
  x.strokeStyle = INK;
  const bl = o.sleep || (t + i * .83) % 4.6 > 4.45;
  [-8, 3].forEach(ex => { if (bl) { x.lineWidth = 1.4; x.beginPath(); x.arc(ex, -3, 2, .2, Math.PI - .2); x.stroke(); }
    else { circ(ex, -3, 2.2, INK); circ(ex - .6, -3.8, .8, '#fff'); } });
  x.fillStyle = 'rgba(255,120,150,.45)'; [-11, 7].forEach(cx => { x.beginPath(); x.arc(cx, 3, 2.3, 0, 7); x.fill(); });
  x.restore();
  x.restore();
}
// snow puff when a bunny lands
function puff(px, py, k) {
  if (k <= 0 || k >= 1) return;
  for (let j = 0; j < 6; j++) { const a = Math.PI + j / 5 * Math.PI, r = 6 + k * 22;
    circ(px + Math.cos(a) * r * 1.4, py + Math.sin(a) * r * .5, 4 * (1 - k) + 1.5, `rgba(255,255,255,${.9 * (1 - k)})`); }
}

// ---------- the snowy meadow ----------
function birch(px, py, h, s = 1) {
  x.fillStyle = '#f8f9fa'; x.strokeStyle = '#adb5bd'; x.lineWidth = 2;
  rr(px - 6 * s, py - h, 12 * s, h, 4); x.fill(); x.stroke();
  x.fillStyle = '#495057'; for (let k = 0; k < 6; k++) { const yy = py - h + 14 + hash(px + k) * (h - 24); x.fillRect(px - 6 * s + (k % 2) * 5 * s, yy, 5 * s, 2.2); }
  x.strokeStyle = '#868e96'; x.lineWidth = 2; [[-1, .35], [1, .55], [-1, .7], [1, .82]].forEach(([d, q]) => { const yy = py - h * q;
    x.beginPath(); x.moveTo(px, yy); x.quadraticCurveTo(px + d * 18 * s, yy - 8, px + d * 30 * s, yy - 22); x.stroke(); });
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px, py - h, 9 * s, 4, 0, 0, 7); x.fill();
}
function meadow(t) {
  // far lilac hills
  x.fillStyle = '#e9e3f5'; x.strokeStyle = '#c5b9e0'; x.lineWidth = 2.5;
  x.beginPath(); x.moveTo(0, 312); x.lineTo(0, 236); x.quadraticCurveTo(140, 206, 300, 240); x.quadraticCurveTo(470, 208, 640, 236); x.quadraticCurveTo(800, 212, 960, 232); x.lineTo(960, 312); x.closePath(); x.fill(); x.stroke();
  // birch wood
  [[40, 300, 120], [86, 306, 96], [150, 300, 132], [820, 302, 118], [870, 306, 96], [930, 300, 136], [260, 304, 84], [700, 304, 88]].forEach(([a, b, h]) => birch(a, b, h));
  // snowy meadow
  x.fillStyle = '#f7f5fd'; x.fillRect(0, 296, W, 90);
  x.fillStyle = 'rgba(197,185,224,.35)'; [[200, 326, 120], [520, 318, 150], [820, 330, 110]].forEach(([a, b, w]) => { x.beginPath(); x.ellipse(a, b, w, 8, 0, 0, 7); x.fill(); });
  // little paw-print trails
  x.fillStyle = 'rgba(160,150,200,.45)'; for (let k = 0; k < 10; k++) { const a = 600 + k * 30, b = 346 - (k % 2) * 6; x.beginPath(); x.ellipse(a, b, 3, 2, 0, 0, 7); x.ellipse(a + 5, b + 1, 3, 2, 0, 0, 7); x.fill(); }
  // the long snowy bank with burrow holes
  x.fillStyle = '#ffffff'; x.strokeStyle = '#c5cde8'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(0, 386); for (let px = 0; px <= W; px += 60) x.quadraticCurveTo(px + 30, BANK - 6 + (px / 60 % 2) * 8, px + 60, 384); x.lineTo(W, 442); x.lineTo(0, 442); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(0, 386); for (let px = 0; px <= W; px += 60) x.quadraticCurveTo(px + 30, BANK - 6 + (px / 60 % 2) * 8, px + 60, 384); x.stroke();
  HOLES.forEach(hx => { x.fillStyle = '#6b5b7b'; x.beginPath(); x.ellipse(hx - 30, BANK + 18, 22, 13, 0, Math.PI, 0); x.lineTo(hx - 8, BANK + 20); x.lineTo(hx - 52, BANK + 20); x.closePath(); x.fill();
    x.strokeStyle = '#c5cde8'; x.lineWidth = 3; x.beginPath(); x.ellipse(hx - 30, BANK + 18, 24, 15, 0, Math.PI, 0); x.stroke(); });
}
function moon(k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha = k;
  circ(810, 92, 40, 'rgba(255,244,214,.35)');
  x.fillStyle = '#fff4d6'; x.beginPath(); x.arc(810, 92, 28, .6, Math.PI * 2 - .6 + .001); x.arc(823, 86, 23, Math.PI * 2 - .9, .9, true); x.closePath(); x.fill();
  for (let i = 0; i < 9; i++) { const a = 120 + hash(i + 50) * 720, b = 40 + hash(i + 70) * 150; circ(a, b, 1.6 + hash(i + 90) * 1.4, '#fffbe8'); }
  x.restore();
}
function snowfall(t, n = 24, a = .6) {
  for (let i = 0; i < n; i++) { const sp = 12 + hash(i + 3) * 16, r = 1.3 + hash(i + 9) * 2;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = (hash(i + 1) * (W + 40) + Math.sin(t * .8 + i) * 14) % (W + 40) - 20;
    x.fillStyle = `rgba(255,255,255,${a * (.55 + hash(i + 5) * .45)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}
function scene(t, o = {}) {
  return T.world({ t, dist: o.dist || 0, skyP: o.skyP ?? SKY, near: 'trees', snow: 1, afterSky: () => moon(o.moon || 0), behindRoad: () => meadow(t), onRoad: () => {
    x.fillStyle = '#eef0fa'; for (let k = 0; k < 16; k++) { x.beginPath(); x.ellipse(k * 64 + hash(k) * 20, T.ROAD + 2, 30, 6, 0, 0, 7); x.fill(); } } });
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 22, w, 64, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 56;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 27, `rgba(255,210,63,${.6 * glow})`); bunny(cx + 2, cy + 24, i, t, { s: .62, noShadow: true }); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 18, null, 'rgba(29,53,87,.35)', 3); x.setLineDash([]); } }
  x.restore();
}
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: o.dist || 0, moving: false, bx: BX, happy: true }, o)); }

// bunny i at time w inside its segment: peeks out of its burrow, then three hops to its slot
function bunnyState(i, w) {
  const hx = HOLES[i % 2] - 30, [ex, ey] = SLOTS[i];
  if (w < OUT) { const k = clamp((w - PEEK) / .6); return { peek: true, px: hx, py: BANK + 20, rise: ease(k) * (w < OUT - .1 ? .7 : 1) }; }
  const k = clamp((w - OUT) / (LAND - OUT)), hop = Math.min(2.999, k * 3), hk = hop - Math.floor(hop);
  return { peek: false, px: lerp(hx, ex, ease(k)), py: lerp(BANK + 10, ey, k), bob: Math.sin(hk * Math.PI) * 30, stretch: Math.sin(hk * Math.PI), hk, hn: Math.floor(hop) };
}
// a bunny peeking out of a burrow: clipped above the hole edge
function peeker(st, i, t) {
  const r = st.rise;
  x.save(); x.beginPath(); x.rect(st.px - 50, 0, 100, BANK + 18); x.clip();
  bunny(st.px, BANK + 20 + 56 * (1 - r) + 4, i, t, { noShadow: true, twitch: r > .6 ? 1 : 0 });
  x.restore();
}
function line(n, t, o = {}) {
  for (let i = 0; i < n; i++) { const [px, py] = SLOTS[i], hop = o.hop || 0;
    const me = o.cur === i, hb = hop * Math.abs(Math.sin(t * 4 + (o.sync ? 0 : i * .8)));
    bunny(px, py, i, t, { bob: hb * 12, stretch: hb * .6, twitch: me ? o.twitch || 0 : 0, wave: o.wave ? o.wave * (.6 + .4 * Math.sin(t * 2 + i)) : 0 }); }
}

const COUNT_D = 10 * SEG + 1;
const countSfx = [];
for (let i = 0; i < 10; i++) {
  const s = i * SEG;
  countSfx.push([s + PEEK + .1, 'nosetwitch', .35, .7], [s + OUT + .55, 'bunhop', .35, .5], [s + OUT + 1.15, 'bunhop', .3, .3], [s + LAND - .05, 'bunhop', .35, 0], [s + LAND, `chime:${NOTES[i]}`, .6, -.1]);
}
const COUNT_SAYS = [['toet', 'Here comes the first one!', .3, 3.0], ['toet', 'Hop, hop, hop!', SEG + 1.6, SEG + 4.0],
  ['toet', 'Look at her pink nose!', 2 * SEG + 3.6, 2 * SEG + 6.2], ['toet', 'Hello, little bunny!', 4 * SEG + 3.6, 4 * SEG + 6.2],
  ['toet', 'More and more bunnies!', 6 * SEG + 3.6, 6 * SEG + 6.2], ['toet', 'The last one!', 9 * SEG + .3, 9 * SEG + 2.8]].map(a => a.concat([292, 228, 26]));

St.episode({
  title: ['10 Little Snow Bunnies', 60], sub: 'Count with Little Truck Toet', accent: '#7048e8', cardBg: '#f3f0ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'bunnies', shift: 0 },
  shots: [
    // 1 – Toet drives up to the snowy meadow
    { d: 14, draw: (u, c) => {
        const k = ease(clamp((u - 1.0) / 5)), bx = lerp(-330, BX, k), mv = u > 1.0 && u < 6.0;
        scene(c.t, { dist: k * 560 });
        truck(c.t, { bx, moving: mv, dist: k * 560, mouth: c.talk('toet') });
        // two long ears peek out of the burrow and duck away again
        const pk = win(u, 7.2, 10.4, .5);
        if (pk > 0) peeker({ px: HOLES[0] - 30, rise: pk * .55 }, 0, c.t);
        snowfall(c.t, 22, .55);
        if (u > 11.0) tray(0, 0, c.t);
      },
      says: [['toet', 'Shh… who lives here?', 6.8, 9.9, 292, 228, 26], ["toet", "Let's count the bunnies!", 10.1, 13.6, 292, 228, 26]],
      sfx: [[6.4, 'honk', .25], [7.4, 'nosetwitch', .3, .8], [11.2, 'bunhop', .25, .6]] },

    // 2 – counting: bunnies peek out of a burrow and hop to their place
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), v = u - cur * SEG, i = Math.min(cur, 9), w = cur > 9 ? SEG : v;
        const landed = cur > 9 ? 10 : i + (w >= LAND ? 1 : 0);
        scene(c.t);
        const st = cur <= 9 && w < LAND ? bunnyState(i, w) : null;
        if (st && st.peek && w > PEEK) peeker(st, i, c.t);
        line(landed, c.t, { cur: cur <= 9 && w >= LAND ? i : -1, twitch: cur <= 9 && w >= LAND && w < LAND + 1.6 ? 1 : 0 });
        if (st && !st.peek) { bunny(st.px, st.py, i, c.t, { bob: st.bob, stretch: st.stretch });
          if (st.hn > 0 && st.hk < .35) puff(st.px - 10, st.py, st.hk / .35); }
        if (cur <= 9 && w >= LAND && w < LAND + .5) puff(SLOTS[i][0], SLOTS[i][1], (w - LAND) / .5);
        if (cur <= 9 && w >= LAND && w < LAND + .9) { const [a, b] = SLOTS[i]; C.sparkles(a, b - 40, c.t, 8, 34); }
        const wow = w >= LAND && w < LAND + 1.0 ? .5 : 0;
        truck(c.t, { mouth: Math.max(c.talk('toet'), wow) });
        snowfall(c.t, 18, .5);
        if (!TB) tray(landed, cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 4) : 0, c.t);
        if (cur <= 9) { const kk = win(w, LAND, SEG - .5, .3), nx = 560, ny = TB ? 210 : 158;
          C.bigText(String(i + 1), nx, ny, kk, 112, NCOL[i]); C.bigText(NUM[i], nx, ny + 76, kk, 42, '#ffffff'); }
      },
      says: TB ? [] : COUNT_SAYS, sfx: countSfx },

    // 3 – TEN little snow bunnies! A little bunny hop all together
    { d: 8, draw: (u, c) => {
        scene(c.t);
        const hp = clamp(u / .4) * clamp((5.4 - u) / .6);
        line(10, c.t, { hop: hp, sync: true });
        truck(c.t, { mouth: c.talk('toet'), hop: u < 1 ? Math.abs(Math.sin(u * 6)) * 5 : 0 });
        snowfall(c.t, 18, .5);
        tray(10, clamp(1 - u / 3), c.t); C.sparkles(560, 360, c.t, 12, 160);
      },
      says: [['toet', 'Ten little snow bunnies!', 1.0, 4.6, 292, 228, 26], ['toet', 'Bunny hop!', 4.9, 7.4, 292, 228, 28]],
      sfx: [[.4, 'tada', .4], [.75, 'bunhop', .3, -.3], [1.55, 'bunhop', .3, .3], [2.3, 'bunhop', .3, -.2], [3.1, 'bunhop', .3, .2], [3.9, 'bunhop', .3, 0], [4.7, 'bunhop', .25, 0]] },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        scene(c.t); line(10, c.t); truck(c.t);
        x.fillStyle = 'rgba(243,240,255,.95)'; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 84, win(u, .4, 16.6, .4), 54, '#7048e8');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25;
          const cx = 120 + (i % 5) * 180, cy = 190 + Math.floor(i / 5) * 180;
          if (k <= 0) continue;
          if (on) circ(cx, cy, 52, 'rgba(255,210,63,.45)');
          bunny(cx + 4, cy + 50, i, c.t, { s: 1.5 * (.5 + .5 * ease(k)) * (on ? 1.08 : 1), alpha: k, wave: on ? 1 : 0, noShadow: true, twitch: on ? 1 : 0 });
          C.bigText(String(i + 1), cx, cy + 86, k, 48, NCOL[i]); }
        C.bigText('Well done!', W / 2, 504, win(u, 14.6, 16.8, .3), 40, '#2f9e44');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `chime:${NOTES[i]}`, .55]).concat([[14.6, 'cheer', .35]]) },

    // 5 – evening: crescent moon, the bunnies wave bye-bye, Toet rolls away
    { d: 18, draw: (u, c) => {
        const p = lerp(SKY, .56, ease(clamp((u - .3) / 6)));
        const n = scene(c.t, { skyP: p, moon: ease(clamp((u - 2) / 4)) });
        const wave = clamp((u - 4.8) / .6) * clamp((9.4 - u) / .6), hop = clamp((u - 1.0) / .6) * clamp((4.6 - u) / .6);
        line(10, c.t, { hop, wave });
        const dk = ease(clamp((u - 8.8) / 2.4));   // rolls away before the subscribe pill appears
        truck(c.t, { bx: BX + dk * 1100, moving: u > 8.8 && dk < 1, dist: dk * 1100, mouth: c.talk('toet'), night: n });
        snowfall(c.t, 20, .55);
      },
      says: [['toet', 'Look! The moon!', 1.4, 4.4, 292, 228, 28], ['toet', 'Bye-bye, bunnies!', 5.0, 8.4, 292, 228, 28]],
      sfx: [[1.6, 'bunhop', .2, .3], [2.4, 'bunhop', .2, -.2], [5.4, 'nosetwitch', .2], [8.8, 'honk', .25]] },
  ],
});
