// Pemeriksa otomatis untuk file scene. Dijalankan oleh `npm test` (setelah tsc).
//
// Memeriksa semua file di src/scenes dan src/components:
//  1. Setiap pola cueFrame / cueEndFrame / pat: /.../ benar-benar cocok dengan
//     minimal satu cue pada scene yang bersangkutan (dari narasi_final.srt).
//  2. Tidak ada API yang membuat hasil render tidak deterministik
//     (Math.random, Date, useFrame, setTimeout, CSS transition/animation, ...).
//  3. Tidak ada perbandingan `frame` dengan angka frame tetap (>= 3 digit);
//     waktu harus diambil dari cue.
//  4. Hanya package yang diizinkan yang di-import.
//  5. <Sfx> / <Audio> tidak berada di dalam <svg>.
//
// Pemakaian:  node scripts/cek-scene.mjs [akarProyek]
// Keluar dengan kode 1 bila ada masalah.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '..');
const ALLOWED = [
  'react',
  'remotion',
  '@remotion/three',
  'three',
  '@react-three/fiber',
  '@react-three/drei',
];
const BANNED = [
  [/Math\.random\s*\(/, 'Math.random() — pakai random("seed") dari remotion'],
  [/\bDate\.now\s*\(|new Date\s*\(/, 'Date — hasil render harus sama setiap kali'],
  [/\buseFrame\b/, 'useFrame (react-three-fiber) — hitung dari useCurrentFrame()'],
  [/\bsetTimeout\b|\bsetInterval\b|requestAnimationFrame/, 'timer peramban — hitung dari useCurrentFrame()'],
  [/\btransition\s*:|@keyframes|\banimation\s*:/, 'CSS transition/animation — hitung dari useCurrentFrame()'],
];

// ---------- data cue ----------
const timing = readFileSync(join(ROOT, 'src', 'data', 'timing.generated.ts'), 'utf8');
const cueBlock = timing.split('export const CUES: Cue[] = [')[1].split('\n];')[0];
const cues = cueBlock
  .trim()
  .split('\n')
  .map((l) => JSON.parse(l.trim().replace(/,$/, '')));
const byScene = new Map();
for (const c of cues) {
  if (!byScene.has(c.scene)) byScene.set(c.scene, []);
  byScene.get(c.scene).push(c);
}

// ---------- kumpulkan file ----------
const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|jsx?)$/.test(n) ? [p] : [];
  });
const files = [...walk(join(ROOT, 'src', 'scenes')), ...walk(join(ROOT, 'src', 'components'))];

const problems = [];
const report = (file, line, msg) => problems.push(`${relative(ROOT, file)}${line ? `:${line}` : ''}  ${msg}`);
const lineOf = (src, idx) => src.slice(0, idx).split('\n').length;

let patternCount = 0;
for (const file of files) {
  const src = readFileSync(file, 'utf8');
  const code = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/^\s*\/\/.*$/gm, '');
  const rel = relative(ROOT, file);
  const sceneMatch = rel.match(/scenes[\\/](?:(S\d\d)[\\/]|(S\d\d)_)/);
  const sceneId = sceneMatch ? sceneMatch[1] ?? sceneMatch[2] : null;

  // 1. pola cue
  if (sceneId) {
    const re =
      /(?:\bcueFrame|\bcueEndFrame|\bc|\bend)\(\s*(?:ID\s*,\s*|['"]S\d\d['"]\s*,\s*)?(\/(?:\\\/|[^/\n])+\/[a-z]*)|\bpat\s*:\s*(\/(?:\\\/|[^/\n])+\/[a-z]*)/g;
    let m;
    while ((m = re.exec(code))) {
      const lit = m[1] ?? m[2];
      patternCount++;
      let rx;
      try {
        rx = new Function(`return ${lit}`)();
      } catch {
        report(file, lineOf(code, m.index), `pola tidak valid: ${lit}`);
        continue;
      }
      if (!(byScene.get(sceneId) ?? []).some((c) => rx.test(c.text))) {
        report(file, lineOf(code, m.index), `pola ${lit} tidak cocok dengan cue mana pun di ${sceneId} (cek teks di narasi_final.srt)`);
      }
    }
  }

  // 2. API terlarang
  for (const [rx, msg] of BANNED) {
    const m = rx.exec(code);
    if (m) report(file, lineOf(code, m.index), `dilarang: ${msg}`);
  }

  // 3. frame tetap
  const hard = /\bframe\s*(?:[<>]=?|===?)\s*\d{3,}/g;
  let h;
  while ((h = hard.exec(code))) report(file, lineOf(code, h.index), `perbandingan frame dengan angka tetap "${h[0]}" — ambil waktu dari cueFrame()`);

  // 4. import
  const imp = /(?:import|export)[^'"\n]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]/g;
  let i;
  while ((i = imp.exec(code))) {
    const mod = i[1] ?? i[2];
    if (mod.startsWith('.')) continue;
    const ok = ALLOWED.some((a) => mod === a || mod.startsWith(`${a}/`));
    if (!ok) report(file, lineOf(code, i.index), `import "${mod}" tidak diizinkan (tidak ada di package.json / bukan bagian proyek)`);
  }

  // 5. Sfx / Audio di dalam <svg>
  let depth = 0;
  const tag = /<svg\b|<\/svg>|<Sfx\b|<Audio\b/g;
  let t;
  while ((t = tag.exec(code))) {
    if (t[0] === '<svg') depth++;
    else if (t[0] === '</svg>') depth = Math.max(0, depth - 1);
    else if (depth > 0) report(file, lineOf(code, t.index), `${t[0]}> berada di dalam <svg> — pindahkan ke luar </svg> (elemen audio harus HTML)`);
  }
}

if (problems.length) {
  console.error(`\nDITEMUKAN ${problems.length} MASALAH:\n`);
  for (const p of problems) console.error(`  ✗ ${p}`);
  console.error('');
  process.exit(1);
}
console.log(`cek-scene: OK — ${files.length} file diperiksa, ${patternCount} pola cue cocok semua.`);
