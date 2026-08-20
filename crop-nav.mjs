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
function encodePNG(w, h, rgba) {
  const stride = w * 4;
  const raw = Buffer.alloc((stride + 1) * h);
  let o = 0;
  for (let y = 0; y < h; y++) { raw[o++] = 0; rgba.copy(raw, o, y * stride, (y + 1) * stride); o += stride; }
  const crcTable = [];
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcTable[n] = c >>> 0; }
  const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => {
    const t = Buffer.from(type, 'ascii');
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, data])));
    return Buffer.concat([len, t, data, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  const idat = zlib.deflateSync(raw);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}
const { width, height, bpp, data } = decodePNG('public/Nav.png');
function crop(x1, y1, x2, y2) {
  const w = x2 - x1 + 1, h = y2 - y1 + 1;
  const rgba = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = (y1 + y) * width * bpp + (x1 + x) * bpp;
    const oo = (y * w + x) * 4;
    if (bpp === 4) { rgba[oo] = data[o]; rgba[oo + 1] = data[o + 1]; rgba[oo + 2] = data[o + 2]; rgba[oo + 3] = data[o + 3]; }
    else { rgba[oo] = data[o]; rgba[oo + 1] = data[o + 1]; rgba[oo + 2] = data[o + 2]; rgba[oo + 3] = 255; }
  }
  return encodePNG(w, h, rgba);
}
fs.writeFileSync('public/crop-regionA.png', crop(1120, 25, 1215, 62));
fs.writeFileSync('public/crop-badge.png', crop(1235, 20, 1305, 60));
fs.writeFileSync('public/crop-icons.png', crop(1290, 20, 1410, 60));
fs.writeFileSync('public/crop-logo.png', crop(85, 0, 290, 80));
console.log('crops written');
