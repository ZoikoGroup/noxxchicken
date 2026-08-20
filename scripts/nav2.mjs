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
const { width, height, bpp, data } = decodePNG('public/Nav.png');
const px = (x, y) => { const o = y * width * bpp + x * bpp; return [data[o], data[o + 1], data[o + 2]]; };
const lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
const isWhite = (c) => c[0] > 245 && c[1] > 245 && c[2] > 245;
function map(x1, x2, y1, y2, label) {
  console.log('\n== ' + label + ' ==');
  for (let y = y1; y <= y2; y++) {
    let row = '';
    for (let x = x1; x <= x2; x++) {
      const c = px(x, y);
      if (isWhite(c)) row += '.';
      else {
        const l = lum(c);
        if (c[0] > 200 && c[1] < 150 && c[2] < 150) row += 'R';
        else if (c[0] > 240 && c[1] > 220 && c[2] > 220) row += 'p';
        else if (l < 140) row += '#';
        else if (l < 220) row += 'o';
        else row += '-';
      }
    }
    console.log(row);
  }
}
map(1120, 1210, 25, 62, 'Region A x1120-1210');
map(1240, 1300, 25, 62, 'Region B x1240-1300');
map(1290, 1410, 25, 62, 'Region C x1290-1410');
map(90, 280, 5, 78, 'Logo x90-280');
