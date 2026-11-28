# AGENTS.md — aturan kerja proyek video "Aplikasi Integral untuk Volume Benda Putar"

Proyek Remotion 4.0.547 (React 18, TypeScript). Video 1920×1080, 30 fps, 28 scene (S01–S28), ±27,9 menit.
Dikerjakan bersama oleh dua pekerja (OpenCode dan Claude). Dokumen ini berlaku untuk keduanya.

## 1. Cara kerja timeline (baca ini dulu)

- **Suara dan subtitle adalah sumber waktu.** `public/audio/Sxx.wav` (voice per scene) dan `narasi_final.srt` (subtitle, 857 cue) sudah final.
- `npm run timing` membuat `src/data/timing.generated.ts` dari keduanya. Itu yang menentukan awal dan panjang setiap scene.
- **Abaikan semua angka frame, menit, dan durasi di `STORYBOARD.md`** (total ±60.700 frame). Itu rencana awal dan sudah tidak berlaku. Yang berlaku: 50.190 frame.
- `NASKAH_VIDEO.md` dan `STORYBOARD.md` tetap dipakai untuk **isi** scene: apa yang tampil, urutan shot, rumus, warna, geometri.
- Voice, subtitle, dan SFX transisi antar scene sudah dipasang global di `src/Timeline.tsx`. **Jangan** membuat subtitle atau memasang voice di dalam scene.

## 2. Sinkronisasi animasi dengan narasi

Setiap gerakan harus dipicu oleh cue narasi, bukan nomor frame tetap.

```tsx
import { cueFrame, cueEndFrame } from '../timing';

const ID = 'S05';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac); // pakai nama "c" agar ikut diperiksa npm test

const tCurve = c(/sebuah kurva/);            // frame LOKAL saat cue itu mulai diucapkan
const tCurveEnd = c(/sebuah kurva/, 1);      // saat cue itu selesai
```

- Frame yang dikembalikan adalah **frame lokal** (dihitung dari awal scene) dan cocok langsung dengan `useCurrentFrame()` di dalam scene.
- Pola (regex) dicocokkan dengan teks cue di `narasi_final.srt` untuk scene itu. Teks SRT sudah dikoreksi dan memakai simbol tertulis: `x`, `dx`, `dV`, `f(x)`, `πr²`, `x⁴`, `R`, `r`, angka desimal dengan koma. Lihat teks cue yang sebenarnya sebelum menulis pola:
  `grep -n "\[S05\]" narasi_final.srt`
- Jangan memakai flag `g` pada pola. Jika pola tidak cocok, `cueFrame` melempar error yang jelas.
- Pilih pola yang cukup spesifik. Jika sebuah pola cocok dengan beberapa cue, yang dipakai adalah cue pertama.
- **Dilarang** membandingkan `frame` dengan angka tetap (`frame >= 300`). Angka relatif terhadap cue boleh (`tCurve + 20`).
- Animasi tumbuh/berubah dihitung dengan `ramp(frame, dariFrame, keFrame, nilaiAwal, nilaiAkhir, easing?)` dan `fadeIn(frame, mulai, durasi)` dari `src/anim.ts`.

## 3. Kontrak sebuah scene

- File: `src/scenes/Sxx_Nama.tsx`, mengekspor `export const Sxx_Nama: React.FC`. **Nama file dan nama ekspor sudah ada** (kerangka sudah dibuat dan terdaftar). Cukup ganti isinya.
- Memakai `useCurrentFrame()` untuk waktu (sudah lokal terhadap scene).
- Mengembalikan fragment: gambar utama di dalam `<svg width="1920" height="1080" viewBox="0 0 1920 1080">`, lalu semua `<Sfx>` **di luar** `</svg>`.
- Latar: `<rect width="1920" height="1080" fill={WARNA.latar} />`.
- Tata letak layar:

  | Area | Koordinat (px) |
  |---|---|
  | Judul bagian | x 40–700, y 30–90 (pakai `<SceneTitle id="Sxx" frame={frame} />`) |
  | Area visual | x 60–1170, y 120–920 |
  | Panel rumus | x 1210–1860, y 150–900 |
  | Subtitle | x 200–1720, y 940–1050 **harus kosong** |

  Scene tanpa panel (S01, S04, S07, S08, S13, S21, S22, S25–S28) boleh memakai lebar penuh. Ukuran teks utama ≥ 34 px.
- Warna selalu dari `WARNA` di `src/anim.ts`. Font: `Georgia, serif` untuk rumus dan judul.
- Contoh acuan gaya dan teknik: **`S02_DariDaerahBenda.tsx`, `S03_MengapaIntegral.tsx`, `S04_PetaTigaMetode.tsx`**. Baca minimal S02 dan S04 sebelum mulai.

Kerangka minimal:

```tsx
import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, fadeIn, ramp, easeOut } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S05';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

export const S05_DaerahDiputar: React.FC = () => {
  const frame = useCurrentFrame();
  const tCurve = c(/sebuah kurva/);
  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />
        <PanelLine frame={frame} at={tCurve} x={1230} y={250} size={64} fill={WARNA.kurvaUtama} italic>
          y = f(x)
        </PanelLine>
      </svg>
      <Sfx name="pop" at={tCurve} />
    </>
  );
};
```

## 4. Alat bantu yang sudah ada (jangan dibuat ulang)

| File | Isi |
|---|---|
| `src/timing.ts` | `cueFrame`, `cueEndFrame`, `getScene`, `FPS` |
| `src/anim.ts` | `WARNA`, `ramp`, `fadeIn`, `easeOut`, `easeInOut`, `fmt2` (angka koma Indonesia) |
| `src/geometry.ts` | kurva ilustrasi `f(x)`, `toPx`, `toPyUp`, `toPyDown`, `regionPath`, `bodyPath`, `sumVolume`, `TRUE_VOLUME` |
| `src/components/PanelLine.tsx` | baris teks panel dengan animasi muncul |
| `src/components/SceneTitle.tsx` | judul bagian di pojok kiri atas |
| `src/components/Body.tsx` | benda putar dari kurva `f(x)` (S02–S03) |
| `src/components/Sfx.tsx` | efek suara |

**SFX**: `<Sfx name="pop|click|sweep|activation|chime" at={frameLokal} />`.
`pop` untuk objek atau label muncul, `click` untuk langkah rumus berganti, `activation` untuk irisan menyala berurutan atau putaran dimulai, `chime` untuk hasil atau kesimpulan, `sweep` untuk gerak menyapu (transisi antar scene sudah otomatis). Volume sudah diatur agar di bawah suara narasi; jangan menaikkannya. Pasang SFX hanya pada peristiwa visual penting (kira-kira paling banyak satu per detik), supaya tidak ramai.

## 5. Aturan teknis (agar render deterministik dan build tidak rusak)

- **Dilarang menambah dependency.** Hanya boleh meng-import: `react`, `remotion`, `@remotion/three`, `three`, `@react-three/fiber`, `@react-three/drei`, dan file di proyek ini. `@remotion/canvas`, `@remotion/svg`, `framer-motion`, `defineConfig`, dan `useValue` **tidak ada** (inilah penyebab error sebelumnya).
- Semua gerak dihitung dari `useCurrentFrame()`. Dilarang: `Math.random()` (pakai `random('seed')` dari `remotion`), `Date`, `setTimeout`, `requestAnimationFrame`, CSS `transition`/`animation`, `useFrame` dari react-three-fiber.
- Setiap komponen/variabel yang dipakai harus di-import atau didefinisikan; nama harus konsisten (`WARNA`, bukan `Warna`).
- `<Sfx>` dan `<Audio>` tidak boleh berada di dalam `<svg>` (elemen audio harus HTML).
- Remotion 4.0.547: `Sequence`, `interpolate`, `spring({ frame, fps })` dengan `fps` dari `useVideoConfig()`, `Easing`, `random`, `staticFile`, `Audio`. Konfigurasi ada di `remotion.config.ts` (root) dengan `Config` dari `@remotion/cli/config`.
- Scene 3D (Three.js): bungkus dengan `ThreeCanvas` dari `@remotion/three`; semua posisi, rotasi, dan sudut θ dihitung dari `useCurrentFrame()`; bangun geometri dengan `useMemo`; jangan pakai `OrbitControls` atau hook animasi bawaan. Teks dan rumus tetap digambar sebagai overlay `<svg>` di atas kanvas.
- Geometri 3D wajib mengikuti bagian "Spesifikasi geometri" di `STORYBOARD.md`.

## 6. Isi matematika yang harus konsisten

- Kurva ilustrasi S02–S03: f(x) = 1 + 0,4 sin(1,7x − 0,4), 0,4 ≤ x ≤ 3,8.
- Contoh cakram: y = √x, 0 ≤ x ≤ 1, diputar mengelilingi sumbu x → V = π/2 ≈ 1,571.
- Contoh cincin: y = x dan y = x², diputar mengelilingi sumbu x → V = 2π/15 ≈ 0,419.
- Contoh kulit tabung: y = 2x² − x³ dan y = 0, 0 ≤ x ≤ 2, diputar mengelilingi sumbu y → V = 16π/5 ≈ 10,05.
- Yang ditulis di layar harus sama dengan yang diucapkan (lihat teks SRT) dan benar secara matematis. Jika keduanya bertentangan, jangan diam-diam diubah: catat dan laporkan.

## 7. Kepemilikan file dan alur git

| Pemilik | Scene | Branch |
|---|---|---|
| **OpenCode** | S05, S06, S08, S09, S10, S11, S12, S14, S15, S17, S18, S25, S26, S27, S28 | `opencode-2d` |
| **Claude** | S07, S13, S16, S19, S20, S21, S22, S23, S24 (3D dan pembentangan) | `claude-3d` |

- Setiap pekerja **hanya mengedit file scene miliknya** (`src/scenes/Sxx_*.tsx`) dan boleh menambah file pendukung **di dalam `src/scenes/Sxx/`** (folder khusus scene itu). Komponen yang dibutuhkan dibuat lokal di situ; jangan menunggu atau meminjam komponen pekerja lain.
- **Jangan mengubah** file bersama: `src/anim.ts`, `src/geometry.ts`, `src/timing.ts`, `src/Timeline.tsx`, `src/Root.tsx`, `src/index.ts`, `src/components/*`, `src/scenes/index.tsx`, `src/scenes/ScenePlaceholder.tsx`, `src/data/*`, `scripts/*`, `package.json`, `narasi_final.srt`, `public/*`, `NASKAH_VIDEO.md`, `STORYBOARD.md`. Jika perlu perubahan di sana, tulis permintaannya di akhir laporan dan lanjutkan dengan cara lain.
- Satu commit per scene, pesan commit dalam bahasa Indonesia: `S05: animasi daerah yang akan diputar`.
- Push ke branch milik sendiri. Penggabungan ke `main` dilakukan setelah ditinjau (oleh Claude); jangan push langsung ke `main`.

## 8. Sebelum commit (wajib, tiap scene)

1. `npm test` harus lolos. Perintah ini menjalankan `tsc` dan `scripts/cek-scene.mjs` (memeriksa pola cue, API terlarang, frame tetap, import, dan posisi `<Sfx>`).
2. Lihat hasilnya. `npm run dev`, pilih komposisi `Video`, lompat ke scene itu. Atau render beberapa gambar diam di titik penting:
   `npm run frame -- S05 0 200 600` mencetak nomor frame absolut dan perintah `npx remotion still ...` untuk tiap titik.
3. Periksa: tidak ada teks yang menimpa area subtitle (y 940–1050) atau keluar layar; gerakan mulai tepat saat narasi menyebutnya; tidak ada elemen yang berkedip atau melompat.

## 9. Laporan akhir

Setelah selesai (atau berhenti karena kendala), tulis ringkasan: scene yang selesai, scene yang belum, hal yang tidak bisa diverifikasi (misalnya belum dilihat di preview), permintaan perubahan file bersama, dan hal di naskah/SRT yang tampak keliru.
