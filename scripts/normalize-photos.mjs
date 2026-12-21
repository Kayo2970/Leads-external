import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

sharp.cache(false);

const COMMITTEE_DIR = path.resolve(process.cwd(), "public", "images", "committee");
const TARGET_RATIO = 569 / 730;
const TOP_GAP_RATIO = 0.08;
const TRIM_THRESHOLD = 20;
const MIN_RETAINED_RATIO = 0.15;
const MIN_SUBJECT_PX = 40;
const MIN_WIDTH_FILL_RATIO = 0.72;
const WEBP_QUALITY = 82;

async function hasWhiteTopBorder(inputBuf) {
  const { data, info } = await sharp(inputBuf)
    .rotate()
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, channels } = info;
  let whiteCount = 0;
  const sampleStep = Math.max(1, Math.floor(width / 40));
  let samples = 0;
  for (let x = 0; x < width; x += sampleStep) {
    const idx = x * channels;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const a = data[idx + 3];
    if (a < 16 || (r >= 235 && g >= 235 && b >= 235)) {
      whiteCount++;
    }
    samples++;
  }
  return samples > 0 && whiteCount / samples >= 0.6;
}

async function normalizePhoto(filePath) {
  const fileName = path.basename(filePath);
  const inputBuf = fs.readFileSync(filePath);
  const orig = await sharp(inputBuf).rotate().metadata();
  const origW = orig.width || 0;
  const origH = orig.height || 0;

  if (!origW || !origH) {
    console.warn(`SKIP ${fileName}: unreadable dimensions`);
    return { status: "skipped", reason: "unreadable dimensions" };
  }

  // 1. Trim empty white/near-white border around the person
  const trimmed = await sharp(inputBuf)
    .rotate()
    .trim({ background: "#ffffff", threshold: TRIM_THRESHOLD })
    .toBuffer({ resolveWithObject: true });

  const tw = trimmed.info.width;
  const th = trimmed.info.height;

  // Guard: skip if trim would remove almost everything
  if (
    tw < origW * MIN_RETAINED_RATIO ||
    th < origH * MIN_RETAINED_RATIO ||
    tw < MIN_SUBJECT_PX ||
    th < MIN_SUBJECT_PX
  ) {
    console.warn(
      `SKIP ${fileName}: trim would remove almost everything (${origW}x${origH} -> ${tw}x${th})`
    );
    return { status: "skipped", reason: "over-trimmed" };
  }

  const trimmedTopPx = Math.abs(trimmed.info.trimOffsetTop || 0);
  const trimmedLeftPx = Math.abs(trimmed.info.trimOffsetLeft || 0);

  // Leave photos that are already at the 0.78 target aspect ratio unless they have excessive (>25%) empty top space
  if (Math.abs(origW / origH - TARGET_RATIO) <= 0.008 && trimmedTopPx <= origH * 0.25) {
    return { status: "unchanged", width: origW, height: origH };
  }

  const whiteTop = trimmedTopPx > 0 || (await hasWhiteTopBorder(inputBuf));

  const topGap = whiteTop ? Math.round((th * TOP_GAP_RATIO) / (1 - TOP_GAP_RATIO)) : 0;
  let pipeline = sharp(trimmed.data);

  if (topGap > 0) {
    const extendedBuf = await pipeline
      .extend({
        top: topGap,
        bottom: 0,
        left: 0,
        right: 0,
        background: "#ffffff",
      })
      .toBuffer();
    pipeline = sharp(extendedBuf);
  }

  const ch = th + topGap;
  const curRatio = tw / ch;

  let finalW = tw;
  let finalH = ch;

  if (curRatio > TARGET_RATIO) {
    // Wider than 0.78: crop equally on left & right to centre the person
    const targetW = Math.max(1, Math.round(ch * TARGET_RATIO));
    const left = Math.max(0, Math.floor((tw - targetW) / 2));
    const croppedBuf = await pipeline
      .extract({ left, top: 0, width: Math.min(targetW, tw), height: ch })
      .toBuffer();
    pipeline = sharp(croppedBuf);
    finalW = Math.min(targetW, tw);
    finalH = ch;
  } else if (curRatio < TARGET_RATIO) {
    const paddedW = Math.round(ch * TARGET_RATIO);
    if (tw >= paddedW * MIN_WIDTH_FILL_RATIO) {
      // Slightly narrower than 0.78: pad left & right equally with white
      const padTotal = paddedW - tw;
      const padLeft = Math.floor(padTotal / 2);
      const padRight = padTotal - padLeft;
      const paddedBuf = await pipeline
        .extend({
          top: 0,
          bottom: 0,
          left: padLeft,
          right: padRight,
          background: "#ffffff",
        })
        .toBuffer();
      pipeline = sharp(paddedBuf);
      finalW = paddedW;
      finalH = ch;
    } else {
      // Much taller/narrower than 0.78 (e.g. full-length portrait):
      // give slight side padding if white background, then crop from the bottom (keep top/head)
      const sideMarginRatio = whiteTop ? 0.82 : 1.0;
      const targetW = Math.max(tw, Math.round(tw / sideMarginRatio));
      const targetH = Math.round(targetW / TARGET_RATIO);
      const newTopGap = whiteTop ? Math.round(targetH * TOP_GAP_RATIO) : 0;
      const keepContentH = Math.min(th, Math.max(1, targetH - newTopGap));

      const cropContentBuf = await sharp(trimmed.data)
        .extract({ left: 0, top: 0, width: tw, height: keepContentH })
        .toBuffer();

      const padTotal = Math.max(0, targetW - tw);
      const padLeft = Math.floor(padTotal / 2);
      const padRight = padTotal - padLeft;
      const padBottom = Math.max(0, targetH - newTopGap - keepContentH);

      pipeline = sharp(cropContentBuf).extend({
        top: newTopGap,
        bottom: padBottom,
        left: padLeft,
        right: padRight,
        background: "#ffffff",
      });
      finalW = targetW;
      finalH = targetH;
    }
  }

  // Skip re-encoding if already at the target ratio and dimensions/margins match
  const isSameDims = Math.abs(finalW - origW) <= 2 && Math.abs(finalH - origH) <= 2;
  const isSameTopMargin = !whiteTop || Math.abs(trimmedTopPx - topGap) <= 4;
  const isCentered =
    trimmedLeftPx === 0 || Math.abs(trimmedLeftPx - (finalW - tw) / 2) <= 4;

  if (
    Math.abs(origW / origH - TARGET_RATIO) <= 0.005 &&
    isSameDims &&
    isSameTopMargin &&
    isCentered
  ) {
    return { status: "unchanged", width: origW, height: origH };
  }

  const outBuffer = await pipeline.webp({ quality: WEBP_QUALITY }).toBuffer();
  fs.writeFileSync(filePath, outBuffer);

  return { status: "updated", width: finalW, height: finalH, origW, origH };
}

async function main() {
  if (!fs.existsSync(COMMITTEE_DIR)) {
    console.error(`Directory not found: ${COMMITTEE_DIR}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(COMMITTEE_DIR)
    .filter((f) => f.toLowerCase().endsWith(".webp"))
    .sort();

  const skipped = [];
  let updated = 0;
  let unchanged = 0;

  for (const f of files) {
    const res = await normalizePhoto(path.join(COMMITTEE_DIR, f));
    if (res.status === "skipped") {
      skipped.push(`${f} (${res.reason})`);
    } else if (res.status === "updated") {
      updated++;
      console.log(
        `OK ${f}: ${res.origW}x${res.origH} -> ${res.width}x${res.height} (ratio ${(
          res.width / res.height
        ).toFixed(3)})`
      );
    } else {
      unchanged++;
    }
  }

  console.log(
    `\nNormalized ${files.length} .webp files: ${updated} updated, ${unchanged} unchanged, ${skipped.length} skipped.`
  );
  if (skipped.length > 0) {
    console.warn("Skipped files:", skipped.join(", "));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
