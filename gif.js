// A six-level color cube plus extra shades for the type and the paper.
const cube = Array.from({ length: 216 }, (_, i) =>
  [Math.floor(i / 36), Math.floor(i / 6) % 6, i % 6].map((level) => level * 51));
const palette = new Uint8Array([
  ...cube.flat(),
  ...Array.from({ length: 32 }, (_, i) => Array(3).fill(Math.round(i * 255 / 31))).flat(),
  246, 244, 239, 17, 17, 17, 241, 224, 90, 255, 90, 31,
  49, 120, 198, 53, 114, 165, 0, 173, 216, 138, 143, 152,
]);
const exact = new Map();
for (let i = 248; i < 256; i++) {
  const offset = i * 3;
  exact.set((palette[offset] << 16) | (palette[offset + 1] << 8) | palette[offset + 2], i);
}

function indexFrame(data) {
  const pixels = new Uint8Array(data.length / 4);
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const known = exact.get((r << 16) | (g << 8) | b);
    pixels[i / 4] = known ?? (Math.max(r, g, b) - Math.min(r, g, b) < 10
      ? 216 + Math.round(g * 31 / 255)
      : Math.round(r / 51) * 36 + Math.round(g / 51) * 6 + Math.round(b / 51));
  }
  return pixels;
}

// GIF LZW stores the low bits first. The reader adds each dictionary entry
// one code later than the writer, including just before the end marker.
export function compress(pixels) {
  const table = new Map(), bytes = [];
  let size = 9, next = 258, bits = 0, count = 0;
  function emit(code) {
    bits |= code << count;
    count += size;
    while (count >= 8) {
      bytes.push(bits & 255);
      bits >>>= 8;
      count -= 8;
    }
    if (next === 1 << size && size < 12) size++;
  }
  emit(256);
  let prefix = pixels[0];
  for (let i = 1; i < pixels.length; i++) {
    const key = prefix * 256 + pixels[i];
    const found = table.get(key);
    if (found !== undefined) {
      prefix = found;
      continue;
    }
    emit(prefix);
    if (next < 4096) table.set(key, next++);
    else {
      emit(256);
      table.clear();
      size = 9;
      next = 258;
    }
    prefix = pixels[i];
  }
  emit(prefix);
  emit(257);
  if (count) bytes.push(bits);
  return new Uint8Array(bytes);
}

const pair = (n) => [n & 255, n >> 8];

// Render directly at README size. Only one canvas and one raw frame are kept.
export async function gif(movie, width, height, progress) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { alpha: false, willReadFrequently: true });
  const chunks = [
    "GIF89a", new Uint8Array([...pair(width), ...pair(height), 247, 0, 0]), palette,
    new Uint8Array([33, 255, 11]), "NETSCAPE2.0", new Uint8Array([3, 1, 0, 0, 0]),
  ];
  const frames = Math.min(80, Math.ceil(movie.seconds * 10));
  for (let i = 0; i < frames; i++) {
    movie.draw(ctx, movie.seconds * i / frames);
    const pixels = indexFrame(ctx.getImageData(0, 0, width, height).data);
    const data = compress(pixels);
    chunks.push(new Uint8Array([
      33, 249, 4, 4, 10, 0, 0, 0,
      44, 0, 0, 0, 0, ...pair(width), ...pair(height), 0, 8,
    ]));
    for (let pos = 0; pos < data.length; pos += 255) {
      const block = data.subarray(pos, pos + 255);
      chunks.push(new Uint8Array([block.length]), block);
    }
    chunks.push(new Uint8Array([0]));
    progress((i + 1) / frames);
    if (i % 4 === 0) await new Promise((resolve) => setTimeout(resolve, 0));
  }
  chunks.push(new Uint8Array([59]));
  return new Blob(chunks, { type: "image/gif" });
}
