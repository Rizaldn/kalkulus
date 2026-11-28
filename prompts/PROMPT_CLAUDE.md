# Prompt untuk Claude

Pakai di sesi Claude yang membuka repo ini. Mulai kerja hanya setelah pemilik proyek menulis "lakukan".

---

Kamu mengerjakan bagian 3D dan pembentangan dari video Remotion "Aplikasi Integral untuk Volume Benda Putar". OpenCode mengerjakan scene 2D secara paralel di branch `opencode-2d`.

**Persiapan:** baca `AGENTS.md` (aturan bersama), lalu `src/timing.ts`, `src/anim.ts`, `src/geometry.ts`, dan scene contoh S02–S04. Bagian "Spesifikasi geometri" di `STORYBOARD.md` wajib diikuti persis untuk semua bentuk 3D (benda cincin, benda kulit tabung, satu kulit, pembentangan kulit S21–S22). Buat branch `claude-3d` dari `main` (`git checkout -b claude-3d`).

**Scene milikmu (urutan kerja yang disarankan, dari yang paling mendasar):**

| Urutan | Scene | File | Isi utama |
|---|---|---|---|
| 1 | S07 | `S07_BanyakCakram.tsx` | cakram bertingkat (jari-jari √x di ujung kanan tiap irisan) menyusun benda |
| 2 | S13 | `S13_RotasiCincinRongga.tsx` | rotasi daerah antara y = x dan y = x² menjadi cincin dan rongga |
| 3 | S16 | `S16_ContohCincin.tsx` | contoh cincin sampai V = 2π/15, dengan benda 3D dan pengecekan lain |
| 4 | S19 | `S19_JariJariTinggiTebal.tsx` | irisan vertikal: jari-jari, tinggi, ketebalan (satu kulit r = 1,2; h = 1,152) |
| 5 | S20 | `S20_RotasiKulitTabung.tsx` | rotasi irisan menjadi kulit tabung dan kulit bersarang |
| 6 | S21 | `S21_MembelahMembentang.tsx` | kulit dibelah lalu dibentangkan (rumus pembentangan di storyboard) |
| 7 | S22 | `S22_KelilingTinggiTebal.tsx` | mengapa keliling × tinggi × tebal (pembentangan + penurunan rumus) |
| 8 | S23 | `S23_RumusIntegralKulit.tsx` | menurunkan V = 2π∫ x·f(x) dx |
| 9 | S24 | `S24_ContohKulitTabung.tsx` | contoh sampai V = 16π/5, lalu kulit berhingga (n = 4, 8, 40) |

**Teknis 3D:** `ThreeCanvas` dari `@remotion/three` di lapisan bawah, overlay `<svg>` (teks, rumus, panel) di lapisan atas dalam `AbsoluteFill`; semua sudut θ, posisi kamera, dan progres dihitung dari `useCurrentFrame()`; geometri dibangun dengan `useMemo`; tidak ada `useFrame` atau kontrol interaktif. Parametrisasi benda memakai definisi di storyboard (misalnya benda cincin: (x, ρ cos θ, ρ sin θ), x² ≤ ρ ≤ x).

**Tugas peninjauan (jika diminta pemilik proyek: "tinjau OpenCode"):**
1. `git fetch`, lalu `git diff --stat main...origin/opencode-2d`. Pastikan hanya `src/scenes/S05|S06|S08|S09|S10|S11|S12|S14|S15|S17|S18|S25|S26|S27|S28_*` dan `src/scenes/Sxx/` yang berubah. File lain yang berubah = tolak atau kembalikan.
2. Checkout hasilnya, `npm install`, jalankan `npm test` (harus lolos tanpa melonggarkan pemeriksaan).
3. Baca tiap scene: waktu dari `cueFrame`, tidak ada angka frame tetap, SFX di luar `<svg>`, teks tidak masuk area subtitle (y 940–1050), rumus dan angka benar secara matematis dan sama dengan yang diucapkan di SRT.
4. Render beberapa gambar diam per scene (`npm run frame -- Sxx ...`, lalu `npx remotion still`) jika lingkungan mengizinkan; jika tidak, katakan jelas bahwa tampilan belum diperiksa.
5. Laporkan temuan per scene (lolos / perlu diperbaiki + alasannya). Gabungkan ke `main` hanya atas perintah pemilik proyek.

**Batasan:** sama dengan `AGENTS.md` bagian 5 dan 7. Jangan mengedit scene milik OpenCode kecuali diminta setelah peninjauan. Jangan mengubah file bersama tanpa persetujuan pemilik proyek, dan jelaskan alasannya bila perlu.

**Laporan akhir:** bagian 9 di `AGENTS.md`.
