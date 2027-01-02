// The Big Four – Open or Closed? (English story episode). A bright, still January morning on the snowy savanna: in the middle
// stands Mouse's little round wooden hut (snowy dome roof, round green door, one window with blue shutters, a row of snowdrop
// buds in front). The Big Four come to visit. Round by round something opens or closes, and we ask slowly with a 3-dot pause:
// "Is it OPEN or closed?"
// 1 Leo knocks – knock, knock! – and Mouse OPENS the door ("Hello, friends!") → OPEN.
// 2 Boris brings a present for Mouse and puts the lid on the box ("Don't peek!") → CLOSED.
// 3 Snow begins to fall – Ella's umbrella pops OPEN above her head ("Nice and dry!") → OPEN.
// 4 A cold wind – Mouse hops to the window and CLOSES the shutters ("Now it is cozy!") → CLOSED.
// Finale: the snow stops, the sun comes out, the snowdrops open one by one, Ella closes her umbrella, and Mouse opens the
// present: a little striped scarf – "Thank you, Boris!". Recap card OPEN / CLOSED, bye-bye.
// Learning moments: the opposites open and closed, knocking and saying hello, giving a present, saying thank you.
// New music openclosed_long (lib/audio_openclosed.py, SAMPLED instruments via lib/sfsynth.py): sunny 4/4 in F –
// xylophone lead with a harmonica answer, steel-string guitar strums, finger bass, woodblocks + shaker; new sfx umbrella, shutter.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr, circ } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#1d3557', G = S.GROUND;
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;

const SC = { elephant: .6, lion: .56, rhino: .56, buffalo: .56 };
const HOFF = { elephant: 82, lion: 58, rhino: 78, buffalo: 74 };
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4 };
const STAND = { lion: [70, true], buffalo: [186, true], elephant: [772, false], rhino: [890, false] };
const HBY = { lion: 300, rhino: 300, elephant: 262, buffalo: 296 };
const QY = 70;
const HUT = 480, DOOR = [446, G - 4], WIN = [548, G - 84], BOX = [326, G + 2], UMB = [708, G - 160];
const say = (c, who, k = .45) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * k) : 0; };
const hopH = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const ell = (cx, cy, rx, ry, f, s, lw = 3) => C.ell(cx, cy, rx, ry, f, s, lw);
const standHead = who => STAND[who][0] + (STAND[who][1] ? 1 : -1) * HOFF[who] * SC[who];
const bubX = who => standHead(who) + (STAND[who][1] ? 70 : -70);

// ---------- bright January morning ----------
function sky(t, cl = 0) {          // cl: 0 = sunny, 1 = grey snowy
  const g = x.createLinearGradient(0, 0, 0, 380);
  g.addColorStop(0, C.mix('#74c0fc', '#9aa8c4', cl)); g.addColorStop(.7, C.mix('#d0ebff', '#cfd6e4', cl)); g.addColorStop(1, C.mix('#fff4e0', '#e6e9f0', cl));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // smiling winter sun (left, behind soft clouds when it snows)
  const sa = 1 - .75 * cl;
  ell(150, 96, 62, 62, `rgba(255,236,170,${(.35 * sa).toFixed(3)})`);
  x.save(); x.globalAlpha = sa; x.translate(150, 96); x.rotate(t * .12);
  x.strokeStyle = '#ffd43b'; x.lineWidth = 5; x.lineCap = 'round'; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; x.beginPath(); x.moveTo(Math.cos(a) * 44, Math.sin(a) * 44); x.lineTo(Math.cos(a) * 56, Math.sin(a) * 56); x.stroke(); }
  x.restore(); x.save(); x.globalAlpha = sa; ell(150, 96, 36, 36, '#ffe066', '#f59f00', 3);
  x.strokeStyle = '#a0522d'; x.lineWidth = 2.5; x.lineCap = 'round'; [-12, 12].forEach(d => { x.beginPath(); x.arc(150 + d, 92, 4, Math.PI + .3, -.3); x.stroke(); });
  x.beginPath(); x.arc(150, 100, 11, .3, Math.PI - .3); x.stroke(); x.restore();
  // clouds
  [[300, 70, 1], [620, 110, .8], [860, 60, 1.1]].forEach(([a, b, s]) => { const px = ((a + t * 5 * s) % (W + 240)) - 120, col = C.mix('#ffffff', '#c3cad9', cl);
    x.fillStyle = col; x.beginPath(); x.ellipse(px, b, 64 * s, 18 * s, 0, 0, 7); x.ellipse(px - 32 * s, b + 6, 38 * s, 14 * s, 0, 0, 7); x.ellipse(px + 34 * s, b + 5, 42 * s, 15 * s, 0, 0, 7); x.fill(); });
}
function land(t, cl = 0) {
  // far snowy hills with a little line of hazy acacias
  x.fillStyle = C.mix('#cfdff2', '#c5cbd8', cl); x.beginPath(); x.moveTo(0, 360);
  for (let i = 0; i <= W; i += 12) x.lineTo(i, 322 + Math.sin(i * .008 + 2) * 18); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  [90, 300, 650, 840].forEach((a, i) => farAcacia(a, 324 + Math.sin(a * .008 + 2) * 18 + 4, .3 + hash(i) * .08));
  x.fillStyle = C.mix('#e7f0fb', '#dde2ec', cl); x.beginPath(); x.moveTo(0, 384);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 372 + Math.sin(i * .011 + .7) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  const gg = x.createLinearGradient(0, 400, 0, H); gg.addColorStop(0, '#fbfdff'); gg.addColorStop(1, '#e4ecf8');
  x.fillStyle = gg; x.beginPath(); x.moveTo(0, 410); for (let i = 0; i <= W; i += 10) x.lineTo(i, 404 + Math.sin(i * .009 + 1.2) * 6); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  ell(W / 2, G + 16, 620, 34, '#eef3fb');
}
function farAcacia(px, py, s) {
  x.save(); x.translate(px, py); x.scale(s, s); x.fillStyle = '#9fb3c8';
  x.fillRect(-4, -70, 8, 70); x.beginPath(); x.ellipse(0, -84, 80, 16, 0, 0, 7); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(-6, -96, 64, 7, 0, 0, 7); x.fill(); x.restore();
}
// ---------- Mouse's hut (door 0 = closed .. 1 = open, shut = shutters 0 open .. 1 closed) ----------
function hut(t, o = {}) {
  const door = o.door || 0, shut = o.shut || 0;
  x.save(); x.lineJoin = 'round'; x.lineCap = 'round';
  ell(HUT, G + 4, 150, 12, 'rgba(70,90,140,.2)');
  // log walls
  x.fillStyle = '#c98b4a'; x.strokeStyle = INK; x.lineWidth = 3.5; rr(HUT - 120, G - 122, 240, 124, 12); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(110,60,25,.45)'; x.lineWidth = 2.5; for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(HUT - 116, G - 122 + k * 25); x.lineTo(HUT + 116, G - 122 + k * 25); x.stroke(); }
  [-1, 1].forEach(d => { for (let k = 0; k < 5; k++) ell(HUT + d * 120, G - 110 + k * 25, 8, 10, '#e0a868', INK, 2); });
  // snowy dome roof
  x.fillStyle = '#8d5a3b'; x.strokeStyle = INK; x.lineWidth = 3.5; x.beginPath(); x.moveTo(HUT - 142, G - 116); x.quadraticCurveTo(HUT, G - 250, HUT + 142, G - 116); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(HUT - 146, G - 114); x.quadraticCurveTo(HUT, G - 262, HUT + 146, G - 114);
  x.quadraticCurveTo(HUT + 110, G - 134, HUT + 80, G - 124); x.quadraticCurveTo(HUT + 40, G - 142, HUT, G - 130); x.quadraticCurveTo(HUT - 50, G - 146, HUT - 90, G - 126); x.quadraticCurveTo(HUT - 120, G - 136, HUT - 146, G - 114); x.fill(); x.stroke();
  // little icicles along the roof
  for (let k = 0; k < 7; k++) { const a = HUT - 104 + k * 34, len = 8 + hash(k + 2) * 10; x.fillStyle = '#d0ebff'; x.beginPath(); x.moveTo(a - 4, G - 124); x.lineTo(a + 4, G - 124); x.lineTo(a, G - 124 + len); x.closePath(); x.fill(); }
  // a round sign "MOUSE"
  x.fillStyle = '#fff4e6'; x.strokeStyle = INK; x.lineWidth = 2.5; rr(HUT - 44, G - 178, 88, 28, 12); x.fill(); x.stroke();
  x.font = C.FONT(20); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#a0522d'; x.fillText('MOUSE', HUT, G - 163);
  // door: dark doorway, the green door swings open (narrows to the left hinge)
  const [dx, dy] = DOOR, dw = 60, dh = 92;
  x.fillStyle = '#3b2415'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(dx - dw / 2, dy); x.lineTo(dx - dw / 2, dy - dh + dw / 2); x.arc(dx, dy - dh + dw / 2, dw / 2, Math.PI, 0); x.lineTo(dx + dw / 2, dy); x.closePath(); x.fill(); x.stroke();
  if (door > 0.02) { x.fillStyle = 'rgba(255,214,120,.5)'; x.beginPath(); x.ellipse(dx, dy - 30, 20, 26, 0, 0, 7); x.fill(); }
  if (o.mouseDoor) o.mouseDoor();
  const ow = dw * (1 - .8 * ease(door)), hx = dx - dw / 2;
  x.fillStyle = '#40c057'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(hx, dy); x.lineTo(hx, dy - dh + dw / 2);
  x.bezierCurveTo(hx, dy - dh + dw / 2 - dw * .55, hx + ow, dy - dh + dw / 2 - dw * .55 * (ow / dw), hx + ow, dy - dh + dw / 2); x.lineTo(hx + ow, dy); x.closePath(); x.fill(); x.stroke();
  if (ow > 20) { circ(hx + ow - 10, dy - 40, 4, '#ffd43b', INK, 1.5); x.strokeStyle = 'rgba(29,53,87,.35)'; x.lineWidth = 2; rr(hx + ow * .2, dy - 74, ow * .6, 26, 6); x.stroke(); }
  // window with shutters
  const [wx, wy] = WIN, ww = 46, wh = 44;
  x.fillStyle = '#ffe8a3'; x.strokeStyle = INK; x.lineWidth = 3; rr(wx - ww / 2, wy - wh / 2, ww, wh, 6); x.fill(); x.stroke();
  if (o.mouseWin) { x.save(); rr(wx - ww / 2, wy - wh / 2, ww, wh, 6); x.clip(); o.mouseWin(); x.restore(); }
  x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(wx, wy - wh / 2); x.lineTo(wx, wy + wh / 2); x.moveTo(wx - ww / 2, wy); x.lineTo(wx + ww / 2, wy); x.stroke();
  [-1, 1].forEach(d => { const k = ease(shut), sw = lerp(20, ww / 2, k), px = d < 0 ? wx - ww / 2 - lerp(20, 0, k) : wx + ww / 2 + lerp(20, 0, k) - sw;
    x.fillStyle = '#4dabf7'; x.strokeStyle = INK; x.lineWidth = 2.5; rr(px, wy - wh / 2 - 2, sw, wh + 4, 4); x.fill(); x.stroke();
    x.strokeStyle = 'rgba(29,53,87,.4)'; x.lineWidth = 1.5; for (let j = 1; j < 4; j++) { x.beginPath(); x.moveTo(px + 3, wy - wh / 2 + j * 11); x.lineTo(px + sw - 3, wy - wh / 2 + j * 11); x.stroke(); } });
  ell(wx, wy + wh / 2 + 4, ww / 2 + 6, 5, '#ffffff', INK, 2);
  x.restore();
}
// snowdrops in front of the hut (op 0 = buds .. 1 = open)
const SD = [386, 420, 536, 572, 606];
function snowdrops(t, op = () => 0) {
  SD.forEach((px, i) => { const k = ease(clamp(op(i))), py = G + 14 + (i % 2) * 6, sw = Math.sin(t * 1.4 + i) * 2;
    x.strokeStyle = '#2f9e44'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 2, py - 20, px + 6 + sw, py - 32); x.stroke();
    x.fillStyle = '#51cf66'; x.beginPath(); x.ellipse(px - 6, py - 10, 4, 10, -.4, 0, 7); x.fill();
    x.save(); x.translate(px + 6 + sw, py - 30);
    [-1, 0, 1].forEach(d => { x.save(); x.rotate(d * (.15 + .7 * k)); x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 1.8; x.beginPath(); x.ellipse(0, 9, 5, 10, 0, 0, 7); x.fill(); x.stroke(); x.restore(); });
    if (k > .3) { ell(0, 10, 3, 4, '#8ce99a'); }
    ell(0, 0, 3, 3, '#2f9e44'); x.restore(); });
}
// present box; lid: 0 = lying next to the box, 1 = on the box, open = lifted off again (finale), scarf = 0..1 pops out
function present(t, o = {}) {
  const [px, py] = BOX, lidK = ease(clamp(o.lid || 0)), op = ease(clamp(o.open || 0));
  x.save(); x.lineJoin = 'round';
  ell(px, py + 2, 44, 6, 'rgba(70,90,140,.22)');
  if (o.scarf > 0) { const k = ease(clamp(o.scarf)); x.save(); x.translate(px, py - 50 - k * 40); x.rotate(Math.sin(t * 2) * .2);
      for (let j = 0; j < 6; j++) { x.fillStyle = j % 2 ? '#ffd43b' : '#ff6b6b'; x.fillRect(-30 + j * 10, -8, 10, 16); } x.strokeStyle = INK; x.lineWidth = 2; x.strokeRect(-30, -8, 60, 16);
      x.restore(); if (k > .5) C.sparkles(px, py - 90, t, 7, 46, '#ffd43b'); }
  x.fillStyle = '#9775fa'; x.strokeStyle = INK; x.lineWidth = 3; rr(px - 34, py - 52, 68, 52, 6); x.fill(); x.stroke();
  x.fillStyle = '#ffd43b'; x.fillRect(px - 7, py - 52, 14, 52); x.strokeRect(px - 7, py - 52, 14, 52);
  // lid travels from the snow (left of the box) onto the box, later lifts off to the right
  const lx = op > 0 ? lerp(px, px + 46, op) : lerp(px - 62, px, lidK), ly = op > 0 ? lerp(py - 58, py - 20, op) : lerp(py - 6, py - 58, lidK) - Math.sin(lidK * Math.PI) * 30;
  const rot = op > 0 ? op * .5 : lerp(.0, 0, lidK);
  x.save(); x.translate(lx, ly); x.rotate(rot);
  x.fillStyle = '#845ef7'; rr(-38, -6, 76, 14, 5); x.fill(); x.stroke(); x.fillStyle = '#ffd43b'; x.fillRect(-7, -6, 14, 14); x.strokeRect(-7, -6, 14, 14);
  // bow
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 11, -12, 11, 7, d * .4, 0, 7); x.fill(); x.stroke(); }); ell(0, -11, 5, 5, '#fcc419', INK, 2);
  x.restore(); x.restore();
}
// Ella's umbrella stuck in the snow (op 0 = closed .. 1 = open)
function umbrella(t, op = 0) {
  const k = ease(clamp(op)), [ux, uy] = UMB, R = lerp(12, 74, k), sag = lerp(76, 26, k);
  x.save(); x.lineJoin = 'round'; x.lineCap = 'round';
  x.strokeStyle = INK; x.lineWidth = 6; x.beginPath(); x.moveTo(ux, uy - 8); x.lineTo(ux, G + 4); x.stroke(); x.strokeStyle = '#868e96'; x.lineWidth = 3; x.stroke();
  // canopy: from a folded spike (closed) to a dome (open)
  x.fillStyle = '#ff6b6b'; x.strokeStyle = INK; x.lineWidth = 3;
  const top = uy - 14 - 44 * k, ey = uy + lerp(sag, 8, k), sc = 4;
  const dome = () => { x.beginPath(); x.moveTo(ux, top); x.quadraticCurveTo(ux - R, top + 4 * k, ux - R, ey);
    for (let j = 0; j < sc; j++) { const a = ux - R + (j + .5) * 2 * R / sc, b = ux - R + (j + 1) * 2 * R / sc; x.quadraticCurveTo(a, ey - 12 * k, b, ey); }
    x.quadraticCurveTo(ux + R, top + 4 * k, ux, top); x.closePath(); };
  dome(); x.fill();
  if (k > .3) { x.save(); dome(); x.clip(); x.fillStyle = '#ffffff'; x.globalAlpha = clamp((k - .3) * 2);
    [-1, 1].forEach(d => { x.beginPath(); x.moveTo(ux, top); x.lineTo(ux + d * R * .25, ey + 4); x.lineTo(ux + d * R * .6, ey + 4); x.closePath(); x.fill(); }); x.restore(); }
  dome(); x.stroke();
  circ(ux, top - 3, 4, '#ffd43b', INK, 2);
  x.restore();
}
// ---------- cast ----------
function walker(who, px, flip, c, o = {}) {
  ell(px, G + 3, 90 * SC[who], 7, 'rgba(40,40,90,.2)');
  S.actor(ANI[who], px, !!o.moving, o.act ?? say(c, who), SC[who], { flip, blinkOff: BLINK[who], phase: BLINK[who], lift: o.lift || 0, noShadow: true });
}
function cast(c, o = {}) {
  ['lion', 'rhino', 'elephant', 'buffalo'].forEach(w => {
    const px = (o.x && o.x[w]) ?? STAND[w][0];
    walker(w, px, (o.flip && o.flip[w] !== undefined) ? o.flip[w] : STAND[w][1], c, { lift: (o.lift && o.lift[w]) || 0, moving: o.mv && o.mv[w] });
  });
}
function mouseAt(px, py, s, c, o = {}) {
  x.save(); x.translate(px, py - (o.hop || 0)); x.scale(s * (o.flip ? -1 : 1), s); S.setT(c.t);
  S.mouse(c.t * 7, !!o.moving, o.talk || 0, (c.t + .7) % 3.4 > 3.25); x.restore();
}
function snowfall(t, n = 14, a = .5, wind = 0) {
  for (let i = 0; i < n; i++) { const sp = 14 + hash(i + 3) * 16, r = 1.4 + hash(i + 9) * 1.8;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = ((hash(i + 1) * (W + 40) + Math.sin(t * .7 + i) * 14 - t * wind * 60) % (W + 40) + W + 40) % (W + 40) - 20;
    x.fillStyle = `rgba(255,255,255,${(a * (.6 + hash(i + 5) * .4)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}
function windLines(t, k) {
  if (k <= 0) return;
  for (let i = 0; i < 5; i++) { const q = ((t * .6 + i / 5) % 1), px = W - q * (W + 200), py = 150 + i * 46;
    x.strokeStyle = `rgba(255,255,255,${(.7 * k * Math.sin(q * Math.PI)).toFixed(3)})`; x.lineWidth = 4; x.lineCap = 'round';
    x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 60, py - 12, px + 120, py); x.arc(px + 120, py - 12, 12, Math.PI / 2, -Math.PI / 2, true); x.stroke(); }
}
function scene(t, cl = 0) { S.setT(t); sky(t, cl); land(t, cl); }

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

// ---------- the world state per round (what is open / closed before and after) ----------
// door: round 0 opens it; lid: round 1 closes it; umbrella: round 2 opens it; shutters: round 3 close them
const RD = 16, QT = 4.6, AT = 9.2, ACT = [1.6, 3.2];
const act = u => ease(clamp((u - ACT[0]) / (ACT[1] - ACT[0])));
function world(c, ri, u, o = {}) {
  const door = ri === 0 ? act(u) : 1, lid = ri < 1 ? 0 : ri === 1 ? act(u) : 1, umb = ri < 2 ? 0 : ri === 2 ? act(u) : 1, shut = ri < 3 ? 0 : ri === 3 ? act(u) : 1;
  const snowing = ri === 2 ? clamp((u - .4) / 1.2) : ri === 3 ? 1 : 0, cl = ri >= 2 ? .7 * (ri === 2 ? clamp(u / 2) : 1) : 0;
  scene(c.t, cl);
  // Mouse: in the doorway (after the door opens), at the window in round 3
  const inWin = ri === 3 && u > .8, hopIn = ri === 0 ? clamp((u - 2.8) / .6) : 1;
  hut(c.t, { door, shut,
    mouseDoor: !inWin ? () => { if (door > .4) mouseAt(DOOR[0] + 4, DOOR[1] - 4 + (1 - hopIn) * 10, 1.35, c, { talk: c.talk('mouse') * .5, hop: ri === 0 && u > 2.8 && u < 4.2 ? hopH(c.t, 7, 5) : 0 }); } : null,
    mouseWin: inWin ? () => mouseAt(WIN[0] + 2, WIN[1] + 26, 1.2, c, { talk: c.talk('mouse') * .5 }) : null });
  snowdrops(c.t);
  present(c.t, { lid });
  umbrella(c.t, umb);
  const lift = {}, X = {};
  if (ri === 0 && u > .9 && u < 2.0) lift.lion = hopH(c.t, 9, 4);
  if (ri === 1 && u > 1.4 && u < 3.4) lift.buffalo = hopH(c.t, 5, 5);
  const nod = (u > AT && u < AT + 1.4) ? hopH(c.t, 6, 6) : 0; const who = ROUNDS[ri].who; lift[who] = (lift[who] || 0) + nod;
  cast(c, { x: X, lift });
  if (snowing > 0) snowfall(c.t, 20, .6 * snowing, ri === 3 ? 1 : 0);
  if (ri === 3) windLines(c.t, clamp(u / 1) * clamp((6 - u) / 1));
}
const ROUNDS = [
  { who: 'lion', open: true, thing: 'door', q: 'Is the door open or closed?', intro: 'Knock, knock!', after: ['mouse', 'Hello, friends!'] },
  { who: 'buffalo', open: false, thing: 'box', q: 'Is the box open or closed?', intro: 'A present for Mouse!', after: ['buffalo', "Don't peek!"] },
  { who: 'elephant', open: true, thing: 'umbrella', q: 'Is the umbrella open or closed?', intro: 'Oh! It is snowing!', after: ['elephant', 'Nice and dry!'] },
  { who: 'rhino', open: false, thing: 'window', q: 'Is the window open or closed?', intro: 'Brrr! It is windy!', after: ['mouse', 'Now it is cozy!'] },
];
const SPOT = { door: [DOOR[0], DOOR[1] - 46, 62], box: [BOX[0], BOX[1] - 34, 58], umbrella: [UMB[0], UMB[1] - 10, 86], window: [WIN[0], WIN[1], 48] };
const MOUSEB = [DOOR[0] - 40, 226];
const bubPos = who => who === 'mouse' ? MOUSEB : [bubX(who), HBY[who]];
function roundShot(i) {
  const r = ROUNDS[i], [sx, sy, sr] = SPOT[r.thing];
  const ib = bubPos(r.who);
  return {
    d: RD, draw: (u, c) => world(c, i, u),
    after: (u, c) => {
      if (TB) return;
      const k = clamp((u - AT) / .3) * clamp((13.0 - u) / .4);
      if (k > 0) { x.save(); x.globalAlpha = k; x.strokeStyle = '#ffd43b'; x.lineWidth = 5; x.setLineDash([10, 8]); x.beginPath(); x.arc(sx, sy, sr + Math.sin(c.t * 4) * 3, 0, 7); x.stroke(); x.setLineDash([]); x.restore(); }
      if (u > AT && u < AT + 1.4) C.sparkles(sx, sy, c.t, 8, sr, '#ffd43b');
      dots(u, c, QT, AT);
    },
    big: NOTB([big(r.q, QT, AT - .15, '#ffffff', 44), r.open ? big('OPEN!', AT, 12.2, '#2f9e44', 76) : big('CLOSED!', AT, 12.2, '#e03131', 72)]),
    says: NOTB([[r.who, r.intro, .2, 2.9, ib[0], ib[1], 28], [r.after[0], r.after[1], 12.4, 15.4, ...bubPos(r.after[0]), 28]]),
    sfx: [[.2, r.who === 'elephant' ? 'trumpet' : r.who === 'rhino' ? 'snort' : r.who === 'lion' ? 'roar' : 'bellow', r.who === 'lion' ? .03 : .06, (STAND[r.who][0] - 480) / 600],
          ...(i === 0 ? [[1.0, 'knock', .45, -.1], [ACT[0], 'creak', .3, -.05], [3.0, 'squeak', .25, -.05]] : []),
          ...(i === 1 ? [[ACT[0] + .2, 'swish', .2, -.3], [ACT[1], 'thud', .3, -.3]] : []),
          ...(i === 2 ? [[.6, 'twinkle:C6', .15], [ACT[0] + .8, 'umbrella', .4, .4]] : []),
          ...(i === 3 ? [[.2, 'whoosh', .2, .3], [1.0, 'squeak', .2, .15], [ACT[0] + .8, 'shutter', .4, .15]] : []),
          ...(r.after[0] === 'mouse' ? [[12.4, 'squeak', .2, 0]] : []),
          [QT, 'twinkle:E6', .2], ...dotSfx(QT), [AT - .05, 'chime:' + (r.open ? 'C6' : 'F5'), .35]],
  };
}

// ---------- finale: the sun comes out, snowdrops open, umbrella closes, Mouse opens the present ----------
function finale() {
  const UC = [4.0, 5.6], OPN = [9.0, 10.2];
  return {
    d: 22, draw: (u, c) => {
      const cl = .7 * (1 - clamp(u / 3));
      scene(c.t, cl);
      hut(c.t, { door: 1, shut: 1 - ease(clamp((u - .6) / 1.2)), mouseDoor: () => { if (u < 7.0) mouseAt(DOOR[0] + 4, DOOR[1] - 4, 1.35, c, { talk: c.talk('mouse') * .5 }); } });
      snowdrops(c.t, i => (u - 1.6 - i * .45) / .8);
      // Mouse walks out to the present and opens it
      const mk = ease(clamp((u - 7.0) / 1.6));
      present(c.t, { lid: 1, open: clamp((u - OPN[0]) / (OPN[1] - OPN[0])), scarf: clamp((u - OPN[0] - .6) / 1) });
      if (u >= 7.0) mouseAt(lerp(DOOR[0], BOX[0] + 54, mk), G + 8, 1.4, c, { moving: u < 8.6, talk: c.talk('mouse') * .5, hop: u > 11 && u < 12.6 ? hopH(c.t, 7, 6) : 0 });
      umbrella(c.t, 1 - clamp((u - UC[0]) / (UC[1] - UC[0])));
      const hop = k => u > 11 && u < 13.4 ? hopH(c.t + k, 5, 6) : 0;
      cast(c, { lift: { lion: hop(0), rhino: hop(1), elephant: hop(2), buffalo: hop(3) } });
      if (u < 2.5) snowfall(c.t, 20, .6 * clamp(1 - u / 2.5));
    },
    after: (u, c) => { if (TB) return; if (u > 1.6 && u < 4.2) C.sparkles(490, G + 0, c.t, 8, 110, '#fff3bf'); },
    big: NOTB([big('The sun is out!', .6, 3.6, '#f08c00', 56), big('The flowers open!', 1.8, 3.9, '#2f9e44', 50, 140), big('CLOSED!', UC[1], 7.6, '#e03131', 60, 140), big('OPEN!', OPN[1], 12.6, '#2f9e44', 64, 140)]),
    says: NOTB([['elephant', 'I close my umbrella.', 3.9, 6.6, bubX('elephant'), HBY.elephant, 26],
                ['buffalo', 'Open your present!', 7.0, 9.6, bubX('buffalo'), HBY.buffalo, 26],
                ['mouse', 'A scarf! Thank you, Boris!', 12.8, 16.4, BOX[0] + 90, 300, 26],
                ['lion', 'Now Mouse is warm!', 16.8, 20.2, bubX('lion') + 20, HBY.lion, 26]]),
    sfx: [[.6, 'twinkle:F6', .2], [.6, 'shutter', .25, .15], ...SD.map((a, i) => [1.6 + i * .45, 'twinkle:' + ['C6', 'D6', 'F6', 'G6', 'A6'][i], .15, (a - 480) / 600]),
          [UC[0], 'umbrella', .3, .4], [UC[1], 'chime:F5', .3], [7.0, 'squeak', .2, -.1], [OPN[0], 'swish', .2, -.3], [OPN[1], 'tada', .25], [OPN[1], 'chime:C6', .35], [11.0, 'cheer', .2], [16.8, 'roar', .03, -.6]],
  };
}
// little icons for the recap card
function doorIcon(px, py, open) {
  x.save(); x.translate(px, py); x.fillStyle = '#c98b4a'; x.strokeStyle = INK; x.lineWidth = 3; rr(-40, -60, 80, 90, 8); x.fill(); x.stroke();
  x.fillStyle = '#3b2415'; rr(-22, -42, 44, 72, 18); x.fill(); x.stroke();
  const ow = open ? 12 : 44; x.fillStyle = '#40c057'; rr(-22, -42, ow, 72, open ? 6 : 18); x.fill(); x.stroke(); if (!open) circ(14, -4, 4, '#ffd43b', INK, 1.5);
  if (open) { x.fillStyle = 'rgba(255,214,120,.55)'; x.beginPath(); x.ellipse(6, -4, 10, 18, 0, 0, 7); x.fill(); }
  x.restore();
}

St.episode({
  title: ['Open or Closed?', 74], sub: 'The Big Four', accent: '#2f9e44', cardBg: '#ebfbee',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'openclosed', shift: 0 },
  thumb: ['Open or Closed?', 'The Big Four'],
  shots: [
    // 0 – a sunny January morning: the friends walk to Mouse's little hut
    { d: 16, draw: (u, c) => {
        scene(c.t, 0); hut(c.t, { door: 0 }); snowdrops(c.t); present(c.t, { lid: 0 }); umbrella(c.t, 0);
        const wk = ease(clamp(u / 4.0)), mv = u < 4.0;
        const X = { lion: lerp(-120, STAND.lion[0], wk), buffalo: lerp(-60, STAND.buffalo[0], wk), elephant: lerp(1100, STAND.elephant[0], wk), rhino: lerp(1180, STAND.rhino[0], wk) };
        cast(c, { x: X, mv: { lion: mv, rhino: mv, elephant: mv, buffalo: mv }, lift: u > 7.2 && u < 8.6 ? { lion: hopH(c.t, 5, 6), rhino: hopH(c.t + 1, 5, 6), elephant: hopH(c.t + 2, 5, 6), buffalo: hopH(c.t + 3, 5, 6) } : {} });
      },
      says: NOTB([['elephant', "Look! Mouse's little house!", 4.2, 7.0, bubX('elephant'), HBY.elephant, 28], ['lion', "Let's say hello!", 7.2, 9.8, bubX('lion') + 20, HBY.lion, 28],
                  ['rhino', 'The door is closed.', 10.2, 13.0, bubX('rhino'), HBY.rhino, 28], ['buffalo', 'I have a present!', 13.2, 15.6, bubX('buffalo'), HBY.buffalo, 28]]),
      sfx: [[.3, 'crunch', .22, -.6], [.9, 'crunch', .22, .6], [1.5, 'crunch', .22, -.5], [2.1, 'crunch', .22, .5], [2.7, 'crunch', .18, -.4], [3.3, 'crunch', .18, .4],
            [4.2, 'trumpet', .06, .5], [7.2, 'roar', .03, -.6], [10.2, 'snort', .05, -.4], [13.2, 'bellow', .05, .6]] },

    // 1 – "Open or closed?"
    { d: 10, draw: (u, c) => { scene(c.t, 0); hut(c.t, { door: 0 }); snowdrops(c.t); present(c.t, { lid: 0 }); umbrella(c.t, 0); cast(c); },
      after: (u, c) => {
        if (TB) return;
        const k = win(u, 1.2, 5.3, .4); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,255,255,.95)'; x.strokeStyle = INK; x.lineWidth = 3; rr(250, 126, 460, 210, 26); x.fill(); x.stroke(); x.restore();
        x.save(); x.globalAlpha = k; doorIcon(360, 222, true); doorIcon(600, 222, false); x.restore();
        C.bigText('open', 360, 298, k, 38, '#2f9e44'); C.bigText('closed', 600, 298, k, 38, '#e03131');
      },
      big: NOTB([big('Open or closed?', .6, 5.0, '#ffffff', 62)]),
      says: NOTB([['elephant', "Let's look carefully!", 5.6, 9.0, bubX('elephant'), HBY.elephant, 28]]),
      sfx: [[.6, 'twinkle:C6', .25], [.8, 'chime:F5', .3], [1.4, 'creak', .2], [5.6, 'trumpet', .05, .5]] },

    roundShot(0), roundShot(1), roundShot(2), roundShot(3),
    finale(),

    // 7 – recap: OPEN / CLOSED
    { d: 14, draw: (u, c) => { scene(c.t, 0); hut(c.t, { door: 1 }); snowdrops(c.t, () => 1); present(c.t, { lid: 1, open: 1 }); umbrella(c.t, 0); cast(c); },
      after: (u, c) => {
        if (TB) return;
        const k = win(u, .5, 13.2, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,255,255,.97)'; x.strokeStyle = INK; x.lineWidth = 4; rr(150, 120, 660, 300, 32); x.fill(); x.stroke(); x.restore();
        C.bigText('Open and closed!', W / 2, 66, k, 56, '#ffffff');
        [[208, 'OPEN', '#2f9e44', true], [340, 'CLOSED', '#e03131', false]].forEach(([y, word, wc, op], j) => {
          const t0 = 1.2 + j * 4.2, kk = clamp((u - t0) / .5) * k; if (kk <= 0) return;
          const on = u > t0 && u < t0 + 4.0;
          x.save(); x.globalAlpha = kk;
          if (on) { x.fillStyle = op ? 'rgba(140,233,154,.3)' : 'rgba(255,135,135,.25)'; rr(176, y - 58, 608, 116, 40); x.fill(); }
          doorIcon(250, y + 14, op);
          x.save(); x.translate(380, y + 52); x.scale(.62, .62); x.translate(-UMB[0], -G); umbrella(c.t, op ? 1 : 0); x.restore();
          x.restore();
          C.bigText(word, 600, y, kk, 64, wc);
        });
      },
      sfx: [[1.2, 'creak', .25, -.4], [1.6, 'umbrella', .25, -.2], [5.4, 'thud', .25, -.4], [5.8, 'shutter', .25, -.2], [8.6, 'twinkle:C6', .2]] },

    // 8 – bye-bye: the friends wave, Mouse waves from the door
    { d: 13, draw: (u, c) => {
        scene(c.t, 0); hut(c.t, { door: 1, mouseDoor: () => mouseAt(DOOR[0] + 4, DOOR[1] - 4, 1.35, c, { talk: c.talk('mouse') * .5, hop: u > 2.6 && u < 4.6 ? hopH(c.t, 6, 5) : 0 }) });
        snowdrops(c.t, () => 1); present(c.t, { lid: 1, open: 1 }); umbrella(c.t, 0);
        const ex = ease(clamp((u - 5.0) / 4.0)), exm = u > 5.0 && ex < 1;
        const X = { lion: lerp(STAND.lion[0], -300, ex), buffalo: lerp(STAND.buffalo[0], -200, ex), elephant: lerp(STAND.elephant[0], 1240, ex), rhino: lerp(STAND.rhino[0], 1320, ex) };
        const F = u > 5.0 ? { lion: false, buffalo: false, elephant: true, rhino: true } : {};
        cast(c, { x: X, flip: F, mv: { lion: exm, rhino: exm, elephant: exm, buffalo: exm } });
      },
      says: NOTB([['elephant', 'Bye-bye, Mouse!', .6, 3.0, bubX('elephant'), HBY.elephant, 26], ['mouse', 'Come back soon!', 3.0, 5.6, ...MOUSEB, 26]]),
      sfx: [[.6, 'trumpet', .05, .5], [3.0, 'squeak', .2], [5.2, 'crunch', .2, -.4], [6.0, 'crunch', .2, .4], [6.8, 'crunch', .18, -.3], [7.6, 'crunch', .18, .3]] },
  ],
});
