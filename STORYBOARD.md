# STORYBOARD
## Aplikasi Integral untuk Volume Benda Putar

1920 × 1080 · 30 FPS · 28 scene · 148 shot · estimasi **33 mnt 44,7 dtk** (60742 frame)

Setiap shot berpasangan dengan potongan narasi berhuruf sama di `NASKAH_VIDEO.md`. Nomor frame dihitung dari awal video. Gambar adalah **sketsa bingkai kunci** untuk komposisi dan bentuk benda, bukan tampilan akhir. Versi bergambar siap cetak: `STORYBOARD.pdf`.


## Tata letak layar (1920 × 1080)

| Area | Koordinat (px) | Isi |
|---|---|---|
| Judul bagian | x 40–700, y 30–90 | Nama scene |
| Area visual | x 60–1170, y 120–920 | Grafik 2D dan objek 3D |
| Panel rumus | x 1210–1860, y 150–900 | Langkah rumus; langkah terbaru disorot |
| Area narasi / subtitle | x 200–1720, y 940–1050 | Dikosongkan dari objek |

Pada scene tanpa panel (S01, S04, S07, S08, S13, S21, S22, S25–S28) area visual boleh memakai lebar penuh.

## Rencana komponen Remotion (belum diimplementasikan)

| Komponen | Tugas | Scene |
|---|---|---|
| `Intro` | Judul dan peta metode | S01, S04 |
| `Graph2D` | Sumbu, kurva, arsiran, titik, garis ukur (SVG) | S02, S05, S06, S11, S12, S17–S19 |
| `RevolveAnimation` | Sapuan daerah atau irisan dengan sudut θ dari frame | S02, S06, S13, S20 |
| `Solid3D` | Benda utuh, potongan, irisan bertumpuk (Three.js) | S03, S07, S10, S13, S16 |
| `DiskSlice` | Irisan dan cakram | S06–S09 |
| `WasherSlice` | Irisan, cincin, R dan r | S12–S15 |
| `CylindricalShell` | Kulit tabung dan kulit bersarang | S19, S20, S23, S24 |
| `ShellUnroll` | Belah dan bentangkan | S21, S22 |
| `FormulaDerivation` | Rumus bertahap dengan sorotan warna | S03, S08, S09, S15, S22, S23 |
| `IntegralSteps` | Papan hitung | S10, S16, S24 |
| `MethodComparison` | Tiga kolom, tabel, diagram alur | S25, S26 |
| `Quiz`, `Outro` | Rangkuman, pertanyaan, penutup | S27, S28 |

Semua gerak harus dihitung dari `useCurrentFrame()` (bukan jam peramban atau `useFrame`), agar hasil render selalu sama.

## Spesifikasi geometri (wajib diikuti agar bentuk 3D benar)

θ ∈ [0, 2π] adalah sudut putar.

| Objek | Definisi |
|---|---|
| Kurva ilustrasi S02–S03 | f(x) = 1 + 0,4 sin(1,7x − 0,4), 0,4 ≤ x ≤ 3,8 (bukan dari PDF) |
| Jumlah irisan S03 | Σ π f(xᵢ)² Δx dengan xᵢ di ujung **kiri**: n = 6, 12, 24, 48 → 11,92; 11,76; 11,67; 11,63; nilai integral 11,59 |
| Benda cakram | (x, ρ cos θ, ρ sin θ), 0 ≤ x ≤ 1, 0 ≤ ρ ≤ √x |
| Cakram bertingkat S07, S10 | jari-jari √x di ujung **kanan** tiap irisan |
| Benda cincin | (x, ρ cos θ, ρ sin θ), 0 ≤ x ≤ 1, x² ≤ ρ ≤ x |
| Benda kulit tabung | (ρ cos θ, y, ρ sin θ), 0 ≤ ρ ≤ 2, 0 ≤ y ≤ 2ρ² − ρ³ |
| Satu kulit | jari-jari tengah r = 1,2; tinggi 1,152; tebal diperbesar ±0,1 |
| Kulit berhingga S24 | jari-jari tengah di **tengah** tiap selang, tebal 2/n |
| Contoh sumbu-y S10 | daerah 0 ≤ x ≤ y², 0 ≤ y ≤ 1 |

**Pembentangan kulit (S21–S22).** α ∈ [−π, π], tinggi y ∈ [0, h], posisi dalam tebal w ∈ [−dx/2, dx/2], kemajuan s ∈ [0, 1].

```text
untuk s < 1 :  ρ = r / (1 − s)          β = α (1 − s)
               X = (ρ + w) sin β
               Y = y
               Z = −r + ρ − (ρ + w) cos β
untuk s = 1 :  X = α r,   Y = y,   Z = −r − w
```

Saat s = 0 hasilnya kulit tabung; saat s = 1 lembaran dengan panjang tepat 2πr. Panjang busur lapisan tengah (w = 0) tetap 2πr selama animasi.


---

### S01 · Hook dan judul

**Durasi:** 31,3 dtk · **Mulai:** 00:00 · **Frame:** 0–939 · **Komponen:** Intro

![Sketsa S01](storyboard/S01.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 00:00 | 0 | 12,7 dtk | 4 benda putar berjajar, sumbu di tengah tiap benda | Kamera depan agak tinggi; benda muncul bergantian, berputar pelan |
| B | 00:12 | 380 | 17,7 dtk | Judul + subjudul + 'V = ?' | Benda mengecil ke latar; judul naik |
| transisi | 00:30 | 910 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S02 · Dari daerah datar menjadi benda putar

**Durasi:** 1 mnt 21,1 dtk · **Mulai:** 00:31 · **Frame:** 940–3372 · **Komponen:** Graph2D, RevolveAnimation

![Sketsa S02](storyboard/S02.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 00:31 | 940 | 18,6 dtk | Sumbu, kurva biru, titik berjalan dengan garis tinggi f(x) | Tampak depan (2D); kurva ditarik kiri → kanan |
| B | 00:49 | 1497 | 15,8 dtk | Arsiran daerah, garis x = a dan x = b | Arsiran mengisi dari a ke b |
| C | 01:05 | 1972 | 15,3 dtk | Daerah + panah melingkar + sudut θ | Kamera serong (1,5 dtk), lalu θ 0° → 360° |
| D | 01:21 | 2431 | 12,2 dtk | Benda utuh transparan, dua label istilah | Orbit pelan ±20° |
| E | 01:33 | 2797 | 18,2 dtk | Titik, jari-jari oranye, lingkaran lintasan, penampang | Penampang meluncur sepanjang sumbu |
| transisi | 01:51 | 3343 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S03 · Mengapa integral bisa menghitung volume

**Durasi:** 1 mnt 26,4 dtk · **Mulai:** 01:52 · **Frame:** 3373–5965 · **Komponen:** Solid3D, FormulaDerivation

![Sketsa S03](storyboard/S03.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 01:52 | 3373 | 11,8 dtk | Benda dengan bidang iris | Irisan membelah kiri → kanan |
| B | 02:04 | 3726 | 14,5 dtk | Satu irisan terangkat, label Δx | Sorot tebal merah muda |
| C | 02:18 | 4160 | 10,4 dtk | Semua irisan + penghitung Σ | Irisan menyala berurutan |
| D | 02:29 | 4472 | 16,9 dtk | n = 6, 12, 24, 48 dengan taksiran | Pergantian n halus; angka berubah |
| E | 02:46 | 4980 | 15,9 dtk | Rumus limit | Σ menjelma ∫, Δx menjelma dx |
| F | 03:01 | 5458 | 15,9 dtk | Rumus integral + arti simbol | Sorot ∫, dV, a, b bergantian |
| transisi | 03:17 | 5936 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S04 · Peta tiga metode

**Durasi:** 28,5 dtk · **Mulai:** 03:18 · **Frame:** 5966–6821 · **Komponen:** Intro (kartu metode)

![Sketsa S04](storyboard/S04.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 03:18 | 5966 | 10,4 dtk | Kartu cakram aktif | Kartu maju, objek berputar |
| B | 03:29 | 6278 | 5,8 dtk | Kartu cincin aktif | Sorotan pindah |
| C | 03:35 | 6453 | 11,3 dtk | Kartu kulit tabung aktif | Kartu cakram membesar untuk transisi |
| transisi | 03:46 | 6792 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S05 · Daerah yang akan diputar

**Durasi:** 1 mnt 00,9 dtk · **Mulai:** 03:47 · **Frame:** 6822–8648 · **Komponen:** Graph2D

![Sketsa S05](storyboard/S05.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 03:47 | 6822 | 12,2 dtk | Judul bagian, ikon 'tanpa celah' | Fade judul |
| B | 03:59 | 7188 | 14,6 dtk | Soal + grafik y = √x | Kurva ditarik 0 → 1 |
| C | 04:14 | 7625 | 19,6 dtk | Tiga titik uji + garis bantu | Titik muncul satu per satu |
| D | 04:33 | 8212 | 13,6 dtk | Arsiran; sisi bawah menyala | Garis sumbu berdenyut sekali |
| transisi | 04:47 | 8619 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S06 · Satu irisan menjadi satu cakram

**Durasi:** 56,2 dtk · **Mulai:** 04:48 · **Frame:** 8649–10334 · **Komponen:** DiskSlice, Graph2D

![Sketsa S06](storyboard/S06.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 04:48 | 8649 | 14,0 dtk | Irisan di x = 0,64 dengan label dx | Irisan menyempit |
| B | 05:02 | 9070 | 13,6 dtk | Panah √x dan tanda siku-siku | Sorot tinggi, lalu sudut |
| C | 05:15 | 9477 | 13,9 dtk | Grafik kiri, irisan menyapu di kanan | Kamera serong; θ berhenti di 90°, 180°, 270°, 360° |
| D | 05:29 | 9895 | 13,7 dtk | Cakram utuh | Orbit 30° memperlihatkan muka cakram |
| transisi | 05:43 | 10305 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S07 · Banyak cakram menyusun benda

**Durasi:** 37,4 dtk · **Mulai:** 05:44 · **Frame:** 10335–11457 · **Komponen:** DiskSlice, Solid3D

![Sketsa S07](storyboard/S07.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 05:44 | 10335 | 14,9 dtk | Satu cakram bergeser, jari-jari berubah | x: 0,15 → 0,95 |
| B | 05:59 | 10783 | 8,7 dtk | 8 cakram bertingkat | Muncul berurutan |
| C | 06:08 | 11043 | 12,8 dtk | 16 → 40 → mulus | Morf; kurva √x tetap di bidang depan |
| transisi | 06:20 | 11428 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S08 · Jari-jari dan luas penampang

**Durasi:** 1 mnt 13,5 dtk · **Mulai:** 06:21 · **Frame:** 11458–13663 · **Komponen:** DiskSlice, FormulaDerivation

![Sketsa S08](storyboard/S08.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 06:21 | 11458 | 16,4 dtk | Cakram besar + panah jari-jari | Zoom; jari-jari berputar |
| B | 06:38 | 11950 | 12,3 dtk | Lingkaran dipotong juring | Tampak depan 2D |
| C | 06:50 | 12319 | 12,4 dtk | Juring tersusun selang-seling | 8 → 16 → 48 juring |
| D | 07:03 | 12691 | 11,8 dtk | Diameter dan keliling diluruskan | Garis ±3,14 × diameter |
| E | 07:14 | 13044 | 19,7 dtk | Persegi panjang hampiran + A = πr² | Sorot alas πr lalu tinggi r |
| transisi | 07:34 | 13634 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S09 · Menurunkan rumus integral cakram

**Durasi:** 1 mnt 13,4 dtk · **Mulai:** 07:35 · **Frame:** 13664–15866 · **Komponen:** FormulaDerivation, DiskSlice

![Sketsa S09](storyboard/S09.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 07:35 | 13664 | 11,3 dtk | Cakram diekstrusi | Tebal tumbuh |
| B | 07:46 | 14003 | 9,1 dtk | dV = πr² dx | Warna rumus = warna objek |
| C | 07:55 | 14277 | 12,3 dtk | Substitusi r = √x | Simbol bertukar |
| D | 08:08 | 14646 | 17,3 dtk | Integral 0 → 1 | Bidang cakram menyapu, volume terisi |
| E | 08:25 | 15165 | 22,4 dtk | Rumus umum | Sorot π r², dx, a, b ↔ objek |
| transisi | 08:47 | 15837 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S10 · Menyelesaikan contoh cakram

**Durasi:** 2 mnt 11,7 dtk · **Mulai:** 08:48 · **Frame:** 15867–19818 · **Komponen:** IntegralSteps

![Sketsa S10](storyboard/S10.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 08:48 | 15867 | 16,8 dtk | Langkah 1 | Benda kecil kiri, papan kanan |
| B | 09:05 | 16372 | 8,2 dtk | (√x)² = x | Langkah lama meredup |
| C | 09:13 | 16618 | 16,4 dtk | Aturan pangkat | Kartu aturan masuk |
| D | 09:30 | 17110 | 13,7 dtk | x²/2 + cek turunan | Panah bolak-balik |
| E | 09:44 | 17520 | 10,4 dtk | Kurung siku + batas | Sorot 0 dan 1 |
| F | 09:54 | 17832 | 13,2 dtk | Substitusi batas | Angka terbang ke x |
| G | 10:07 | 18228 | 9,2 dtk | Hasil π/2 | Kotak hasil menyala |
| H | 10:16 | 18504 | 12,8 dtk | Tabung pembungkus | Tabung transparan muncul |
| I | 10:29 | 18887 | 19,1 dtk | n = 4, 10, 100 | Cakram bertingkat + angka |
| J | 10:48 | 19461 | 10,9 dtk | Versi sumbu-y: x = y² | Sumbu putar pindah ke tegak |
| transisi | 10:59 | 19789 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S11 · Daerah di antara dua kurva

**Durasi:** 1 mnt 16,5 dtk · **Mulai:** 11:00 · **Frame:** 19819–22113 · **Komponen:** Graph2D

![Sketsa S11](storyboard/S11.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 11:00 | 19819 | 9,9 dtk | Judul bagian | Fade |
| B | 11:10 | 20117 | 14,1 dtk | y = x lalu y = x² | Kurva digambar bergantian |
| C | 11:24 | 20541 | 21,8 dtk | Aljabar titik potong | Titik menyala saat disebut |
| D | 11:46 | 21196 | 17,3 dtk | Garis uji x = 0,5 | Naik dari sumbu |
| E | 12:03 | 21715 | 12,3 dtk | Daerah + celah | Celah berkedip dua kali |
| transisi | 12:16 | 22084 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S12 · Jari-jari luar dan jari-jari dalam

**Durasi:** 1 mnt 00,6 dtk · **Mulai:** 12:17 · **Frame:** 22114–23931 · **Komponen:** WasherSlice, Graph2D

![Sketsa S12](storyboard/S12.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 12:17 | 22114 | 12,7 dtk | Irisan di x = 0,6 | Zoom ringan |
| B | 12:29 | 22494 | 17,8 dtk | Panah R oranye | Tumbuh dari sumbu |
| C | 12:47 | 23027 | 16,4 dtk | Panah r hijau | Tumbuh dari sumbu |
| D | 13:03 | 23519 | 12,8 dtk | Irisan digeser, kurung R − r | x: 0,3 → 0,8 → 0,6 |
| transisi | 13:16 | 23902 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S13 · Rotasi: terbentuk cincin dan rongga

**Durasi:** 1 mnt 17,5 dtk · **Mulai:** 13:17 · **Frame:** 23932–26257 · **Komponen:** WasherSlice, RevolveAnimation, Solid3D

![Sketsa S13](storyboard/S13.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 13:17 | 23932 | 14,3 dtk | Irisan menyapu, dua lintasan | θ 0° → 360° |
| B | 13:32 | 24361 | 15,9 dtk | Cincin utuh, lubang disorot | Kamera hampir tegak lurus muka cincin |
| C | 13:47 | 24839 | 8,8 dtk | Seluruh daerah diputar | θ 0° → 360° |
| D | 13:56 | 25102 | 17,4 dtk | Potongan 3/4, rongga ungu | Kamera dari samping agak atas; seperempat (θ 0°–90°) terangkat |
| E | 14:14 | 25624 | 20,1 dtk | Benda utuh dilihat dari x = 1 | Orbit ke ujung terbuka (kamera di sisi +x) |
| transisi | 14:34 | 26228 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S14 · Luas penampang cincin

**Durasi:** 1 mnt 13,2 dtk · **Mulai:** 14:35 · **Frame:** 26258–28452 · **Komponen:** WasherSlice (2D)

![Sketsa S14](storyboard/S14.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 14:35 | 26258 | 10,9 dtk | Lingkaran R | Tampak depan |
| B | 14:46 | 26586 | 9,7 dtk | Lingkaran r keluar | Pindah ke samping |
| C | 14:55 | 26876 | 15,1 dtk | A = π(R² − r²) | Cincin menyala |
| D | 15:11 | 27330 | 13,7 dtk | Kartu jebakan | Tanda silang |
| E | 15:24 | 27740 | 22,8 dtk | Angka di x = 0,6 | Dua batang pembanding |
| transisi | 15:47 | 28423 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S15 · Menurunkan rumus integral cincin

**Durasi:** 1 mnt 07,1 dtk · **Mulai:** 15:48 · **Frame:** 28453–30465 · **Komponen:** FormulaDerivation, WasherSlice

![Sketsa S15](storyboard/S15.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 15:48 | 28453 | 8,1 dtk | Cincin diberi tebal | Ekstrusi dx |
| B | 15:56 | 28697 | 10,5 dtk | dV | Sorot tiga faktor |
| C | 16:07 | 29011 | 25,6 dtk | Rumus umum + syarat | Cincin berderet kiri → kanan |
| D | 16:32 | 29778 | 21,9 dtk | Substitusi R, r | Warna mengikuti objek |
| transisi | 16:54 | 30436 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S16 · Menyelesaikan contoh cincin

**Durasi:** 1 mnt 42,7 dtk · **Mulai:** 16:55 · **Frame:** 30466–33547 · **Komponen:** IntegralSteps, Solid3D

![Sketsa S16](storyboard/S16.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 16:55 | 30466 | 14,1 dtk | Antiturunan | Dua suku berwarna |
| B | 17:09 | 30890 | 12,3 dtk | Kurung siku | Satu langkah baru |
| C | 17:21 | 31259 | 10,5 dtk | Batas 1 dan 0 | Angka masuk |
| D | 17:32 | 31573 | 10,9 dtk | Penyebut 15 | Pecahan berubah |
| E | 17:43 | 31901 | 11,5 dtk | Hasil 2π/15 | Kotak menyala |
| F | 17:54 | 32245 | 14,6 dtk | Luar − rongga | Rongga ditarik keluar |
| G | 18:09 | 32682 | 18,3 dtk | Sumbu y = −1 | Sumbu turun, panah memanjang |
| H | 18:27 | 33231 | 9,6 dtk | Kartu versi dy | Fade |
| transisi | 18:37 | 33518 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S17 · Daerah dan batas integral

**Durasi:** 59,3 dtk · **Mulai:** 18:38 · **Frame:** 33548–35326 · **Komponen:** Graph2D

![Sketsa S17](storyboard/S17.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 18:38 | 33548 | 17,3 dtk | Soal + grafik | Kurva ditarik |
| B | 18:55 | 34067 | 7,7 dtk | Sumbu-y disorot | Panah melingkar |
| C | 19:03 | 34297 | 20,6 dtk | Faktorisasi | Titik potong menyala |
| D | 19:23 | 34914 | 12,8 dtk | Puncak | Garis bantu ke sumbu |
| transisi | 19:36 | 35297 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S18 · Mengapa metode cincin menyulitkan

**Durasi:** 45,1 dtk · **Mulai:** 19:37 · **Frame:** 35327–36679 · **Komponen:** Graph2D

![Sketsa S18](storyboard/S18.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 19:37 | 35327 | 8,6 dtk | Irisan mendatar y = 0,7 | Masuk dari kiri |
| B | 19:46 | 35584 | 15,0 dtk | Dua panah r dan R | Irisan naik-turun |
| C | 20:01 | 36035 | 10,0 dtk | 'x = ?' | Sorot persamaan |
| D | 20:11 | 36336 | 10,5 dtk | Irisan berganti tegak | Putar 90° |
| transisi | 20:21 | 36650 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S19 · Jari-jari, tinggi, dan ketebalan

**Durasi:** 55,1 dtk · **Mulai:** 20:22 · **Frame:** 36680–38333 · **Komponen:** CylindricalShell, Graph2D

![Sketsa S19](storyboard/S19.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 20:22 | 36680 | 9,0 dtk | Irisan vertikal x = 1,2 | Zoom ringan |
| B | 20:31 | 36951 | 10,9 dtk | Panah r | Dari sumbu-y |
| C | 20:42 | 37279 | 13,2 dtk | Panah h | Dari sumbu-x ke kurva |
| D | 20:55 | 37675 | 3,6 dtk | Label dx | Perbesaran kecil |
| E | 20:59 | 37782 | 17,4 dtk | Irisan digeser, angka hidup | x: 0,4 → 1,8 → 1,2 |
| transisi | 21:16 | 38304 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S20 · Rotasi menjadi kulit tabung

**Durasi:** 1 mnt 05,3 dtk · **Mulai:** 21:17 · **Frame:** 38334–40293 · **Komponen:** CylindricalShell, RevolveAnimation

![Sketsa S20](storyboard/S20.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 21:17 | 38334 | 15,8 dtk | Irisan menyapu | Kamera serong; θ 0° → 360° (5 dtk) |
| B | 21:33 | 38807 | 10,0 dtk | Kulit utuh | Orbit |
| C | 21:43 | 39108 | 12,4 dtk | Tampak atas lalu samping | Garis r, dx, h menempel pada objek |
| D | 21:56 | 39480 | 10,9 dtk | Beberapa kulit | Muncul dari x berbeda |
| E | 22:06 | 39808 | 15,2 dtk | 6 → 14 kulit → mulus | Seperempat dibuang agar lapisan tampak |
| transisi | 22:22 | 40264 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S21 · Membelah dan membentangkan kulit tabung

**Durasi:** 44,2 dtk · **Mulai:** 22:23 · **Frame:** 40294–41618 · **Komponen:** ShellUnroll

![Sketsa S21](storyboard/S21.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 22:23 | 40294 | 9,7 dtk | Satu kulit besar | Yang lain memudar |
| B | 22:32 | 40584 | 6,4 dtk | Tepi atas oranye | Lingkaran digambar |
| C | 22:39 | 40776 | 6,9 dtk | Garis belah | Turun dari atas |
| D | 22:46 | 40984 | 10,0 dtk | Pembentangan | s: 0 → 1 selama 7 dtk |
| E | 22:56 | 41285 | 10,1 dtk | Lembaran rata | Serong sedikit, tebal tampak |
| transisi | 23:06 | 41589 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S22 · Mengapa keliling × tinggi × tebal

**Durasi:** 1 mnt 38,3 dtk · **Mulai:** 23:07 · **Frame:** 41619–44567 · **Komponen:** ShellUnroll, FormulaDerivation

![Sketsa S22](storyboard/S22.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 23:07 | 41619 | 22,1 dtk | Gulung ulang lalu bentang; panah panjang | Tepi lingkaran menjadi garis |
| B | 23:29 | 42283 | 10,1 dtk | Panah h dan dx | Satu per satu |
| C | 23:39 | 42587 | 15,7 dtk | dV tersusun | Faktor terbang dari panah ke rumus |
| D | 23:55 | 43057 | 18,2 dtk | Cincin tampak atas | Sorot r luar, r dalam |
| E | 24:13 | 43603 | 17,4 dtk | Faktorisasi + rata-rata | Lingkaran tengah muncul |
| F | 24:30 | 44125 | 13,8 dtk | Hasil eksak | Rumus menyala |
| transisi | 24:44 | 44538 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S23 · Menurunkan rumus integral kulit tabung

**Durasi:** 1 mnt 26,4 dtk · **Mulai:** 24:45 · **Frame:** 44568–47159 · **Komponen:** FormulaDerivation, CylindricalShell

![Sketsa S23](storyboard/S23.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 24:45 | 44568 | 10,5 dtk | Data soal | Panah r, h menyala |
| B | 24:56 | 44882 | 11,8 dtk | dV | Substitusi berwarna |
| C | 25:07 | 45237 | 13,3 dtk | Kulit tumbuh 0 → 2 | Dari dalam ke luar |
| D | 25:21 | 45636 | 19,2 dtk | Mengapa bukan −2 | Irisan x = 1,2 berputar ke −1,2 |
| E | 25:40 | 46212 | 12,3 dtk | Integral | Fade |
| F | 25:52 | 46581 | 18,3 dtk | Rumus umum | Sorot tiap faktor |
| transisi | 26:11 | 47130 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S24 · Menyelesaikan contoh kulit tabung

**Durasi:** 2 mnt 14,4 dtk · **Mulai:** 26:12 · **Frame:** 47160–51192 · **Komponen:** IntegralSteps, CylindricalShell

![Sketsa S24](storyboard/S24.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 26:12 | 47160 | 6,8 dtk | Konstanta 2π | Langkah 1 |
| B | 26:18 | 47365 | 13,7 dtk | Distribusi x | Garis lengkung |
| C | 26:32 | 47775 | 10,9 dtk | Integral baru | Langkah lama redup |
| D | 26:43 | 48103 | 16,5 dtk | Antiturunan | Dua suku |
| E | 26:59 | 48597 | 12,3 dtk | Kurung siku | Sorot batas |
| F | 27:12 | 48966 | 18,8 dtk | x = 2 | Angka masuk |
| G | 27:30 | 49529 | 12,3 dtk | 40/5 − 32/5 | Pecahan berubah |
| H | 27:43 | 49898 | 14,3 dtk | 16π/5 | Kotak menyala |
| I | 27:57 | 50327 | 18,3 dtk | n = 4, 8, 40 | Kulit bertambah |
| J | 28:15 | 50876 | 9,6 dtk | Versi sumbu-x | Kulit rebah |
| transisi | 28:25 | 51163 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S25 · Tiga metode berdampingan

**Durasi:** 1 mnt 09,1 dtk · **Mulai:** 28:26 · **Frame:** 51193–53266 · **Komponen:** MethodComparison

![Sketsa S25](storyboard/S25.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 28:26 | 51193 | 10,5 dtk | Tiga irisan 2D | Muncul serempak |
| B | 28:36 | 51507 | 15,6 dtk | Label posisi dan arah | Sorot per kolom |
| C | 28:52 | 51974 | 12,3 dtk | Rotasi serempak | θ 0° → 360° (5 dtk) |
| D | 29:04 | 52343 | 14,1 dtk | Baris lubang | Kamera mini menengok rongga |
| E | 29:18 | 52767 | 15,7 dtk | Baris komponen | Sorot per kolom |
| transisi | 29:34 | 53237 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S26 · Kapan memakai metode yang mana

**Durasi:** 1 mnt 10,5 dtk · **Mulai:** 29:35 · **Frame:** 53267–55381 · **Komponen:** MethodComparison

![Sketsa S26](storyboard/S26.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 29:35 | 53267 | 15,0 dtk | Tabel sumbu-x | Sel menyala |
| B | 29:50 | 53718 | 11,0 dtk | Tabel sumbu-y | Sel menyala |
| C | 30:01 | 54049 | 17,8 dtk | Diagram alur: cakram / cincin | Titik cahaya menelusuri |
| D | 30:19 | 54584 | 9,6 dtk | Cabang kulit tabung | Titik pindah cabang |
| E | 30:29 | 54871 | 16,0 dtk | Dua cara, satu hasil | Dua angka bertemu |
| transisi | 30:45 | 55352 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S27 · Rangkuman konsep dan rumus

**Durasi:** 1 mnt 00,0 dtk · **Mulai:** 30:46 · **Frame:** 55382–57182 · **Komponen:** Outro

![Sketsa S27](storyboard/S27.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 30:46 | 55382 | 12,3 dtk | Ide besar V = ∫dV | Fade |
| B | 30:58 | 55751 | 11,0 dtk | Kartu cakram | Mini-rotasi |
| C | 31:09 | 56082 | 13,3 dtk | Kartu cincin | Mini-rotasi |
| D | 31:22 | 56481 | 11,9 dtk | Kartu kulit | Mini-rotasi |
| E | 31:34 | 56839 | 10,5 dtk | Tiga hasil contoh | Hasil menyala berurutan |
| transisi | 31:45 | 57153 | 1,0 dtk | Lihat butir 7 di naskah | — |

---

### S28 · Uji pemahaman dan penutup

**Durasi:** 1 mnt 58,6 dtk · **Mulai:** 31:46 · **Frame:** 57183–60741 · **Komponen:** Quiz, Outro

![Sketsa S28](storyboard/S28.png)

| Shot | Waktu | Frame awal | Durasi | Isi layar | Kamera, gerak, sorotan |
|---|---|---|---|---|---|
| A | 31:46 | 57183 | 7,2 dtk | Ajakan | Kartu masuk |
| B | 31:53 | 57399 | 13,6 dtk | Soal 1 + hitung mundur 6 dtk | Lingkaran mundur |
| C | 32:06 | 57806 | 6,8 dtk | Jawaban 1 | Kartu membalik |
| D | 32:13 | 58011 | 16,9 dtk | Soal 2 + hitung mundur 8 dtk | Gambar kerucut belum tampak |
| E | 32:30 | 58519 | 10,9 dtk | Jawaban 2 + kerucut | Rotasi y = x |
| F | 32:41 | 58847 | 13,1 dtk | Soal 3 + 6 dtk | Lingkaran mundur |
| G | 32:54 | 59241 | 4,1 dtk | Jawaban 3 | Sorot tiga faktor |
| H | 32:58 | 59365 | 17,4 dtk | Soal 4 + 8 dtk | Lingkaran mundur |
| I | 33:16 | 59887 | 11,0 dtk | Jawaban 4 | Kartu membalik |
| J | 33:27 | 60218 | 16,5 dtk | Tantangan + salam | Fade ke gelap |
| transisi | 33:43 | 60712 | 1,0 dtk | Lihat butir 7 di naskah | — |
