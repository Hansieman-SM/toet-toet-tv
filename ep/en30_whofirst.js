// The Big Four – Who Goes First? (English story episode). A bright winter morning on a snowy hill: the friends find one little red
// sled with ONE seat. "Me first!" "Me first!" – bump! Little Mouse has an idea: "Let's make a line!" A wooden board with 1st – 5th
// pops up out of the snow. One by one: "Who is first?" (3-dot pause) – the friend at the front hops, the ordinal word appears, whee,
// down the hill; the friend waits at the bottom while the line at the top gets shorter: Leo first, Ella second, Nico third, Boris
// fourth ("Good waiting, Boris!"), tiny Mouse fifth. Then all five sleds in a row: "All together!" Recap card first … fifth.
// Learning moments: ordinal numbers first – fifth, waiting in line. New scene: side view of a sledding hill (line at the top, slope,
// friends gathering below). New music whofirst_long (lib/audio_whofirst.py): little steam-calliope tune with a jaw harp, 6/8 in G.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr } = C;
const INK = '#1d3557', TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo, mouse: S.mouse };
const BASE = { lion: 1.06, elephant: .94, rhino: 1, buffalo: 1, mouse: 2.3 };      // same visual size, Mouse stays small
const HX = { lion: 58, elephant: 82, rhino: 78, buffalo: 74, mouse: 14 };
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4, mouse: 3.0 };
const WHO = ['lion', 'elephant', 'rhino', 'buffalo', 'mouse'];
const ORD = ['1st', '2nd', '3rd', '4th', '5th'], WORD = ['first', 'second', 'third', 'fourth', 'fifth'];
const COL = ['#e8590c', '#1c7ed6', '#2f9e44', '#9c36b5', '#e64980'];
const SOUND = ['roar', 'trumpet', 'snort', 'moo', 'squeak'];
const ell = (cx, cy, rx, ry, f, s, lw = 3) => C.ell(cx, cy, rx, ry, f, s, lw);
const TOP = 262, FLAT = 474, FRONT = 506, EDGE = 484, SC = .46;
const QX = [440, 334, 230, 132, 60];                       // places in the line (front … back)
const DONEX = [590, 466, 342, 218, 696];                  // places at the bottom
const hopH = (t, sp = 5, h = 8) => Math.abs(Math.sin(t * sp)) * h;

// ---------- the slope as a polyline with arc length (s = 0 at the edge of the plateau) ----------
const PTS = []; {
  for (let a = -420; a < EDGE; a += 12) PTS.push([a, TOP]);
  const b = (p0, p1, p2, p3, k) => (1 - k) ** 3 * p0 + 3 * (1 - k) ** 2 * k * p1 + 3 * (1 - k) * k * k * p2 + k ** 3 * p3;
  for (let i = 0; i <= 60; i++) PTS.push([b(EDGE, 590, 655, 806, i / 60), b(TOP, TOP, FLAT, FLAT, i / 60)]);
  for (let a = 812; a < 1500; a += 12) PTS.push([a, FLAT]);
}
const LEN = [0]; for (let i = 1; i < PTS.length; i++) LEN.push(LEN[i - 1] + Math.hypot(PTS[i][0] - PTS[i - 1][0], PTS[i][1] - PTS[i - 1][1]));
const L0 = LEN[PTS.findIndex(p => p[0] >= EDGE)];
function at(s) {
  const l = clamp(s + L0, 0, LEN[LEN.length - 1] - 1); let i = LEN.findIndex(v => v > l); if (i < 1) i = 1;
  const k = (l - LEN[i - 1]) / (LEN[i] - LEN[i - 1]), [a, b] = [PTS[i - 1], PTS[i]];
  return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0])];
}
const sAt = px => LEN[PTS.findIndex(p => p[0] >= px)] - L0;
const S_UP = sAt(EDGE + 4) , S_DOWN = sAt(846);

// ---------- scenery ----------
function pine(px, py, s) {
  x.save(); x.translate(px, py); x.scale(s, s); x.fillStyle = '#7a5230'; x.fillRect(-6, -18, 12, 20);
  [[46, -14, 46], [38, -42, 42], [28, -68, 38]].forEach(([w, y, h], i) => { x.fillStyle = ['#3f8f6b', '#48a079', '#54b088'][i]; x.beginPath(); x.moveTo(-w, y); x.quadraticCurveTo(0, y + 8, w, y); x.lineTo(0, y - h); x.closePath(); x.fill();
    x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-w * .42, y - h * .55); x.quadraticCurveTo(0, y - h * .4, w * .42, y - h * .55); x.lineTo(0, y - h); x.closePath(); x.fill(); });
  x.restore();
}
function scene(t) {
  S.setT(t);
  const g = x.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, '#8ecbf2'); g.addColorStop(.6, '#cfe9f7'); g.addColorStop(1, '#fff1dc'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  ell(868, 96, 64, 64, 'rgba(255,236,160,.45)'); ell(868, 96, 42, 42, '#ffe066');
  for (let i = 0; i < 4; i++) { const px = ((hash(i + 3) * 1200 + t * (4 + i * 2)) % 1200) - 120, py = 70 + hash(i + 11) * 90;
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); [[0, 0, 18], [22, -10, 24], [48, 0, 18]].forEach(([a, b, r]) => { x.moveTo(px + a + r, py + b); x.arc(px + a, py + b, r, 0, 7); }); x.fill(); }
  x.fillStyle = '#c5dcf0'; x.beginPath(); x.moveTo(440, 400); x.quadraticCurveTo(600, 180, 720, 300); x.quadraticCurveTo(840, 210, 980, 330); x.lineTo(980, 480); x.lineTo(440, 480); x.fill();
  x.fillStyle = '#dceaf7'; x.beginPath(); x.moveTo(480, 420); for (let a = 480; a <= W; a += 12) x.lineTo(a, 372 + Math.sin(a * .012) * 12); x.lineTo(W, 490); x.lineTo(480, 490); x.fill();
  pine(690, 392, .62); pine(750, 400, .8); pine(930, 398, .95); pine(868, 388, .6);
  // the sledding hill
  x.beginPath(); x.moveTo(-10, H + 10); PTS.forEach(([a, b]) => { if (a > -12 && a < W + 12) x.lineTo(a, b); }); x.lineTo(W + 10, H + 10); x.closePath();
  const hg = x.createLinearGradient(0, TOP, 0, H); hg.addColorStop(0, '#ffffff'); hg.addColorStop(.75, '#e4eff9'); hg.addColorStop(1, '#f7fbff'); x.fillStyle = hg; x.fill();
  x.strokeStyle = '#b4cde4'; x.lineWidth = 3.5; x.beginPath(); PTS.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke();
  // soft sled tracks + snow glitter
  x.strokeStyle = 'rgba(165,195,225,.55)'; x.lineWidth = 2.5; x.beginPath(); PTS.filter(p => p[0] > EDGE && p[0] < 860).forEach(([a, b], i) => i ? x.lineTo(a, b + 9) : x.moveTo(a, b + 9)); x.stroke();
  for (let i = 0; i < 20; i++) { const gx = hash(i + 40) * W, gy = 400 + hash(i + 70) * 130; x.globalAlpha = .3 + .5 * Math.abs(Math.sin(t * 1.4 + i)); ell(gx, gy, 2, 2, '#b9d5ee'); } x.globalAlpha = 1;
}
function flakes(t) { for (let i = 0; i < 14; i++) { const fx = hash(i + 30) * W + Math.sin(t * .7 + i) * 14, fy = ((hash(i + 8) * 600 + t * (13 + hash(i + 2) * 10)) % 600) - 30, r = 1.5 + hash(i + 4) * 1.6;
  ell(fx, fy, r, r, 'rgba(255,255,255,.95)', 'rgba(110,140,180,.35)', 1); } }

// ---------- sled + friends ----------
function sled(s, col = '#e03131') {   // one seat, little curl at the front
  const [px, py, a] = at(s); x.save(); x.translate(px, py); x.rotate(a);
  x.strokeStyle = INK; x.lineCap = 'round'; x.lineWidth = 9; const run = () => { x.beginPath(); x.moveTo(-46, -3); x.lineTo(40, -3); x.quadraticCurveTo(62, -4, 58, -22); x.stroke(); }; run(); x.strokeStyle = '#ffd43b'; x.lineWidth = 4; run();
  x.strokeStyle = INK; x.lineWidth = 4; [-30, 26].forEach(b => { x.beginPath(); x.moveTo(b, -4); x.lineTo(b, -14); x.stroke(); });
  x.fillStyle = col; x.lineWidth = 3.5; rr(-48, -22, 92, 11, 5); x.fill(); x.stroke();
  x.restore();
}
const say = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };
// friend with the paws at (px, py), looking right unless o.left
function friend(i, px, py, c, o = {}) {
  const w = WHO[i], sc = (o.sc || SC) * BASE[w];
  x.save(); x.translate(px, py); if (o.rot) x.rotate(o.rot); x.translate(0, -S.GROUND);
  if (!o.noShadow) ell(0, S.GROUND + 2, w === 'mouse' ? 24 : 92 * sc, 5, 'rgba(90,120,160,.22)');
  S.actor(ANI[w], 0, !!o.moving, o.act ?? say(c, w), sc, { flip: !o.left, blinkOff: BLINK[w], phase: BLINK[w], lift: o.lift || 0, noShadow: true });
  x.restore();
}
const rider = (i, s, c, act = .25) => { const [px, py, a] = at(s); sled(s); friend(i, px - Math.sin(-a) * 18 , py - 17 * Math.cos(a), c, { rot: a, noShadow: true, act: i === 1 ? .14 : act }); };
function spray(s, t) { const [px, py] = at(s); for (let k = 0; k < 7; k++) { const u = (t * 2.2 + k / 7) % 1; x.globalAlpha = 1 - u; ell(px - 50 - u * 46, py - 4 - Math.sin(u * 3) * 24 - hash(k) * 8, 4 + hash(k + 3) * 4, 4 + hash(k + 3) * 4, '#fff', 'rgba(130,165,200,.6)', 1.5); } x.globalAlpha = 1; }

// ---------- wooden board with 1st – 5th ----------
function board(k, done, cur, c, shown = 5) {
  if (k <= 0) return;
  x.save(); x.globalAlpha = clamp(k * 2); x.translate(0, (1 - ease(k)) * 60);
  x.fillStyle = '#9b6a3d'; x.strokeStyle = INK; x.lineWidth = 3; [90, 396].forEach(a => { rr(a, 376, 14, 34, 4); x.fill(); x.stroke(); });
  x.fillStyle = '#c99255'; rr(44, 288, 408, 94, 14); x.fill(); x.stroke();
  ell(248, 287, 190, 5, '#fff');
  for (let i = 0; i < 5; i++) { const tx = 54 + i * 78, on = i < done, cu = i === cur;
    x.fillStyle = cu ? '#fff3bf' : '#fffaf0'; x.strokeStyle = cu || on ? COL[i] : 'rgba(29,53,87,.45)'; x.lineWidth = cu ? 5 : 3; rr(tx, 296, 76 - 4, 78, 10); x.fill(); x.stroke();
    if (i < shown) { x.font = C.FONT(on || cu ? 27 : 30); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = COL[i]; x.fillText(ORD[i], tx + 36, on || cu ? 358 : 337); }
    if (on || cu) friend(i, tx + 36, 341, c, { sc: i === 4 ? .27 : .19, noShadow: true, act: 0 });
  }
  x.restore();
}
function dots(u, c, qT, ansT) {
  if (TB) return;
  const kp = clamp((u - qT - 1.1) / .3) * clamp((ansT - .1 - u) / .2);
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.94)'; x.strokeStyle = INK; x.lineWidth = 3; rr(W / 2 - 62, 96, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = qT + 1.2 + k * .8; if (u < a || u > ansT - .1) continue;
    const r = 9 * (.6 + .4 * ease(clamp((u - a) / .25))) * (1 + .1 * Math.sin(c.t * 6 + k)); ell(W / 2 - 34 + k * 34, 116, r, r, INK); }
}
const big = (txt, a, b, col, size = 54) => [txt, a, b, W / 2, 52, size, col];
const BY = 122, hd = (i, px) => px + HX[WHO[i]] * SC * BASE[WHO[i]];

// ---------- one turn: the line moves up, "Who is …?", hop, whee, walk to the waiting place ----------
const TD = 13.4, QT = 1.2, AT = 5.0, GO = 7.9, DN = 10.1;
const ME = ["Me! I'm first!", "Me! I'm second!", "Me! I'm third!", "Me! I'm fourth!", "Me! I'm fifth!"];
function turn(i) {
  const bellN = ['G5', 'A5', 'B5', 'D6', 'E6'][i];
  return {
    d: TD, draw: (u, c) => {
      scene(c.t); board(1, i, u > AT ? i : -1, c);
      const back = ease(clamp(u / 1.4)), k = ease(clamp((u - GO) / (DN - GO)));
      const sUp = i === 0 ? S_UP : lerp(S_DOWN, S_UP, back);
      // rope that pulls the empty sled back up
      if (i > 0 && back < 1) { const [sx, sy] = at(sUp); x.strokeStyle = '#a0713f'; x.lineWidth = 3; x.beginPath(); x.moveTo(sx + 50, sy - 14); x.quadraticCurveTo(lerp(sx, EDGE, .4), sy - 60 * (1 - back), EDGE - 20, TOP - 24); x.stroke(); }
      // the others in the line move one place forward
      for (let j = 4; j > i; j--) { const px = lerp(QX[Math.min(4, i ? j - i + 1 : j)], QX[j - i], i ? ease(clamp((u - .2) / 1.2)) : 1);
        friend(j, px, TOP + 2, c, { moving: i > 0 && u > .2 && u < 1.4, lift: u > GO && u < DN + .6 ? hopH(c.t + j, 5, 5) : 0 }); }
      // the friend at the front
      const x0 = lerp(i ? QX[1] : QX[0], QX[0], ease(clamp((u - .2) / 1.2)));
      if (u < GO - .6) { sled(sUp); friend(i, x0, TOP + 2, c, { moving: i > 0 && u > .2 && u < 1.4, lift: u > AT && u < AT + 2 ? hopH(u - AT, 5, 12) : 0 });
        if (u > AT && u < AT + 2) C.sparkles(x0, TOP - 40, c.t, 9, 78, COL[i]); }
      else if (u < GO) { const q = ease((u - GO + .6) / .6); sled(S_UP); friend(i, lerp(QX[0], at(S_UP)[0], q), TOP + 2 - 17 * q - Math.sin(q * Math.PI) * 26, c, { noShadow: true }); }
      else if (u < DN + .5) { const s = lerp(S_UP, S_DOWN, k); if (k > .12 && k < .97) spray(s, c.t); rider(i, s, c, k > .05 && k < .95 ? .5 : 0); }
      else { sled(S_DOWN); const q = ease(clamp((u - DN - .5) / 2.2)); friend(i, lerp(846, DONEX[i], q), lerp(FLAT - 2, FRONT, ease(clamp((u - DN - .5) / .6))), c, { left: q < .98, moving: q < 1 }); }
      for (let j = 0; j < i; j++) friend(j, DONEX[j], FRONT, c, { lift: u > GO && u < DN + .8 ? hopH(c.t + j, 5, 6) : 0 });
      flakes(c.t);
    },
    after: (u, c) => dots(u, c, QT, AT),
    big: NOTB([big(`Who is ${WORD[i]}?`, QT, AT - .1, '#7048e8', 52), big(WORD[i].toUpperCase() + '!', AT, GO - .2, COL[i], 62), ['Wheee!', GO + .3, DN + .5, 676, 190, 54, '#ffd23f']]),
    says: NOTB([[WHO[i], ME[i], AT + .3, GO - .3, hd(i, QX[0]), i === 4 ? BY + 42 : BY, 28],
      ...(i === 3 ? [['mouse', 'Good waiting, Boris!', DN + .4, TD - .3, 348, BY + 36, 27]] : []), ...(i === 4 ? [['lion', 'Yay, Mouse!', DN + .5, TD - .4, hd(0, DONEX[0]), 366, 27]] : [])]),
    sfx: [...(i ? [[.2, 'scrape', .12, .3], [.3, 'crunch', .22, -.4], [.9, 'crunch', .22, -.3]] : []), [QT, 'twinkle:E6', .22], ...[0, 1, 2].map(k => [QT + 1.2 + k * .8, 'tick', .3]),
      [AT, 'chime:' + bellN, .45], [AT + .2, SOUND[i], [.07, .1, .12, .12, .25][i], -.2], [GO - .6, 'boing', .2], [GO, 'sledrun', .4, .2], [GO + .5, 'whee', .3, .2], [DN, 'poof', .3, .5],
      [DN + .8, 'crunch', .2, .5], [DN + 1.4, 'crunch', .2, .3], [DN + 2.0, 'crunch', .2, .1]],
  };
}

// cluster at the top before they make a line
const CLX = [376, 270, 446, 172, 60];
const FINX = [150, 320, 640, 812, 478];

St.episode({
  title: ['Who Goes First?', 76], sub: 'The Big Four', accent: '#1c7ed6', cardBg: '#f3faff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'whofirst', shift: 0 }, thumb: ['Who Goes First?', 'The Big Four'],
  shots: [
    // 0 – the friends find one sled with one seat: "Me first!" – bump!
    { d: 19, draw: (u, c) => {
        scene(c.t); sled(S_UP);
        if (u < 8) C.sparkles(EDGE + 4, TOP - 20, c.t, 7, 62, '#ffd43b');
        const k = ease(clamp((u - .6) / 4.2)), bump = u > 13.0 && u < 14.4 ? Math.sin((u - 13.0) * 9) * Math.exp(-(u - 13) * 2) : 0;
        [3, 1, 0, 2].forEach(j => { const fin = CLX[j], push = u > 10 && u < 13 ? ease((u - 10) / 3) * (440 - fin) * .18 : u >= 13 ? (1 - ease(clamp((u - 13.2) / 1))) * (440 - fin) * .18 : 0;
          friend(j, lerp(fin - 560, fin, k) + push + bump * (j % 2 ? 8 : -8), TOP + 2, c, { moving: k < 1 && u > .6, lift: u > 7.6 && u < 12.6 ? hopH(c.t + j, 6, 4) : 0 }); });
        friend(4, lerp(-120, QX[4], ease(clamp((u - 2) / 3.4))), TOP + 2, c, { moving: u > 2 && u < 5.4 });
        if (u > 13 && u < 14.2) S.dust(380, TOP - 10, (u - 13) / 1.2);
        flakes(c.t);
      },
      big: NOTB([['Bump!', 13.0, 14.9, 300, 100, 60, '#ff7a45'], ['Me first!', 7.8, 12.6, 690, 120, 56, '#ffd23f']]),
      says: NOTB([['lion', 'Look! A little sled!', 5.0, 7.5, hd(0, CLX[0]), BY, 28], ['rhino', 'Me first!', 7.8, 9.3, hd(2, CLX[2]), BY, 28], ['elephant', 'Me first!', 9.5, 11.0, hd(1, CLX[1]), BY, 28],
        ['buffalo', 'Me first!', 11.2, 12.8, hd(3, CLX[3]), BY, 28], ['mouse', 'It has only ONE seat.', 15.2, 18.4, 72, BY, 28]]),
      sfx: [[.8, 'crunch', .25, -.6], [1.5, 'crunch', .25, -.5], [2.2, 'crunch', .25, -.5], [2.9, 'crunch', .25, -.4], [3.6, 'crunch', .2, -.4], [5.0, 'twinkle:G6', .25], [7.8, 'snort', .1, -.2], [9.5, 'trumpet', .08, -.3], [11.2, 'moo', .1, -.4], [13.0, 'bump', .4, -.2], [15.2, 'squeak', .25, -.6]] },

    // 1 – Mouse's idea: let's make a line; the board with 1st – 5th pops up
    { d: 16, draw: (u, c) => {
        scene(c.t); sled(S_UP);
        const shown = Math.floor(clamp((u - 8.0) / 1.0, 0, 5) + (u > 8.0 ? 1 : 0));
        board(clamp((u - 6.8) / .6), 0, -1, c, Math.min(5, shown));
        for (let j = 0; j < 5; j++) { const t0 = 8 + j; if (u > t0 && u < t0 + .9 ) C.sparkles(90 + j * 78, 336, c.t, 6, 44, COL[j]); }
        const k = ease(clamp((u - 3.8) / 2.6));
        [3, 2, 1, 0].forEach(j => friend(j, lerp(CLX[j], QX[j], k), TOP + 2, c, { moving: k > 0 && k < 1, left: k > 0 && k < 1 && QX[j] < CLX[j], lift: u > 8 + j && u < 8.9 + j ? hopH(u - 8 - j, 3.6, 12) : 0 }));
        friend(4, QX[4], TOP + 2, c, { lift: u > 12 && u < 12.9 ? hopH(u - 12, 3.6, 12) : 0 });
        flakes(c.t);
      },
      big: NOTB([big('One behind the other!', 3.8, 7.4, '#7048e8', 50), ...WORD.map((w, j) => big(w + '!', 8 + j, 8.98 + j, COL[j], 60))]),
      says: NOTB([['mouse', "Let's make a line!", .6, 3.6, 72, BY, 29], ['elephant', 'Good idea, Mouse!', 13.2, 15.6, hd(1, QX[1]), BY, 28]]),
      sfx: [[.6, 'squeak', .3, -.6], [4.0, 'crunch', .22, -.4], [4.7, 'crunch', .22, -.2], [5.4, 'crunch', .22, -.4], [6.8, 'pop', .35, -.4], ...['G5', 'A5', 'B5', 'D6', 'E6'].map((n, j) => [8 + j, 'chime:' + n, .42]), [13.2, 'trumpet', .1, -.3]] },

    turn(0), turn(1), turn(2), turn(3), turn(4),

    // 7 – everybody had a turn; now five sleds in a row: "All together!"
    { d: 15, draw: (u, c) => {
        scene(c.t); board(1, 5, -1, c);
        const k = clamp((u - 6.2) / 5.6), run = k * k * (1.6 - .6 * k) * 1250;
        for (let j = 4; j >= 0; j--) { const s = sAt(EDGE - 22) - j * 92 + run; if (s > 1040) continue;
          if (u > 6.2 && j === 4 && k > .2) spray(s, c.t);
          const [px, py, a] = at(s); sled(s, COL[j]); friend(j, px + Math.sin(a) * 18, py - 17 * Math.cos(a) - (u > 3 && u < 5.8 ? hopH(c.t + j, 5, 5) : 0), c, { rot: a, noShadow: true, act: u > 6.6 ? (j === 1 ? .14 : .4) : undefined }); }
        flakes(c.t);
      },
      big: NOTB([big('Everybody had a turn!', .6, 3.4, '#7048e8', 50), big('All together!', 3.6, 6.6, '#e8590c', 60), ['Wheee!', 7.4, 10.6, 690, 150, 64, '#ffd23f'], ['Waiting is worth it!', 11.0, 14.6, W / 2, 120, 52, '#2f9e44']]),
      says: NOTB([['mouse', 'And now… again!', 1.0, 3.4, 96, BY, 27]]),
      sfx: [[1.0, 'squeak', .25, -.6], [3.6, 'cheer', .22], [6.3, 'sledrun', .4, -.1], [7.2, 'whee', .3], [8.0, 'sledrun', .4, .2], [8.4, 'whee', .25, .3], [9.6, 'laugh', .2, .5], [11.0, 'tada', .28]] },

    // 8 – recap first … fifth, bye-bye, the friends walk off before the subscribe pill
    { d: 23, draw: (u, c) => {
        scene(c.t);
        const ex = ease(clamp((u - 16.0) / 3.4)), mv = u > 16 && ex < 1, hop = j => u > 12.8 && u < 15.8 ? hopH(c.t + j, 5, 7) : 0;
        [0, 1, 2, 3, 4].forEach(j => { const l = FINX[j] < 460; friend(j, lerp(FINX[j], FINX[j] + (l ? -520 : 620), ex), FRONT, c, { sc: .54, left: ex > 0 ? l : !l, moving: mv, lift: hop(j) }); });
        flakes(c.t);
      },
      after: (u, c) => {
        if (TB) return;
        const k = win(u, .6, 12.2, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(246,251,255,.98)'; x.strokeStyle = INK; x.lineWidth = 4; rr(50, 112, 860, 270, 32); x.fill(); x.stroke(); x.restore();
        C.bigText('First to fifth!', W / 2, 62, k, 54, '#7048e8');
        for (let j = 0; j < 5; j++) { const kk = clamp((u - 1.4 - j * 1.5) / .4) * k; if (kk <= 0) continue; const cx = 144 + j * 168, cur = u > 1.4 + j * 1.5 && u < 2.9 + j * 1.5;
          x.save(); x.globalAlpha = kk; x.translate(cx, 0); x.fillStyle = cur ? '#fff3bf' : '#fff'; x.strokeStyle = COL[j]; x.lineWidth = cur ? 6 : 4; rr(-76, 132, 152, 230, 22); x.fill(); x.stroke();
          friend(j, 0, 254, c, { sc: j === 4 ? .6 : .42, act: 0, lift: cur ? hopH(u - 1.4 - j * 1.5, 4, 8) : 0 });
          x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT(44); x.fillStyle = COL[j]; x.fillText(ORD[j], 0, 292); x.font = C.FONT(32); x.fillStyle = INK; x.fillText(WORD[j], 0, 336); x.restore(); }
      },
      says: NOTB([['lion', 'Bye-bye, friends!', 12.8, 15.6, FINX[0] + 40, 330, 28], ['mouse', 'Bye-bye!', 13.2, 15.6, FINX[4] + 12, 400, 27]]),
      sfx: [...['G5', 'A5', 'B5', 'D6', 'E6'].map((n, j) => [1.4 + j * 1.5, 'chime:' + n, .4]), [9.4, 'tada', .25], [12.8, 'roar', .06, -.4], [13.2, 'squeak', .25], [13.6, 'cheer', .22], [16.2, 'crunch', .25, -.5], [16.8, 'crunch', .25, .5], [17.4, 'crunch', .25, -.5], [18.0, 'crunch', .22, .5], [18.6, 'crunch', .2]] },
  ],
});
