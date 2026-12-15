// Twinlight Atelier — six hand-painted scenes.
// draw(ctx, v): v = 0 paints the original, v = 1 paints the twin with
// exactly the seven alterations listed in `diffs` (panel coordinates,
// 560 x 420). The game marks a find when a click lands inside diff.r.

import {
  rr, fillRR, circle, ring, ellipse, tri, poly, line, curve, star, heart,
  leaf, flower, cloud, pine, lantern, cat, fish, bubble, text, vgrad, speckle,
} from './art.js';

export const PANEL_W = 560;
export const PANEL_H = 420;

// ---------------------------------------------------------------- harbor
function drawHarbor(ctx, v) {
  vgrad(ctx, 0, 0, PANEL_W, 258, [[0, '#f7c873'], [0.55, '#f9e0ae'], [1, '#fdeecb']]);
  // sun (diff: smaller, paler in the twin)
  const sunR = v ? 26 : 34;
  const glow = ctx.createRadialGradient(112, 84, 4, 112, 84, 92);
  glow.addColorStop(0, 'rgba(255,176,66,0.55)');
  glow.addColorStop(1, 'rgba(255,176,66,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 230, 200);
  circle(ctx, 112, 84, sunR, v ? '#f6b352' : '#ff9d2e');
  circle(ctx, 112, 84, sunR * 0.72, v ? '#f8bd63' : '#ffab3d');
  circle(ctx, 100, 72, sunR * 0.2, 'rgba(255,240,200,0.65)');
  cloud(ctx, 268, 58, 0.9, 'rgba(255,250,238,0.92)');
  cloud(ctx, 452, 44, 0.72, 'rgba(255,250,238,0.85)');
  cloud(ctx, 372, 104, 0.55, 'rgba(255,244,220,0.8)');
  // gulls (diff: the third gull is gone in the twin)
  const gull = (x, y, s) => {
    curve(ctx, [[x - 13 * s, y], [x - 4 * s, y - 7 * s], [x, y]], '#7a5a44', 2.4);
    curve(ctx, [[x, y], [x + 5 * s, y - 7 * s], [x + 14 * s, y - 1 * s]], '#7a5a44', 2.4);
  };
  gull(210, 92, 1);
  gull(322, 70, 0.8);
  if (!v) gull(486, 96, 0.9);
  gull(150, 140, 0.65);
  // distant headland + lighthouse rock
  poly(ctx, [[0, 252], [120, 214], [238, 240], [330, 252]], '#c98d5f');
  poly(ctx, [[392, 258], [452, 196], [528, 258]], '#a9744f');
  poly(ctx, [[430, 258], [470, 216], [512, 258]], '#8f5f40');
  // lighthouse (diff: middle red stripe missing in the twin)
  const lx = 470;
  poly(ctx, [[lx - 17, 208], [lx + 17, 208], [lx + 12, 118], [lx - 12, 118]], '#fdf6e9');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(lx - 17, 208);
  ctx.lineTo(lx + 17, 208);
  ctx.lineTo(lx + 12, 118);
  ctx.lineTo(lx - 12, 118);
  ctx.closePath();
  ctx.clip();
  fillRR(ctx, lx - 18, 128, 36, 17, 0, '#d94f3d');
  if (!v) fillRR(ctx, lx - 18, 160, 36, 17, 0, '#d94f3d');
  fillRR(ctx, lx - 18, 192, 36, 17, 0, '#d94f3d');
  ctx.restore();
  fillRR(ctx, lx - 13, 102, 26, 18, 3, '#37424e');
  fillRR(ctx, lx - 8, 106, 16, 11, 2, '#ffd166');
  tri(ctx, lx - 16, 103, lx + 16, 103, lx, 86, '#d94f3d');
  circle(ctx, lx, 84, 4, '#37424e');
  fillRR(ctx, lx - 6, 178, 12, 15, 5, '#37424e');
  // sea
  vgrad(ctx, 0, 252, PANEL_W, 168, [[0, '#3d9db8'], [0.5, '#2b7f9e'], [1, '#1d5f7d']]);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 7; i++) {
      const x = 26 + i * 78 + (row % 2) * 34;
      const y = 274 + row * 30;
      ctx.beginPath();
      ctx.arc(x, y, 13, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
  }
  // sun glitter path
  for (let i = 0; i < 9; i++) {
    const y = 264 + i * 17;
    const w = 16 + i * 5;
    line(ctx, 112 - w / 2 + (i % 3) * 7, y, 112 + w / 2, y, 'rgba(255,205,110,0.75)', 3.4);
  }
  // big sailboat (diff: sail turns teal in the twin)
  const boat = (x, y, s, sail, hull, flag) => {
    line(ctx, x, y - 78 * s, x, y, '#6b4630', 4 * s);
    tri(ctx, x + 3 * s, y - 76 * s, x + 3 * s, y - 8 * s, x + 44 * s, y - 8 * s, sail);
    tri(ctx, x - 3 * s, y - 66 * s, x - 3 * s, y - 8 * s, x - 32 * s, y - 8 * s, '#fdf6e9');
    if (flag) tri(ctx, x, y - 78 * s, x, y - 66 * s, x + 17 * s, y - 72 * s, flag);
    poly(ctx, [[x - 42 * s, y], [x + 48 * s, y], [x + 34 * s, y + 17 * s], [x - 28 * s, y + 17 * s]], hull);
    fillRR(ctx, x - 42 * s, y - 3 * s, 90 * s, 5 * s, 2, '#fdf6e9');
    circle(ctx, x - 14 * s, y + 8 * s, 4.4 * s, '#fdf6e9');
    circle(ctx, x + 4 * s, y + 8 * s, 4.4 * s, '#fdf6e9');
    circle(ctx, x + 22 * s, y + 8 * s, 4.4 * s, '#fdf6e9');
  };
  boat(196, 306, 1.05, v ? '#2a9d8f' : '#e76f51', '#8a4b2f', '#d94f3d');
  boat(356, 282, 0.62, '#f4a261', '#5d6d7e', null);
  // buoy (diff: stripes swap to blue in the twin)
  ellipse(ctx, 84, 352, 26, 7, 'rgba(255,255,255,0.35)');
  poly(ctx, [[70, 352], [98, 352], [91, 322], [77, 322]], v ? '#2b7f9e' : '#d94f3d');
  poly(ctx, [[74, 340], [94, 340], [92, 331], [76, 331]], '#fdf6e9');
  circle(ctx, 84, 316, 6, v ? '#2b7f9e' : '#d94f3d');
  line(ctx, 84, 322, 84, 310, '#37424e', 3);
  // dock, crates, barrels (diff: star on the top crate becomes a heart)
  fillRR(ctx, 380, 356, 180, 14, 3, '#8a5a3b');
  for (let i = 0; i < 6; i++) line(ctx, 398 + i * 30, 356, 398 + i * 30, 370, 'rgba(60,35,20,0.5)', 2);
  fillRR(ctx, 404, 384, 12, 36, 2, '#6b4630');
  fillRR(ctx, 524, 384, 12, 36, 2, '#6b4630');
  const crate = (x, y, s) => {
    fillRR(ctx, x, y, s, s, 3, '#c98d5f');
    ctx.strokeStyle = '#8a5a3b';
    ctx.lineWidth = 3;
    rr(ctx, x + 2, y + 2, s - 4, s - 4, 2);
    ctx.stroke();
    line(ctx, x + 3, y + 3, x + s - 3, y + s - 3, 'rgba(138,90,59,0.7)', 2.4);
    line(ctx, x + s - 3, y + 3, x + 3, y + s - 3, 'rgba(138,90,59,0.7)', 2.4);
  };
  crate(428, 316, 40);
  crate(468, 316, 40);
  crate(448, 278, 38);
  if (v) heart(ctx, 467, 296, 10, '#d94f3d');
  else star(ctx, 467, 297, 11, '#d94f3d');
  const barrel = (x, y) => {
    ellipse(ctx, x, y, 15, 20, '#a9744f');
    curve(ctx, [[x - 15, y - 8], [x, y - 3], [x + 15, y - 8]], '#6b4630', 3);
    curve(ctx, [[x - 15, y + 8], [x, y + 13], [x + 15, y + 8]], '#6b4630', 3);
    ellipse(ctx, x, y - 19, 13, 4.5, '#c98d5f');
  };
  barrel(404, 334);
  // bunting from mast to dock post (diff: middle pennant colour)
  curve(ctx, [[196, 228], [300, 262], [404, 330]], 'rgba(55,66,78,0.65)', 2);
  const pennants = ['#d94f3d', '#f4a261', '#2a9d8f', '#e9c46a', '#d94f3d'];
  for (let i = 0; i < 5; i++) {
    const t = 0.14 + i * 0.18;
    const x = 196 + (404 - 196) * t;
    const y = 228 + (330 - 228) * t + Math.sin(t * Math.PI) * 16;
    const col = v && i === 2 ? '#9b5de5' : pennants[i];
    tri(ctx, x - 8, y, x + 8, y + 3, x, y + 17, col);
  }
  // foreground water sparkle
  speckle(ctx, 41, 46, PANEL_W, 150, 'rgba(255,255,255,0.28)', 1.6);
}

const harbor = {
  id: 'harbor',
  name: 'Harbor Dawn',
  tagline: 'First light over the little port',
  draw: drawHarbor,
  diffs: [
    { x: 112, y: 84, r: 40, label: 'The sun shrank' },
    { x: 486, y: 96, r: 26, label: 'A gull flew away' },
    { x: 470, y: 168, r: 26, label: 'Lighthouse stripe lost' },
    { x: 222, y: 268, r: 34, label: 'Sail turned teal' },
    { x: 84, y: 336, r: 28, label: 'Buoy repainted blue' },
    { x: 467, y: 297, r: 26, label: 'Star became a heart' },
    { x: 300, y: 294, r: 28, label: 'Pennant turned violet' },
  ],
};

// ------------------------------------------------------------ night market
function drawMarket(ctx, v) {
  vgrad(ctx, 0, 0, PANEL_W, PANEL_H, [[0, '#232946'], [0.6, '#31355e'], [1, '#3d3a63']]);
  speckle(ctx, 7, 90, PANEL_W, 190, 'rgba(255,244,200,0.8)', 1.5);
  // moon (diff: crescent in the twin)
  circle(ctx, 492, 56, 27, '#f6e7b8');
  circle(ctx, 483, 48, 5, 'rgba(214,190,130,0.7)');
  circle(ctx, 501, 66, 4, 'rgba(214,190,130,0.7)');
  if (v) circle(ctx, 478, 48, 24, '#2a2f52');
  // rooftops
  poly(ctx, [[0, 150], [90, 104], [180, 150]], '#1b1f38');
  poly(ctx, [[150, 150], [270, 96], [390, 150]], '#202544');
  poly(ctx, [[360, 150], [470, 108], [560, 150]], '#1b1f38');
  fillRR(ctx, 0, 148, PANEL_W, 10, 0, '#171b31');
  for (const [wx, wy] of [[60, 128], [238, 124], [428, 130]]) {
    fillRR(ctx, wx, wy, 16, 20, 2, '#ffd166');
    line(ctx, wx + 8, wy, wx + 8, wy + 20, '#8a5a3b', 2);
  }
  // lantern strings (diff: one lantern turns green)
  const string = (y0, sag, colors, flipAt = -1) => {
    curve(ctx, [[-6, y0], [PANEL_W / 2, y0 + sag], [PANEL_W + 6, y0 - 8]], 'rgba(12,14,28,0.9)', 2.4);
    colors.forEach((c, i) => {
      const t = (i + 0.5) / colors.length;
      const x = t * PANEL_W;
      const y = y0 + Math.sin(t * Math.PI) * sag * 0.92 - t * 8;
      line(ctx, x, y - 4, x, y + 8, '#12152a', 2);
      lantern(ctx, x, y + 26, 15, i === flipAt ? '#57cc99' : c);
    });
  };
  string(58, 44, ['#e4572e', '#f2b33d', '#d94f6a', '#f2b33d', '#e4572e', '#f2b33d', '#d94f6a'], v ? 3 : -1);
  string(118, 34, ['#f2b33d', '#d94f6a', '#e4572e', '#f2b33d', '#d94f6a', '#e4572e']);
  // ground
  vgrad(ctx, 0, 352, PANEL_W, 68, [[0, '#4a3b52'], [1, '#372b40']]);
  for (let i = 0; i < 9; i++) ellipse(ctx, 36 + i * 62, 386 + (i % 2) * 14, 26, 7, 'rgba(255,210,150,0.13)');
  // left stall: noodle stand
  const stall = (x, awningA, awningB) => {
    fillRR(ctx, x, 252, 10, 112, 3, '#5b3427');
    fillRR(ctx, x + 150, 252, 10, 112, 3, '#5b3427');
    fillRR(ctx, x - 8, 318, 176, 16, 4, '#7a4a33');
    fillRR(ctx, x - 2, 334, 164, 30, 3, '#5f3a29');
    for (let i = 0; i < 8; i++) {
      const sx = x - 14 + i * 24;
      poly(ctx, [[sx, 252], [sx + 24, 252], [sx + 18, 224], [sx + 6, 224]], i % 2 ? awningA : awningB);
      ellipse(ctx, sx + 12, 252, 12, 6, i % 2 ? awningA : awningB);
    }
    fillRR(ctx, x - 16, 218, 192, 8, 3, '#4a2c20');
  };
  stall(28, '#d94f6a', '#f6e7d8');
  stall(372, '#2a9d8f', '#f6e7d8');
  // noodle bowls (diff: one bowl fewer in the twin)
  const bowl = (x, y, broth) => {
    poly(ctx, [[x - 17, y], [x + 17, y], [x + 11, y + 13], [x - 11, y + 13]], '#f6e7d8');
    ellipse(ctx, x, y, 17, 5, broth);
    curve(ctx, [[x - 8, y - 8], [x - 3, y - 15], [x + 2, y - 8]], 'rgba(255,255,255,0.75)', 2.2);
    curve(ctx, [[x + 4, y - 8], [x + 8, y - 14], [x + 12, y - 8]], 'rgba(255,255,255,0.6)', 2);
    line(ctx, x + 6, y - 4, x + 20, y - 16, '#8a5a3b', 2.4);
    line(ctx, x + 10, y - 3, x + 24, y - 13, '#8a5a3b', 2.4);
  };
  bowl(66, 306, '#e4572e');
  bowl(112, 306, '#f2b33d');
  if (!v) bowl(156, 306, '#57cc99');
  // hanging sign (diff: glyph changes)
  fillRR(ctx, 84, 258, 44, 34, 4, '#f2b33d');
  ctx.strokeStyle = '#8a4b2f';
  ctx.lineWidth = 3;
  rr(ctx, 86, 260, 40, 30, 3);
  ctx.stroke();
  text(ctx, v ? '茶' : '麺', 106, 276, 24, '#7a2e1d');
  // right stall: fruit crates
  const crateF = (x, y, fruit, leafy) => {
    fillRR(ctx, x, y, 62, 30, 3, '#8a5a3b');
    for (let i = 0; i < 4; i++) line(ctx, x + 4, y + 7 + i * 7, x + 58, y + 7 + i * 7, 'rgba(60,35,20,0.55)', 2);
    for (let i = 0; i < 5; i++) {
      circle(ctx, x + 10 + i * 11, y - 2 - (i % 2) * 6, 8, fruit);
      if (leafy) leaf(ctx, x + 10 + i * 11, y - 10 - (i % 2) * 6, 9, -0.9, '#57cc99');
    }
  };
  crateF(392, 292, '#f28c28', true);
  crateF(464, 292, '#d94f6a', false);
  crateF(v ? 448 : 428, 330, '#a7c957', true);
  // hanging dried fish (diff: one fish missing)
  line(ctx, 508, 226, 508, 246, '#12152a', 2);
  const driedFish = (x, y) => {
    ellipse(ctx, x, y, 7, 16, '#c9a86a');
    tri(ctx, x - 6, y + 14, x + 6, y + 14, x, y + 26, '#b08d4f');
    circle(ctx, x, y - 9, 2.2, '#4a3520');
    line(ctx, x - 5, y - 2, x + 5, y - 2, 'rgba(74,53,32,0.6)', 1.6);
    line(ctx, x - 5, y + 5, x + 5, y + 5, 'rgba(74,53,32,0.6)', 1.6);
  };
  driedFish(508, 262);
  if (!v) driedFish(528, 258);
  line(ctx, 528, 226, 528, 242, '#12152a', 2);
  // centre pole, banner, cat on a stool (diff: cat loses its collar bell colour)
  fillRR(ctx, 274, 196, 9, 168, 3, '#4a2c20');
  lantern(ctx, 278, 214, 19, '#e4572e');
  poly(ctx, [[283, 238], [322, 246], [283, 262]], '#d94f6a');
  text(ctx, '夜', 296, 250, 15, '#f6e7d8');
  fillRR(ctx, 232, 344, 52, 9, 3, '#7a4a33');
  fillRR(ctx, 240, 353, 8, 26, 2, '#5b3427');
  fillRR(ctx, 268, 353, 8, 26, 2, '#5b3427');
  cat(ctx, 256, 322, 1.12, '#7d84a8', { collar: v ? '#57cc99' : '#d94f6a' });
  // paper stars on the ground
  star(ctx, 196, 392, 8, 'rgba(242,179,61,0.8)');
  star(ctx, 338, 400, 7, 'rgba(217,79,106,0.8)');
  star(ctx, 470, 394, 8, 'rgba(87,204,153,0.75)');
}

const market = {
  id: 'market',
  name: 'Night Market',
  tagline: 'Lanterns, noodles and one watchful cat',
  draw: drawMarket,
  diffs: [
    { x: 492, y: 56, r: 34, label: 'Moon became a crescent' },
    { x: 280, y: 112, r: 30, label: 'Lantern turned green' },
    { x: 106, y: 276, r: 30, label: 'Sign glyph changed' },
    { x: 156, y: 306, r: 26, label: 'A noodle bowl vanished' },
    { x: 528, y: 258, r: 26, label: 'Dried fish missing' },
    { x: 270, y: 324, r: 28, label: 'Cat collar changed' },
    { x: 438, y: 330, r: 34, label: 'Fruit crate shifted' },
  ],
};

// -------------------------------------------------------------- greenhouse
function drawGreenhouse(ctx, v) {
  vgrad(ctx, 0, 0, PANEL_W, PANEL_H, [[0, '#dff3e4'], [0.55, '#eef7e6'], [1, '#e3efce']]);
  // glass roof panes
  ctx.strokeStyle = 'rgba(90,140,120,0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 6; i++) line(ctx, i * 94 - 20, 0, i * 94 + 46, 150, 'rgba(90,140,120,0.5)', 3);
  line(ctx, 0, 52, PANEL_W, 52, 'rgba(90,140,120,0.45)', 3);
  line(ctx, 0, 104, PANEL_W, 104, 'rgba(90,140,120,0.45)', 3);
  line(ctx, 0, 150, PANEL_W, 150, '#5d8a6a', 5);
  // sun rays through glass
  ctx.fillStyle = 'rgba(255,236,170,0.35)';
  poly(ctx, [[70, 0], [150, 0], [250, 300], [150, 300]], 'rgba(255,236,170,0.32)');
  poly(ctx, [[300, 0], [350, 0], [450, 280], [390, 280]], 'rgba(255,236,170,0.26)');
  circle(ctx, 500, 44, 24, '#ffd166');
  ring(ctx, 500, 44, 31, 'rgba(255,209,102,0.6)', 4);
  // hanging plants (diff: right one hangs shorter in the twin)
  const hanging = (x, len, pot) => {
    line(ctx, x, 0, x, 34, '#7a5a44', 2.4);
    poly(ctx, [[x - 20, 34], [x + 20, 34], [x + 13, 58], [x - 13, 58]], pot);
    fillRR(ctx, x - 22, 30, 44, 9, 3, pot);
    for (let i = 0; i < 7; i++) {
      const a = -0.4 - i * 0.36;
      const sway = Math.sin(i * 2.1) * 8;
      curve(ctx, [[x, 36], [x + Math.cos(a) * 22 + sway, 36 + len * 0.55], [x + Math.cos(a) * 30 + sway, 36 + len]], '#3e7d4e', 2.6);
      leaf(ctx, x + Math.cos(a) * 30 + sway, 36 + len, 15, a + 1.9, i % 2 ? '#57a773' : '#2f6b45');
      leaf(ctx, x + Math.cos(a) * 18 + sway * 0.6, 36 + len * 0.6, 12, a + 2.4, '#6fbf8a');
    }
  };
  hanging(96, 74, '#c96f4a');
  hanging(452, v ? 44 : 82, '#7a8ba8');
  // back shelf with small pots
  fillRR(ctx, 150, 196, 260, 9, 3, '#8a5a3b');
  fillRR(ctx, 164, 205, 8, 44, 2, '#6b4630');
  fillRR(ctx, 388, 205, 8, 44, 2, '#6b4630');
  const smallPot = (x, potColor, bloom) => {
    poly(ctx, [[x - 14, 196], [x + 14, 196], [x + 10, 172], [x - 10, 172]], potColor);
    for (let i = 0; i < 5; i++) leaf(ctx, x, 174, 22, -Math.PI / 2 + (i - 2) * 0.42, i % 2 ? '#57a773' : '#2f6b45');
    if (bloom) flower(ctx, x, 152, 9, bloom, '#ffd166', 5);
  };
  smallPot(188, '#c96f4a', '#e76f9a');
  smallPot(240, '#7a8ba8', null);
  smallPot(292, '#d9a441', '#9b5de5');
  smallPot(344, '#57a773', '#f4a261');
  smallPot(392, '#c96f4a', null);
  // floor
  vgrad(ctx, 0, 336, PANEL_W, 84, [[0, '#b08968'], [1, '#8a5a3b']]);
  for (let i = 0; i < 7; i++) line(ctx, i * 84, 336, i * 84 - 26, 420, 'rgba(90,58,36,0.55)', 3);
  line(ctx, 0, 368, PANEL_W, 368, 'rgba(90,58,36,0.4)', 2.4);
  line(ctx, 0, 396, PANEL_W, 396, 'rgba(90,58,36,0.4)', 2.4);
  // big monstera left (diff: one leaf missing in the twin)
  poly(ctx, [[52, 372], [116, 372], [106, 322], [62, 322]], '#b5542f');
  fillRR(ctx, 48, 314, 72, 14, 4, '#c96f4a');
  const monsteraLeaf = (x, y, len, angle, color) => {
    curve(ctx, [[84, 320], [(84 + x) / 2, (320 + y) / 2 + 8], [x, y]], '#2f6b45', 4);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ellipse(ctx, 0, 0, len * 0.62, len * 0.42, color);
    ctx.strokeStyle = 'rgba(20,60,35,0.4)';
    ctx.lineWidth = 2;
    for (const f of [-0.5, -0.18, 0.18, 0.5]) {
      ctx.beginPath();
      ctx.moveTo(-len * 0.5, 0);
      ctx.quadraticCurveTo(0, f * len * 0.7, len * 0.52, f * len * 0.55);
      ctx.stroke();
    }
    ctx.restore();
  };
  monsteraLeaf(46, 252, 56, -0.7, '#2f7d4f');
  monsteraLeaf(122, 238, 60, 0.55, '#37915c');
  monsteraLeaf(84, 206, 62, -0.08, '#2f7d4f');
  if (!v) monsteraLeaf(140, 292, 48, 0.95, '#57a773');
  monsteraLeaf(30, 306, 44, -1.15, '#37915c');
  // flower bench centre (diff: middle bloom changes colour)
  fillRR(ctx, 196, 318, 190, 12, 3, '#8a5a3b');
  fillRR(ctx, 210, 330, 10, 40, 2, '#6b4630');
  fillRR(ctx, 362, 330, 10, 40, 2, '#6b4630');
  const benchPot = (x, potColor, bloom) => {
    poly(ctx, [[x - 19, 318], [x + 19, 318], [x + 14, 288], [x - 14, 288]], potColor);
    fillRR(ctx, x - 21, 282, 42, 10, 3, potColor);
    for (let i = 0; i < 6; i++) leaf(ctx, x, 284, 26, -Math.PI / 2 + (i - 2.5) * 0.4, i % 2 ? '#57a773' : '#2f6b45');
    flower(ctx, x - 12, 256, 12, bloom, '#fff3b0');
    flower(ctx, x + 13, 248, 13, bloom, '#fff3b0');
    flower(ctx, x + 1, 236, 11, bloom, '#ffd166');
  };
  benchPot(232, '#c96f4a', '#e76f9a');
  benchPot(292, '#7a8ba8', v ? '#f4a261' : '#9b5de5');
  benchPot(352, '#d9a441', '#e4572e');
  // watering can (diff: spout rose head missing in the twin)
  const canX = 452;
  const canY = 352;
  fillRR(ctx, canX - 30, canY - 34, 62, 48, 9, '#4a90a4');
  fillRR(ctx, canX - 30, canY - 34, 62, 12, 6, '#67b3c7');
  curve(ctx, [[canX - 28, canY - 26], [canX - 62, canY - 40], [canX - 78, canY - 58]], '#4a90a4', 9);
  if (!v) ellipse(ctx, canX - 82, canY - 62, 12, 8, '#35707f', -0.7);
  curve(ctx, [[canX + 30, canY - 28], [canX + 52, canY - 16], [canX + 30, canY + 6]], '#35707f', 7);
  curve(ctx, [[canX - 18, canY - 34], [canX, canY - 54], [canX + 20, canY - 34]], '#35707f', 6);
  flower(ctx, canX, canY - 8, 10, '#f6e7d8', '#e4572e', 5);
  // butterfly (diff: wing colour)
  const bf = (x, y, wing) => {
    ellipse(ctx, x - 13, y - 8, 14, 9, wing, -0.6);
    ellipse(ctx, x + 13, y - 8, 14, 9, wing, 0.6);
    ellipse(ctx, x - 10, y + 8, 11, 7, wing, 0.5);
    ellipse(ctx, x + 10, y + 8, 11, 7, wing, -0.5);
    circle(ctx, x - 14, y - 9, 3.4, 'rgba(255,255,255,0.75)');
    circle(ctx, x + 14, y - 9, 3.4, 'rgba(255,255,255,0.75)');
    ellipse(ctx, x, y, 3.6, 13, '#37424e');
    curve(ctx, [[x, y - 12], [x - 7, y - 22], [x - 12, y - 24]], '#37424e', 2);
    curve(ctx, [[x, y - 12], [x + 7, y - 22], [x + 12, y - 24]], '#37424e', 2);
  };
  bf(168, 128, v ? '#4a90a4' : '#e76f9a');
  bf(486, 208, '#f4a261');
  // seed packets + trowel on floor (diff: packet stripe)
  fillRR(ctx, 150, 356, 34, 44, 3, '#f6e7d8');
  fillRR(ctx, 150, 356, 34, 12, 3, v ? '#9b5de5' : '#57a773');
  flower(ctx, 167, 386, 9, '#e76f9a', '#ffd166', 5);
  fillRR(ctx, 192, 362, 30, 38, 3, '#f6e7d8');
  fillRR(ctx, 192, 362, 30, 11, 3, '#e4572e');
  leaf(ctx, 200, 390, 16, -0.7, '#57a773');
  // thermometer on the glass (diff: mercury height)
  fillRR(ctx, 524, 168, 13, 74, 6, 'rgba(255,255,255,0.85)');
  fillRR(ctx, 528.5, v ? 196 : 182, 4, v ? 36 : 50, 2, '#d94f3d');
  circle(ctx, 530.5, 238, 8, '#d94f3d');
  for (let i = 0; i < 4; i++) line(ctx, 524, 180 + i * 14, 531, 180 + i * 14, '#7a8ba8', 1.8);
}

const greenhouse = {
  id: 'greenhouse',
  name: 'The Greenhouse',
  tagline: 'Glass, leaves and two butterflies',
  draw: drawGreenhouse,
  diffs: [
    { x: 452, y: 96, r: 34, label: 'Hanging plant trimmed' },
    { x: 140, y: 292, r: 30, label: 'A monstera leaf is gone' },
    { x: 292, y: 248, r: 32, label: 'Violets turned orange' },
    { x: 370, y: 290, r: 26, label: 'Watering rose missing' },
    { x: 168, y: 128, r: 28, label: 'Butterfly changed colour' },
    { x: 167, y: 362, r: 24, label: 'Seed packet stripe' },
    { x: 530, y: 204, r: 28, label: 'Thermometer dropped' },
  ],
};

// ------------------------------------------------------------ mountain cabin
function drawCabin(ctx, v) {
  vgrad(ctx, 0, 0, PANEL_W, 250, [[0, '#2c3e63'], [0.7, '#5d7fa8'], [1, '#a8c3dd']]);
  speckle(ctx, 19, 70, PANEL_W, 150, 'rgba(255,255,255,0.85)', 1.4);
  circle(ctx, 74, 58, 23, '#f6e7b8');
  circle(ctx, 66, 51, 4.5, 'rgba(214,190,130,0.7)');
  // aurora ribbons
  ctx.globalAlpha = 0.34;
  curve(ctx, [[40, 108], [180, 62], [330, 96], [520, 48]], '#57cc99', 17);
  curve(ctx, [[60, 128], [200, 88], [350, 118], [530, 74]], '#4a90a4', 12);
  ctx.globalAlpha = 1;
  // mountains
  poly(ctx, [[-10, 252], [110, 128], [230, 252]], '#7d94b5');
  poly(ctx, [[78, 162], [110, 128], [142, 162], [124, 152], [110, 166], [94, 152]], '#f4f8fc');
  poly(ctx, [[330, 252], [462, 112], [574, 252]], '#6b84a8');
  poly(ctx, [[424, 150], [462, 112], [500, 150], [480, 140], [462, 156], [444, 140]], '#f4f8fc');
  poly(ctx, [[180, 252], [300, 158], [420, 252]], '#8aa3c0');
  poly(ctx, [[272, 182], [300, 158], [328, 182], [312, 174], [300, 186], [288, 174]], '#f4f8fc');
  // snow field
  vgrad(ctx, 0, 248, PANEL_W, 172, [[0, '#eef4fb'], [1, '#cfdff0']]);
  ellipse(ctx, 110, 300, 150, 26, 'rgba(255,255,255,0.75)');
  ellipse(ctx, 470, 330, 160, 30, 'rgba(255,255,255,0.65)');
  // pines (diff: star on the tall pine)
  pine(ctx, 36, 300, 128, '#24503c', '#2f6b4f', '#eef4fb');
  pine(ctx, 516, 306, 142, '#24503c', '#2f6b4f', '#eef4fb');
  if (!v) star(ctx, 516, 158, 12, '#ffd166');
  pine(ctx, 466, 322, 96, '#2a5a44', '#357a5c', '#eef4fb');
  pine(ctx, 88, 330, 92, '#2a5a44', '#357a5c', '#eef4fb');
  // cabin
  const cx = 196;
  const cy = 252;
  fillRR(ctx, cx, cy, 176, 104, 4, '#8a5a3b');
  for (let i = 0; i < 6; i++) line(ctx, cx + 4, cy + 16 + i * 16, cx + 172, cy + 16 + i * 16, 'rgba(70,42,24,0.55)', 3);
  poly(ctx, [[cx - 20, cy + 6], [cx + 88, cy - 66], [cx + 196, cy + 6]], '#6b4630');
  poly(ctx, [[cx - 20, cy + 6], [cx + 88, cy - 66], [cx + 196, cy + 6], [cx + 176, cy + 6], [cx + 88, cy - 50], [cx, cy + 6]], '#f4f8fc');
  // chimney + smoke (diff: one puff fewer)
  fillRR(ctx, cx + 126, cy - 62, 24, 40, 3, '#7a4a33');
  fillRR(ctx, cx + 122, cy - 66, 32, 9, 3, '#5f3a29');
  const puff = (x, y, r) => {
    circle(ctx, x, y, r, 'rgba(240,246,252,0.92)');
    circle(ctx, x + r * 0.7, y + r * 0.25, r * 0.72, 'rgba(240,246,252,0.85)');
    circle(ctx, x - r * 0.7, y + r * 0.3, r * 0.66, 'rgba(240,246,252,0.8)');
  };
  puff(cx + 140, cy - 82, 11);
  puff(cx + 156, cy - 104, 14);
  if (!v) puff(cx + 178, cy - 130, 17);
  // door with wreath (diff: wreath bow colour)
  fillRR(ctx, cx + 70, cy + 42, 40, 62, 5, '#5f3a29');
  fillRR(ctx, cx + 76, cy + 48, 28, 50, 4, '#7a4a33');
  circle(ctx, cx + 102, cy + 76, 3.4, '#ffd166');
  ring(ctx, cx + 90, cy + 62, 13, '#2f6b4f', 7);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, cx + 90 + Math.cos(a) * 13, cy + 62 + Math.sin(a) * 13, 2.6, '#d94f3d');
  }
  tri(ctx, cx + 90, cy + 76, cx + 80, cy + 84, cx + 82, cy + 72, v ? '#4a90a4' : '#d94f3d');
  tri(ctx, cx + 90, cy + 76, cx + 100, cy + 84, cx + 98, cy + 72, v ? '#4a90a4' : '#d94f3d');
  // windows (diff: left curtain closed in the twin)
  const win = (x, y, curtain) => {
    fillRR(ctx, x - 4, y - 4, 44, 44, 4, '#5f3a29');
    fillRR(ctx, x, y, 36, 36, 3, '#ffd166');
    const g = ctx.createRadialGradient(x + 18, y + 18, 2, x + 18, y + 18, 34);
    g.addColorStop(0, 'rgba(255,190,90,0.0)');
    g.addColorStop(1, 'rgba(230,140,50,0.45)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 36, 36);
    if (curtain) {
      poly(ctx, [[x, y], [x + 15, y], [x + 9, y + 36], [x, y + 36]], '#d94f6a');
      poly(ctx, [[x + 36, y], [x + 21, y], [x + 27, y + 36], [x + 36, y + 36]], '#d94f6a');
    }
    line(ctx, x + 18, y, x + 18, y + 36, '#5f3a29', 3);
    line(ctx, x, y + 18, x + 36, y + 18, '#5f3a29', 3);
    fillRR(ctx, x - 6, y + 40, 48, 7, 3, '#f4f8fc');
  };
  win(cx + 16, cy + 34, v);
  win(cx + 124, cy + 34, true);
  // porch lantern
  line(ctx, cx + 52, cy + 18, cx + 52, cy + 30, '#37424e', 2.4);
  lantern(ctx, cx + 52, cy + 44, 11, '#f2b33d');
  // snowman (diff: scarf colour)
  const sx = 452;
  const sy = 368;
  ellipse(ctx, sx, sy + 26, 34, 9, 'rgba(160,190,220,0.5)');
  circle(ctx, sx, sy + 8, 27, '#ffffff');
  circle(ctx, sx, sy - 30, 19, '#ffffff');
  circle(ctx, sx - 6, sy - 34, 2.6, '#26303a');
  circle(ctx, sx + 6, sy - 34, 2.6, '#26303a');
  tri(ctx, sx, sy - 29, sx, sy - 24, sx + 17, sy - 26, '#e4572e');
  curve(ctx, [[sx - 8, sy - 20], [sx, sy - 15], [sx + 8, sy - 20]], '#26303a', 2);
  fillRR(ctx, sx - 15, sy - 62, 30, 7, 3, '#37424e');
  fillRR(ctx, sx - 11, sy - 82, 22, 21, 3, '#37424e');
  fillRR(ctx, sx - 11, sy - 66, 22, 6, 2, '#d94f3d');
  curve(ctx, [[sx - 16, sy - 14], [sx, sy - 7], [sx + 16, sy - 14]], v ? '#2a9d8f' : '#d94f3d', 9);
  fillRR(ctx, sx + 8, sy - 12, 10, 26, 4, v ? '#2a9d8f' : '#d94f3d');
  line(ctx, sx - 24, sy - 2, sx - 46, sy - 22, '#6b4630', 4);
  line(ctx, sx + 24, sy - 2, sx + 44, sy - 26, '#6b4630', 4);
  circle(ctx, sx, sy + 2, 3, '#26303a');
  circle(ctx, sx, sy + 14, 3, '#26303a');
  // fence (diff: one plank missing)
  for (let i = 0; i < 5; i++) {
    if (v && i === 2) continue;
    const fx = 24 + i * 30;
    fillRR(ctx, fx, 352, 11, 44, 3, '#8a5a3b');
    tri(ctx, fx, 352, fx + 11, 352, fx + 5.5, 342, '#8a5a3b');
    fillRR(ctx, fx - 1, 344, 13, 6, 3, '#f4f8fc');
  }
  fillRR(ctx, 18, 364, 140, 7, 3, '#7a4a33');
  fillRR(ctx, 18, 382, 140, 7, 3, '#7a4a33');
  // sled (diff: sled colour)
  const sled = v ? '#2a9d8f' : '#d94f3d';
  curve(ctx, [[196, 398], [252, 398], [268, 386]], '#8a5a3b', 4);
  fillRR(ctx, 204, 382, 52, 8, 3, sled);
  fillRR(ctx, 210, 372, 40, 8, 3, sled);
  line(ctx, 214, 390, 214, 398, '#6b4630', 4);
  line(ctx, 246, 390, 246, 398, '#6b4630', 4);
  // footprints to the door
  for (let i = 0; i < 5; i++) {
    ellipse(ctx, 292 - i * 6 + (i % 2) * 12, 366 + i * 11, 6, 3.4, 'rgba(150,180,215,0.65)', 0.4);
  }
  // firewood stack
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < 4 - (r === 2 ? 1 : 0); i++) {
      const x = 386 + i * 17 + r * 8;
      const y = 344 - r * 15;
      circle(ctx, x, y, 8, '#c98d5f');
      ring(ctx, x, y, 5, '#8a5a3b', 1.8);
      circle(ctx, x, y, 1.8, '#8a5a3b');
    }
  }
}

const cabin = {
  id: 'cabin',
  name: 'Mountain Cabin',
  tagline: 'Aurora, woodsmoke and a snowman',
  draw: drawCabin,
  diffs: [
    { x: 516, y: 158, r: 26, label: 'Pine star vanished' },
    { x: 374, y: 122, r: 30, label: 'A smoke puff is gone' },
    { x: 286, y: 328, r: 26, label: 'Wreath bow turned blue' },
    { x: 230, y: 304, r: 30, label: 'Curtains drawn' },
    { x: 452, y: 356, r: 30, label: 'Snowman scarf changed' },
    { x: 89, y: 368, r: 28, label: 'Fence plank missing' },
    { x: 230, y: 384, r: 30, label: 'Sled repainted teal' },
  ],
};

// ------------------------------------------------------------ aquarium hall
function drawAquarium(ctx, v) {
  vgrad(ctx, 0, 0, PANEL_W, PANEL_H, [[0, '#123a4d'], [0.75, '#17475e'], [1, '#1d5468']]);
  // arched window frames of the hall
  ctx.strokeStyle = 'rgba(140,200,220,0.35)';
  ctx.lineWidth = 5;
  for (const ax of [84, 280, 476]) {
    ctx.beginPath();
    ctx.arc(ax, 150, 74, Math.PI, 0);
    ctx.stroke();
    line(ctx, ax - 74, 150, ax - 74, 330, 'rgba(140,200,220,0.3)', 5);
    line(ctx, ax + 74, 150, ax + 74, 330, 'rgba(140,200,220,0.3)', 5);
  }
  // god rays in the tank
  ctx.fillStyle = 'rgba(160,225,245,0.13)';
  poly(ctx, [[120, 30], [180, 30], [260, 330], [170, 330]], 'rgba(160,225,245,0.13)');
  poly(ctx, [[330, 30], [372, 30], [450, 330], [392, 330]], 'rgba(160,225,245,0.1)');
  // sandy floor of the tank
  poly(ctx, [[0, 420], [0, 356], [140, 338], [300, 352], [440, 340], [560, 358], [560, 420]], '#e8d9ae');
  poly(ctx, [[0, 420], [0, 384], [200, 368], [400, 380], [560, 388], [560, 420]], '#dcc491');
  speckle(ctx, 23, 60, PANEL_W, 60, 'rgba(160,130,80,0.5)', 1.6);
  // seaweed (diff: tall strand shorter in the twin)
  const weed = (x, h, color) => {
    curve(ctx, [[x, 368], [x - 12, 368 - h * 0.4], [x + 10, 368 - h * 0.7], [x - 4, 368 - h]], color, 7);
    curve(ctx, [[x + 14, 368], [x + 24, 368 - h * 0.35], [x + 8, 368 - h * 0.62]], color, 5);
    for (let i = 1; i <= 3; i++) leaf(ctx, x + Math.sin(i * 2) * 8, 368 - (h * i) / 3.4, 17, i % 2 ? -0.5 : 2.6, color);
  };
  weed(52, 128, '#2e8b6e');
  weed(492, v ? 74 : 138, '#35957a');
  weed(150, 84, '#2e8b6e');
  // coral castle left
  const coral = (x, y, s, color) => {
    curve(ctx, [[x, y], [x - 4 * s, y - 34 * s], [x - 16 * s, y - 52 * s]], color, 9 * s);
    curve(ctx, [[x, y], [x + 2 * s, y - 42 * s], [x + 4 * s, y - 66 * s]], color, 10 * s);
    curve(ctx, [[x, y], [x + 12 * s, y - 30 * s], [x + 24 * s, y - 44 * s]], color, 8 * s);
    curve(ctx, [[x + 2 * s, y - 34 * s], [x - 14 * s, y - 44 * s], [x - 24 * s, y - 58 * s]], color, 6 * s);
    for (const [px, py] of [[-16, -52], [4, -66], [24, -44], [-24, -58]]) {
      circle(ctx, x + px * s, y + py * s, 6 * s, color);
    }
  };
  coral(104, 366, 1.05, '#f2789f');
  coral(438, 372, 0.8, '#f4a261');
  coral(250, 378, 0.55, '#c77dbb');
  // treasure chest (diff: lid gem colour)
  fillRR(ctx, 306, 340, 66, 36, 5, '#7a4a33');
  poly(ctx, [[306, 342], [318, 322], [360, 322], [372, 342]], '#8a5a3b');
  fillRR(ctx, 306, 338, 66, 8, 3, '#5f3a29');
  fillRR(ctx, 330, 322, 16, 54, 3, '#d9a441');
  circle(ctx, 338, 348, 7, v ? '#57cc99' : '#d94f6a');
  ring(ctx, 338, 348, 7, '#8a5a3b', 2.4);
  circle(ctx, 320, 330, 5, '#ffd166');
  circle(ctx, 356, 328, 5, '#ffd166');
  circle(ctx, 338, 324, 5, '#ffe29a');
  // starfish (diff: one missing)
  star(ctx, 196, 392, 17, '#f28c28', 5, -0.4);
  circle(ctx, 196, 392, 3, '#c96f2a');
  if (!v) star(ctx, 478, 398, 14, '#e76f9a', 5, 0.3);
  star(ctx, 84, 404, 12, '#c77dbb', 5, 0.9);
  // turtle (diff: shell spot pattern)
  const turtle = (x, y, s) => {
    ellipse(ctx, x - 34 * s, y + 14 * s, 15 * s, 8 * s, '#5da271', 0.6);
    ellipse(ctx, x + 30 * s, y + 16 * s, 15 * s, 8 * s, '#5da271', -0.5);
    ellipse(ctx, x - 30 * s, y - 14 * s, 13 * s, 7 * s, '#6db381', -0.6);
    ellipse(ctx, x, y, 44 * s, 30 * s, '#3e7d4e');
    ellipse(ctx, x, y - 3 * s, 36 * s, 23 * s, '#57a773');
    ctx.strokeStyle = 'rgba(24,64,38,0.55)';
    ctx.lineWidth = 2.4 * s;
    for (const f of [-0.55, 0, 0.55]) {
      ctx.beginPath();
      ctx.ellipse(x + f * 40 * s, y - 3 * s, 13 * s, 17 * s, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (v) {
      star(ctx, x, y - 4 * s, 11 * s, '#ffd166');
    } else {
      circle(ctx, x - 18 * s, y - 8 * s, 5 * s, '#2f6b45');
      circle(ctx, x + 4 * s, y + 4 * s, 6 * s, '#2f6b45');
      circle(ctx, x + 20 * s, y - 10 * s, 4.4 * s, '#2f6b45');
    }
    circle(ctx, x + 52 * s, y - 6 * s, 13 * s, '#6db381');
    circle(ctx, x + 56 * s, y - 9 * s, 2.6 * s, '#17323e');
    curve(ctx, [[x + 62 * s, y], [x + 58 * s, y + 4 * s], [x + 52 * s, y + 3 * s]], 'rgba(23,50,62,0.65)', 2 * s);
    circle(ctx, x + 47 * s, y - 1 * s, 3.4 * s, 'rgba(242,167,167,0.8)');
  };
  turtle(392, 168, 1.05);
  // fish school (diff: lead fish stripes)
  fish(ctx, 150, 128, 1.25, '#f28c28', '#e4572e', 1, v ? null : '#fdf6e9');
  fish(ctx, 222, 96, 0.95, '#ffd166', '#f28c28', 1, '#e4572e');
  fish(ctx, 96, 196, 0.9, '#4a90a4', '#35707f', 1, '#bfe8f5');
  fish(ctx, 268, 176, 0.8, '#e76f9a', '#d94f6a', -1, '#fdf6e9');
  fish(ctx, 486, 108, 0.85, '#57cc99', '#2e8b6e', -1, null);
  fish(ctx, 330, 252, 0.72, '#c77dbb', '#9b5de5', 1, '#f6e7d8');
  // jellyfish (diff: tentacle count / bell spots)
  const jelly = (x, y, s, color, spots) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 24 * s, Math.PI, 0);
    ctx.quadraticCurveTo(x + 24 * s, y + 12 * s, x + 12 * s, y + 10 * s);
    ctx.quadraticCurveTo(x, y + 16 * s, x - 12 * s, y + 10 * s);
    ctx.quadraticCurveTo(x - 24 * s, y + 12 * s, x - 24 * s, y);
    ctx.fill();
    if (spots) {
      circle(ctx, x - 10 * s, y - 12 * s, 4 * s, 'rgba(255,255,255,0.7)');
      circle(ctx, x + 8 * s, y - 16 * s, 3.2 * s, 'rgba(255,255,255,0.7)');
      circle(ctx, x + 13 * s, y - 6 * s, 2.6 * s, 'rgba(255,255,255,0.6)');
    }
    for (let i = 0; i < 5; i++) {
      const tx = x - 16 * s + i * 8 * s;
      curve(ctx, [[tx, y + 12 * s], [tx - 5 * s, y + 30 * s], [tx + 4 * s, y + 48 * s], [tx - 2 * s, y + 64 * s]], color, 3.4 * s);
    }
    circle(ctx, x - 7 * s, y - 2 * s, 2.2 * s, '#17323e');
    circle(ctx, x + 7 * s, y - 2 * s, 2.2 * s, '#17323e');
    curve(ctx, [[x - 5 * s, y + 4 * s], [x, y + 7 * s], [x + 5 * s, y + 4 * s]], 'rgba(23,50,62,0.6)', 2 * s);
  };
  jelly(66, 84, 0.95, 'rgba(242,143,178,0.88)', !v);
  jelly(512, 196, 0.72, 'rgba(140,200,235,0.85)', true);
  // bubbles (diff: bubble column shorter)
  const bubbleColumn = (x, count, baseY) => {
    for (let i = 0; i < count; i++) {
      bubble(ctx, x + Math.sin(i * 1.7) * 7, baseY - i * 26, 4 + (i % 3) * 2.2);
    }
  };
  bubbleColumn(196, 6, 322);
  bubbleColumn(452, 6, 318);
  bubbleColumn(292, 4, 300);
  // hanging sign (diff: arrow direction)
  line(ctx, 252, 0, 252, 34, '#0e2c3a', 3);
  line(ctx, 316, 0, 316, 34, '#0e2c3a', 3);
  fillRR(ctx, 228, 34, 112, 40, 9, '#f6e7d8');
  ctx.strokeStyle = '#8a5a3b';
  ctx.lineWidth = 3;
  rr(ctx, 231, 37, 106, 34, 7);
  ctx.stroke();
  text(ctx, 'REEF', 272, 54, 19, '#17475e');
  const dir = v ? -1 : 1;
  poly(ctx, [
    [306, 46], [306 + dir * 16, 54], [306, 62],
  ], '#e4572e');
  fillRR(ctx, dir > 0 ? 296 : 306, 51, 12, 6, 2, '#e4572e');
  // shells
  const shell = (x, y, s, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 13 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(140,90,60,0.55)';
    ctx.lineWidth = 1.8;
    for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.sin(a) * 13 * s, y - Math.cos(a) * 13 * s);
      ctx.stroke();
    }
  };
  shell(150, 404, 1, '#f6c6d8');
  shell(402, 406, 0.85, '#f9e0ae');
  shell(528, 392, 0.9, '#cdb4e8');
}

const aquarium = {
  id: 'aquarium',
  name: 'Aquarium Hall',
  tagline: 'A turtle, a chest and slow bubbles',
  draw: drawAquarium,
  diffs: [
    { x: 492, y: 262, r: 34, label: 'Seaweed cut short' },
    { x: 338, y: 348, r: 28, label: 'Chest gem turned green' },
    { x: 478, y: 398, r: 26, label: 'Pink starfish missing' },
    { x: 392, y: 164, r: 34, label: 'Turtle shell gained a star' },
    { x: 150, y: 128, r: 34, label: 'Lead fish lost its stripes' },
    { x: 66, y: 72, r: 30, label: 'Jellyfish spots faded' },
    { x: 284, y: 54, r: 34, label: 'Sign arrow flipped' },
  ],
};

// ------------------------------------------------------------ bakery window
function drawBakery(ctx, v) {
  vgrad(ctx, 0, 0, PANEL_W, PANEL_H, [[0, '#f9e8d2'], [1, '#f3d9b8']]);
  // wall tiles
  ctx.strokeStyle = 'rgba(200,150,100,0.35)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= PANEL_W; x += 56) line(ctx, x, 0, x, 330, 'rgba(200,150,100,0.32)', 2);
  for (let y = 0; y <= 330; y += 46) line(ctx, 0, y, PANEL_W, y, 'rgba(200,150,100,0.32)', 2);
  // awning scallops across the top (diff: one scallop colour)
  for (let i = 0; i < 10; i++) {
    const x = i * 56;
    const col = v && i === 6 ? '#57a773' : i % 2 ? '#d94f3d' : '#f6e7d8';
    fillRR(ctx, x, 0, 56, 34, 0, col);
    ellipse(ctx, x + 28, 34, 28, 13, col);
  }
  fillRR(ctx, 0, 0, PANEL_W, 8, 0, 'rgba(120,60,40,0.35)');
  // hanging sign (diff: letter changes)
  line(ctx, 66, 40, 66, 66, '#7a4a33', 3);
  line(ctx, 146, 40, 146, 66, '#7a4a33', 3);
  fillRR(ctx, 42, 66, 128, 46, 10, '#7a4a33');
  fillRR(ctx, 48, 72, 116, 34, 8, '#f6e7d8');
  text(ctx, v ? 'PAIN' : 'CAKE', 106, 90, 26, '#7a2e1d', 'center', 800);
  // clock (diff: time changes)
  circle(ctx, 486, 96, 34, '#f6e7d8');
  ring(ctx, 486, 96, 34, '#7a4a33', 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 486 + Math.cos(a) * 26, 96 + Math.sin(a) * 26, i % 3 === 0 ? 3 : 1.8, '#7a4a33');
  }
  const hourA = (v ? 9.2 : 4.1) / 12 * Math.PI * 2 - Math.PI / 2;
  const minA = (v ? 0.12 : 0.55) * Math.PI * 2 - Math.PI / 2;
  line(ctx, 486, 96, 486 + Math.cos(hourA) * 16, 96 + Math.sin(hourA) * 16, '#37424e', 5);
  line(ctx, 486, 96, 486 + Math.cos(minA) * 24, 96 + Math.sin(minA) * 24, '#37424e', 3.4);
  circle(ctx, 486, 96, 4, '#d94f3d');
  // shelves
  const shelf = (y) => {
    fillRR(ctx, 30, y, 500, 11, 3, '#8a5a3b');
    fillRR(ctx, 30, y, 500, 4, 2, '#a9744f');
    for (const bx of [70, 280, 490]) {
      poly(ctx, [[bx, y + 11], [bx + 16, y + 11], [bx, y + 30]], '#6b4630');
    }
  };
  shelf(196);
  shelf(300);
  // bread loaves (diff: score marks on the middle loaf)
  const loaf = (x, y, s, scores) => {
    ellipse(ctx, x, y, 34 * s, 20 * s, '#d99a4e');
    ellipse(ctx, x, y - 5 * s, 30 * s, 16 * s, '#e8b06a');
    ctx.strokeStyle = '#b5772f';
    ctx.lineWidth = 3 * s;
    ctx.lineCap = 'round';
    for (let i = 0; i < scores; i++) {
      const sx = x - 16 * s + i * 16 * s;
      ctx.beginPath();
      ctx.moveTo(sx - 6 * s, y - 14 * s);
      ctx.quadraticCurveTo(sx, y - 8 * s, sx + 6 * s, y - 15 * s);
      ctx.stroke();
    }
  };
  loaf(92, 176, 1, 3);
  loaf(184, 176, 1.05, v ? 2 : 3);
  loaf(278, 176, 0.95, 3);
  // croissants
  const croissant = (x, y, s) => {
    for (let i = 0; i < 5; i++) {
      const t = (i - 2) / 2;
      ellipse(ctx, x + t * 30 * s, y + Math.abs(t) * 9 * s, (13 - Math.abs(t) * 5) * s, (11 - Math.abs(t) * 3.4) * s, i % 2 ? '#e0a458' : '#d99a4e', t * 0.7);
    }
  };
  croissant(372, 178, 1);
  croissant(462, 178, 0.9);
  // jars (diff: middle jar contents colour)
  const jar = (x, y, fill, lid) => {
    fillRR(ctx, x - 19, y - 44, 38, 44, 7, 'rgba(255,252,244,0.75)');
    fillRR(ctx, x - 16, y - 30, 32, 27, 5, fill);
    fillRR(ctx, x - 21, y - 52, 42, 11, 4, lid);
    ctx.strokeStyle = 'rgba(150,110,70,0.6)';
    ctx.lineWidth = 2;
    rr(ctx, x - 19, y - 44, 38, 44, 7);
    ctx.stroke();
    circle(ctx, x - 7, y - 18, 4, 'rgba(255,255,255,0.55)');
    circle(ctx, x + 6, y - 11, 3.4, 'rgba(255,255,255,0.45)');
  };
  jar(76, 300, '#d94f6a', '#7a4a33');
  jar(132, 300, v ? '#57cc99' : '#f2b33d', '#7a4a33');
  jar(188, 300, '#9b5de5', '#7a4a33');
  // layer cake on a stand (diff: cherry missing)
  const cakeX = 306;
  fillRR(ctx, cakeX - 6, 282, 12, 18, 3, '#7a8ba8');
  ellipse(ctx, cakeX, 302, 44, 7, '#a8b8cc');
  fillRR(ctx, cakeX - 42, 252, 84, 30, 6, '#f6c6d8');
  fillRR(ctx, cakeX - 42, 252, 84, 11, 5, '#fdf0f4');
  for (let i = 0; i < 6; i++) ellipse(ctx, cakeX - 34 + i * 14, 264, 7, 6, '#fdf0f4');
  fillRR(ctx, cakeX - 30, 228, 60, 26, 6, '#f2a7c3');
  fillRR(ctx, cakeX - 30, 228, 60, 10, 5, '#fdf0f4');
  for (let i = 0; i < 5; i++) ellipse(ctx, cakeX - 22 + i * 11, 239, 5.6, 5, '#fdf0f4');
  if (!v) {
    circle(ctx, cakeX, 220, 9, '#d92b4f');
    circle(ctx, cakeX - 3, 217, 3, 'rgba(255,255,255,0.8)');
    curve(ctx, [[cakeX, 212], [cakeX + 6, 202], [cakeX + 13, 200]], '#2f6b45', 2.6);
    leaf(ctx, cakeX + 12, 200, 13, -0.4, '#57a773');
  }
  for (const dx of [-38, -14, 12, 36]) circle(ctx, cakeX + dx, 268, 4.4, '#d92b4f');
  // cupcakes (diff: wrapper colour of the right one)
  const cupcake = (x, y, wrapper, frosting) => {
    poly(ctx, [[x - 20, y], [x + 20, y], [x + 14, y + 30], [x - 14, y + 30]], wrapper);
    for (let i = -2; i <= 2; i++) line(ctx, x + i * 7, y + 3, x + i * 5.4, y + 27, 'rgba(90,50,30,0.4)', 2.2);
    ellipse(ctx, x, y - 4, 23, 13, frosting);
    ellipse(ctx, x, y - 15, 16, 11, frosting);
    ellipse(ctx, x, y - 25, 9, 8, frosting);
    circle(ctx, x, y - 34, 5, '#d92b4f');
    circle(ctx, x - 1.6, y - 36, 1.7, 'rgba(255,255,255,0.85)');
  };
  cupcake(424, 270, '#4a90a4', '#fdf0f4');
  cupcake(488, 270, v ? '#e4572e' : '#9b5de5', '#ffe9c9');
  // counter + cat (diff: bow colour)
  vgrad(ctx, 0, 344, PANEL_W, 76, [[0, '#a9744f'], [1, '#8a5a3b']]);
  fillRR(ctx, 0, 338, PANEL_W, 12, 3, '#c98d5f');
  for (let i = 0; i < 8; i++) line(ctx, 36 + i * 70, 356, 36 + i * 70, 414, 'rgba(90,58,36,0.45)', 3);
  cat(ctx, 96, 306, 1.25, '#e8a04c', { bow: '#d94f6a', collar: '#7a4a33' });
  // teapot and cups on the counter
  const potX = 250;
  ellipse(ctx, potX, 322, 30, 21, '#4a90a4');
  ellipse(ctx, potX, 306, 15, 7, '#35707f');
  circle(ctx, potX, 299, 5, '#d9a441');
  curve(ctx, [[potX - 26, 318], [potX - 46, 308], [potX - 50, 296]], '#4a90a4', 9);
  curve(ctx, [[potX + 28, 312], [potX + 46, 318], [potX + 28, 332]], '#35707f', 6);
  flower(ctx, potX, 324, 9, '#f6e7d8', '#e4572e', 5);
  const cup = (x, y, color) => {
    poly(ctx, [[x - 15, y], [x + 15, y], [x + 11, y + 18], [x - 11, y + 18]], color);
    ellipse(ctx, x, y, 15, 4.4, '#6b4630');
    curve(ctx, [[x + 14, y + 4], [x + 24, y + 8], [x + 13, y + 14]], color, 4);
    curve(ctx, [[x - 5, y - 8], [x - 1, y - 15], [x + 3, y - 8]], 'rgba(160,120,90,0.7)', 2.2);
    ellipse(ctx, x, y + 21, 19, 4, '#e8dcc8');
  };
  cup(330, 318, '#d94f6a');
  cup(392, 318, '#57a773');
  // price tags
  for (const [tx, ty, label] of [[92, 214, '3'], [306, 318, '12'], [462, 214, '2']]) {
    fillRR(ctx, tx - 15, ty - 11, 30, 22, 4, '#f6e7d8');
    ctx.strokeStyle = '#c98d5f';
    ctx.lineWidth = 2;
    rr(ctx, tx - 15, ty - 11, 30, 22, 4);
    ctx.stroke();
    text(ctx, label, tx, ty + 1, 15, '#7a2e1d');
  }
  // string of small flags under the awning
  curve(ctx, [[196, 52], [300, 74], [404, 52]], 'rgba(122,74,51,0.7)', 2);
  const flagCols = ['#d94f3d', '#f2b33d', '#57a773', '#4a90a4', '#d94f6a'];
  for (let i = 0; i < 5; i++) {
    const t = 0.1 + i * 0.2;
    const x = 196 + 208 * t;
    const y = 52 + Math.sin(t * Math.PI) * 19;
    tri(ctx, x - 9, y, x + 9, y, x, y + 16, flagCols[i]);
  }
}

const bakery = {
  id: 'bakery',
  name: 'Bakery Window',
  tagline: 'Warm bread and a cat on the counter',
  draw: drawBakery,
  diffs: [
    { x: 364, y: 20, r: 30, label: 'Awning scallop turned green' },
    { x: 106, y: 90, r: 34, label: 'Sign now says PAIN' },
    { x: 486, y: 96, r: 38, label: 'Clock tells another time' },
    { x: 184, y: 166, r: 32, label: 'Loaf lost a score mark' },
    { x: 132, y: 282, r: 28, label: 'Jar contents changed' },
    { x: 306, y: 218, r: 28, label: 'Cherry missing from the cake' },
    { x: 488, y: 282, r: 30, label: 'Cupcake wrapper changed' },
  ],
};

export const SCENES = [harbor, market, greenhouse, cabin, aquarium, bakery];
