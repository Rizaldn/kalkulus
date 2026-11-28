// Mengubah "frame lokal di scene Sxx" menjadi nomor frame absolut pada komposisi
// "Video", sekaligus mencetak perintah untuk merender gambar diam (still).
//
//   npm run frame -- S05            -> info awal/durasi scene
//   npm run frame -- S05 0 90 400   -> frame absolut + perintah still untuk tiap frame lokal
//
// Berguna untuk memeriksa beberapa titik penting sebuah scene tanpa membuka preview.

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(ROOT, 'src', 'data', 'timing.generated.ts'), 'utf8');
const scenes = src
  .split('export const SCENES: SceneTiming[] = [')[1]
  .split('\n];')[0]
  .trim()
  .split('\n')
  .map((l) => JSON.parse(l.trim().replace(/,$/, '')));

const [id, ...locals] = process.argv.slice(2);
const scene = scenes.find((s) => s.id === (id ?? '').toUpperCase());
if (!scene) {
  console.error(`Pemakaian: npm run frame -- S05 [frameLokal ...]\nScene tersedia: ${scenes.map((s) => s.id).join(', ')}`);
  process.exit(1);
}

const sec = (f) => (f / 30).toFixed(1);
console.log(`${scene.id} · ${scene.title}`);
console.log(`  mulai frame ${scene.startFrame} (${sec(scene.startFrame)} dtk), durasi ${scene.durationFrames} frame (${sec(scene.durationFrames)} dtk)`);
console.log(`  suara mulai ${scene.audioOffsetFrames} frame setelah awal scene, panjang ${scene.audioDurationFrames} frame`);

const points = locals.length ? locals.map(Number) : [];
if (points.length) {
  console.log('');
  for (const p of points) {
    if (!Number.isFinite(p) || p < 0 || p >= scene.durationFrames) {
      console.error(`  frame lokal ${p} di luar scene (0-${scene.durationFrames - 1})`);
      continue;
    }
    const abs = scene.startFrame + p;
    console.log(`  lokal ${String(p).padStart(5)} -> absolut ${abs}`);
    console.log(`    npx remotion still src/index.ts Video out/${scene.id}_${p}.png --frame=${abs} --scale=0.5`);
  }
}
