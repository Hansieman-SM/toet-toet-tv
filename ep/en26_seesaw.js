// The Big Four – Heavy or Light? (English story episode). A sunny winter morning on the snowy savanna: the friends find a wooden
// seesaw (a red-and-yellow plank on a snowy log stand). Mouse peeks out: "Can I play too?" Leo sits on one end, Mouse hops on the
// other – and nothing happens: Leo stays DOWN, Mouse stays UP high. "Leo is HEAVY. Mouse is LIGHT." Pause question "Who is heavy?"
// + slow 3-dot pause – "Leo! Heavy goes down." Nico and Boris try it: just the same – up and down, up and down! Then Ella wants a turn:
// BUMP – her end goes down and Leo is stuck up high. "Who is heavy now?" – "Ella!" How can Leo come down? Friends hop on Leo's side
// one by one – 1 Leo, 2 Nico, 3 Boris … still not enough – and 4 tiny Mouse hops on Leo's head: the seesaw is level! "Balanced!"
// Everyone rides up and down together. Recap card HEAVY goes DOWN / LIGHT goes UP, bye-bye, the friends walk off before the
// subscribe pill. Learning moments: HEAVY / LIGHT, UP / DOWN, counting 1–4, everyone (even the smallest) can help.
// New music seesaw_long: bouncy-but-calm 4/4 in B-flat – melodica lead (new), seesawing 'bounce bass' (new), celesta, brushes;
// new sfx creak (wooden plank), thud (heavy bump), seeup / seedown (slide-whistle glides).
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo, mouse: S.mouse };
const INK = '#3a2414', G = S.GROUND;
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;

const SC = { elephant: .6, lion: .56, rhino: .56, buffalo: .56, mouse: 1.5 };
const HOFF = { elephant: 82, lion: 58, rhino: 78, buffalo: 74, mouse: -12 };
const HEADH = { elephant: 200, lion: 150, rhino: 160, buffalo: 170, mouse: 45 };
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4, mouse: 1.1 };
const QY = 70;
const say = (c, who, k = .45) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * k) : 0; };
const hopH = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const ell = (cx, cy, rx, ry, f, s, lw = 3) => C.ell(cx, cy, rx, ry, f, s, lw);
const arcP = (a, b, h, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - Math.sin(k * Math.PI) * h];

// ---------- seesaw geometry ----------
const PX = 480, PY = G - 78, L = 250, TH = 8;
const AM = Math.asin((G - PY - TH) / L);          // max tilt: the low end rests on the snow
const top = (d, a) => [PX + d * Math.cos(a) + TH * Math.sin(a), PY + d * Math.sin(a) - TH * Math.cos(a)];
// standing places on the snow (outside the plank)
const STAND = { lion: [72, true], rhino: [196, true], elephant: [790, false], buffalo: [898, false] };

// ---------- winter savanna (sunny morning) ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, 340); g.addColorStop(0, '#9fd0f5'); g.addColorStop(1, '#f2f8fd');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  ell(150, 96, 70, 70, 'rgba(255,244,200,.5)'); ell(150, 96, 44, 44, '#ffe58f', '#f7c948', 3);
  for (let i = 0; i < 8; i++) { const a = t * .25 + i * Math.PI / 4; x.strokeStyle = 'rgba(247,201,72,.7)'; x.lineWidth = 4; x.lineCap = 'round';
    x.beginPath(); x.moveTo(150 + Math.cos(a) * 54, 96 + Math.sin(a) * 54); x.lineTo(150 + Math.cos(a) * 66, 96 + Math.sin(a) * 66); x.stroke(); }
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 3) * 1200 - t * (5 + i * 2)) % 1200 + 1200) % 1200 - 120, cy = 50 + hash(i + 11) * 90;
    x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); [[0, 0, 20], [24, -10, 26], [50, 0, 20]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
}
function snowyAcacia(px, py, s) {
  S.acacia(px, py, s);
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px - 6 * s, py - 104 * s, 62 * s, 8 * s, 0, 0, 7); x.ellipse(px + 22 * s, py - 101 * s, 36 * s, 6 * s, 0, 0, 7); x.fill();
}
function land(t) {
  S.mountain();
  x.fillStyle = '#e2edf8'; x.beginPath(); x.moveTo(0, 342);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 330 + Math.sin(i * .012 + 1) * 7); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyAcacia(700, 350, .5); snowyAcacia(260, 352, .42);
  x.fillStyle = '#f4f9fd'; x.beginPath(); x.moveTo(0, 384);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 376 + Math.sin(i * .008 + .5) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyAcacia(40, 398, .95); snowyAcacia(930, 402, .8);
  ell(W / 2, G + 12, 640, 40, '#e8f1f9');
  x.strokeStyle = '#c9a25a'; x.lineWidth = 2.2; x.lineCap = 'round';
  for (let i = 0; i < 36; i++) { const gx = hash(i + 17) * W, gh = 6 + hash(i * 5) * 9, sw = Math.sin(t * 1.5 + gx * .02) * 2;
    x.beginPath(); x.moveTo(gx, 382); x.quadraticCurveTo(gx + sw * .5, 382 - gh * .6, gx + sw, 382 - gh); x.stroke(); }
}
function flakes(t, n = 22) {
  for (let i = 0; i < n; i++) { const sp = 14 + hash(i + 2) * 12, r = 1.4 + hash(i + 4) * 1.8;
    const fx = (hash(i + 30) * (W + 40) + Math.sin(t * .7 + i) * 14) - 20, fy = ((hash(i + 8) * 600 + t * sp) % 600) - 30;
    ell(fx, fy, r, r, 'rgba(255,255,255,.95)', 'rgba(110,140,180,.4)', 1); }
}
function scene(t) { S.setT(t); sky(t); land(t); }

// ---------- the seesaw ----------
function stand() {
  // snowy log stand
  x.fillStyle = '#9c6b3f'; x.strokeStyle = INK; x.lineWidth = 3;
  x.beginPath(); x.moveTo(PX - 46, G + 4); x.lineTo(PX - 12, PY + 6); x.lineTo(PX + 12, PY + 6); x.lineTo(PX + 46, G + 4); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = '#7a4e2a'; x.lineWidth = 2; [[-22, 420], [18, 440]].forEach(([dx, yy]) => { x.beginPath(); x.moveTo(PX + dx - 8, yy); x.lineTo(PX + dx + 8, yy - 4); x.stroke(); });
  ell(PX, G + 4, 58, 9, '#ffffff', '#b8cce0', 2);
}
function plank(a) {
  x.save(); x.translate(PX, PY); x.rotate(a);
  x.fillStyle = '#ffb84d'; x.strokeStyle = INK; x.lineWidth = 3; rr(-L, -TH, 2 * L, 2 * TH, 7); x.fill(); x.stroke();
  x.fillStyle = '#e8590c'; [-1, 1].forEach(d => { x.save(); rr(-L, -TH, 2 * L, 2 * TH, 7); x.clip(); x.fillRect(d > 0 ? L - 46 : -L, -TH, 46, 2 * TH); x.restore(); });
  x.strokeStyle = '#d9822b'; x.lineWidth = 1.6; [-150, -80, 80, 150].forEach(p => { x.beginPath(); x.moveTo(p, -3); x.lineTo(p + 30, -2); x.stroke(); });
  x.restore();
  ell(PX, PY, 10, 10, '#e03131', INK, 2.5); ell(PX - 2, PY - 2, 3, 3, '#ffc9c9');
}
// a friend riding on the plank at distance d (negative = left half)
function rider(who, d, a, c, o = {}) {
  const [px, py] = top(d, a), flip = d < 0;
  x.save(); x.translate(px, py); x.rotate(a); x.translate(-px, -G);
  S.actor(ANI[who], px, false, o.act ?? say(c, who), SC[who], { flip, blinkOff: BLINK[who], phase: BLINK[who], lift: o.lift || 0, noShadow: true });
  x.restore();
}
const riderHead = (who, d, a) => { const [px, py] = top(d, a); return [px + (d < 0 ? 1 : -1) * HOFF[who] * SC[who], py - HEADH[who] * SC[who]]; };
// top of Leo's mane (for Mouse to sit on)
const maneTop = a => { const [px, py] = top(210, a); return [px - 52 * SC.lion, py - 128 * SC.lion]; };
function walker(who, px, flip, c, o = {}) {
  ell(px, G + 3, 90 * SC[who] * (who === 'mouse' ? .3 : 1), 7, 'rgba(90,120,160,.22)');
  S.actor(ANI[who], px, !!o.moving, o.act ?? say(c, who), SC[who], { flip, blinkOff: BLINK[who], phase: BLINK[who], lift: o.lift || 0, noShadow: true });
}
const standHead = who => STAND[who][0] + (STAND[who][1] ? 1 : -1) * HOFF[who] * SC[who];

// ---------- signs ----------
function arrow(cx, cy, dir, col, k, s = 1) {   // dir 1 = down, -1 = up
  if (k <= 0) return;
  x.save(); x.globalAlpha = clamp(k); x.translate(cx, cy + Math.sin(Date.now() * 0) * 0); x.scale(s, s * dir);
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(-11, -30); x.lineTo(11, -30); x.lineTo(11, 2); x.lineTo(24, 2); x.lineTo(0, 30); x.lineTo(-24, 2); x.lineTo(-11, 2); x.closePath(); x.fill(); x.stroke();
  x.restore();
}
function heavyStone(cx, cy, r, t) {
  x.save(); x.translate(cx, cy);
  x.fillStyle = '#868e96'; x.strokeStyle = INK; x.lineWidth = 3.5; x.beginPath();
  x.moveTo(-r, r * .55); x.quadraticCurveTo(-r * 1.1, -r * .3, -r * .45, -r * .7); x.quadraticCurveTo(0, -r * .95, r * .5, -r * .7);
  x.quadraticCurveTo(r * 1.1, -r * .35, r, r * .55); x.closePath(); x.fill(); x.stroke();
  ell(-r * .35, -r * .35, r * .22, r * .1, 'rgba(255,255,255,.35)');
  const bl = (t % 3.4) > 3.25;
  [-1, 1].forEach(d => { if (bl) { x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(d * r * .3 - 6, 0); x.lineTo(d * r * .3 + 6, 0); x.stroke(); } else ell(d * r * .3, 0, 5, 6, INK); });
  x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.arc(0, r * .18, r * .2, .3, Math.PI - .3); x.stroke();
  x.fillStyle = 'rgba(255,120,140,.45)'; [-1, 1].forEach(d => { x.beginPath(); x.arc(d * r * .52, r * .2, 6, 0, 7); x.fill(); });
  x.font = C.FONT(r * .36); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#f1f3f5'; x.fillText('', 0, r * .45);
  x.restore();
}
function feather(cx, cy, s, t) {
  x.save(); x.translate(cx, cy + Math.sin(t * 2) * 6); x.rotate(-.5 + Math.sin(t * 1.6) * .15); x.scale(s, s);
  x.fillStyle = '#e7f5ff'; x.strokeStyle = '#1c7ed6'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(0, -60); x.quadraticCurveTo(30, -30, 16, 30); x.quadraticCurveTo(6, 44, 0, 46); x.quadraticCurveTo(-6, 44, -16, 30); x.quadraticCurveTo(-30, -30, 0, -60); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(0, -54); x.lineTo(0, 66); x.stroke();
  x.lineWidth = 2; for (let i = 0; i < 5; i++) { const yy = -36 + i * 15; x.beginPath(); x.moveTo(0, yy + 6); x.lineTo(-14 + i, yy); x.moveTo(0, yy + 6); x.lineTo(14 - i, yy); x.stroke(); }
  x.restore();
}
// 3-dot pause pill under a question
function dots(u, c, qT, ansT) {
  if (TB) return;
  const kp = clamp((u - qT - 1.5) / .3) * clamp((ansT - .1 - u) / .2);
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = '#1d3557'; x.lineWidth = 3; rr(W / 2 - 62, 110, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = qT + 1.6 + k * .8; if (u < a || u > ansT - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(c.t * 6 + k));
    C.ell(W / 2 - 34 + k * 34, 130, r, r, '#1d3557'); }
}
const dotSfx = qT => [0, 1, 2].map(k => [qT + 1.6 + k * .8, 'tick', .3]);
const big = (txt, a, b, col, size = 56) => [txt, a, b, W / 2, QY, size, col];
const HV = '#c2255c', LT = '#1c7ed6';

// ---------- shot lengths ----------
const D = [16, 16, 11, 18, 17, 23, 14, 22];

St.episode({
  title: ['Heavy or Light?', 76], sub: 'The Big Four', accent: '#e8590c', cardBg: '#fff8f0',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'seesaw', shift: 0 },
  thumb: ['Heavy or Light?', 'The Big Four'],
  shots: [
    // 0 – the friends find a seesaw; Mouse peeks out from behind the stand
    { d: D[0], draw: (u, c) => {
        scene(c.t);
        const a = -AM;
        stand(); plank(a);
        const wk = ease(clamp(u / 4.0)), mv = u < 4.0;
        walker('lion', lerp(-120, STAND.lion[0], wk), true, c, { moving: mv });
        walker('rhino', lerp(-60, STAND.rhino[0], wk), true, c, { moving: mv });
        walker('elephant', lerp(1100, STAND.elephant[0], wk), false, c, { moving: mv });
        walker('buffalo', lerp(1180, STAND.buffalo[0], wk), false, c, { moving: mv });
        // Mouse pops up from behind the log stand
        const mk = ease(clamp((u - 9.6) / .7));
        if (mk > 0) walker('mouse', PX + 70, false, c, { lift: (mk - 1) * 0 , act: 0 });
        if (u > 9.6 && u < 10.6) C.sparkles(PX + 66, G - 40, c.t, 6, 40);
        flakes(c.t);
      },
      says: NOTB([['elephant', 'Look! A seesaw!', 4.2, 7.0, standHead('elephant'), 268, 28], ['lion', "Let's play!", 7.4, 9.6, standHead('lion') + 40, 300, 28],
                  ['mouse', 'Can I play too?', 10.6, 13.2, PX + 70, 360, 26], ['elephant', 'Yes, Mouse!', 13.4, 15.6, standHead('elephant'), 268, 28]]),
      sfx: [[.3, 'crunch', .25, -.6], [.9, 'crunch', .25, .6], [1.5, 'crunch', .25, -.5], [2.1, 'crunch', .25, .5], [2.7, 'crunch', .2, -.4], [3.3, 'crunch', .2, .4],
            [4.2, 'trumpet', .12, .5], [7.4, 'roar', .08, -.6], [9.6, 'pop', .3], [10.6, 'squeak', .3], [13.4, 'chime:F6', .3]] },

    // 1 – Leo sits on one end, Mouse hops on the other: Leo stays DOWN, Mouse stays UP
    { d: D[1], draw: (u, c) => {
        scene(c.t);
        const a = -AM + Math.sin(clamp((u - 3.0) / 2.2) * Math.PI * 3) * .02 * (1 - clamp((u - 3.0) / 2.2));
        stand(); plank(a);
        // Leo walks from his place onto the left end
        const lk = ease(clamp((u - .4) / 1.6));
        if (lk < 1) walker('lion', lerp(STAND.lion[0], top(-205, a)[0], lk), true, c, { moving: true, lift: lerp(0, G - top(-205, a)[1], lk) });
        else rider('lion', -205, a, c, {});
        walker('rhino', STAND.rhino[0], true, c);
        walker('elephant', STAND.elephant[0], false, c);
        walker('buffalo', STAND.buffalo[0], false, c);
        // Mouse runs to the right end and hops up (up high)
        const mk = clamp((u - 2.2) / .9);
        if (mk < 1) { const [px, py] = arcP([PX + 70, G], top(205, a), 60, ease(mk)); x.save(); x.translate(px, py - G); walker('mouse', 0 + 0, false, c, { act: 0 }); x.restore(); }
        else { rider('mouse', 205, a, c, { lift: u > 5.0 && u < 6.6 ? hopH(c.t, 6, 6) : 0 }); }
        flakes(c.t);
      },
      after: (u, c) => {
        if (TB) return;
        const [lx, ly] = riderHead('lion', -205, -AM), [mx, my] = riderHead('mouse', 205, -AM);
        arrow(lx - 70, ly + 20, 1, HV, win(u, 7.0, 15.4, .3) * 1, .9 + .05 * Math.sin(c.t * 4));
        arrow(mx + 52, my - 6, -1, LT, win(u, 10.8, 15.4, .3), .9 + .05 * Math.sin(c.t * 4));
      },
      big: NOTB([big('Leo is HEAVY.', 7.0, 10.6, HV), big('Mouse is LIGHT.', 10.8, 15.0, LT)]),
      says: NOTB([['mouse', "I'm up high!", 3.4, 6.2, 690, 220, 26]]),
      sfx: [[.4, 'crunch', .25, -.6], [1.0, 'crunch', .25, -.5], [2.0, 'thud', .25, -.5], [2.2, 'tiptoe', .3, .4], [3.1, 'boing', .2, .4], [3.2, 'creak', .25], [3.4, 'squeak', .25, .4],
            [7.0, 'seedown', .5, -.4], [7.1, 'chime:D5', .3], [10.8, 'seeup', .5, .4], [10.9, 'chime:D6', .3]] },

    // 2 – "Who is heavy?" ... "Leo! Heavy goes down."
    { d: D[2], draw: (u, c) => {
        scene(c.t); stand(); plank(-AM);
        rider('lion', -205, -AM, c, { lift: u > 5.6 && u < 7.4 ? hopH(c.t, 5, 5) : 0 });
        rider('mouse', 205, -AM, c);
        walker('rhino', STAND.rhino[0], true, c);
        walker('elephant', STAND.elephant[0], false, c);
        walker('buffalo', STAND.buffalo[0], false, c);
        flakes(c.t);
      },
      after: (u, c) => { dots(u, c, .6, 5.4); if (!TB) { const [lx, ly] = riderHead('lion', -205, -AM); arrow(lx - 70, ly + 20, 1, HV, win(u, 5.6, 10.6, .3), .9); } },
      big: NOTB([big('Who is heavy?', .6, 5.25, '#e8590c'), big('Leo! Heavy goes DOWN.', 5.6, 10.6, HV, 52)]),
      sfx: [[.6, 'twinkle:E6', .25], ...dotSfx(.6), [5.6, 'chime:A#5', .4], [5.7, 'seedown', .35], [6.0, 'roar', .06, -.5]] },

    // 3 – Leo and Mouse hop off; Nico and Boris ride: up and down, up and down
    { d: D[3], draw: (u, c) => {
        scene(c.t);
        // tilt: left-down -> level -> rocking
        const ride = clamp((u - 6.0) / 1.0);
        let a = lerp(-AM, 0, ease(clamp((u - 1.6) / 1.6)));
        if (u > 6.0) a = Math.sin((u - 6.0) * 1.35) * AM * .92 * ride;
        if (u > 16.2) a = a * clamp((17.6 - u) / 1.4);
        stand(); plank(a);
        // Leo hops off to the left, Mouse hops down and runs to the stand
        const lk = ease(clamp(u / 1.2));
        if (u < 1.2) walker('lion', lerp(top(-205, -AM)[0], 60, lk), false, c, { moving: true, lift: lerp(G - top(-205, -AM)[1], 0, lk) });
        else walker('lion', 60, true, c, { lift: u > 8 && u < 15 && Math.sin((u - 6) * 1.35) > .6 ? 4 : 0 });
        const mk = clamp((u - .8) / 1.0);
        if (mk < 1) { const [px, py] = arcP(top(205, -AM), [PX + 70, G], 50, ease(mk)); x.save(); x.translate(px, py - G); walker('mouse', 0, false, c, { act: 0 }); x.restore(); }
        else walker('mouse', PX + 70, false, c, { act: 0, lift: u > 8 && u < 15 ? hopH(c.t, 4, 4) : 0 });
        // Nico + Boris walk onto the ends
        const nk = ease(clamp((u - 2.6) / 2.0)), bk = ease(clamp((u - 3.0) / 2.0));
        if (nk < 1) walker('rhino', lerp(STAND.rhino[0], top(-205, a)[0], nk), true, c, { moving: u > 2.6, lift: lerp(0, G - top(-205, a)[1], nk) });
        else rider('rhino', -205, a, c);
        if (bk < 1) walker('buffalo', lerp(STAND.buffalo[0], top(205, a)[0], bk), false, c, { moving: u > 3.0, lift: lerp(0, G - top(205, a)[1], bk) });
        else rider('buffalo', 205, a, c);
        walker('elephant', STAND.elephant[0], false, c, { lift: u > 13 && u < 15.5 ? hopH(c.t, 5, 5) : 0 });
        flakes(c.t);
      },
      big: NOTB([big('Up and down!', 8.0, 11.4, '#2b8a3e'), big('Up and down!', 12.2, 15.6, '#2b8a3e')]),
      says: NOTB([['rhino', 'My turn!', 2.6, 4.8, 220, 300, 28], ['buffalo', 'Me too!', 3.2, 5.6, 760, 296, 28]]),
      sfx: [[0, 'boing', .2, -.6], [1.0, 'tiptoe', .25, .3], [2.0, 'creak', .25], [3.0, 'crunch', .25, -.3], [3.6, 'crunch', .25, .3], [4.2, 'crunch', .25, -.2], [4.8, 'crunch', .25, .2],
            [6.2, 'creak', .3], [7.3, 'seeup', .3, -.4], [8.6, 'creak', .3], [9.6, 'seeup', .3, .4], [11.0, 'creak', .3], [11.9, 'seeup', .3, -.4], [13.4, 'creak', .3], [14.2, 'seeup', .3, .4], [14.6, 'laugh', .2], [16.4, 'creak', .25]] },

    // 4 – Ella's turn: BUMP! Leo is stuck up high. "Who is heavy now?" ... "Ella!"
    { d: D[4], draw: (u, c) => {
        scene(c.t);
        // Nico + Boris hop off, Leo gets on the right end, Ella steps on the left end -> BUMP
        let a = 0; const BUMP = 5.0;
        if (u > 2.4 && u < BUMP) a = lerp(0, AM, ease(clamp((u - 2.4) / 1.0)));          // Leo's end goes down first
        if (u >= BUMP) { const k = clamp((u - BUMP) / .45); a = lerp(AM, -AM, ease(k)); if (k >= 1) a = -AM + Math.abs(Math.sin((u - BUMP - .45) * 9)) * .05 * Math.max(0, 1 - (u - BUMP - .45) / .9); }
        stand(); plank(a);
        const ok = ease(clamp(u / 1.4));
        walker('rhino', lerp(top(-205, 0)[0], STAND.rhino[0], ok), u >= 1.4, c, { moving: u < 1.4, lift: lerp(G - top(-205, 0)[1], 0, ok) });
        walker('buffalo', lerp(top(205, 0)[0], STAND.buffalo[0], ok), u < 1.4, c, { moving: u < 1.4, lift: lerp(G - top(205, 0)[1], 0, ok) });
        // Leo comes over and climbs on the right end
        const lk = ease(clamp((u - .6) / 1.8));
        if (lk < 1) walker('lion', lerp(60, top(210, 0)[0], lk), true, c, { moving: true, lift: lerp(0, G - top(210, 0)[1], lk) });
        else rider('lion', 210, a, c, { act: u > BUMP && u < BUMP + 1.4 ? .8 : undefined });
        // Ella walks to the left end
        const ek = ease(clamp((u - 1.4) / 3.0));
        if (u < BUMP) walker('elephant', lerp(STAND.elephant[0], top(-200, 0)[0], ek), ek > .85, c, { moving: u > 1.4 && ek < 1, lift: ek > .85 ? (ek - .85) / .15 * (G - top(-200, -AM)[1]) : 0 });
        else rider('elephant', -200, a, c);
        walker('mouse', PX + 70, false, c, { act: 0, lift: u > BUMP && u < BUMP + .6 ? 10 : 0 });
        if (u > BUMP && u < BUMP + 1.2) C.sparkles(top(210, -AM)[0], top(210, -AM)[1] - 60, c.t, 8, 70);
        flakes(c.t);
      },
      after: (u, c) => { if (!TB) C.burst('Bump!', 220, 200, clamp((u - 5.0) / 1.4), c.t, '#fff0f6', HV); dots(u, c, 9.0, 13.6);
        if (!TB) { const [ex, ey] = riderHead('elephant', -200, -AM); arrow(ex + 92, ey + 20, 1, HV, win(u, 13.8, 16.6, .3), .9); } },
      big: NOTB([big('Who is heavy now?', 9.0, 13.45, '#e8590c'), big('Ella!', 13.8, 16.6, HV, 64)]),
      says: NOTB([['elephant', 'My turn!', 1.6, 3.8, u => lerp(STAND.elephant[0], top(-200, 0)[0], ease(clamp((u - 1.4) / 3.0))) - 50, 262, 28], ['lion', "Whoa! I'm up high!", 6.2, 8.8, 640, 190, 28]]),
      sfx: [[.2, 'boing', .2, -.3], [.4, 'boing', .2, .3], [.8, 'crunch', .2, .2], [1.6, 'trumpet', .1, .6], [2.0, 'crunch', .25, .5], [2.6, 'creak', .25], [2.8, 'crunch', .25, .2], [3.6, 'crunch', .25, -.1],
            [5.0, 'seeup', .4, .4], [5.4, 'thud', .5, -.4, .6], [5.5, 'bump', .3, -.4], [5.6, 'creak', .3], [6.2, 'roar', .06, .4], [9.0, 'twinkle:E6', .25], ...dotSfx(9.0), [13.8, 'chime:A#5', .4], [13.9, 'trumpet', .12, -.4]] },

    // 5 – How can Leo come down? 1 Leo, 2 Nico, 3 Boris ... 4 Mouse – balanced!
    { d: D[5], draw: (u, c) => {
        scene(c.t);
        const steps = [[-AM, 0], [-AM * .62, 6.2], [-AM * .28, 10.2], [0, 14.6]];
        let a = -AM; steps.forEach(([v, s]) => { if (u > s) a = lerp(a, v, ease(clamp((u - s) / .8))); });
        if (u > 18.0) a = Math.sin((u - 18.0) * 3) * .02 * Math.max(0, 1 - (u - 18.0) / 3);
        stand(); plank(a);
        rider('elephant', -200, a, c, { lift: u > 15.4 && u < 18.6 ? hopH(c.t, 5, 6) : 0 });
        // Boris (d=55) and Nico (d=132) hop on behind Leo (d=210); draw inner first
        const bk = clamp((u - 9.0) / 1.2), nk = clamp((u - 5.0) / 1.2);
        if (bk >= 1) rider('buffalo', 55, a, c); else { const [px, py] = arcP([STAND.buffalo[0], G], top(55, a), 120, ease(bk)); x.save(); x.translate(0, py - G); walker('buffalo', px, false, c, { moving: bk > 0 }); x.restore(); }
        if (nk >= 1) rider('rhino', 132, a, c); else { const [px, py] = arcP([STAND.rhino[0], G], top(132, a), 150, ease(nk)); x.save(); x.translate(0, py - G); walker('rhino', px, true, c, { moving: nk > 0 }); x.restore(); }
        rider('lion', 210, a, c);
        // Mouse climbs onto Leo's head
        const mk = clamp((u - 13.4) / 1.2), [hx, hy] = maneTop(a);
        if (mk >= 1) { x.save(); x.translate(hx + 2, hy - 2); x.rotate(a); x.translate(-(hx + 2), -G); walker('mouse', hx + 2, false, c, { act: 0, lift: u > 15.4 && u < 18.6 ? hopH(c.t, 6, 6) : 0 }); x.restore(); }
        else { const [px, py] = arcP([PX + 70, G], [hx + 2, hy - 2], 90, ease(mk)); x.save(); x.translate(0, py - G); walker('mouse', px, false, c, { act: 0 }); x.restore(); }
        if (u > 14.6 && u < 16.6) C.sparkles(PX, PY - 40, c.t, 12, 140);
        flakes(c.t);
      },
      big: NOTB([big('How can Leo come down?', .6, 4.4, '#e8590c', 50), big('1  Leo', 4.6, 6.0, '#2b8a3e', 60), big('2  Nico', 6.4, 9.6, '#2b8a3e', 60),
                 big('3  Boris', 10.4, 13.2, '#2b8a3e', 60), big('4  Mouse!', 14.6, 16.8, '#ae3ec9', 60), big('Balanced!', 17.2, 21.6, '#e8590c', 62)]),
      says: NOTB([['rhino', "Let's help!", 2.2, 4.4, 250, 300, 28], ['buffalo', 'Still too heavy...', 11.2, 13.2, 330, 250, 26], ['elephant', 'Hooray!', 18.6, 21.4, 230, 200, 30]]),
      sfx: [[.6, 'twinkle:E6', .25], [2.2, 'snort', .1, -.4], [4.6, 'chime:A#5', .4], [5.0, 'boing', .25, -.3], [6.2, 'creak', .3], [6.4, 'chime:C6', .4], [9.0, 'boing', .25, .4], [10.2, 'creak', .3],
            [10.4, 'chime:D6', .4], [11.2, 'bellow', .08, -.3], [13.4, 'tiptoe', .3, .2], [14.0, 'squeak', .3, .3], [14.6, 'creak', .3], [14.6, 'chime:F6', .45], [14.8, 'twinkle:C7', .3],
            [17.2, 'tada', .35], [17.4, 'cheer', .3], [18.6, 'trumpet', .12, -.4]] },

    // 6 – all together: up! down! up! down!
    { d: D[6], draw: (u, c) => {
        scene(c.t);
        const a = Math.sin(u * 1.4) * AM * .8 * clamp(u / 1.0) * clamp((D[6] - .8 - u) / 1.2);
        stand(); plank(a);
        rider('elephant', -200, a, c);
        rider('buffalo', 55, a, c); rider('rhino', 132, a, c); rider('lion', 210, a, c);
        const [hx, hy] = maneTop(a);
        x.save(); x.translate(hx + 2, hy - 2); x.rotate(a); x.translate(-(hx + 2), -G); walker('mouse', hx + 2, false, c, { act: 0 }); x.restore();
        if (Math.abs(a) > AM * .7) C.sparkles(a > 0 ? 260 : 700, 220, c.t, 6, 50);
        flakes(c.t);
      },
      big: NOTB([big('Up!', 1.0, 2.8, LT, 64), big('Down!', 3.3, 5.0, HV, 64), big('Up!', 5.5, 7.3, LT, 64), big('Down!', 7.8, 9.5, HV, 64), big('Wheee!', 10.4, 13.0, '#e8590c', 64)]),
      sfx: [[1.0, 'seeup', .35, -.4], [1.2, 'creak', .25], [3.3, 'seedown', .35, -.4], [3.4, 'creak', .25], [5.5, 'seeup', .35, -.4], [5.6, 'creak', .25], [7.8, 'seedown', .35, -.4], [7.9, 'creak', .25],
            [10.4, 'cheer', .3], [10.6, 'laugh', .25]] },

    // 7 – recap HEAVY goes DOWN / LIGHT goes UP, bye-bye, the friends walk off (gone before the subscribe pill)
    { d: D[7], draw: (u, c) => {
        scene(c.t);
        stand(); plank(0);
        const ex = ease(clamp((u - 15.4) / 3.6)), exm = u > 15.4 && ex < 1;
        const hop = k => u > 12.6 && u < 15.2 ? hopH(c.t + k, 5, 7) : 0;
        walker('lion', lerp(80, -260, ex), true, c, { moving: exm, lift: hop(0) });
        walker('rhino', lerp(178, -160, ex), true, c, { moving: exm, lift: hop(1) });
        walker('elephant', lerp(800, 1220, ex), false, c, { moving: exm, lift: hop(2) });
        walker('buffalo', lerp(890, 1300, ex), false, c, { moving: exm, lift: hop(3) });
        walker('mouse', lerp(PX + 70, 1140, ex), false, c, { act: 0, moving: exm });
        flakes(c.t);
      },
      after: (u, c) => {
        if (TB) return;
        const k = win(u, .6, 12.2, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,250,242,.97)'; x.strokeStyle = '#1d3557'; x.lineWidth = 4; rr(110, 120, 740, 300, 32); x.fill(); x.stroke(); x.restore();
        C.bigText('Heavy and light!', W / 2, 66, k, 52, '#e8590c');
        const k1 = clamp((u - 1.4) / .4) * k, k2 = clamp((u - 4.6) / .4) * k;
        if (k1 > 0) { x.save(); x.globalAlpha = k1; heavyStone(300, 230, 70, c.t); x.restore(); arrow(420, 238 + Math.sin(c.t * 3) * 6, 1, HV, k1, 1.1);
          C.bigText('HEAVY goes DOWN', 300, 368, k1, 36, HV); }
        if (k2 > 0) { x.save(); x.globalAlpha = k2; feather(640, 232, 1.05, c.t); x.restore(); arrow(745, 238 - Math.sin(c.t * 3) * 6, -1, LT, k2, 1.1);
          C.bigText('LIGHT goes UP', 660, 368, k2, 36, LT); }
      },
      says: NOTB([['elephant', 'Bye-bye, friends!', 12.6, 15.2, 760, 262, 28], ['mouse', 'Bye-bye!', 12.9, 15.2, PX + 70, 362, 26]]),
      sfx: [[1.4, 'thud', .3], [1.5, 'chime:A#4', .35], [1.8, 'seedown', .3], [4.6, 'chime:D6', .4], [4.8, 'seeup', .3], [4.9, 'twinkle:C7', .25], [12.6, 'trumpet', .12, .5], [13.0, 'squeak', .25],
            [13.4, 'cheer', .25], [15.6, 'crunch', .25, -.5], [16.2, 'crunch', .25, .5], [16.8, 'crunch', .25, -.5], [17.4, 'crunch', .25, .5], [18.0, 'crunch', .2, 0]] },
  ],
});
