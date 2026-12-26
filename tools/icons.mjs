// Project-specific geometric icon for tw-house-closing:
// Warm cedar green (#345747) field with crisp paper (#f5f3ec) roof gable + ledger lines.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, ax, ay, bx, by) {
  const abx = bx - ax;
  const aby = by - ay;
  const lenSq = abx * abx + aby * aby;
  if (lenSq === 0) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * abx + (py - ay) * aby) / lenSq));
  return Math.hypot(px - (ax + t * abx), py - (ay + t * aby));
}

function mixRgb(bg, fg, alpha) {
  const inv = 1 - alpha;
  return [
    Math.round(bg[0] * inv + fg[0] * alpha),
    Math.round(bg[1] * inv + fg[1] * alpha),
    Math.round(bg[2] * inv + fg[2] * alpha)
  ];
}

const BG = [0x34, 0x57, 0x47];
const FG = [0xf5, 0xf3, 0xec];
const SOFT = [0xc9, 0xd6, 0xce];

mkdirSync('icons', { recursive: true });

for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.044;
  const halfStroke = stroke * 0.5;
  const roofPeak = [n * 0.5, n * 0.22];
  const roofLeft = [n * 0.21, n * 0.45];
  const roofRight = [n * 0.79, n * 0.45];
  const baseLeft = n * 0.28;
  const baseRight = n * 0.72;
  const wallTop = n * 0.42;
  const wallBottom = n * 0.76;

  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    data[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      const px = x + 0.5;
      const py = y + 0.5;

      // Primary architectural house frame (roof + side walls + base)
      const dPrimary = Math.min(
        distToSegment(px, py, roofLeft[0], roofLeft[1], roofPeak[0], roofPeak[1]),
        distToSegment(px, py, roofPeak[0], roofPeak[1], roofRight[0], roofRight[1]),
        distToSegment(px, py, baseLeft, wallTop, baseLeft, wallBottom),
        distToSegment(px, py, baseRight, wallTop, baseRight, wallBottom),
        distToSegment(px, py, baseLeft, wallBottom, baseRight, wallBottom)
      );

      // Two clean ledger lines inside the house body
      const dLedger = Math.min(
        distToSegment(px, py, n * 0.37, n * 0.54, n * 0.63, n * 0.54),
        distToSegment(px, py, n * 0.37, n * 0.64, n * 0.56, n * 0.64)
      );

      const aPrimary = Math.max(0, Math.min(1, halfStroke + 0.75 - dPrimary));
      const aLedger = Math.max(0, Math.min(1, halfStroke * 0.85 + 0.75 - dLedger));

      let rgb = BG;
      if (aLedger > 0) rgb = mixRgb(rgb, SOFT, aLedger);
      if (aPrimary > 0) rgb = mixRgb(rgb, FG, aPrimary);

      const idx = rowOffset + 1 + x * 3;
      data[idx] = rgb[0];
      data[idx + 1] = rgb[1];
      data[idx + 2] = rgb[2];
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
