# Prompt untuk OpenCode

Salin isi di bawah garis ini ke OpenCode (atau cukup tempel dua baris pertama; sisanya sudah ada di `AGENTS.md`).

---

Kamu mengerjakan sebagian animasi video Remotion "Aplikasi Integral untuk Volume Benda Putar" di repo ini. Pekerja lain (Claude) mengerjakan scene lainnya secara paralel, jadi ikuti pembagian file dengan ketat.

**Langkah 0 — persiapan (wajib, sebelum menulis kode):**
1. Baca `AGENTS.md` sampai habis. Semua aturan di sana mengikat.
2. Baca `src/timing.ts`, `src/anim.ts`, `src/components/PanelLine.tsx`, `src/components/Sfx.tsx`.
3. Baca tiga scene contoh yang sudah jadi dan benar: `src/scenes/S02_DariDaerahBenda.tsx`, `src/scenes/S03_MengapaIntegral.tsx`, `src/scenes/S04_PetaTigaMetode.tsx`. Tiru caranya memakai `cueFrame`, `ramp`, `PanelLine`, dan `Sfx`.
4. Pindah ke branch `opencode-2d` (`git checkout opencode-2d`; jika belum ada di lokal: `git fetch && git checkout -b opencode-2d origin/opencode-2d`). Jalankan `npm install`, lalu `npm test` untuk memastikan titik awal bersih.

**Tugasmu — buat animasi untuk scene berikut (semua SVG, tanpa Three.js), sesuai urutan:**

| Scene | File | Isi utama |
|---|---|---|
| S05 | `src/scenes/S05_DaerahDiputar.tsx` | daerah di bawah y = √x, 0 ≤ x ≤ 1, siap diputar |
| S06 | `src/scenes/S06_IrisanJadiCakram.tsx` | satu irisan tipis diputar menjadi cakram (gambar 2D semu 3D dengan elips, seperti kartu di S04) |
| S08 | `src/scenes/S08_JariJariLuasPenampang.tsx` | jari-jari cakram dan luas lingkaran πr² |
| S09 | `src/scenes/S09_RumusIntegralCakram.tsx` | menurunkan V = π∫[f(x)]² dx langkah demi langkah |
| S10 | `src/scenes/S10_ContohCakram.tsx` | menghitung contoh cakram sampai V = π/2 |
| S11 | `src/scenes/S11_DaerahDuaKurva.tsx` | daerah antara y = x dan y = x² |
| S12 | `src/scenes/S12_JariJariLuarDalam.tsx` | jari-jari luar R(x) dan dalam r(x) |
| S14 | `src/scenes/S14_LuasPenampangCincin.tsx` | luas cincin = πR² − πr² |
| S15 | `src/scenes/S15_RumusIntegralCincin.tsx` | menurunkan V = π∫[R(x)² − r(x)²] dx |
| S17 | `src/scenes/S17_DaerahBatasIntegral.tsx` | daerah y = 2x² − x³ dan batas 0 sampai 2 |
| S18 | `src/scenes/S18_CincinMenyulitkan.tsx` | mengapa metode cincin menyulitkan untuk soal ini |
| S25 | `src/scenes/S25_TigaMetodeBerdampingan.tsx` | tiga metode berdampingan |
| S26 | `src/scenes/S26_KapanPakaiMetode.tsx` | kapan memakai metode yang mana |
| S27 | `src/scenes/S27_Rangkuman.tsx` | rangkuman konsep dan rumus |
| S28 | `src/scenes/S28_UjiPemahaman.tsx` | pertanyaan latihan dan penutup |

Untuk tiap scene, isi dan urutan visualnya diambil dari:
- `NASKAH_VIDEO.md`, bagian `## Sxx` (apa yang diucapkan dan ditampilkan, shot [A], [B], ...);
- `STORYBOARD.md`, bagian `### Sxx` (isi layar, kamera, sorotan, warna). **Abaikan angka frame dan durasi di storyboard.**

**Cara mengerjakan tiap scene:**
1. Lihat teks cue scene itu: `grep -n "\[Sxx\]" narasi_final.srt`. Susun daftar momen penting (gambar muncul, rumus berganti, sorotan) dan pilih pola cue untuk masing-masing.
2. Ganti isi file scene-nya (nama file dan nama ekspor sudah ada; jangan diubah). Semua waktu dari `cueFrame`, tidak ada angka frame tetap.
3. Pasang SFX di momen penting (di luar `</svg>`), jangan berlebihan.
4. Jalankan `npm test`. Perbaiki sampai lolos. Jangan melonggarkan atau mematikan pemeriksaannya.
5. Periksa tampilan: `npm run frame -- Sxx 0 <beberapa titik>` lalu render gambar diamnya, atau lihat di `npm run dev`.
6. Commit satu scene: `git add src/scenes/Sxx_* src/scenes/Sxx/ && git commit -m "Sxx: <ringkasan>"`, lalu `git push origin opencode-2d`.
7. Lanjut ke scene berikutnya tanpa menunggu persetujuan.

**Batasan keras (pelanggaran = pekerjaan ditolak):**
- Hanya edit file scene milikmu dan folder `src/scenes/Sxx/` untuk file pendukung. File lain (terutama `anim.ts`, `geometry.ts`, `timing.ts`, `Timeline.tsx`, `components/*`, `scenes/index.tsx`, `package.json`, `narasi_final.srt`, `public/*`) tidak boleh diubah.
- Tidak menambah package. Hanya `react` dan `remotion` yang kamu perlukan.
- Tidak memakai `Math.random`, `Date`, timer, CSS transition/animation. Tidak ada subtitle atau voice di dalam scene.
- Tidak menulis scene milik Claude (S07, S13, S16, S19–S24).
- Jika naskah, SRT, atau storyboard tampak keliru atau saling bertentangan, jangan diubah diam-diam; catat dan laporkan.

**Laporan akhir:** ikuti bagian 9 di `AGENTS.md`. Sebutkan scene yang selesai dan lolos `npm test`, scene yang belum, dan apa yang belum sempat kamu lihat di preview.
