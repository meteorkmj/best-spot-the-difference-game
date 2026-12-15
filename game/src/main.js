// Twinlight Atelier — spot the seven differences.
// Two paintings hang side by side; the right one is the twin, altered in
// exactly seven places. Mark them on either canvas before the lamp dies.

import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import {
  rr, fillRR, circle, ring, ellipse, tri, line, curve, star, heart, text, vgrad,
} from './art.js';
import {
  sfxFound, sfxMiss, sfxHint, sfxClick, sfxComplete, sfxFail, sfxTick, setMuted, isMuted,
} from './audio.js';

const W = 1280;
const H = 800;
const PANEL_Y = 142;
const LEFT_X = 34;
const RIGHT_X = W - 34 - PANEL_W;
const MODES = [
  { id: 'relaxed', name: 'Relaxed', seconds: 0, hearts: 5, hints: 5, mult: 1, blurb: 'No clock, five hearts' },
  { id: 'classic', name: 'Classic', seconds: 180, hearts: 3, hints: 3, mult: 1, blurb: 'Three minutes, three hearts' },
  { id: 'blitz', name: 'Blitz', seconds: 95, hearts: 2, hints: 2, mult: 2, blurb: '95 seconds, double score' },
];

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem('twinlight:' + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem('twinlight:' + key, JSON.stringify(value));
    } catch {
      /* private mode: progress simply does not persist */
    }
  },
};

const game = {
  screen: 'title',
  sceneIdx: 0,
  modeIdx: 1,
  found: new Set(),
  hearts: 3,
  hintsLeft: 3,
  timeLeft: 180,
  elapsed: 0,
  score: 0,
  combo: 0,
  bestCombo: 0,
  mistakes: 0,
  hintsUsed: 0,
  paused: false,
  message: '',
  messageUntil: 0,
  hintDiff: -1,
  hintUntil: 0,
  cursor: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  particles: [],
  floaters: [],
  ripples: [],
  shakeUntil: 0,
  lastTickSecond: -1,
  stars: store.get('stars', {}),
  bestScore: store.get('bestScore', 0),
  finishedAt: 0,
};

function scene() {
  return SCENES[game.sceneIdx];
}

function mode() {
  return MODES[game.modeIdx];
}

function remaining() {
  return scene().diffs.length - game.found.size;
}

function startScene(idx, keepScore = false) {
  game.sceneIdx = ((idx % SCENES.length) + SCENES.length) % SCENES.length;
  game.screen = 'play';
  game.found = new Set();
  game.hearts = mode().hearts;
  game.hintsLeft = mode().hints;
  game.timeLeft = mode().seconds;
  game.elapsed = 0;
  game.combo = 0;
  game.mistakes = 0;
  game.hintsUsed = 0;
  game.paused = false;
  game.hintDiff = -1;
  game.particles = [];
  game.floaters = [];
  game.ripples = [];
  game.lastTickSecond = -1;
  if (!keepScore) game.score = 0;
  say(`${scene().name} — seven differences hide in the twin.`, 3600);
  syncButtons();
}

function say(message, ms = 2600) {
  game.message = message;
  game.messageUntil = performance.now() + ms;
}

function burst(x, y, colors, count = 26) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 40 + Math.random() * 170;
    game.particles.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 70,
      life: 0,
      ttl: 0.55 + Math.random() * 0.6,
      r: 2 + Math.random() * 3.6,
      color: colors[i % colors.length],
      star: i % 5 === 0,
    });
  }
}

function panelOrigin(panel) {
  return { x: panel === 0 ? LEFT_X : RIGHT_X, y: PANEL_Y };
}

function markAt(panel, px, py) {
  if (game.screen !== 'play' || game.paused) return;
  const diffs = scene().diffs;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    if (game.found.has(i)) return;
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist <= d.r + 10 && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  });
  const origin = panelOrigin(panel);
  if (best >= 0) {
    const d = diffs[best];
    game.found.add(best);
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const gained = (100 + (game.combo - 1) * 25) * mode().mult;
    game.score += gained;
    if (game.hintDiff === best) game.hintDiff = -1;
    for (const p of [0, 1]) {
      const o = panelOrigin(p);
      burst(o.x + d.x, o.y + d.y, ['#ffd166', '#e88a72', '#57cc99', '#f6e7d8'], p === panel ? 30 : 16);
    }
    game.floaters.push({
      x: origin.x + d.x,
      y: origin.y + d.y - d.r - 8,
      text: `+${gained}  ${d.label}`,
      life: 0,
      ttl: 1.9,
    });
    sfxFound(game.combo - 1);
    if (remaining() === 0) {
      finishScene(true);
    } else {
      say(`${d.label}. ${remaining()} still hiding.`, 2400);
    }
  } else {
    game.mistakes += 1;
    game.combo = 0;
    game.hearts -= 1;
    if (mode().seconds > 0) game.timeLeft = Math.max(0, game.timeLeft - 5);
    game.ripples.push({ x: origin.x + px, y: origin.y + py, life: 0, ttl: 0.7, bad: true });
    game.shakeUntil = performance.now() + 260;
    sfxMiss();
    if (game.hearts <= 0) {
      finishScene(false, 'Out of hearts — the twin keeps its secrets this time.');
    } else if (mode().seconds > 0 && game.timeLeft <= 0) {
      finishScene(false, 'The lamp burned down.');
    } else {
      say(`Nothing there. ${game.hearts} ${game.hearts === 1 ? 'heart' : 'hearts'} left${mode().seconds ? ', five seconds lost' : ''}.`, 2400);
    }
  }
  syncButtons();
}

function useHint() {
  if (game.screen !== 'play' || game.paused) return;
  if (game.hintsLeft <= 0) {
    say('No hints left in this scene.', 2000);
    return;
  }
  const open = scene().diffs.map((d, i) => i).filter((i) => !game.found.has(i));
  if (!open.length) return;
  game.hintDiff = open[Math.floor(Math.random() * open.length)];
  game.hintUntil = performance.now() + 2600;
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - 60);
  game.combo = 0;
  sfxHint();
  say('The brass ring circles the neighbourhood — the exact spot is yours to find.', 2600);
  syncButtons();
}

function starsFor() {
  let stars = 1;
  if (game.mistakes <= 1 && game.hintsUsed <= 1) stars = 2;
  if (game.mistakes === 0 && game.hintsUsed === 0) stars = 3;
  if (mode().id === 'blitz' && game.mistakes <= 1) stars = 3;
  return stars;
}

function finishScene(won, reason = '') {
  game.finishedAt = performance.now();
  if (won) {
    const timeBonus = mode().seconds > 0 ? Math.round(game.timeLeft) * 4 * mode().mult : 0;
    const heartBonus = game.hearts * 80 * mode().mult;
    game.score += timeBonus + heartBonus;
    game.lastBonus = { timeBonus, heartBonus };
    const earned = starsFor();
    const prev = game.stars[scene().id] || 0;
    if (earned > prev) {
      game.stars[scene().id] = earned;
      store.set('stars', game.stars);
    }
    if (game.score > game.bestScore) {
      game.bestScore = game.score;
      store.set('bestScore', game.bestScore);
    }
    game.screen = 'complete';
    for (let i = 0; i < 5; i++) {
      burst(220 + i * 210, 300 + (i % 2) * 90, ['#ffd166', '#e88a72', '#57cc99', '#9b5de5', '#f6e7d8'], 34);
    }
    sfxComplete();
  } else {
    game.screen = 'failed';
    game.failReason = reason;
    sfxFail();
  }
  buildSceneButtons();
  syncButtons();
}

// ------------------------------------------------------------- rendering
function drawBackdrop(now) {
  vgrad(ctx, 0, 0, W, H, [[0, '#3a2f52'], [0.55, '#2c2440'], [1, '#211a33']]);
  // wallpaper diamonds
  ctx.fillStyle = 'rgba(247,236,217,0.045)';
  for (let x = 30; x < W; x += 62) {
    for (let y = 26; y < H; y += 62) {
      ctx.save();
      ctx.translate(x + ((y / 62) % 2) * 31, y);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-5, -5, 10, 10);
      ctx.restore();
    }
  }
  // lamp glow over the paintings
  const glow = ctx.createRadialGradient(W / 2, 90, 30, W / 2, 90, 760);
  glow.addColorStop(0, 'rgba(255,196,96,0.20)');
  glow.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  void now;
}

function drawFrame(x, y, label, sub) {
  // gilt frame with corner rosettes
  fillRR(ctx, x - 12, y - 12, PANEL_W + 24, PANEL_H + 24, 10, '#8a6535');
  fillRR(ctx, x - 8, y - 8, PANEL_W + 16, PANEL_H + 16, 8, '#c99b4f');
  fillRR(ctx, x - 4, y - 4, PANEL_W + 8, PANEL_H + 8, 6, '#6e4f27');
  for (const [cx, cy] of [[x - 8, y - 8], [x + PANEL_W + 8, y - 8], [x - 8, y + PANEL_H + 8], [x + PANEL_W + 8, y + PANEL_H + 8]]) {
    circle(ctx, cx, cy, 7, '#e3b96a');
    circle(ctx, cx, cy, 3, '#8a6535');
  }
  // brass plaque
  const plaqueW = 190;
  fillRR(ctx, x + PANEL_W / 2 - plaqueW / 2, y + PANEL_H + 16, plaqueW, 30, 6, '#d9a441');
  fillRR(ctx, x + PANEL_W / 2 - plaqueW / 2 + 3, y + PANEL_H + 19, plaqueW - 6, 24, 4, '#e9c46a');
  text(ctx, label, x + PANEL_W / 2, y + PANEL_H + 31, 16, '#4a3418', 'center', 800);
  if (sub) text(ctx, sub, x + PANEL_W / 2, y - 26, 14.5, '#d8c9ae', 'center', 600);
}

function drawPanel(panel, now) {
  const o = panelOrigin(panel);
  drawFrame(o.x, o.y, panel === 0 ? 'THE ORIGINAL' : 'THE TWIN', null);
  ctx.save();
  rr(ctx, o.x, o.y, PANEL_W, PANEL_H, 4);
  ctx.clip();
  ctx.translate(o.x, o.y);
  scene().draw(ctx, panel);
  ctx.restore();
  // found markers on both paintings
  scene().diffs.forEach((d, i) => {
    if (!game.found.has(i)) return;
    const x = o.x + d.x;
    const y = o.y + d.y;
    const pulse = 1 + Math.sin(now / 320 + i) * 0.05;
    ring(ctx, x, y, (d.r + 4) * pulse, 'rgba(43,33,24,0.55)', 7);
    ring(ctx, x, y, (d.r + 4) * pulse, '#57cc99', 4.4);
    circle(ctx, x + (d.r + 4) * 0.72, y - (d.r + 4) * 0.72, 12, '#2a7f76');
    ring(ctx, x + (d.r + 4) * 0.72, y - (d.r + 4) * 0.72, 12, '#f6e7d8', 2.2);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const bx = x + (d.r + 4) * 0.72;
    const by = y - (d.r + 4) * 0.72;
    ctx.moveTo(bx - 5.5, by + 0.5);
    ctx.lineTo(bx - 1.6, by + 4.6);
    ctx.lineTo(bx + 6, by - 4.4);
    ctx.stroke();
  });
  // hint ring: a generous neighbourhood circle, offset so it never centres the answer
  if (game.hintDiff >= 0 && now < game.hintUntil && game.screen === 'play') {
    const d = scene().diffs[game.hintDiff];
    const wob = Math.sin(now / 160) * 5;
    const hx = o.x + d.x + 34;
    const hy = o.y + d.y - 22;
    ring(ctx, hx, hy, 86 + wob, 'rgba(43,33,24,0.5)', 8);
    ring(ctx, hx, hy, 86 + wob, '#ffd166', 4.6);
    star(ctx, hx, hy - 86 - wob, 11, '#ffd166');
  }
  // keyboard brass ring
  if (game.cursor.visible && game.cursor.panel === panel && game.screen === 'play') {
    const x = o.x + game.cursor.x;
    const y = o.y + game.cursor.y;
    ring(ctx, x, y, 24, 'rgba(43,33,24,0.55)', 7);
    ring(ctx, x, y, 24, '#e9c46a', 3.6);
    line(ctx, x - 32, y, x - 15, y, '#e9c46a', 3);
    line(ctx, x + 15, y, x + 32, y, '#e9c46a', 3);
    line(ctx, x, y - 32, x, y - 15, '#e9c46a', 3);
    line(ctx, x, y + 15, x, y + 32, '#e9c46a', 3);
    circle(ctx, x, y, 2.6, '#e9c46a');
  }
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawHud(now) {
  // scene title, left
  text(ctx, scene().name, 40, 44, 34, '#f7ecd9', 'left', 800);
  text(ctx, `${scene().tagline} · ${mode().name}`, 42, 76, 16.5, '#cbbaa0', 'left', 600);
  // found pips + remaining counter, centre
  const total = scene().diffs.length;
  const pipY = 42;
  for (let i = 0; i < total; i++) {
    const x = W / 2 - (total - 1) * 21 + i * 42;
    if (game.found.has(i)) {
      circle(ctx, x, pipY, 15, '#2a7f76');
      ring(ctx, x, pipY, 15, '#57cc99', 2.6);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 6, pipY + 0.5);
      ctx.lineTo(x - 1.8, pipY + 5);
      ctx.lineTo(x + 6.5, pipY - 5);
      ctx.stroke();
    } else {
      circle(ctx, x, pipY, 15, 'rgba(247,236,217,0.10)');
      ring(ctx, x, pipY, 15, 'rgba(217,164,65,0.75)', 2.4);
      text(ctx, '?', x, pipY + 1, 17, '#e9c46a', 'center', 800);
    }
  }
  const rem = remaining();
  const remText = rem === 0 ? 'All seven found!' : `${rem} of 7 still hiding`;
  text(ctx, remText, W / 2, 80, 21, rem === 0 ? '#57cc99' : '#f7ecd9', 'center', 800);
  // timer lamp bar
  if (mode().seconds > 0) {
    const frac = Math.max(0, game.timeLeft / mode().seconds);
    fillRR(ctx, W / 2 - 190, 98, 380, 13, 6, 'rgba(247,236,217,0.14)');
    const barColor = frac < 0.18 ? '#e4572e' : frac < 0.4 ? '#f2b33d' : '#57cc99';
    if (frac > 0) fillRR(ctx, W / 2 - 190, 98, 380 * frac, 13, 6, barColor);
    const urgent = game.timeLeft <= 15 && game.screen === 'play';
    text(ctx, formatTime(game.timeLeft), W / 2 + 228, 105, 22, urgent && Math.floor(now / 400) % 2 ? '#e4572e' : '#f7ecd9', 'left', 800);
  } else {
    text(ctx, `Elapsed ${formatTime(game.elapsed)}`, W / 2, 105, 18, '#cbbaa0', 'center', 700);
  }
  // hearts, score, combo, hints — right
  for (let i = 0; i < mode().hearts; i++) {
    const x = W - 46 - i * 34;
    heart(ctx, x, 40, 13, i < game.hearts ? '#e4572e' : 'rgba(247,236,217,0.16)');
  }
  text(ctx, `Score ${game.score}`, W - 40, 76, 21, '#f7ecd9', 'right', 800);
  const comboText = game.combo >= 2 ? `Combo ×${game.combo} · ` : '';
  text(ctx, `${comboText}Hints ${game.hintsLeft}`, W - 40, 104, 16.5, '#e9c46a', 'right', 700);
}

function drawBottom(now) {
  const y = PANEL_Y + PANEL_H + 58;
  // message ribbon
  if (game.message && now < game.messageUntil) {
    ctx.font = 'italic 600 19px Georgia, serif';
    const w = Math.min(980, ctx.measureText(game.message).width + 56);
    fillRR(ctx, W / 2 - w / 2, y, w, 40, 20, 'rgba(247,236,217,0.13)');
    ctx.strokeStyle = 'rgba(217,164,65,0.55)';
    ctx.lineWidth = 1.8;
    rr(ctx, W / 2 - w / 2, y, w, 40, 20);
    ctx.stroke();
    text(ctx, game.message, W / 2, y + 21, 19, '#f7ecd9', 'center', 600);
  }
  // found labels as little catalogue cards
  const foundIdx = [...game.found].sort((a, b) => a - b);
  if (foundIdx.length) {
    let x = 40;
    const cy = y + 62;
    text(ctx, 'Catalogued:', x, cy + 13, 15.5, '#cbbaa0', 'left', 700);
    x += 104;
    ctx.font = '600 14.5px Georgia, serif';
    for (const i of foundIdx) {
      const label = scene().diffs[i].label;
      const w = ctx.measureText(label).width + 30;
      if (x + w > W - 40) break;
      fillRR(ctx, x, cy, w, 27, 13, 'rgba(42,127,118,0.5)');
      ctx.strokeStyle = 'rgba(87,204,153,0.7)';
      ctx.lineWidth = 1.4;
      rr(ctx, x, cy, w, 27, 13);
      ctx.stroke();
      text(ctx, `✓ ${label}`, x + w / 2, cy + 14, 14.5, '#eafaf1', 'center', 600);
      x += w + 9;
    }
  }
  // centre medallion between the paintings
  const mx = W / 2;
  const my = PANEL_Y + PANEL_H / 2;
  circle(ctx, mx, my, 37, '#8a6535');
  circle(ctx, mx, my, 32, '#e9c46a');
  ring(ctx, mx, my, 32, '#8a6535', 2.4);
  text(ctx, String(remaining()), mx, my - 9, 30, '#4a3418', 'center', 800);
  text(ctx, 'to find', mx, my + 15, 13.5, '#6e4f27', 'center', 700);
}

function drawEffects(now, dt) {
  for (const r of game.ripples) {
    const t = r.life / r.ttl;
    ring(ctx, r.x, r.y, 10 + t * 34, r.bad ? `rgba(228,87,46,${1 - t})` : `rgba(87,204,153,${1 - t})`, 4);
    if (r.bad) {
      const s = 11;
      line(ctx, r.x - s, r.y - s, r.x + s, r.y + s, `rgba(228,87,46,${1 - t})`, 5);
      line(ctx, r.x + s, r.y - s, r.x - s, r.y + s, `rgba(228,87,46,${1 - t})`, 5);
    }
  }
  for (const p of game.particles) {
    const t = p.life / p.ttl;
    ctx.globalAlpha = Math.max(0, 1 - t);
    if (p.star) star(ctx, p.x, p.y, p.r * 2.1, p.color);
    else circle(ctx, p.x, p.y, p.r, p.color);
  }
  ctx.globalAlpha = 1;
  for (const f of game.floaters) {
    const t = f.life / f.ttl;
    ctx.globalAlpha = Math.max(0, 1 - t * t);
    ctx.font = '800 19px Georgia, serif';
    const w = ctx.measureText(f.text).width + 34;
    const fy = f.y - t * 46;
    fillRR(ctx, f.x - w / 2, fy - 17, w, 34, 17, 'rgba(43,33,24,0.82)');
    ctx.strokeStyle = 'rgba(255,209,102,0.8)';
    ctx.lineWidth = 1.6;
    rr(ctx, f.x - w / 2, fy - 17, w, 34, 17);
    ctx.stroke();
    text(ctx, f.text, f.x, fy + 1, 19, '#ffd166', 'center', 800);
  }
  ctx.globalAlpha = 1;
  void now;
  void dt;
}

// ------------------------------------------------------------- overlays
const titleCards = [];
const modeCards = [];
let overlayButtons = [];

function drawTitle(now) {
  drawBackdrop(now);
  text(ctx, '✦  TWINLIGHT ATELIER  ✦', W / 2, 66, 46, '#f7ecd9', 'center', 800);
  text(ctx, 'Six paintings hang in pairs. Each twin hides seven quiet differences —', W / 2, 108, 20, '#e6d7b8', 'center', 600);
  text(ctx, 'a stripe lost, a gull flown, a cherry stolen. Mark them all before the lamp burns down.', W / 2, 136, 20, '#e6d7b8', 'center', 600);
  titleCards.length = 0;
  const cardW = 384;
  const cardH = 196;
  const gapX = 26;
  const startX = (W - (cardW * 3 + gapX * 2)) / 2;
  SCENES.forEach((s, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = startX + col * (cardW + gapX);
    const y = 162 + row * (cardH + 28);
    const selected = i === game.sceneIdx;
    fillRR(ctx, x - 6, y - 6, cardW + 12, cardH + 12, 12, selected ? '#e9c46a' : '#8a6535');
    fillRR(ctx, x - 2, y - 2, cardW + 4, cardH + 4, 9, '#6e4f27');
    ctx.save();
    rr(ctx, x, y, cardW, cardH, 6);
    ctx.clip();
    ctx.translate(x, y);
    ctx.scale(cardW / PANEL_W, cardH / PANEL_H);
    s.draw(ctx, 0);
    ctx.restore();
    // name plate
    fillRR(ctx, x + 12, y + cardH - 44, 238, 34, 8, 'rgba(43,33,24,0.85)');
    text(ctx, `${i + 1}. ${s.name}`, x + 26, y + cardH - 27, 19, '#f7ecd9', 'left', 800);
    const earned = game.stars[s.id] || 0;
    for (let k = 0; k < 3; k++) {
      star(ctx, x + cardW - 74 + k * 30, y + cardH - 27, 12, k < earned ? '#ffd166' : 'rgba(247,236,217,0.35)');
    }
    titleCards.push({ x: x - 6, y: y - 6, w: cardW + 12, h: cardH + 12, idx: i });
  });
  // mode cards
  modeCards.length = 0;
  const mw = 330;
  const mx0 = (W - (mw * 3 + 24 * 2)) / 2;
  MODES.forEach((m, i) => {
    const x = mx0 + i * (mw + 24);
    const y = 162 + 2 * (196 + 28) + 2;
    const selected = i === game.modeIdx;
    fillRR(ctx, x, y, mw, 62, 14, selected ? '#e9c46a' : 'rgba(247,236,217,0.12)');
    ctx.strokeStyle = selected ? '#8a6535' : 'rgba(217,164,65,0.6)';
    ctx.lineWidth = 2.2;
    rr(ctx, x, y, mw, 62, 14);
    ctx.stroke();
    text(ctx, m.name, x + mw / 2, y + 21, 22, selected ? '#4a3418' : '#f7ecd9', 'center', 800);
    text(ctx, m.blurb, x + mw / 2, y + 45, 15.5, selected ? '#6e4f27' : '#cbbaa0', 'center', 600);
    modeCards.push({ x, y, w: mw, h: 62, idx: i });
  });
  const by = 162 + 2 * (196 + 28) + 76;
  overlayButtons = [{ x: W / 2 - 190, y: by, w: 380, h: 52, action: 'start', label: `Hang “${scene().name}” and play` }];
  drawOverlayButtons();
  if (game.bestScore > 0) {
    text(ctx, `Best score so far: ${game.bestScore}`, W / 2, by + 74, 16.5, '#cbbaa0', 'center', 600);
  }
}

function drawOverlayButtons() {
  for (const b of overlayButtons) {
    fillRR(ctx, b.x, b.y + 4, b.w, b.h, 28, '#6e2820');
    const g = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
    g.addColorStop(0, '#e88a72');
    g.addColorStop(1, '#c75146');
    ctx.fillStyle = g;
    rr(ctx, b.x, b.y, b.w, b.h, 28);
    ctx.fill();
    ctx.strokeStyle = '#8f352c';
    ctx.lineWidth = 2.2;
    rr(ctx, b.x, b.y, b.w, b.h, 28);
    ctx.stroke();
    text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 21, '#fff7ea', 'center', 800);
  }
}

function drawEndCard(now, won) {
  ctx.fillStyle = 'rgba(24,18,38,0.62)';
  ctx.fillRect(0, 0, W, H);
  const cw = 620;
  const ch = won ? 462 : 360;
  const x = (W - cw) / 2;
  const y = (H - ch) / 2 - 12;
  fillRR(ctx, x - 8, y - 8, cw + 16, ch + 16, 20, '#8a6535');
  fillRR(ctx, x, y, cw, ch, 16, '#f7ecd9');
  if (won) {
    text(ctx, '✦  All seven found  ✦', W / 2, y + 56, 38, '#4a3418', 'center', 800);
    text(ctx, `“${scene().name}” is catalogued, difference by difference.`, W / 2, y + 94, 18.5, '#7a5a44', 'center', 600);
    const earned = starsFor();
    for (let k = 0; k < 3; k++) {
      const sx = W / 2 - 76 + k * 76;
      const pop = Math.min(1, Math.max(0, (now - game.finishedAt - k * 220) / 300));
      star(ctx, sx, y + 152, 30 * (0.4 + 0.6 * pop), k < earned ? '#e9a13b' : 'rgba(122,90,68,0.25)');
      if (k < earned) star(ctx, sx, y + 152, 30 * (0.4 + 0.6 * pop) * 0.55, '#ffd166');
    }
    const rows = [
      ['Time', mode().seconds ? `${formatTime(game.timeLeft)} to spare` : formatTime(game.elapsed)],
      ['Mistakes', String(game.mistakes)],
      ['Hints used', String(game.hintsUsed)],
      ['Best combo', `×${Math.max(1, game.bestCombo)}`],
      ['Lamp & heart bonus', `+${(game.lastBonus?.timeBonus || 0) + (game.lastBonus?.heartBonus || 0)}`],
      ['Score', String(game.score)],
    ];
    rows.forEach(([k, val], i) => {
      const ry = y + 206 + i * 30;
      text(ctx, k, W / 2 - 190, ry, 18, '#7a5a44', 'left', 600);
      text(ctx, val, W / 2 + 190, ry, 18, '#4a3418', 'right', 800);
      if (i < rows.length - 1) line(ctx, W / 2 - 190, ry + 15, W / 2 + 190, ry + 15, 'rgba(160,120,80,0.35)', 1.4);
    });
    const isLast = game.sceneIdx === SCENES.length - 1;
    overlayButtons = [
      { x: W / 2 - 300, y: y + ch - 72, w: 288, h: 52, action: 'next', label: isLast ? 'Back to the first painting' : 'Next painting →' },
      { x: W / 2 + 12, y: y + ch - 72, w: 288, h: 52, action: 'title', label: 'Title & scenes' },
    ];
  } else {
    text(ctx, 'The twin keeps its secrets', W / 2, y + 60, 34, '#4a3418', 'center', 800);
    text(ctx, game.failReason || '', W / 2, y + 102, 18.5, '#7a5a44', 'center', 600);
    text(ctx, `You catalogued ${game.found.size} of 7 differences in “${scene().name}”.`, W / 2, y + 140, 18.5, '#7a5a44', 'center', 600);
    // reveal the ones that got away, as a catalogue list
    const missed = scene().diffs.filter((d, i) => !game.found.has(i));
    missed.slice(0, 4).forEach((d, i) => {
      text(ctx, `· ${d.label}`, W / 2, y + 182 + i * 28, 17.5, '#a04a3a', 'center', 700);
    });
    overlayButtons = [
      { x: W / 2 - 300, y: y + ch - 72, w: 288, h: 52, action: 'retry', label: 'Try this painting again' },
      { x: W / 2 + 12, y: y + ch - 72, w: 288, h: 52, action: 'title', label: 'Title & scenes' },
    ];
  }
  drawOverlayButtons();
}

function drawPause() {
  ctx.fillStyle = 'rgba(24,18,38,0.66)';
  ctx.fillRect(0, 0, W, H);
  text(ctx, 'Paused', W / 2, H / 2 - 40, 52, '#f7ecd9', 'center', 800);
  text(ctx, 'The lamp waits. Press P or the Pause button to look again.', W / 2, H / 2 + 8, 19, '#e6d7b8', 'center', 600);
  overlayButtons = [{ x: W / 2 - 150, y: H / 2 + 40, w: 300, h: 54, action: 'resume', label: 'Keep looking' }];
  drawOverlayButtons();
}

function render(now, dt) {
  if (game.screen === 'title') {
    drawTitle(now);
    return;
  }
  drawBackdrop(now);
  const shaking = now < game.shakeUntil;
  ctx.save();
  if (shaking) {
    const s = (game.shakeUntil - now) / 260;
    ctx.translate(Math.sin(now / 18) * 5 * s, Math.cos(now / 23) * 3 * s);
  }
  drawHud(now);
  drawPanel(0, now);
  drawPanel(1, now);
  drawBottom(now);
  ctx.restore();
  drawEffects(now, dt);
  if (game.paused) drawPause();
  else if (game.screen === 'complete') drawEndCard(now, true);
  else if (game.screen === 'failed') drawEndCard(now, false);
  else overlayButtons = [];
}

// ------------------------------------------------------------- simulation
function update(dt, now) {
  for (const p of game.particles) {
    p.life += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
    p.vx *= 0.985;
  }
  game.particles = game.particles.filter((p) => p.life < p.ttl);
  for (const f of game.floaters) f.life += dt;
  game.floaters = game.floaters.filter((f) => f.life < f.ttl);
  for (const r of game.ripples) r.life += dt;
  game.ripples = game.ripples.filter((r) => r.life < r.ttl);

  if (game.screen !== 'play' || game.paused || shot) return;
  game.elapsed += dt;
  if (mode().seconds > 0) {
    game.timeLeft -= dt;
    const whole = Math.ceil(game.timeLeft);
    if (whole <= 10 && whole >= 1 && whole !== game.lastTickSecond) {
      game.lastTickSecond = whole;
      sfxTick();
    }
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      finishScene(false, 'The lamp burned down with differences still hiding.');
    }
  }
  void now;
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  update(dt, now);
  render(now, dt);
  requestAnimationFrame(frame);
}

// ------------------------------------------------------------- input
function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

function inside(b, p) {
  return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
}

canvas.addEventListener('pointerdown', (event) => {
  const p = canvasPoint(event);
  if (game.screen === 'title') {
    for (const card of titleCards) {
      if (inside(card, p)) {
        game.sceneIdx = card.idx;
        sfxClick();
        return;
      }
    }
    for (const card of modeCards) {
      if (inside(card, p)) {
        game.modeIdx = card.idx;
        sfxClick();
        syncButtons();
        return;
      }
    }
  }
  for (const b of overlayButtons) {
    if (inside(b, p)) {
      sfxClick();
      if (b.action === 'start') startScene(game.sceneIdx);
      else if (b.action === 'next') startScene(game.sceneIdx + 1, true);
      else if (b.action === 'retry') startScene(game.sceneIdx);
      else if (b.action === 'resume') togglePause(false);
      else if (b.action === 'title') goTitle();
      return;
    }
  }
  if (game.screen !== 'play' || game.paused) return;
  for (const panel of [0, 1]) {
    const o = panelOrigin(panel);
    if (p.x >= o.x && p.x <= o.x + PANEL_W && p.y >= o.y && p.y <= o.y + PANEL_H) {
      game.cursor.panel = panel;
      game.cursor.x = p.x - o.x;
      game.cursor.y = p.y - o.y;
      markAt(panel, p.x - o.x, p.y - o.y);
      return;
    }
  }
});

function togglePause(force) {
  if (game.screen !== 'play') return;
  game.paused = force !== undefined ? force : !game.paused;
  syncButtons();
}

function goTitle() {
  game.screen = 'title';
  game.paused = false;
  buildSceneButtons();
  syncButtons();
}

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'tab') {
    event.preventDefault();
    game.cursor.panel = 1 - game.cursor.panel;
    game.cursor.visible = true;
    return;
  }
  if (key >= '1' && key <= '6') {
    startScene(Number(key) - 1);
    return;
  }
  if (game.screen === 'title') {
    if (key === 'enter' || key === ' ') {
      event.preventDefault();
      startScene(game.sceneIdx);
    } else if (key === 'arrowright') game.sceneIdx = (game.sceneIdx + 1) % SCENES.length;
    else if (key === 'arrowleft') game.sceneIdx = (game.sceneIdx + SCENES.length - 1) % SCENES.length;
    else if (key === 'arrowdown') game.sceneIdx = (game.sceneIdx + 3) % SCENES.length;
    else if (key === 'arrowup') game.sceneIdx = (game.sceneIdx + SCENES.length - 3) % SCENES.length;
    return;
  }
  if (key === 'p' || key === 'escape') {
    togglePause();
    return;
  }
  if (game.screen !== 'play' || game.paused) {
    if (key === 'enter' && game.screen === 'complete') startScene(game.sceneIdx + 1, true);
    if (key === 'enter' && game.screen === 'failed') startScene(game.sceneIdx);
    return;
  }
  const step = event.shiftKey ? 42 : 17;
  if (key === 'arrowleft' || key === 'a') {
    game.cursor.x = Math.max(8, game.cursor.x - step);
    game.cursor.visible = true;
  } else if (key === 'arrowright' || key === 'd') {
    game.cursor.x = Math.min(PANEL_W - 8, game.cursor.x + step);
    game.cursor.visible = true;
  } else if (key === 'arrowup' || key === 'w') {
    game.cursor.y = Math.max(8, game.cursor.y - step);
    game.cursor.visible = true;
  } else if (key === 'arrowdown' || key === 's') {
    game.cursor.y = Math.min(PANEL_H - 8, game.cursor.y + step);
    game.cursor.visible = true;
  } else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    game.cursor.visible = true;
    markAt(game.cursor.panel, game.cursor.x, game.cursor.y);
  } else if (key === 'h') {
    useHint();
  } else if (key === 'r') {
    startScene(game.sceneIdx);
  }
});

// ------------------------------------------------------------- DOM buttons
const btnHint = document.getElementById('btn-hint');
const btnPause = document.getElementById('btn-pause');
const btnRestart = document.getElementById('btn-restart');
const btnMode = document.getElementById('btn-mode');
const btnSound = document.getElementById('btn-sound');
const btnTitle = document.getElementById('btn-title');
const scenesBar = document.getElementById('scenes');

function buildSceneButtons() {
  scenesBar.innerHTML = '';
  SCENES.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    const earned = game.stars[s.id] || 0;
    b.innerHTML = `${i + 1} ${s.name}${earned ? ` <span class="stars">${'★'.repeat(earned)}</span>` : ''}`;
    if (i === game.sceneIdx && game.screen !== 'title') b.classList.add('on');
    b.addEventListener('click', () => {
      sfxClick();
      startScene(i);
    });
    scenesBar.appendChild(b);
  });
}

function syncButtons() {
  btnHint.textContent = game.screen === 'play' ? `Hint (${game.hintsLeft} left)` : 'Hint';
  btnHint.disabled = game.screen !== 'play' || game.hintsLeft <= 0;
  btnPause.textContent = game.paused ? 'Resume' : 'Pause';
  btnPause.disabled = game.screen !== 'play';
  btnRestart.disabled = game.screen === 'title';
  btnMode.textContent = `Mode: ${mode().name}`;
  btnSound.textContent = isMuted() ? 'Sound: off' : 'Sound: on';
  buildSceneButtons();
}

btnHint.addEventListener('click', useHint);
btnPause.addEventListener('click', () => togglePause());
btnRestart.addEventListener('click', () => {
  if (game.screen !== 'title') startScene(game.sceneIdx);
});
btnMode.addEventListener('click', () => {
  game.modeIdx = (game.modeIdx + 1) % MODES.length;
  sfxClick();
  if (game.screen === 'play') startScene(game.sceneIdx);
  else syncButtons();
});
btnSound.addEventListener('click', () => {
  setMuted(!isMuted());
  syncButtons();
});
btnTitle.addEventListener('click', goTitle);

// ------------------------------------------------------------- screenshots
function setupShot() {
  if (!shot) return;
  if (shot === 'title') {
    game.screen = 'title';
    game.sceneIdx = 0;
    game.stars = { harbor: 3, market: 2, cabin: 1 };
    game.bestScore = 4820;
  } else if (shot === 'market') {
    startScene(1);
    game.found = new Set([0, 1, 2, 5]);
    game.score = 690;
    game.combo = 3;
    game.timeLeft = 118;
    game.hintsLeft = 2;
    game.hintDiff = 3;
    game.hintUntil = performance.now() + 60000;
    say('The brass ring circles the neighbourhood — three still hiding.', 60000);
  } else if (shot === 'complete') {
    startScene(3);
    game.found = new Set([0, 1, 2, 3, 4, 5, 6]);
    game.score = 1240;
    game.bestCombo = 5;
    game.timeLeft = 74;
    game.hearts = 3;
    game.finishedAt = performance.now() - 1600;
    game.lastBonus = { timeBonus: 296, heartBonus: 240 };
    game.screen = 'complete';
  } else {
    // cover shot: harbor mid-hunt, three ringed, four to find
    startScene(0);
    game.found = new Set([2, 3, 5]);
    game.score = 525;
    game.combo = 2;
    game.timeLeft = 132;
    game.cursor = { panel: 1, x: 292, y: 368, visible: true };
    say('Sail turned teal. 4 of 7 still hiding — check the sky, the buoy, the bunting.', 60000);
  }
  syncButtons();
}

setupShot();
buildSceneButtons();
syncButtons();
requestAnimationFrame(frame);
