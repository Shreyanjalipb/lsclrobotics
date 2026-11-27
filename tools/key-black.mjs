import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

const isSubjectSeed = (r, g, b) => {
  const y = luma(r, g, b);
  if (y > 38) return true;
  if (r > 86 && r > g + 12) return true;
  if (b > 78 && b > r + 6) return true;
  return false;
};

const flood = (data, w, h, threshold) => {
  const keep = new Uint8Array(w * h);
  for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
    if (isSubjectSeed(data[i], data[i + 1], data[i + 2])) keep[p] = 1;
  }

  const dilateKeep = (passes, minLuma) => {
    for (let pass = 0; pass < passes; pass += 1) {
      const next = keep.slice();
      for (let y = 1; y < h - 1; y += 1) {
        for (let x = 1; x < w - 1; x += 1) {
          const p = y * w + x;
          if (keep[p]) continue;
          const i = p * 4;
          if (luma(data[i], data[i + 1], data[i + 2]) < minLuma) continue;
          let near = false;
          for (let oy = -1; oy <= 1 && !near; oy += 1) {
            for (let ox = -1; ox <= 1; ox += 1) {
              if (keep[(y + oy) * w + (x + ox)]) {
                near = true;
                break;
              }
            }
          }
          if (near) next[p] = 1;
        }
      }
      keep.set(next);
    }
  };
  dilateKeep(28, 16);
  dilateKeep(5, 0);

  const visited = new Uint8Array(w * h);
  const qx = new Int32Array(w * h);
  const qy = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const tryPush = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const p = y * w + x;
    if (visited[p] || keep[p]) return;
    const i = p * 4;
    if (luma(data[i], data[i + 1], data[i + 2]) > threshold) return;
    visited[p] = 1;
    qx[tail] = x;
    qy[tail] = y;
    tail += 1;
  };

  for (let x = 0; x < w; x += 1) {
    tryPush(x, 0);
    tryPush(x, h - 1);
  }
  for (let y = 0; y < h; y += 1) {
    tryPush(0, y);
    tryPush(w - 1, y);
  }

  while (head < tail) {
    const x = qx[head];
    const y = qy[head];
    head += 1;
    data[(y * w + x) * 4 + 3] = 0;
    tryPush(x + 1, y);
    tryPush(x - 1, y);
    tryPush(x, y + 1);
    tryPush(x, y - 1);
  }

  for (let y = 1; y < h - 1; y += 1) {
    for (let x = 1; x < w - 1; x += 1) {
      const i = (y * w + x) * 4;
      if (data[i + 3] === 0 || keep[y * w + x]) continue;
      let near = false;
      for (let oy = -1; oy <= 1 && !near; oy += 1) {
        for (let ox = -1; ox <= 1; ox += 1) {
          if (ox === 0 && oy === 0) continue;
          if (data[((y + oy) * w + (x + ox)) * 4 + 3] === 0) {
            near = true;
            break;
          }
        }
      }
      if (!near) continue;
      const yv = luma(data[i], data[i + 1], data[i + 2]);
      if (yv < 28) data[i + 3] = Math.min(255, Math.round(yv * 10));
    }
  }
};

const keyFile = async (src, dest, threshold) => {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const pixels = new Uint8Array(data);
  flood(pixels, info.width, info.height, threshold);
  await sharp(Buffer.from(pixels), {
    raw: { width: info.width, height: info.height, channels: 4 }
  }).png().toFile(dest);
  console.log(`Wrote ${dest} (${info.width}x${info.height})`);
};

await keyFile(path.join(root, "assets/images/banner-hero.jpg"), path.join(root, "assets/images/banner-hero.png"), 20);
await keyFile(path.join(root, "assets/images/solution-arm.png"), path.join(root, "assets/images/solution-arm-cut.png"), 18);
