// Twinlight Atelier — tiny canvas painting kit.
// Every scene is drawn from these primitives twice: once as the original
// and once with seven quiet alterations. No images, no fonts, no network.

export function rr(ctx, x, y, w, h, r) {
  const q = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + q, y);
  ctx.arcTo(x + w, y, x + w, y + h, q);
  ctx.arcTo(x + w, y + h, x, y + h, q);
  ctx.arcTo(x, y + h, x, y, q);
  ctx.arcTo(x, y, x + w, y, q);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3, cap = 'round') {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function curve(ctx, points, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length - 1; i++) {
    const mx = (points[i][0] + points[i + 1][0]) / 2;
    const my = (points[i][1] + points[i + 1][1]) / 2;
    ctx.quadraticCurveTo(points[i][0], points[i][1], mx, my);
  }
  const last = points[points.length - 1];
  ctx.lineTo(last[0], last[1]);
  ctx.stroke();
}

export function star(ctx, x, y, r, color, points = 5, rot = -Math.PI / 2) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function heart(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.85);
  ctx.bezierCurveTo(x - s * 1.25, y + s * 0.1, x - s * 0.72, y - s * 0.95, x, y - s * 0.32);
  ctx.bezierCurveTo(x + s * 0.72, y - s * 0.95, x + s * 1.25, y + s * 0.1, x, y + s * 0.85);
  ctx.fill();
}

export function leaf(ctx, x, y, len, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.55, -len * 0.34, len, 0);
  ctx.quadraticCurveTo(len * 0.55, len * 0.34, 0, 0);
  ctx.fill();
  line(ctx, 2, 0, len - 3, 0, 'rgba(20,60,35,0.35)', 1.6);
  ctx.restore();
}

export function flower(ctx, x, y, r, petal, center, petals = 6) {
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.4, petal, a);
  }
  circle(ctx, x, y, r * 0.42, center);
  circle(ctx, x - r * 0.12, y - r * 0.12, r * 0.12, 'rgba(255,255,255,0.55)');
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 12 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 24 * s, 14 * s, color);
}

export function pine(ctx, x, y, h, dark, light, snow = null) {
  fillRR(ctx, x - 4, y - h * 0.16, 8, h * 0.16, 2, '#6b4630');
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const w = h * 0.34 * (1 - t * 0.62);
    const top = y - h + t * h * 0.24;
    const base = top + h * 0.34;
    tri(ctx, x - w, base, x + w, base, x, top, i % 2 ? light : dark);
    if (snow) {
      tri(ctx, x - w * 0.42, top + h * 0.13, x + w * 0.42, top + h * 0.13, x, top, snow);
    }
  }
}

export function lantern(ctx, x, y, r, body, glow = true) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r * 3.1);
    g.addColorStop(0, 'rgba(255,190,90,0.5)');
    g.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ellipse(ctx, x, y, r * 0.82, r, body);
  ctx.strokeStyle = 'rgba(90,30,20,0.45)';
  ctx.lineWidth = 1.6;
  for (const f of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r + 2, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillRR(ctx, x - r * 0.42, y - r - 4, r * 0.84, 6, 2, '#5b3427');
  fillRR(ctx, x - r * 0.42, y + r - 2, r * 0.84, 6, 2, '#5b3427');
  line(ctx, x, y + r + 4, x, y + r + 15, '#d9a441', 2.4);
  circle(ctx, x, y + r + 17, 3, '#d9a441');
}

export function cat(ctx, x, y, s, fur, opts = {}) {
  const flip = opts.flip ? -1 : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  // tail
  curve(ctx, [[-16, 8], [-30, 2], [-32, -14], [-24, -24]], fur, 7);
  if (opts.tailTip) circle(ctx, -24, -24, 5, opts.tailTip);
  // body and head
  ellipse(ctx, 0, 2, 19, 15, fur);
  circle(ctx, 13, -13, 13, fur);
  tri(ctx, 3, -21, 7, -33, 13, -23, fur);
  tri(ctx, 16, -24, 23, -34, 25, -20, fur);
  tri(ctx, 6, -23, 8, -29, 11, -23, '#f2a7a7');
  if (!opts.oneEar) tri(ctx, 19, -24, 22, -30, 23, -22, '#f2a7a7');
  // face
  circle(ctx, 17, -14, 1.9, '#26303a');
  circle(ctx, 24, -14, 1.9, '#26303a');
  tri(ctx, 20, -10, 23, -10, 21.5, -7.5, '#d96a7b');
  curve(ctx, [[21.5, -7.5], [19, -5], [16.5, -6]], '#26303a', 1.4);
  curve(ctx, [[21.5, -7.5], [24, -5], [26.5, -6]], '#26303a', 1.4);
  line(ctx, 26, -11, 34, -13, 'rgba(38,48,58,0.55)', 1.2);
  line(ctx, 26, -8, 34, -7, 'rgba(38,48,58,0.55)', 1.2);
  // paws
  ellipse(ctx, -8, 16, 8, 4.5, fur);
  ellipse(ctx, 10, 16, 8, 4.5, fur);
  if (opts.bow) {
    tri(ctx, 4, -26, -4, -31, -3, -20, opts.bow);
    tri(ctx, 4, -26, 12, -32, 12, -20, opts.bow);
    circle(ctx, 4, -26, 3.2, opts.bow);
  }
  if (opts.collar) {
    curve(ctx, [[3, -3], [12, 1], [22, -3]], opts.collar, 4);
    circle(ctx, 12.5, 1.5, 3, '#f4c95d');
  }
  ctx.restore();
}

export function fish(ctx, x, y, s, body, fin, flip = 1, stripe = null) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  tri(ctx, -16, 0, -30, -11, -30, 11, fin);
  ellipse(ctx, 0, 0, 21, 11.5, body);
  tri(ctx, -4, -9, 6, -18, 9, -8, fin);
  tri(ctx, -2, 9, 7, 16, 10, 7, fin);
  if (stripe) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, 21, 11.5, 0, 0, Math.PI * 2);
    ctx.clip();
    fillRR(ctx, 1, -13, 6, 26, 3, stripe);
    fillRR(ctx, -11, -13, 5, 26, 2.5, stripe);
    ctx.restore();
  }
  circle(ctx, 12, -3, 2.6, '#17323e');
  circle(ctx, 13, -4, 0.9, '#ffffff');
  curve(ctx, [[19, 3], [16, 5], [13, 4.5]], 'rgba(23,50,62,0.6)', 1.6);
  ctx.restore();
}

export function bubble(ctx, x, y, r) {
  ctx.strokeStyle = 'rgba(220,245,255,0.85)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  circle(ctx, x - r * 0.35, y - r * 0.35, Math.max(1.2, r * 0.22), 'rgba(255,255,255,0.9)');
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 700, font = 'Georgia, serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

export function vgrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function speckle(ctx, seed, count, w, h, color, rMax = 2) {
  let s = seed >>> 0;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    ctx.beginPath();
    ctx.arc(rnd() * w, rnd() * h, 0.6 + rnd() * rMax, 0, Math.PI * 2);
    ctx.fill();
  }
}
