import fs from 'fs';
import zlib from 'zlib';
function decodePNG(file) {
  const buf = fs.readFileSync(file);
  let pos = 8, width = 0, height = 0, bpp = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); bpp = data[8] === 8 && data[9] === 6 ? 4 : 3; }
    else if (type === 'IDAT') idat.push(data);
    pos += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(height * stride);
  let src = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[src++];
    const rs = y * stride;
    for (let x = 0; x < stride; x++) {
      const cur = raw[src++];
      const a = x >= bpp ? out[rs + x - bpp] : 0;
      const b = y > 0 ? out[rs - stride + x] : 0;
      const c = y > 0 && x >= bpp ? out[rs - stride + x - bpp] : 0;
      let v;
      switch (filter) {
        case 0: v = cur; break;
        case 1: v = cur + a; break;
        case 2: v = cur + b; break;
        case 3: v = cur + Math.floor((a + b) / 2); break;
        default: { const p = a + b - c; const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v = cur + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c); }
      }
      out[rs + x] = v & 0xff;
    }
  }
  return { width, height, bpp, data: out };
}
const { width, height, bpp, data } = decodePNG(process.argv[2] || 'public/Nav.png');
const px = (x, y) => { const o = y * width * bpp + x * bpp; return [data[o], data[o + 1], data[o + 2]]; };
const isRed = (c) => c[0] > 170 && c[1] < 130 && c[2] < 130;
const isDark = (c) => c[0] < 140 && c[1] < 140 && c[2] < 140;
const isPink = (c) => c[0] > 230 && c[0] > c[1] + 10 && c[1] > 200;
// horizontal scan y=41 for all x, classify
let cur = null;
const runs = [];
const push = (end) => { if (cur) { runs.push({ ...cur, x2: end }); cur = null; } };
for (let x = 0; x < width; x++) {
  const c = px(x, 41);
  const cls = isRed(c) ? 'RED' : isDark(c) ? 'DARK' : isPink(c) ? 'PINK' : null;
  if (cls && cls !== 'PINK') {
    if (!cur || cur.cls !== cls) { push(x - 1); cur = { cls, x1: x }; }
  } else push(x - 1);
}
push(width - 1);
console.log('== y=41 horizontal runs (RED/DARK) ==');
for (const r of runs) console.log(`  ${r.cls} x:[${r.x1},${r.x2}] w=${r.x2 - r.x1 + 1}`);
// vertical scan x=720 for all y
cur = null; const vruns = [];
const pushv = (end) => { if (cur) { vruns.push({ ...cur, y2: end }); cur = null; } };
for (let y = 0; y < height; y++) {
  const c = px(720, y);
  const cls = isRed(c) ? 'RED' : isDark(c) ? 'DARK' : isPink(c) ? 'PINK' : null;
  if (cls && cls !== 'PINK') { if (!cur || cur.cls !== cls) { pushv(y - 1); cur = { cls, y1: y }; } }
  else pushv(y - 1);
}
pushv(height - 1);
console.log('\n== x=720 vertical runs ==');
for (const r of vruns) console.log(`  ${r.cls} y:[${r.y1},${r.y2}]`);
// background color sample
console.log('\n== bg samples ==');
for (const [x, y] of [[0,0],[100,0],[1300,10],[720,20],[1439,0]]) console.log(`  (${x},${y}) -> rgb(${px(x,y)})`);
