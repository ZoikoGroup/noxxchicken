import fs from 'fs';
import zlib from 'zlib';

// --- Minimal PNG decoder (supports 8-bit RGB/RGBA, all filter types) ---
function decodePNG(file) {
  const buf = fs.readFileSync(file);
  let pos = 8;
  let width = 0, height = 0, bitDepth = 0, colorType = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === 'IDAT') {
      idat.push(data);
    }
    pos += 12 + len;
  }
  const bpp = colorType === 6 ? 4 : colorType === 2 ? 3 : 1;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(height * stride);
  let src = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[src++];
    const rowStart = y * stride;
    for (let x = 0; x < stride; x++) {
      const cur = raw[src++];
      const a = x >= bpp ? out[rowStart + x - bpp] : 0;
      const b = y > 0 ? out[rowStart - stride + x] : 0;
      const c = y > 0 && x >= bpp ? out[rowStart - stride + x - bpp] : 0;
      let v;
      switch (filter) {
        case 0: v = cur; break;
        case 1: v = cur + a; break;
        case 2: v = cur + b; break;
        case 3: v = cur + Math.floor((a + b) / 2); break;
        case 4: {
          const p = a + b - c;
          const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
          v = cur + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c);
          break;
        }
        default: throw new Error('bad filter ' + filter);
      }
      out[rowStart + x] = v & 0xff;
    }
  }
  return { width, height, bpp, data: out };
}

const { width, height, bpp, data } = decodePNG('public/Nav.png');
const px = (x, y) => {
  const o = y * width * bpp + x * bpp;
  return [data[o], data[o + 1], data[o + 2]];
};
const fmt = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;
const isWhite = (c) => c[0] > 245 && c[1] > 245 && c[2] > 245;

console.log(`Image: ${width}x${height} bpp=${bpp}`);
console.log('\n== Point samples (x,y): color ==');
const points = [
  [720, 40], [1150, 41], [1165, 41], [1175, 41], [1000, 41], [200, 41],
  [720, 80], [200, 80], [1350, 80], [720, 79], [1270, 41], [1310, 41], [1350, 41], [1230, 41], [1220, 41], [1120, 41]
];
for (const [x, y] of points) console.log(`  (${x},${y}) -> ${fmt(px(x, y))}`);

console.log('\n== Horizontal scan y=41, x=1120..1400 (non-white runs) ==');
let runStart = null, lastColor = null;
for (let x = 1120; x <= 1400; x++) {
  const c = px(x, 41);
  if (!isWhite(c)) {
    const key = c.join(',');
    if (lastColor !== key) {
      if (runStart !== null) console.log(`  [${runStart}-${x - 1}] ${fmt(lastColor)}`);
      runStart = x; lastColor = c;
    }
  } else if (runStart !== null) {
    console.log(`  [${runStart}-${x - 1}] ${fmt(lastColor)}`);
    runStart = null; lastColor = null;
  }
}
if (runStart !== null) console.log(`  [${runStart}-1400] ${fmt(lastColor)}`);

console.log('\n== Bottom row y=80 non-white x-ranges ==');
runStart = null; lastColor = null;
for (let x = 0; x < width; x++) {
  const c = px(x, 80);
  if (!isWhite(c)) {
    const key = c.join(',');
    if (lastColor !== key) {
      if (runStart !== null) console.log(`  [${runStart}-${x - 1}] ${fmt(lastColor)}`);
      runStart = x; lastColor = c;
    }
  } else if (runStart !== null) {
    console.log(`  [${runStart}-${x - 1}] ${fmt(lastColor)}`);
    runStart = null; lastColor = null;
  }
}
if (runStart !== null) console.log(`  [${runStart}-${width - 1}] ${fmt(lastColor)}`);

console.log('\n== Logo bounding box (non-white, x 0..420, y 0..81) ==');
let minX = 1e9, maxX = -1, minY = 1e9, maxY = -1;
for (let y = 0; y < height; y++) for (let x = 0; x < 420; x++) {
  if (!isWhite(px(x, y))) {
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
}
console.log(`  x:[${minX},${maxX}] y:[${minY},${maxY}] size=${maxX - minX + 1}x${maxY - minY + 1}`);

console.log('\n== Icon clusters (non-white, x 1100..1440, y 0..81) ==');
const clusters = [];
let cur = null;
for (let x = 1100; x < 1440; x++) {
  let any = false;
  for (let y = 0; y < height; y++) if (!isWhite(px(x, y))) { any = true; break; }
  if (any) {
    if (!cur) { cur = { x1: x, x2: x, ys: [] }; }
    cur.x2 = x;
  } else if (cur) {
    // collect y bounds
    let y1 = 1e9, y2 = -1;
    for (let y = 0; y < height; y++) if (!isWhite(px(cur.x1 + Math.floor((cur.x2 - cur.x1) / 2), y))) { if (y < y1) y1 = y; if (y > y2) y2 = y; }
    cur.y1 = y1; cur.y2 = y2;
    clusters.push(cur); cur = null;
  }
}
if (cur) {
  let y1 = 1e9, y2 = -1;
  for (let y = 0; y < height; y++) if (!isWhite(px(cur.x1 + Math.floor((cur.x2 - cur.x1) / 2), y))) { if (y < y1) y1 = y; if (y > y2) y2 = y; }
  cur.y1 = y1; cur.y2 = y2;
  clusters.push(cur);
}
for (const c of clusters) {
  console.log(`  x:[${c.x1},${c.x2}] y:[${c.y1},${c.y2}] w=${c.x2 - c.x1 + 1}`);
}

console.log('\n== Link text color sample (darkest pixels in x 350..1050, y 30..52) ==');
let darkest = null;
for (let y = 30; y <= 52; y++) for (let x = 350; x <= 1050; x++) {
  const c = px(x, y);
  if (!isWhite(c) && c[0] + c[1] + c[2] < 400) {
    if (!darkest || c[0] + c[1] + c[2] < darkest[0] + darkest[1] + darkest[2]) darkest = c;
  }
}
console.log(`  darkest text pixel: ${fmt(darkest)}`);

console.log('\n== Nav link x-positions (non-white runs in y 30..52, x 260..1050) ==');
let runs = [];
runStart = null; lastColor = null;
for (let x = 260; x <= 1080; x++) {
  let any = false;
  for (let y = 30; y <= 52; y++) if (!isWhite(px(x, y))) { any = true; break; }
  if (any && runStart === null) runStart = x;
  if (!any && runStart !== null) { runs.push([runStart, x - 1]); runStart = null; }
}
if (runStart !== null) runs.push([runStart, 1080]);
for (const [a, b] of runs) console.log(`  link cluster x:[${a},${b}] center=${Math.round((a + b) / 2)}`);
console.log(`  gaps between cluster centers: ${runs.map((r, i) => i > 0 ? Math.round((r[0] + r[1]) / 2) - Math.round((runs[i - 1][0] + runs[i - 1][1]) / 2) : '').filter(Boolean).join(', ')} px`);
