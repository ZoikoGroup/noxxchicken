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
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); bpp = data[8] === 8 && (data[9] === 6 || data[9] === 2) ? (data[9] === 6 ? 4 : 3) : 1; }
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
for (const f of ['public/search.png', 'public/cart.png', 'public/person.png', 'public/noxx.png']) {
  const { width, height, bpp, data } = decodePNG(f);
  console.log('\n===== ' + f + ' (' + width + 'x' + height + ') =====');
  // downsample to max 80 wide for display
  const scale = Math.max(1, Math.ceil(width / 80));
  for (let y = 0; y < height; y += scale) {
    let row = '';
    for (let x = 0; x < width; x += scale) {
      // sample a few pixels for alpha
      let alpha = 0;
      for (let dy = 0; dy < scale && y + dy < height; dy++) for (let dx = 0; dx < scale && x + dx < width; dx++) {
        const o = (y + dy) * width * bpp + (x + dx) * bpp;
        const a = bpp === 4 ? data[o + 3] : 255;
        if (a > 30) alpha++;
      }
      const total = scale * scale;
      if (alpha > total * 0.25) row += '#';
      else if (alpha > 0) row += 'o';
      else row += '.';
    }
    console.log(row);
  }
}
