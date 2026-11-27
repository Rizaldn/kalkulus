// Membuat src/data/timing.generated.ts dari narasi_final.srt + public/audio/Sxx.wav
// + judul scene di NASKAH_VIDEO.md.
//
// Jalankan ulang setiap kali SRT atau file voice berubah:
//   npm run timing
//
// Aturan penjajaran:
// - SRT adalah jam utama video (detik absolut).
// - Tiap file voice diletakkan pada (cue pertama scene - hening awal wav),
//   sehingga kata pertama terdengar tepat saat cue pertamanya muncul.
// - Visual scene mulai LEAD detik sebelum suaranya (maks. LEAD, dan selalu
//   menyisakan jeda setelah suara scene sebelumnya), lalu bertahan sampai
//   visual scene berikutnya mulai.

import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const LEAD_SEC = 0.5; // visual mulai sedikit lebih awal dari suara
const OUTRO_HOLD_SEC = 2.0; // tahan layar terakhir setelah suara selesai

// ---------- SRT ----------
const toSec = (s) => {
  const [h, m, rest] = s.trim().split(':');
  const [sec, ms] = rest.split(',');
  return +h * 3600 + +m * 60 + +sec + +ms / 1000;
};

// Koreksi salah ketik hasil transkripsi di narasi_final.srt (file aslinya tidak diubah).
// Hapus/ubah daftar ini bila SRT sudah dibetulkan di sumbernya.
const KOREKSI = [
  [/\bfas bunga\b/g, 'vas bunga'],
  [/\bFertanyaannya\b/g, 'Pertanyaannya'],
  [/\bTujuhannya\b/g, 'Tujuannya'],
  [/\bjajak\b/g, 'jejak'],
  [/\bfx\b/gi, 'f(x)'],
  [/\btega keluru\b/g, 'tegak lurus'],
  [/\bmenyurupai\b/g, 'menyerupai'],
  [/\bpolumen\b/g, 'volume'],
  [/\btahingga\b/g, 'tak hingga'],
  [/\bchakram/gi, (m) => (m[0] === 'C' ? 'Cakram' : 'cakram')],
  [/\bcoin pipi\b/g, 'koin pipih'],
  [/\bkulitabung\b/g, 'kulit tabung'],
  [/\bDV\b/g, 'dV'],
];
const koreksi = (text) => KOREKSI.reduce((t, [re, to]) => t.replace(re, to), text);

const srt = readFileSync(join(ROOT, 'narasi_final.srt'), 'utf8').replace(/\r/g, '').trim();
const cues = [];
for (const block of srt.split(/\n\n+/)) {
  const lines = block.split('\n');
  const [a, b] = lines[1].split('-->');
  const m = lines.slice(2).join(' ').match(/^\[(S\d+)\]\s*(.*)$/s);
  if (!m) throw new Error(`Cue tanpa tag [Sxx]: ${block}`);
  cues.push({ scene: m[1], start: toSec(a), end: toSec(b), text: koreksi(m[2].trim()) });
}

const sceneIds = [...new Set(cues.map((c) => c.scene))];

// ---------- WAV ----------
function readWav(file) {
  const buf = readFileSync(file);
  let pos = 12;
  let fmt = null;
  let dataStart = 0;
  let dataLen = 0;
  while (pos + 8 <= buf.length) {
    const id = buf.toString('ascii', pos, pos + 4);
    const size = buf.readUInt32LE(pos + 4);
    if (id === 'fmt ') {
      fmt = {
        channels: buf.readUInt16LE(pos + 10),
        sampleRate: buf.readUInt32LE(pos + 12),
        bits: buf.readUInt16LE(pos + 22),
      };
    } else if (id === 'data') {
      dataStart = pos + 8;
      dataLen = Math.min(size, buf.length - dataStart);
      break;
    }
    pos += 8 + size + (size % 2);
  }
  if (!fmt || fmt.bits !== 16) throw new Error(`${file}: hanya WAV PCM 16-bit yang didukung`);
  const slice = buf.subarray(dataStart, dataStart + dataLen);
  const samples = new Int16Array(
    slice.buffer.slice(slice.byteOffset, slice.byteOffset + slice.byteLength),
  );
  const frameCount = samples.length / fmt.channels;
  let peak = 0;
  for (let i = 0; i < samples.length; i++) peak = Math.max(peak, Math.abs(samples[i]));
  const threshold = Math.max(200, peak * 0.02);
  let first = 0;
  while (first < samples.length && Math.abs(samples[first]) <= threshold) first++;
  return {
    duration: frameCount / fmt.sampleRate,
    onset: Math.floor(first / fmt.channels) / fmt.sampleRate,
  };
}

const audioDir = join(ROOT, 'public', 'audio');
const audioFiles = new Set(readdirSync(audioDir));

// ---------- Judul scene dari naskah ----------
const naskah = readFileSync(join(ROOT, 'NASKAH_VIDEO.md'), 'utf8').split('\n');
const meta = {};
let part = '';
for (const line of naskah) {
  const h1 = line.match(/^# (.+)$/);
  if (h1 && /^[A-Z0-9 ·]+$/.test(h1[1])) part = h1[1].trim();
  const h2 = line.match(/^## (S\d+) · (.+)$/);
  if (h2) meta[h2[1]] = { title: h2[2].trim(), part };
}

// ---------- Susun timeline ----------
const scenes = [];
let prevAudioEnd = 0;
sceneIds.forEach((id, i) => {
  const file = `${id}.wav`;
  if (!audioFiles.has(file)) throw new Error(`public/audio/${file} tidak ditemukan`);
  const wav = readWav(join(audioDir, file));
  const sceneCues = cues.filter((c) => c.scene === id);
  const audioStart = Math.max(0, sceneCues[0].start - wav.onset);
  const audioEnd = audioStart + wav.duration;
  const gap = audioStart - prevAudioEnd;
  const lead = i === 0 ? 0 : Math.min(LEAD_SEC, Math.max(0, gap - 0.1));
  scenes.push({
    id,
    title: meta[id]?.title ?? id,
    part: meta[id]?.part ?? '',
    audioFile: `audio/${file}`,
    sceneStartSec: i === 0 ? 0 : audioStart - lead,
    audioStart,
    audioEnd,
  });
  prevAudioEnd = audioEnd;
});

const out = scenes.map((s, i) => {
  const startFrame = Math.round(s.sceneStartSec * FPS);
  const endFrame =
    i < scenes.length - 1
      ? Math.round(scenes[i + 1].sceneStartSec * FPS)
      : Math.round((s.audioEnd + OUTRO_HOLD_SEC) * FPS);
  const audioOffsetFrames = Math.round(s.audioStart * FPS) - startFrame;
  const audioDurationFrames = Math.ceil((s.audioEnd - s.audioStart) * FPS);
  if (audioOffsetFrames + audioDurationFrames > endFrame - startFrame) {
    throw new Error(`${s.id}: suara melewati batas scene (audio ${audioOffsetFrames + audioDurationFrames} > ${endFrame - startFrame} frame)`);
  }
  return {
    id: s.id,
    title: s.title,
    part: s.part,
    startFrame,
    durationFrames: endFrame - startFrame,
    audioFile: s.audioFile,
    audioOffsetFrames,
    audioDurationFrames,
  };
});

const totalFrames = out[out.length - 1].startFrame + out[out.length - 1].durationFrames;

const ts = `// FILE INI DIHASILKAN OTOMATIS oleh scripts/generate-timing.mjs. Jangan diedit manual.
// Ubah narasi_final.srt / public/audio lalu jalankan: npm run timing

export const FPS = ${FPS};
export const TOTAL_FRAMES = ${totalFrames};

export type SceneTiming = {
  id: string;
  title: string;
  part: string;
  /** frame awal visual scene (absolut) */
  startFrame: number;
  durationFrames: number;
  audioFile: string;
  /** suara mulai berapa frame setelah awal scene */
  audioOffsetFrames: number;
  audioDurationFrames: number;
};

export type Cue = { scene: string; start: number; end: number; text: string };

export const SCENES: SceneTiming[] = [
${out.map((s) => '  ' + JSON.stringify(s) + ',').join('\n')}
];

/** Cue subtitle; start/end dalam detik absolut sejak awal video. */
export const CUES: Cue[] = [
${cues.map((c) => '  ' + JSON.stringify({ scene: c.scene, start: +c.start.toFixed(3), end: +c.end.toFixed(3), text: c.text }) + ',').join('\n')}
];
`;

mkdirSync(join(ROOT, 'src', 'data'), { recursive: true });
writeFileSync(join(ROOT, 'src', 'data', 'timing.generated.ts'), ts);

// ---------- Laporan ----------
const fmt = (f) => `${(f / FPS).toFixed(1).padStart(7)}s`;
console.log(`Scene  mulai(frame)  durasi(frame)  suara mulai(+frame)  judul`);
for (const s of out) {
  console.log(
    `${s.id}   ${String(s.startFrame).padStart(8)} ${fmt(s.startFrame)}  ${String(s.durationFrames).padStart(6)}  ${String(s.audioOffsetFrames).padStart(8)}   ${s.title}`,
  );
}
console.log(`\nTotal:${totalFrames} frame = ${(totalFrames / FPS / 60).toFixed(2)} menit @${FPS}fps, ${cues.length} cue, ${out.length} scene`);
