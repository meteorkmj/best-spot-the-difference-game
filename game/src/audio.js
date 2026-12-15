// Twinlight Atelier — synthesised chimes. No audio files, everything is
// WebAudio oscillators shaped by small envelopes.

let ctx = null;
let master = null;
let muted = false;

function ensure() {
  if (ctx) return true;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return true;
}

export function setMuted(value) {
  muted = value;
  if (master) master.gain.value = muted ? 0 : 0.5;
}

export function isMuted() {
  return muted;
}

function tone(freq, at, dur, type = 'sine', vol = 0.22, slideTo = null) {
  if (!ensure() || muted) return;
  if (ctx.state === 'suspended') ctx.resume();
  const t = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export function sfxFound(combo = 0) {
  const base = SCALE[Math.min(combo, SCALE.length - 1)];
  tone(base, 0, 0.34, 'sine', 0.24);
  tone(base * 1.5, 0.07, 0.38, 'sine', 0.18);
  tone(base * 2, 0.14, 0.42, 'triangle', 0.1);
}

export function sfxMiss() {
  tone(196, 0, 0.22, 'triangle', 0.16, 147);
  tone(147, 0.08, 0.26, 'sine', 0.12, 110);
}

export function sfxHint() {
  tone(1567.98, 0, 0.5, 'sine', 0.1);
  tone(2093, 0.12, 0.55, 'sine', 0.07);
}

export function sfxClick() {
  tone(740, 0, 0.09, 'triangle', 0.1);
}

export function sfxComplete() {
  [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => {
    tone(f, i * 0.11, 0.55, 'sine', 0.2);
    tone(f / 2, i * 0.11, 0.55, 'triangle', 0.07);
  });
}

export function sfxFail() {
  [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.16, 0.42, 'triangle', 0.16));
}

export function sfxTick() {
  tone(1174.66, 0, 0.07, 'square', 0.035);
}
