// News-image entry for make.fun: "Sum up 29 November's world news in one image".
//
// The picture is the entry.png shipped beside this file; this program copies
// it to the grader's output directory. Node 22, standard library only, no
// network, no dependencies.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The competition's gate takes a whole PNG or JPEG of at most 1 MiB and at
// most 1024 by 1024 pixels. This program checks those limits itself and
// warns on stderr when the shipped picture is past them, but it copies the
// file either way; the gate itself is what refuses an invalid picture.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = join(HERE, "entry.png");
const TARGET = join(OUT_DIR, "entry.png");

// Gate limits for this competition (see the kit's RULES.txt).
const MAX_BYTES = 1_048_576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const picture = readFileSync(SOURCE);
for (const problem of gateProblems(picture)) {
  console.error(`gate: ${problem}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(TARGET, picture);
console.log(`wrote ${TARGET} (${picture.length.toLocaleString("en-US")} bytes)`);

// Every gate limit the picture is past, one line each, or [] when it is
// within them. Reads at most the first bytes it needs: the PNG signature
// and IHDR, or the JPEG markers up to the first frame header.
function gateProblems(buf: Buffer): string[] {
  const problems: string[] = [];
  if (buf.length > MAX_BYTES) {
    problems.push(
      `entry.png is ${buf.length.toLocaleString("en-US")} bytes (max ${MAX_BYTES.toLocaleString("en-US")})`,
    );
  }
  const size = readPictureSize(buf);
  if (size === null) {
    problems.push("entry.png is neither a PNG nor a JPEG whose size can be read");
  } else if (size.width > MAX_WIDTH || size.height > MAX_HEIGHT) {
    problems.push(
      `entry.png is ${size.width}x${size.height} pixels (max ${MAX_WIDTH}x${MAX_HEIGHT})`,
    );
  }
  return problems;
}

// Width and height from the first bytes of a PNG or JPEG, or null when the
// bytes are neither. PNG: signature + IHDR chunk. JPEG: walk the segments
// until a start-of-frame marker (SOF0-SOF15, skipping DHT, JPG and DAC).
function readPictureSize(buf: Buffer): { width: number; height: number } | null {
  const u16 = (at: number): number => (buf[at]! << 8) | buf[at + 1]!;
  const u32 = (at: number): number =>
    ((buf[at]! << 24) | (buf[at + 1]! << 16) | (buf[at + 2]! << 8) | buf[at + 3]!) >>> 0;
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (
    buf.length >= 24 &&
    pngSig.every((v, i) => buf[i] === v) &&
    buf.toString("ascii", 12, 16) === "IHDR"
  ) {
    return { width: u32(16), height: u32(20) };
  }
  if (buf.length < 3 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= buf.length && buf[at] === 0xff) {
    const marker = buf[at + 1]!;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) {
      return null;
    } else {
      at += 2 + u16(at + 2);
    }
  }
  return null;
}
