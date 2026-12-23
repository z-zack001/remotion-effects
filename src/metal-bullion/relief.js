// Relief is generated from the live font outline. The field is cached across
// frames, while the travelling softbox and the camera are sampled per frame.
const S = 2,
  W = 316 * S,
  H = 356 * S;
const depth = 21,
  slope = -0.55,
  bevel = 7.2;
const peak = (x, sigma) => Math.exp(-((x / sigma) ** 2));
const ease = (v) => {
  const x = Math.min(1, Math.max(0, v));
  return x * x * (3 - 2 * x);
};
export const metalFont = '900 ' + 320 * S + 'px "Noto Sans SC", sans-serif';

// Signed Euclidean distance to the outline, in reference pixels. First scan
// along rows. Then construct the lower envelope of parabolas in each column.
function signedField(alpha) {
  const d = new Float32Array(W * H);
  const columns = new Float32Array(H);
  const site = new Int32Array(H),
    edge = new Float32Array(H + 1);
  // Mark both sides of each boundary. The bitmap has clear margins.
  for (let y = 0; y < H; y++) {
    let last = -10000;
    for (let x = 0, i = y * W; x < W; x++, i++) {
      const a = alpha[i];
      if (
        x &&
        x < W - 1 &&
        y &&
        y < H - 1 &&
        (a !== alpha[i - 1] || a !== alpha[i + 1] || a !== alpha[i - W] || a !== alpha[i + W])
      )
        last = x;
      d[i] = (x - last) ** 2;
    }
    last = W + 10000;
    for (let x = W - 1, i = y * W + x; x >= 0; x--, i--) {
      if (!d[i]) last = x;
      d[i] = Math.min(d[i], (x - last) ** 2);
    }
  }
  for (let x = 0; x < W; x++) {
    for (let j = 0; j < H; j++) columns[j] = d[j * W + x];
    let k = 0;
    site[0] = 0;
    edge[0] = -Infinity;
    edge[1] = Infinity;
    for (let j = 1; j < H; j++) {
      let intersection;
      while (true) {
        const r = site[k];
        intersection = (columns[j] - columns[r] + j * j - r * r) / (2 * (j - r));
        if (intersection > edge[k]) break;
        k--;
      }
      site[++k] = j;
      edge[k] = intersection;
      edge[k + 1] = Infinity;
    }
    k = 0;
    for (let y = 0, i = x; y < H; y++, i += W) {
      while (edge[k + 1] < y) k++;
      const v = Math.sqrt((y - site[k]) ** 2 + columns[site[k]]) + 0.5;
      d[i] = (alpha[i] ? v : -v) / S;
    }
  }
  // Smooth the field before differentiation. The silhouette keeps its original mask.
  const tmp = new Float32Array(d.length);
  for (const step of [1, W]) {
    for (let i = 3 * W; i < d.length - 3 * W; i++) {
      tmp[i] =
        (20 * d[i] +
          15 * (d[i - step] + d[i + step]) +
          6 * (d[i - 2 * step] + d[i + 2 * step]) +
          d[i - 3 * step] +
          d[i + 3 * step]) /
        64;
    }
    d.set(tmp);
  }
  return d;
}

function silhouette(char, ctx) {
  ctx.font = metalFont;
  const m = ctx.measureText(char);
  const w = (m.actualBoundingBoxRight + m.actualBoundingBoxLeft) / S;
  const h = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / S;
  if (!w || !h || !char.trim()) return {advance: 100};
  const wide = m.width / S > 285;
  // Dense Han glyphs fill the original 276 × 292 face. Keep the natural
  // proportions of sparse strokes, Latin letters, digits and punctuation.
  const height = Math.min(292, h * (wide ? 1.04 : 1.21));
  const width = Math.min(276, w * (wide ? 0.98 : 1.11));
  const advance = wide ? 276 : Math.max(width, Math.min(276, (m.width / S) * 0.94));
  const baseline = /[.,，。、]/u.test(char) ? Math.min(111, (292 - height) / 2) : 0;
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.translate(158 * S, (169 + baseline) * S);
  ctx.scale(width / w, height / h);
  ctx.fillText(
    char,
    (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2,
    (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
  );
  ctx.restore();
  const raw = ctx.getImageData(0, 0, W, H).data;
  const mask = new Uint8Array(W * H);
  for (let i = 0; i < mask.length; i++) mask[i] = raw[4 * i + 3] > 127;
  return {mask, advance};
}

function material(char, ctx) {
  const {mask, advance} = silhouette(char, ctx);
  if (!mask) return {advance};
  const d = signedField(mask);
  const base = new Float32Array(W * H);
  const tile = document.createElement('canvas');
  tile.width = W;
  tile.height = H;
  const out = tile.getContext('2d');
  const image = out.createImageData(W, H);
  const pixels = image.data;
  let seed = 1729 + char.codePointAt(0);
  const noise = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296 - 0.5;
  };
  const offsets = Array.from({length: depth * S + 1}, (_, k) => W * k + Math.round(k * slope));
  for (let row = 0; row < H; row++) {
    const y = row / S;
    let brush = noise() * 4;
    for (let col = 0; col < W; col++) {
      const x = col / S,
        i = row * W + col;
      if (d[i] < -25) continue;
      let j = i,
        k = 0;
      // Trace back towards the front face. This also lights the inside walls
      // of counters, for example both openings of 百, 8 or B.
      if (!mask[i]) {
        for (k = 1; k <= depth * S && !mask[i - offsets[k]]; k++) {}
        if (k > depth * S) continue;
        j = i - offsets[k];
      }
      let dx = d[j + 2 * S] - d[j - 2 * S],
        dy = d[j + 2 * W * S] - d[j - 2 * W * S];
      const n = Math.max(0.001, Math.sqrt(dx * dx + dy * dy));
      dx /= n;
      dy /= n;
      const v = y + 0.13 * (x - 158),
        grain = noise() * 6;
      let light;
      if (k) {
        const z = k / (S * depth);
        light = 64 + 30 * dx + 29 * dy + 19 * Math.sin(0.037 * x + 0.016 * y);
        light += dx * (52 * peak(v - 56, 37) + 66 * peak(v - 209, 31));
        light -= dy * (39 * peak(x - 204, 38) + 23 * peak(x - 36, 21));
        light +=
          21 * peak(z - 0.1, 0.09) -
          18 * peak(z - 0.76, 0.27) +
          32 * peak(z - 0.93, 0.059) -
          20 * peak(z - 1, 0.02) +
          grain * 0.85;
      } else {
        const dist = d[i],
          angle = dy + 0.52 * dx;
        let edge = 151 + 94 * angle + 30 * Math.abs(dx) * Math.cos(0.048 * v + 0.165);
        edge += 18 * Math.sin(1.7 * dist) * (1 - 0.22 * angle) + 25 * peak(angle + 0.27, 0.14);
        edge += 66 * peak(dist - 1, 0.62) + 74 * peak(dist - bevel + 0.25, 0.67) + grain;
        edge -= 51 * peak(dist - 2, 0.54) + 19 * peak(dist - 4.2, 1.48);
        brush = 0.89 * brush + noise() * 3.8;
        let face =
          203 +
          21 * peak(v - 54, 56) -
          46 * peak(v - 160, 36) +
          34 * peak(v - 233, 44) -
          46 * ease((v - 265) / 80);
        face += 7 * Math.sin(0.024 * x + 0.01 * y) + 3.4 * Math.sin(0.072 * x + 0.018 * y);
        face += brush + grain - 24 * peak(dist - bevel - 1, 1.46);
        light = edge + (face - edge) * ease((dist - bevel + 0.28) / 0.62);
      }
      base[i] = light;
      pixels[4 * i + 3] = 255;
    }
  }
  return {
    advance,
    tile,
    paint(beam, start) {
      for (let row = 0; row < H; row++) {
        const offset = Math.round(start + (0.33 * row) / S);
        for (let x = 0, i = row * W; x < W; x++, i++) {
          if (!pixels[4 * i + 3]) continue;
          const front = mask[i];
          const value = base[i] + beam[offset + (x >> 1)] * (0.38 + 0.62 * front);
          const white = Math.max(0, value - 210);
          pixels[4 * i] = value * (1.125 - 0.042 * front) + 3;
          pixels[4 * i + 1] = value * (0.878 + 0.085 * front) + 1 + white * 0.16;
          pixels[4 * i + 2] = value * (0.64 + 0.14 * front) + 6 + white * 0.78;
        }
      }
      out.putImageData(image, 0, 0);
    },
  };
}

// Only the base material is cached. The luminance offset is different for
// every placement, including repeated characters such as the zeros in 1000.
export function createWordmark(text) {
  const source = document.createElement('canvas');
  source.width = W;
  source.height = H;
  const measure = source.getContext('2d', {willReadFrequently: true});
  const cache = new Map();
  const glyphs = Array.from(text.trim().normalize('NFC'), (ch) => {
    if (!cache.has(ch)) cache.set(ch, material(ch, measure));
    return cache.get(ch);
  });
  const run = glyphs.reduce((sum, g) => sum + g.advance, 0);
  const gaps = glyphs.slice(1).map((g, i) => {
    if (!g.tile || !glyphs[i].tile) return 0;
    const bothWide = g.advance === 276 && glyphs[i].advance === 276;
    return bothWide ? 128 : 48;
  });
  const span = gaps.reduce((sum, x) => sum + x, 0);
  const full = run + (span * 147) / 128;
  const beam = new Float32Array(Math.ceil(full) + 640);
  return (canvas, progress, size, anchor) => {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!glyphs.length) return;
    // Fit for the widest frame before animating: no breathing at the limit.
    const portrait = canvas.height > canvas.width;
    const padding = Math.min(32, canvas.width * 0.025, canvas.height * 0.033);
    const safeWidth = canvas.width * (portrait ? 0.7 : 0.84) - 2 * padding;
    const safeHeight = canvas.height * (portrait ? 0.5 : 0.75) - 2 * padding;
    const maxScale = Math.min(
      ((size / 292) * canvas.width) / 1920,
      safeWidth / ((full + 66) * 1.026),
      safeHeight / (356 * 1.026),
    );
    const scale = maxScale * (0.976 + 0.05 * progress);
    const cx = canvas.width * (portrait ? 0.45 : 0.5);
    const minY = canvas.height * (portrait ? 0.15 : 0.1) + 178 * maxScale * 1.026 + padding;
    const maxY = canvas.height * (portrait ? 0.65 : 0.85) - 178 * maxScale * 1.026 - padding;
    const cy = Math.max(minY, Math.min(maxY, canvas.height * anchor));
    const spacing = 1 + (19 / 128) * progress;
    const length = run + span * spacing;
    const sweep = 55 + (length - 44) * progress;
    for (let x = 0; x < beam.length; x++) {
      const axis = x - 128;
      const delta = axis - sweep;
      beam[x] = 25 * peak(delta, 136) + 7 * Math.sin(axis * 0.013 + progress * 2.4) + 15 * peak(delta, 33);
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    let cursor = 0;
    for (let i = 0; i < glyphs.length; i++) {
      const glyph = glyphs[i];
      const center = cursor + glyph.advance / 2;
      if (glyph.tile) {
        glyph.paint(beam, 128 + center - 138);
        ctx.save();
        ctx.translate(cx + (center - length / 2) * scale, cy);
        ctx.scale(scale, scale);
        ctx.transform(1, 0, Math.tan((-2.3 * Math.PI) / 180), 1, 0, 0);
        ctx.drawImage(glyph.tile, -158, -178, 316, 356);
        ctx.restore();
      }
      cursor += glyph.advance + (gaps[i] || 0) * spacing;
    }
  };
}
