#!/usr/bin/env node
/**
 * Full-page screenshots + horizontal-overflow report.
 *
 *   node scripts/shots.mjs --routes /,/training --widths 320,390,1440 --out <dir> [options]
 *
 * Options
 *   --base <url>         server to shoot (default http://localhost:4321 — run `npm run preview` first)
 *   --routes <list>      comma-separated paths (default "/")
 *   --widths <list>      comma-separated viewport widths (default 320,375,390,430,768,1024,1440,1920)
 *   --out <dir>          output directory (required; keep it OUTSIDE the repo)
 *   --height <px>        viewport height (default: 844 below 768px wide, else 900)
 *   --reduced-motion     emulate prefers-reduced-motion: reduce
 *   --no-js              disable JavaScript
 *   --keep-motion        do not freeze scroll-driven reveals before capture
 *   --slice <px>         also cut each capture into slices of this height (needs ffmpeg), default 1800, 0 = off
 *   --chrome <path>      Chrome binary (default: macOS Google Chrome)
 *
 * The page is scrolled top-to-bottom first so lazy images load and reveals run, then scroll-driven
 * reveal animations are frozen in their end state (unless --keep-motion) so a full-page capture
 * shows what a visitor sees after scrolling. Prints JSON lines: { route, width, overflow, scrollWidth }.
 */
import { mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  if (i === -1) return def;
  const v = args[i + 1];
  return v === undefined || v.startsWith('--') ? true : v;
};
const flag = (name) => args.includes(`--${name}`);

const base = String(opt('base', 'http://localhost:4321')).replace(/\/$/, '');
const routes = String(opt('routes', '/')).split(',').map((r) => r.trim()).filter(Boolean);
const widths = String(opt('widths', '320,375,390,430,768,1024,1440,1920')).split(',').map(Number);
const out = opt('out', null);
const fixedHeight = opt('height', null);
const slice = Number(opt('slice', 1800));
const chrome = opt('chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
if (!out || out === true) { console.error('--out <dir> is required'); process.exit(1); }
mkdirSync(out, { recursive: true });

const hasFfmpeg = (() => { try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return true; } catch { return false; } })();
const slug = (r) => (r === '/' ? 'home' : r.replace(/^\//, '').replace(/[^\w-]+/g, '_'));
const suffix = [flag('reduced-motion') && 'rm', flag('no-js') && 'nojs'].filter(Boolean).join('-');

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ['--hide-scrollbars', '--force-color-profile=srgb', '--autoplay-policy=no-user-gesture-required'],
});
const results = [];
try {
  for (const route of routes) {
    for (const width of widths) {
     // Retry: a dev server's HMR reload can destroy the page context mid-capture
     for (let attempt = 1; attempt <= 3; attempt++) {
      let page;
      try {
      const height = Number(fixedHeight ?? (width < 768 ? 844 : 900));
      page = await browser.newPage();
      await page.setViewport({ width, height, deviceScaleFactor: 1 });
      if (flag('no-js')) await page.setJavaScriptEnabled(false);
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: flag('reduced-motion') ? 'reduce' : 'no-preference' }]);
      // networkidle never settles while the hero film streams, so wait for load + a short settle
      await page.goto(base + route, { waitUntil: 'load', timeout: 60000 });
      await new Promise((r) => setTimeout(r, 600));
      if (!flag('no-js')) await page.evaluate(() => document.fonts.ready);

      // Scroll through to trigger lazy images and reveals. All page.evaluate calls are synchronous
      // and the waiting happens in Node, so this also works with --no-js (page timers are frozen then).
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      const step = Math.round(height * 0.6);
      for (let y = 0; y < total; y += step) { await page.evaluate((v) => window.scrollTo(0, v), y); await sleep(120); }
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await sleep(300);
      for (let i = 0; i < 40; i++) {
        const pending = await page.evaluate(() => [...document.images].filter((img) => !img.complete).length);
        if (!pending) break;
        await sleep(200);
      }
      if (!flag('keep-motion')) {
        await page.addStyleTag({ content: '[data-reveal]{animation:none!important;opacity:1!important;transform:none!important;clip-path:none!important}' });
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await sleep(400);

      const m = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        height: document.documentElement.scrollHeight,
        offenders: [...document.querySelectorAll('body *')]
          .filter((el) => { const r = el.getBoundingClientRect(); return r.right > window.innerWidth + 1 && getComputedStyle(el).position !== 'fixed'; })
          .slice(0, 5)
          .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`),
      }));
      const overflow = m.scrollWidth > m.innerWidth;
      const name = `${slug(route)}-${width}${suffix ? '-' + suffix : ''}`;
      const file = join(out, `${name}.png`);
      await page.screenshot({ path: file, fullPage: true });
      const rec = { route, width, overflow, scrollWidth: m.scrollWidth, innerWidth: m.innerWidth, pageHeight: m.height, file };
      if (overflow) rec.offenders = m.offenders;
      results.push(rec);
      console.log(JSON.stringify(rec));

      if (slice > 0 && hasFfmpeg && m.height > slice) {
        const dir = join(out, 'slices');
        if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
        const n = Math.ceil(m.height / slice);
        for (let i = 0; i < n; i++) {
          const h = Math.min(slice, m.height - i * slice);
          execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-vf', `crop=${width}:${h}:0:${i * slice}`, join(dir, `${name}-${String(i).padStart(2, '0')}.jpg`)]);
        }
      }
      await page.close();
      break;
      } catch (err) {
        await page?.close().catch(() => {});
        if (attempt === 3 || !/context was destroyed|detached|Target closed/i.test(String(err))) throw err;
        console.error(`retry ${route}@${width} (${attempt}): ${String(err).split('\n')[0]}`);
      }
     }
    }
  }
} finally {
  await browser.close();
}
const bad = results.filter((r) => r.overflow);
console.log(`\n${results.length} captures, ${bad.length} with horizontal overflow${bad.length ? ': ' + bad.map((b) => `${b.route}@${b.width}`).join(', ') : ''}`);
