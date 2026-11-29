#!/usr/bin/env node
/**
 * Reproducible photo grade — Workout Warehouse "Drawing Set" (design-direction.md §3, brief §14).
 *
 * Reads:  src/assets/originals/drive/*  (owner's Google Drive originals, copied into the repo)
 *         repo-root originals (Pilates*, Zumba*, Fitchef*, Merch*, Carwash*, Com*, Recovery*, Gym1–7, Coffeestock*, flyers, logos)
 * Writes: src/assets/photos/<semantic-name>.jpg     graded masters (never upscaled)
 *         src/assets/flyers/<name>.<ext>            ungraded artefacts (flyers, price graphic)
 *         src/assets/brand/<name>.<ext>             ungraded brand files
 *
 * Grade (one look for everything):
 *   - EXIF orientation normalised, long edge capped at 2560px (phone shots) — never enlarged
 *   - lifted charcoal shadows (black point raised, no crushed blacks)
 *   - warm highlights, neutral-cool shadows (colour balance)
 *   - greens and yellows tamed (selective hue/saturation), overall saturation restrained
 *   - natural skin: reds/oranges untouched apart from the global saturation trim
 *
 * Usage: npm run grade                (everything; requires ffmpeg on PATH, sharp comes with Astro)
 *        npm run grade -- <name> …     (only the named photo masters)
 *        npm run grade -- --assets     (only flyers + brand files)
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DRIVE = join(ROOT, 'src/assets/originals/drive');
const OUT = join(ROOT, 'src/assets/photos');
const FLY = join(ROOT, 'src/assets/flyers');
const BRAND = join(ROOT, 'src/assets/brand');
const TMP = join(ROOT, 'node_modules/.cache/grade');
const MAX_EDGE = 2560;

/** The grade, as one ffmpeg filter chain. Keep in sync with docs/system.md §Images. */
export const GRADE = [
  // tame greens/yellows first (plants, turf, lime flyers, fluorescent spill)
  'huesaturation=saturation=-0.32:colors=g:strength=1',
  'huesaturation=saturation=-0.22:colors=y:strength=1',
  // warm highlights, slightly cool-neutral shadows (charcoal, not blue)
  'colorbalance=rs=-0.015:bs=0.02:rh=0.035:gh=0.01:bh=-0.035',
  // lift the blacks, gentle shoulder; no crush
  "curves=all='0/0.045 0.25/0.235 0.5/0.5 0.8/0.81 1/0.975'",
  // restrained overall saturation
  'eq=saturation=0.9:contrast=1.02',
].join(',');

/**
 * Per-image overrides, applied BEFORE the shared grade (opts.pre). Keep skin natural: these only
 * touch highlights, greens and yellows.
 *  STUDIO  white fluorescent ceilings blow out → pull the top of the curve, warm and darken slightly
 *  TURF    saturated artificial-turf green → pull green saturation hard and shift it toward moss
 *  NEON    neon shirts / jackets (lime, yellow) → pull yellow-green saturation
 */
const STUDIO = [
  "curves=all='0/0 0.55/0.5 0.8/0.7 1/0.84'",
  'colorbalance=rh=0.05:gh=0.015:bh=-0.05:rm=0.015:bm=-0.015',
  'eq=brightness=-0.025',
].join(',');
const TURF = [
  'huesaturation=hue=-10:saturation=-0.55:colors=g:strength=1',
  'huesaturation=saturation=-0.3:colors=c:strength=1',
  "curves=all='0/0 0.8/0.74 1/0.9'",
].join(',');
const NEON = [
  'huesaturation=saturation=-0.5:colors=y:strength=1',
  'huesaturation=saturation=-0.45:colors=g:strength=1',
].join(',');

/** [source, output-name, opts] — sources relative to DRIVE (d:) or repo root (r:). opts.pre = override chain. */
const PHOTOS = [
  // Recovery
  ['d:FB_9822996.jpg', 'recovery-sauna-empty'],
  ['d:FB_9828889.jpg', 'recovery-plunge-empty'],
  ['r:Recovery zone1.jpeg', 'recovery-sauna-members'],
  ['r:Recovery Zone3.jpeg', 'recovery-plunge-member'],
  ['r:Recovery Zone2.jpeg', 'recovery-sauna-corner'],
  // Details
  ['d:FB_9941203.jpg', 'detail-medicine-ball-15kg'],
  ['d:FB_9943098.jpg', 'detail-wall-balls'],
  ['d:FB_9944812.jpg', 'detail-hex-dumbbells'],
  ['d:FB_9937252.jpg', 'floor-plate-racks'],
  // Gym floor
  ['d:FB_9655379.jpg', 'floor-deadlift-setup'],
  ['d:FB_9897901.jpg', 'floor-deadlift-lockout'],
  ['d:FB_9902388.jpg', 'floor-row-mural'],
  ['d:FB_9896232.jpg', 'floor-lat-pulldown'],
  ['d:FB_9904510.jpg', 'floor-cable-row'],
  ['d:FB_9658816.jpg', 'floor-hip-machine-lounge'],
  ['d:FB_9939308.jpg', 'floor-leg-extension'],
  ['d:FB_9660905.jpg', 'floor-pushup-line'],
  ['d:20251210_081215.jpg', 'floor-coaches-mural'],
  // Outdoor
  ['d:FB_9935437.jpg', 'outdoor-weighted-plank', { pre: TURF }],
  ['d:bootcamp_20260918_082927.jpg', 'outdoor-bootcamp-wide', { pre: `${TURF},${NEON}` }],
  ['d:bootcamp_20260918_082958.jpg', 'outdoor-bootcamp-coach', { pre: `${TURF},${NEON}` }],
  ['d:bootcamp_20260918_083012.jpg', 'outdoor-bootcamp-deadlift', { pre: TURF }],
  ['d:bootcamp_20260918_075926.jpg', 'outdoor-bootcamp-group', { pre: `${TURF},${NEON}` }],
  // Studios
  ['r:Pilates1.jpeg', 'studio-pilates-overhead', { pre: STUDIO }],
  ['r:Pilates2.jpeg', 'studio-pilates-bridge', { pre: STUDIO }],
  ['r:Pilates3.jpeg', 'studio-pilates-lunge', { pre: STUDIO }],
  ['r:Zumba step1.jpeg', 'studio-step-arms', { pre: `${STUDIO},${NEON}` }],
  ['r:Zumba step2.jpeg', 'studio-step-wide', { pre: `${STUDIO},${NEON}` }],
  ['r:Zumba step 3.jpeg', 'studio-step-punch', { pre: `${STUDIO},${NEON}` }],
  // Café, fuel, merch
  ['d:FB_9952139.jpg', 'cafe-latte'],
  ['d:FB_9953860.jpg', 'cafe-smoothie-refuel'],
  ['r:Fitchef1.jpeg', 'fuel-fitchef-display'],
  ['r:Fitchef2.jpeg', 'fuel-fitchef-curry'],
  ['r:Fitchef3.jpeg', 'fuel-fitchef-bulk'],
  ['r:Fitchef4.jpeg', 'fuel-fitchef-launch'],
  ['r:Merch1.jpeg', 'merch-caps-tee'],
  ['r:Merch2.jpeg', 'merch-lounge-display'],
  ['r:Merch3.jpeg', 'merch-rail'],
  // Car wash (Carwash2: number plate of the SUV blurred)
  ['r:Carwash1.jpeg', 'carwash-board'],
  ['r:Carwash2.jpeg', 'carwash-foam-hatch', { blur: { x: 858, y: 248, w: 120, h: 58 } }],
  ['r:Carwash3.jpeg', 'carwash-bakkie'],
  ['r:Carwash4.jpeg', 'carwash-team'],
  // Community
  ['d:FB_9956939.jpg', 'community-group-floor', { pre: NEON }],
  ['d:20251210_080838.jpg', 'community-voucher-mural'],
  ['r:Com1.jpeg', 'community-event-group', { pre: `${TURF},${NEON}` }],
  ['r:Com2.jpeg', 'community-event-pair', { pre: `${TURF},${NEON}` }],
  ['r:Com3.jpeg', 'community-event-flag', { pre: `${TURF},${NEON}` }],
  ['r:Com4.jpeg', 'community-event-trio', { pre: `${TURF},${NEON}` }],
  ['r:Com5.jpeg', 'community-event-water-station', { pre: `${TURF},${NEON}` }],
  // STOCK — graded for consistency, never to depict the facility (stock: true in photos.ts)
  ['r:Gym1.jpg', 'stock-gym-1', { maxEdge: 2400 }],
  ['r:Gym2.jpg', 'stock-gym-2', { maxEdge: 2400 }],
  ['r:Gym3.jpg', 'stock-gym-3', { maxEdge: 2400 }],
  ['r:Gym4.jpg', 'stock-gym-4', { maxEdge: 2400 }],
  ['r:Gym5.jpg', 'stock-gym-5', { maxEdge: 2400 }],
  ['r:Gym6.jpg', 'stock-gym-6', { maxEdge: 2400 }],
  ['r:Gym7.jpg', 'stock-gym-7', { maxEdge: 2400 }],
  ['r:Coffeestock.jpg', 'stock-coffee-1', { maxEdge: 2400 }],
  ['r:Coffeestock2.jpg', 'stock-coffee-2', { maxEdge: 2400 }],
];

/** Artefacts copied without a grade. */
const FLYERS = [
  ['Car wash prices.jpeg', 'car-wash-prices.jpg'],
  ['Challenge1.png', 'one80-challenge.png'],
  ['Classes.png', 'class-timetable.png'],
  ['Event1.png', 'hybrid-race.png'],
  ['Fees.png', 'fees.png'],
  ['MonthlyBundle.png', 'monthly-bundle.png'],
];
const BRANDS = [
  ['Logo.png', 'logo.png'],
  ['leechify-logo.webp', 'leechify-logo.webp'],
];

const src = (s) => (s.startsWith('d:') ? join(DRIVE, s.slice(2)) : join(ROOT, s.slice(2)));

function hasFfmpeg() {
  try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return true; } catch { return false; }
}

async function main() {
  if (!hasFfmpeg()) throw new Error('ffmpeg not found on PATH');
  for (const d of [OUT, FLY, BRAND, TMP]) mkdirSync(d, { recursive: true });
  const only = process.argv.slice(2);

  for (const [s, name, opts = {}] of PHOTOS) {
    if (only.length && !only.includes(name)) continue;
    const input = src(s);
    if (!existsSync(input)) { console.warn(`! missing ${input}`); continue; }
    const max = opts.maxEdge ?? MAX_EDGE;
    // 1. normalise orientation, cap the long edge (never enlarge), strip metadata
    const norm = join(TMP, `${name}.png`);
    const info = await sharp(input).rotate()
      .resize({ width: max, height: max, fit: 'inside', withoutEnlargement: true })
      .png().toFile(norm);
    // 2. grade (+ optional privacy blur) with ffmpeg
    let vf = opts.pre ? `${opts.pre},${GRADE}` : GRADE;
    if (opts.blur) {
      const { x, y, w, h } = opts.blur;
      vf = `split[a][b];[b]crop=${w}:${h}:${x}:${y},boxblur=12:4[bl];[a][bl]overlay=${x}:${y},${vf}`;
    }
    const out = join(OUT, `${name}.jpg`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', norm, '-filter_complex', vf, '-q:v', '2', '-pix_fmt', 'yuvj444p', out]);
    rmSync(norm);
    console.log(`✓ ${name}.jpg  ${info.width}×${info.height}`);
  }
  if (!only.length || only.includes('--assets')) {
    for (const [s, n] of FLYERS) copyFileSync(join(ROOT, s), join(FLY, n));
    for (const [s, n] of BRANDS) copyFileSync(join(ROOT, s), join(BRAND, n));
    console.log(`✓ ${FLYERS.length} flyers, ${BRANDS.length} brand files copied ungraded`);
    // Leechify credit: trim the 2000px canvas and turn the red logo into white-on-transparent
    // (the original site did this with CSS filters at runtime).
    const trimmed = await sharp(join(ROOT, 'leechify-logo.webp')).trim({ threshold: 30 }).resize({ width: 480 }).greyscale().toColourspace('b-w').raw().toBuffer({ resolveWithObject: true });
    const { width, height } = trimmed.info;
    const rgba = Buffer.alloc(width * height * 4);
    for (let i = 0; i < width * height; i++) {
      rgba[i * 4] = rgba[i * 4 + 1] = rgba[i * 4 + 2] = 255;
      rgba[i * 4 + 3] = Math.min(255, trimmed.data[i] * 2.2);
    }
    await sharp(rgba, { raw: { width, height, channels: 4 } }).png().toFile(join(BRAND, 'leechify-white.png'));
    console.log(`✓ leechify-white.png ${width}×${height}`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
