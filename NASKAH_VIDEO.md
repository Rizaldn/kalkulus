# NASKAH VIDEO
# Aplikasi Integral untuk Volume Benda Putar

**Sumber utama:** PDF *Materi Aplikasi Integral: Volume Benda Putar* (3 halaman)
**Target:** mahasiswa semester awal yang belum memahami materi
**Format video:** 1920 × 1080, 30 FPS, 16:9
**Pasangan dokumen:** `STORYBOARD.md` dan `STORYBOARD.pdf`

<!--T-->
## Ringkasan durasi

| Bagian | Scene | Mulai | Durasi | Frame |
|---|---|---|---|---|
| Pembukaan | S01–S04 | 00:00 | 3 mnt 47,4 dtk | 6822 |
| Bagian 1: Cakram | S05–S10 | 03:47 | 7 mnt 13,2 dtk | 12997 |
| Bagian 2: Cincin | S11–S16 | 11:00 | 7 mnt 37,6 dtk | 13729 |
| Bagian 3: Kulit tabung | S17–S24 | 18:38 | 9 mnt 48,2 dtk | 17645 |
| Bagian 4: Perbandingan | S25–S26 | 28:26 | 2 mnt 19,6 dtk | 4189 |
| Penutup | S27–S28 | 30:46 | 2 mnt 58,7 dtk | 5360 |
| **Total** | **28 scene** | | **33 mnt 44,7 dtk** | **60742** |

Asumsi: kecepatan bicara 2,2 kata/detik (sekitar 132 kata/menit), jeda sesuai tanda [jeda n], 0,3 detik antar potongan narasi, dan 1 detik transisi per scene. Narasi berjumlah 3503 kata dengan 360 detik jeda terencana. Angka ini **estimasi**; sesuaikan setelah suara narasi direkam.

| Scene | Judul | Mulai | Durasi |
|---|---|---|---|
| S01 | Hook dan judul | 00:00 | 31,3 dtk |
| S02 | Dari daerah datar menjadi benda putar | 00:31 | 1 mnt 21,1 dtk |
| S03 | Mengapa integral bisa menghitung volume | 01:52 | 1 mnt 26,4 dtk |
| S04 | Peta tiga metode | 03:18 | 28,5 dtk |
| S05 | Daerah yang akan diputar | 03:47 | 1 mnt 00,9 dtk |
| S06 | Satu irisan menjadi satu cakram | 04:48 | 56,2 dtk |
| S07 | Banyak cakram menyusun benda | 05:44 | 37,4 dtk |
| S08 | Jari-jari dan luas penampang | 06:21 | 1 mnt 13,5 dtk |
| S09 | Menurunkan rumus integral cakram | 07:35 | 1 mnt 13,4 dtk |
| S10 | Menyelesaikan contoh cakram | 08:48 | 2 mnt 11,7 dtk |
| S11 | Daerah di antara dua kurva | 11:00 | 1 mnt 16,5 dtk |
| S12 | Jari-jari luar dan jari-jari dalam | 12:17 | 1 mnt 00,6 dtk |
| S13 | Rotasi: terbentuk cincin dan rongga | 13:17 | 1 mnt 17,5 dtk |
| S14 | Luas penampang cincin | 14:35 | 1 mnt 13,2 dtk |
| S15 | Menurunkan rumus integral cincin | 15:48 | 1 mnt 07,1 dtk |
| S16 | Menyelesaikan contoh cincin | 16:55 | 1 mnt 42,7 dtk |
| S17 | Daerah dan batas integral | 18:38 | 59,3 dtk |
| S18 | Mengapa metode cincin menyulitkan | 19:37 | 45,1 dtk |
| S19 | Jari-jari, tinggi, dan ketebalan | 20:22 | 55,1 dtk |
| S20 | Rotasi menjadi kulit tabung | 21:17 | 1 mnt 05,3 dtk |
| S21 | Membelah dan membentangkan kulit tabung | 22:23 | 44,2 dtk |
| S22 | Mengapa keliling × tinggi × tebal | 23:07 | 1 mnt 38,3 dtk |
| S23 | Menurunkan rumus integral kulit tabung | 24:45 | 1 mnt 26,4 dtk |
| S24 | Menyelesaikan contoh kulit tabung | 26:12 | 2 mnt 14,4 dtk |
| S25 | Tiga metode berdampingan | 28:26 | 1 mnt 09,1 dtk |
| S26 | Kapan memakai metode yang mana | 29:35 | 1 mnt 10,5 dtk |
| S27 | Rangkuman konsep dan rumus | 30:46 | 1 mnt 00,0 dtk |
| S28 | Uji pemahaman dan penutup | 31:46 | 1 mnt 58,6 dtk |
<!--/T-->

---

## A. Analisis PDF

### A.1 Isi dan pemetaannya ke scene

| Bagian PDF | Isi pokok | Scene |
|---|---|---|
| Pengantar | Definisi benda putar dan sumbu putar; irisan tipis dijumlahkan dengan integral tentu | S01–S04 |
| 1.1 Metode cakram | Syarat pemakaian, A = πr², rumus untuk sumbu-x dan sumbu-y, contoh y = √x | S05–S10 |
| 1.2 Metode cincin | A = π(R² − r²), rumus untuk sumbu-x dan sumbu-y, catatan sumbu y = k atau x = h, contoh y = x dan y = x² | S11–S16 |
| 2.1 Konsep kulit tabung | Irisan sejajar sumbu; panjang = 2π × jari-jari, tinggi = h, tebal = dx atau dy | S17–S22 |
| 2.2 Rumus dan contoh kulit tabung | Rumus untuk sumbu-y dan sumbu-x, contoh y = 2x² − x³ | S23–S24 |
| 3 Ringkasan perbandingan | Posisi irisan, kondisi benda, variabel integral, rumus dasar | S25–S28 |

### A.2 Hasil pemeriksaan perhitungan

Ketiga hasil di PDF **benar**. Masing-masing dihitung ulang dengan pecahan eksak dan integrasi numerik, lalu diuji silang dengan metode yang berbeda.

| Contoh | Hasil PDF | Nilai desimal | Uji silang | Status |
|---|---|---|---|---|
| Cakram: y = √x, sumbu-x | π/2 | 1,5708 | Kulit tabung: ∫₀¹ 2πy(1 − y²) dy | Cocok |
| Cincin: y = x dan y = x², sumbu-x | 2π/15 | 0,4189 | Kulit tabung: ∫₀¹ 2πy(√y − y) dy, serta π/3 − π/5 | Cocok |
| Kulit tabung: y = 2x² − x³, sumbu-y | 16π/5 | 10,0531 | Metode cincin dengan akar persamaan kubik dicari secara numerik | Cocok |

### A.3 Catatan ketelitian (dipakai dalam naskah)

1. PDF menulis metode cakram dipakai ketika "seluruh batas daerah menempel pada sumbu putar". Maksud yang tepat: **daerah menempel penuh pada sumbu di sepanjang selang**, sehingga tidak ada celah. Batas lainnya (kurva) tentu tidak menempel.
2. Rumus cincin berlaku bila f(x) ≥ g(x) ≥ 0, yaitu kedua kurva berada di sisi yang sama dari sumbu putar.
3. Rumus kulit tabung mengandaikan f(x) ≥ 0 dan a ≥ 0.
4. Pada contoh cincin, R = r di x = 0 dan x = 1. Jadi tebal cincin menjadi nol di kedua ujung, dan bentuk 3D-nya **bukan pipa**.
5. Pada contoh kulit tabung, benda berbentuk kubah dengan cekungan di tengah: tingginya nol di sumbu, maksimum 32/27 di x = 4/3, lalu nol lagi di x = 2.

### A.4 Materi tambahan di luar PDF

Ditambahkan agar pemula paham asal-usul rumus. Semuanya matematika standar, dan bisa dihapus bila presentasi harus sama persis dengan PDF.

| Tambahan | Scene |
|---|---|
| Jumlah irisan berhingga menuju integral | S03 |
| Asal luas lingkaran πr² (juring disusun ulang) | S08 |
| Aturan pangkat dan evaluasi batas | S10 |
| Pengecekan hasil dengan irisan berhingga | S10, S24 |
| Jebakan π(R − r)² | S14 |
| Contoh sumbu putar y = −1 (menjabarkan catatan PDF) | S16 |
| Bukti eksak volume kulit tabung | S22 |
| Contoh cincin dihitung ulang dengan kulit tabung | S26 |
| Pertanyaan uji pemahaman | S28 |

---

## B. Panduan membaca naskah

- **[A], [B], [C]** adalah potongan narasi. Setiap potongan sama dengan satu *shot* di storyboard.
- **[jeda 2]** berarti diam 2 detik supaya penonton sempat mengamati. Tanda ini tidak dibacakan.
- Narasi ditulis seperti diucapkan ("x kuadrat", bukan x²). Simbol matematika ada di bagian *Rumus / teks di layar*.
- **Warna tetap** di seluruh video:

| Objek | Warna |
|---|---|
| Kurva utama | Biru `#4CC9F0` |
| Kurva kedua | Ungu `#B794FF` |
| Sumbu putar | Kuning `#FFD166` (putus-putus) |
| Jari-jari r, jari-jari luar R, keliling 2πr | Oranye `#FFA53D` |
| Jari-jari dalam r, tinggi h | Hijau `#3DDC97` |
| Ketebalan dx / Δx | Merah muda `#FF6B9D` |

---

# PEMBUKAAN

## S01 · Hook dan judul

**1. Nomor scene:** S01 (Pembukaan)

**2. Estimasi durasi:** 31,3 dtk · mulai 00:00 · frame 0–939 (940 frame)

**3. Narasi lengkap**

> **[A]** Coba lihat benda-benda di sekitarmu: gelas, vas bunga, mangkuk, atau kubah. Bentuknya melengkung, tetapi punya satu kesamaan. Kalau diputar pada porosnya, bentuknya tetap terlihat sama. [jeda 1]
>
> **[B]** Pertanyaannya, bagaimana cara menghitung volume benda melengkung seperti ini? Rumus balok atau tabung saja jelas tidak cukup. Di video ini kita akan memakai integral. Tujuannya bukan menghafal rumus, tetapi paham dari mana setiap rumus itu datang. [jeda 1]

**4. Visual yang harus muncul**
- (A) Empat benda putar sederhana (gelas, vas, mangkuk, kubah) sebagai permukaan 3D polos.
- (B) Judul "Aplikasi Integral untuk Volume Benda Putar" dan subjudul "Cakram · Cincin · Kulit Tabung".

**5. Animasi yang terjadi**
- (A) Setiap benda muncul bergantian sambil berputar pelan pada porosnya; sumbu kuning putus-putus muncul di tengahnya.
- (B) Benda mengecil ke latar; judul naik perlahan; tanda tanya "V = ?" berdenyut sekali.

**6. Rumus / teks di layar**
```text
APLIKASI INTEGRAL UNTUK VOLUME BENDA PUTAR
V = ?
```

**7. Transisi ke scene berikutnya:** Vas memudar menjadi garis profilnya, lalu garis itu menjadi kurva pada grafik S02.

---

## S02 · Dari daerah datar menjadi benda putar

**1. Nomor scene:** S02 (Pembukaan)

**2. Estimasi durasi:** 1 mnt 21,1 dtk · mulai 00:31 · frame 940–3372 (2433 frame)

**3. Narasi lengkap**

> **[A]** Kita mulai dari bidang datar. Garis mendatar ini sumbu x, garis tegak ini sumbu y. Lalu ada sebuah kurva, y sama dengan f x. Artinya, di setiap posisi x, nilai f x menunjukkan tinggi kurva di tempat itu. [jeda 1]
>
> **[B]** Daerah yang diarsir ini dibatasi oleh kurva, sumbu x, garis x sama dengan a, dan garis x sama dengan b. Daerah ini datar, dua dimensi. Dia punya luas, tetapi belum punya volume. [jeda 1]
>
> **[C]** Sekarang jadikan sumbu x sebagai poros, lalu putar daerah tadi satu putaran penuh, tiga ratus enam puluh derajat. Perhatikan jejak yang ditinggalkannya. [jeda 5]
>
> **[D]** Nah, ruang yang disapu oleh daerah itu membentuk benda tiga dimensi. Inilah yang disebut benda putar. Garis tempat daerah itu berputar disebut sumbu putar. [jeda 1]
>
> **[E]** Amati satu titik pada kurva. Saat berputar, titik itu bergerak membentuk lingkaran. Jaraknya ke sumbu putar menjadi jari-jari lingkaran. Jadi kalau benda ini dipotong tegak lurus sumbu x, permukaan potongannya, yang disebut penampang, berbentuk lingkaran. [jeda 2]

**4. Visual yang harus muncul**
- (A) Sumbu x dan y, kurva biru, titik bergerak pada kurva dengan garis tinggi f(x).
- (B) Daerah diarsir, garis batas x = a dan x = b, label "daerah (2D)".
- (C) Daerah yang sama dalam ruang 3D, panah melingkar, penunjuk sudut θ.
- (D) Benda putar utuh transparan; label "benda putar" dan "sumbu putar".
- (E) Satu titik, garis jari-jari oranye, lingkaran lintasan, bidang penampang.

**5. Animasi yang terjadi**
- (A) Sumbu digambar, kurva ditarik dari kiri ke kanan, titik menyusuri kurva.
- (B) Daerah terisi dari x = a ke x = b.
- (C) Kamera pindah dari tampak depan ke tampak serong, **baru kemudian** daerah menyapu θ dari 0° sampai 360°.
- (D) Kamera mengorbit sedikit agar bentuk ruang terasa.
- (E) Titik berputar sambil membawa garis jari-jari; bidang penampang meluncur sepanjang sumbu x dan lingkarannya membesar atau mengecil sesuai f(x).

**6. Rumus / teks di layar**
```text
y = f(x),   a ≤ x ≤ b
θ : 0° → 360°
Benda putar (solid of revolution)
jari-jari = f(x)
```

**7. Transisi ke scene berikutnya:** Penampang berhenti di tengah, kamera tetap, lalu seluruh benda terbagi menjadi enam irisan.

---

## S03 · Mengapa integral bisa menghitung volume

**1. Nomor scene:** S03 (Pembukaan)

**2. Estimasi durasi:** 1 mnt 26,4 dtk · mulai 01:52 · frame 3373–5965 (2593 frame)

**3. Narasi lengkap**

> **[A]** Lalu berapa volumenya? Karena sisinya melengkung, tidak ada rumus bangun ruang biasa yang langsung cocok. Triknya, kita iris benda ini menjadi potongan-potongan tipis. [jeda 1]
>
> **[B]** Setiap potongan hampir menyerupai tabung pendek. Volume tabung gampang dihitung, yaitu luas alas dikali tebal. Tebal tiap potongan kita sebut delta x, artinya selisih atau potongan kecil dari x. [jeda 1]
>
> **[C]** Kalau volume semua potongan dijumlahkan, kita mendapat taksiran volume benda. Taksiran, karena tepi potongan yang rata belum pas mengikuti lengkungan. [jeda 1]
>
> **[D]** Sekarang kita buat irisannya makin tipis: enam potong, lalu dua belas, dua puluh empat, empat puluh delapan. Lihat, bentuk tangganya makin halus, dan angka taksirannya makin dekat ke volume sebenarnya. [jeda 3]
>
> **[E]** Ketika tebal irisan menuju nol dan banyaknya irisan menuju tak hingga, penjumlahan itu menjadi integral. Lambang integral yang panjang ini sebenarnya berasal dari huruf S, singkatan dari sum, atau jumlah. [jeda 2]
>
> **[F]** Jadi bacanya begini: jumlahkan semua volume super tipis, de V, mulai dari batas a sampai batas b. Ingat satu resep ini sepanjang video. Pertama, cari volume satu irisan. Kedua, integralkan. [jeda 2]

**4. Visual yang harus muncul**
- (A) Benda putar S02 dengan bidang iris.
- (B) Satu irisan ditarik keluar, label Δx pada tebalnya.
- (C) Semua irisan sebagai tabung pendek, penghitung "Σ ΔV ≈ …".
- (D) Penghitung n, taksiran, dan nilai acuan.
- (E) Rumus limit.
- (F) Rumus integral dengan keterangan tiap simbol.

**5. Animasi yang terjadi**
- (A) Irisan membelah benda dari kiri ke kanan.
- (B) Satu irisan terangkat dan disorot.
- (C) Irisan menyala satu per satu mengikuti penjumlahan.
- (D) n berubah 6 → 12 → 24 → 48; angka taksiran dihitung **dari kurva yang sama**, bukan angka karangan.
- (E) Tanda Σ berubah bentuk menjadi ∫, Δx menjadi dx.
- (F) Tiap simbol disorot bergantian saat disebut.

**6. Rumus / teks di layar**
```text
ΔV ≈ (luas alas) × Δx
V ≈ Σ ΔVᵢ
V = lim (Δx → 0) Σ ΔV
V = ∫ₐᵇ dV
Resep: (1) volume satu irisan  (2) integralkan
```

**7. Transisi ke scene berikutnya:** Irisan menyatu kembali; layar terbagi menjadi tiga kolom.

---

## S04 · Peta tiga metode

**1. Nomor scene:** S04 (Pembukaan)

**2. Estimasi durasi:** 28,5 dtk · mulai 03:18 · frame 5966–6821 (856 frame)

**3. Narasi lengkap**

> **[A]** Bentuk irisannya bisa berbeda-beda, dan dari situlah lahir tiga metode. Yang pertama metode cakram. Irisannya seperti koin pipih yang penuh. [jeda 1]
>
> **[B]** Yang kedua metode cincin. Irisannya seperti cakram yang tengahnya berlubang. [jeda 1]
>
> **[C]** Yang ketiga metode kulit tabung. Irisannya seperti pipa berdinding sangat tipis. Kita bahas satu per satu, pelan-pelan, mulai dari yang paling sederhana. [jeda 1]

**4. Visual yang harus muncul**
- Tiga kartu berdampingan: cakram, cincin, kulit tabung, masing-masing dengan nama Indonesia dan Inggris.

**5. Animasi yang terjadi**
- (A)–(C) Kartu yang sedang disebut maju dan menyala; kartu lain redup. Objek 3D di dalamnya berputar pelan.

**6. Rumus / teks di layar**
```text
1. Cakram (Disk)
2. Cincin (Washer)
3. Kulit Tabung (Cylindrical Shells)
```

**7. Transisi ke scene berikutnya:** Kartu cakram membesar memenuhi layar menjadi judul Bagian 1.

---

# BAGIAN 1 · METODE CAKRAM

## S05 · Daerah yang akan diputar

**1. Nomor scene:** S05 (Cakram)

**2. Estimasi durasi:** 1 mnt 00,9 dtk · mulai 03:47 · frame 6822–8648 (1827 frame)

**3. Narasi lengkap**

> **[A]** Metode cakram dipakai ketika daerah yang diputar menempel penuh pada sumbu putar. Karena tidak ada celah, benda yang terbentuk padat, tanpa lubang di tengahnya. [jeda 1]
>
> **[B]** Contoh soalnya: daerah di bawah kurva y sama dengan akar x, dari x sama dengan nol sampai x sama dengan satu, diputar mengelilingi sumbu x. Berapa volumenya? [jeda 2]
>
> **[C]** Kita kenali dulu kurvanya. Di x sama dengan nol, tingginya nol. Di x sama dengan nol koma dua lima, tingginya akar dari nol koma dua lima, yaitu nol koma lima. Dan di x sama dengan satu, tingginya satu. [jeda 2]
>
> **[D]** Daerah di bawah kurva inilah yang akan kita putar. Perhatikan sisi bawahnya: menempel tepat pada sumbu x, dari ujung ke ujung. Itu tanda bahwa metode cakram cocok. [jeda 1]

**4. Visual yang harus muncul**
- (A) Judul bagian dan ilustrasi kecil "tidak ada celah".
- (B) Soal di bagian atas layar; grafik y = √x pada [0, 1].
- (C) Tiga titik (0, 0), (0,25; 0,5), (1, 1).
- (D) Daerah diarsir; sisi bawah menyala kuning.

**5. Animasi yang terjadi**
- (B) Kurva ditarik dari x = 0 ke x = 1.
- (C) Titik muncul satu per satu bersama garis bantu ke sumbu.
- (D) Arsiran mengisi daerah; garis sumbu berdenyut sekali.

**6. Rumus / teks di layar**
```text
y = √x,   0 ≤ x ≤ 1,   diputar pada sumbu-x
(0, 0)   (0,25 ; 0,5)   (1, 1)
```

**7. Transisi ke scene berikutnya:** Kamera tetap; satu irisan tipis muncul di dalam daerah.

---

## S06 · Satu irisan menjadi satu cakram

**1. Nomor scene:** S06 (Cakram)

**2. Estimasi durasi:** 56,2 dtk · mulai 04:48 · frame 8649–10334 (1686 frame)

**3. Narasi lengkap**

> **[A]** Ambil satu irisan vertikal yang sangat tipis di posisi x. Lebarnya kita sebut de x. Saking tipisnya, tinggi irisan boleh dianggap sama dari sisi kiri sampai sisi kanan. [jeda 1]
>
> **[B]** Tinggi irisan ini sama dengan tinggi kurva, yaitu akar x. Perhatikan juga arahnya. Irisan ini berdiri tegak lurus terhadap sumbu putar, artinya membentuk sudut sembilan puluh derajat. [jeda 1]
>
> **[C]** Sekarang putar hanya irisan ini mengelilingi sumbu x. Seperempat putaran. [jeda 1] Setengah putaran. [jeda 1] Tiga perempat putaran. [jeda 1] Dan satu putaran penuh. [jeda 2]
>
> **[D]** Jejaknya membentuk lingkaran penuh yang punya sedikit ketebalan. Bentuk seperti koin inilah yang kita sebut cakram. Atau kalau mau lebih formal, tabung yang sangat pendek. [jeda 2]

**4. Visual yang harus muncul**
- (A) Irisan oranye selebar dx, tanda ukur lebar.
- (B) Garis tinggi √x dan tanda sudut siku-siku pada sumbu.
- (C) Irisan 3D menyapu sektor; label sudut θ.
- (D) Cakram utuh.

**5. Animasi yang terjadi**
- (A) Irisan lebar menyempit menjadi tipis.
- (C) Kamera miring ke tampak serong, lalu θ: 0° → 90° → 180° → 270° → 360° selaras dengan narasi.
- (D) Kamera mengorbit agar permukaan bundar cakram terlihat.

**6. Rumus / teks di layar**
```text
lebar irisan = dx
tinggi irisan = √x
irisan ⟂ sumbu putar
θ = 90°, 180°, 270°, 360°
```

**7. Transisi ke scene berikutnya:** Cakram mengecil sedikit; cakram-cakram lain muncul di posisi x berbeda.

---

## S07 · Banyak cakram menyusun benda

**1. Nomor scene:** S07 (Cakram)

**2. Estimasi durasi:** 37,4 dtk · mulai 05:44 · frame 10335–11457 (1123 frame)

**3. Narasi lengkap**

> **[A]** Setiap irisan di posisi x yang berbeda menghasilkan cakramnya sendiri. Di dekat x sama dengan nol cakramnya kecil. Makin ke kanan, akar x makin besar, jadi cakramnya juga makin besar. [jeda 1]
>
> **[B]** Susun banyak cakram berdampingan, dan bentuk bendanya mulai kelihatan. Awalnya masih bertingkat seperti tangga. [jeda 2]
>
> **[C]** Tetapi makin tipis cakramnya dan makin banyak jumlahnya, permukaannya makin halus, sampai menjadi benda padat yang mulus, mirip kubah yang direbahkan. [jeda 3]

**4. Visual yang harus muncul**
- Cakram pada beberapa posisi; benda bertingkat; benda mulus transparan dengan kurva y = √x tetap terlihat di bidang depan.

**5. Animasi yang terjadi**
- (A) Satu cakram bergeser dari x = 0,15 ke x = 0,95, jari-jarinya mengikuti √x.
- (B) Delapan cakram muncul berurutan.
- (C) Jumlah cakram 8 → 16 → 40 → permukaan mulus.

**6. Rumus / teks di layar**
```text
jari-jari berubah mengikuti √x
n = 8 → 16 → 40 → ∞
```

**7. Transisi ke scene berikutnya:** Benda memudar; satu cakram ditarik keluar dan diperbesar.

---

## S08 · Jari-jari dan luas penampang

**1. Nomor scene:** S08 (Cakram)

**2. Estimasi durasi:** 1 mnt 13,5 dtk · mulai 06:21 · frame 11458–13663 (2206 frame)

**3. Narasi lengkap**

> **[A]** Kita perbesar satu cakram. Jari-jari adalah jarak dari pusat lingkaran ke tepinya. Pusat cakram ini ada tepat di sumbu putar, dan tepinya ada di kurva. Maka jari-jarinya sama dengan akar x. [jeda 2]
>
> **[B]** Untuk volume, kita butuh luas lingkaran, yaitu pi r kuadrat. Tapi dari mana rumus itu? Potong lingkaran menjadi juring-juring, mirip potongan pizza. [jeda 2]
>
> **[C]** Lalu susun berselang-seling, satu menghadap ke atas, satu menghadap ke bawah. Kalau juringnya diperbanyak, susunan ini makin mirip persegi panjang. [jeda 3]
>
> **[D]** Sekarang ingat arti pi. Pi adalah keliling lingkaran dibagi diameternya, kira-kira tiga koma satu empat. Jadi keliling lingkaran sama dengan dua pi r. [jeda 1]
>
> **[E]** Tinggi persegi panjang tadi mendekati r. Alasnya hanya setengah keliling, karena setengah lengkungan ada di atas dan setengahnya di bawah. Jadi alasnya pi r. Alas dikali tinggi: pi r dikali r, sama dengan pi r kuadrat. [jeda 3]

**4. Visual yang harus muncul**
- (A) Cakram tampak serong; garis jari-jari oranye dari pusat ke tepi.
- (B)–(C) Lingkaran 2D terpotong menjadi juring, lalu tersusun.
- (D) Lingkaran dengan diameter, dan keliling yang diluruskan.
- (E) Persegi panjang hampiran dengan ukuran πr dan r.

**5. Animasi yang terjadi**
- (A) Jari-jari berputar satu putaran di muka cakram.
- (C) Juring berpindah satu per satu; jumlah juring 8 → 16 → 48.
- (D) Keliling dibuka menjadi garis sepanjang sekitar 3,14 diameter.
- (E) Setengah busur atas dan bawah disorot bergantian.

**6. Rumus / teks di layar**
```text
r = √x
π = keliling / diameter ≈ 3,14   →   K = 2πr
alas ≈ ½ (2πr) = πr
A = (πr) × r = πr²
```

**7. Transisi ke scene berikutnya:** Lingkaran dilipat kembali ke 3D lalu diberi ketebalan.

---

## S09 · Menurunkan rumus integral cakram

**1. Nomor scene:** S09 (Cakram)

**2. Estimasi durasi:** 1 mnt 13,4 dtk · mulai 07:35 · frame 13664–15866 (2203 frame)

**3. Narasi lengkap**

> **[A]** Cakram adalah tabung yang sangat pendek. Volume tabung sama dengan luas alas dikali tebal. Luas alasnya pi r kuadrat, tebalnya de x. [jeda 1]
>
> **[B]** Jadi volume satu cakram, kita sebut de V, sama dengan pi r kuadrat de x. [jeda 2]
>
> **[C]** Sekarang ganti r dengan akar x. Akar x yang dikuadratkan kembali menjadi x. Jadi de V sama dengan pi x de x. [jeda 2]
>
> **[D]** Terakhir, jumlahkan semua cakram dari x sama dengan nol sampai x sama dengan satu. Penjumlahan itu adalah integral. V sama dengan integral dari nol sampai satu, pi dikali akar x kuadrat, de x. [jeda 2]
>
> **[E]** Bentuk umumnya, V sama dengan pi kali integral dari a sampai b, f x dikuadratkan, de x. Pi dan pangkat dua datang dari luas lingkaran. De x datang dari tebal cakram. Dan batas integral datang dari ujung kiri dan ujung kanan daerah. [jeda 3]

**4. Visual yang harus muncul**
- Cakram dengan tiga penanda warna: r, luas muka, dx. Panel rumus di kanan.

**5. Animasi yang terjadi**
- (A) Muka lingkaran diekstrusi setebal dx.
- (C) Substitusi: simbol r berpindah menjadi √x.
- (D) Bidang cakram menyapu dari x = 0 ke 1 dan meninggalkan volume terisi.
- (E) Setiap bagian rumus disorot bersamaan dengan objeknya (π r² ↔ muka, dx ↔ tebal, a b ↔ ujung).

**6. Rumus / teks di layar**
```text
dV = π r² dx
dV = π (√x)² dx = π x dx
V = ∫₀¹ π (√x)² dx
V = π ∫ₐᵇ [f(x)]² dx
```

**7. Transisi ke scene berikutnya:** Benda bergeser ke kiri; panel kanan menjadi papan hitung.

---

## S10 · Menyelesaikan contoh cakram

**1. Nomor scene:** S10 (Cakram)

**2. Estimasi durasi:** 2 mnt 11,7 dtk · mulai 08:48 · frame 15867–19818 (3952 frame)

**3. Narasi lengkap**

> **[A]** Sekarang kita hitung pelan-pelan. Mulai dari V sama dengan pi kali integral nol sampai satu, akar x kuadrat, de x. Pi itu bilangan tetap atau konstanta, jadi boleh diletakkan di luar integral. [jeda 2]
>
> **[B]** Sederhanakan dulu: akar x kuadrat sama dengan x. Yang perlu diintegralkan tinggal x. [jeda 2]
>
> **[C]** Mengintegralkan berarti mencari antiturunan, yaitu fungsi yang kalau diturunkan menghasilkan x. Pakai aturan pangkat: pangkatnya ditambah satu, lalu dibagi dengan pangkat yang baru. Aturan ini berlaku selama pangkatnya bukan minus satu. [jeda 2]
>
> **[D]** x sama dengan x pangkat satu. Pangkatnya menjadi dua, lalu dibagi dua. Hasilnya x kuadrat per dua. Cek: turunan x kuadrat per dua memang x. [jeda 2]
>
> **[E]** Hasilnya ditulis dalam kurung siku dengan batas nol dan satu. Artinya, nilai di batas atas dikurangi nilai di batas bawah. [jeda 1]
>
> **[F]** Masukkan x sama dengan satu, hasilnya satu per dua. Masukkan x sama dengan nol, hasilnya nol. Satu per dua dikurangi nol, lalu dikali pi. [jeda 2]
>
> **[G]** Jadi volumenya pi per dua, kira-kira satu koma lima tujuh satu satuan volume. [jeda 3]
>
> **[H]** Masuk akal tidak? Tabung dengan jari-jari satu dan panjang satu volumenya pi. Benda kita ada di dalam tabung itu dan volumenya tepat setengahnya. [jeda 2]
>
> **[I]** Dengan cakram berhingga, jari-jarinya diambil di ujung kanan tiap irisan: empat cakram memberi satu koma sembilan enam tiga, sepuluh cakram satu koma tujuh dua delapan, seratus cakram satu koma lima delapan tujuh. Terus mendekati pi per dua. [jeda 2]
>
> **[J]** Satu catatan. Kalau sumbu putarnya sumbu y, irisannya mendatar, jari-jarinya g y, dan integralnya terhadap y. Idenya persis sama. [jeda 2]

**4. Visual yang harus muncul**
- (A)–(G) Benda padat kecil di kiri; langkah hitung bertumpuk di kanan.
- (H) Tabung transparan membungkus benda.
- (I) Tabel n dan taksiran, disertai cakram bertingkat.
- (J) Versi vertikal: daerah antara sumbu-y dan x = g(y) = y², diputar pada sumbu-y.

**5. Animasi yang terjadi**
- Hanya **satu langkah baru** muncul tiap shot; langkah lama diredupkan.
- (F) Angka 1 dan 0 terbang masuk ke variabel x.
- (G) Kotak hasil menyala sekali.
- (I) n berganti 4 → 10 → 100.

**6. Rumus / teks di layar**
```text
V = π ∫₀¹ (√x)² dx
  = π ∫₀¹ x dx
∫ xⁿ dx = xⁿ⁺¹/(n+1) + C,  n ≠ −1
  = π [x²/2]₀¹
  = π (1²/2 − 0²/2)
  = π/2 ≈ 1,571
Tabung pembungkus: π·1²·1 = π
n = 4 → 1,963   n = 10 → 1,728   n = 100 → 1,587
Sumbu-y:  V = π ∫ [g(y)]² dy      (dari y = c sampai y = d)
```

**7. Transisi ke scene berikutnya:** Sebuah lubang terbuka di tengah benda, mengantar ke Bagian 2.

---

# BAGIAN 2 · METODE CINCIN

## S11 · Daerah di antara dua kurva

**1. Nomor scene:** S11 (Cincin)

**2. Estimasi durasi:** 1 mnt 16,5 dtk · mulai 11:00 · frame 19819–22113 (2295 frame)

**3. Narasi lengkap**

> **[A]** Metode cincin adalah pengembangan dari metode cakram. Dipakai ketika ada celah antara daerah dan sumbu putar, sehingga bendanya berongga. [jeda 1]
>
> **[B]** Contohnya: daerah yang dibatasi y sama dengan x dan y sama dengan x kuadrat, diputar mengelilingi sumbu x. Yang satu garis lurus, yang satu lagi parabola. [jeda 2]
>
> **[C]** Pertama, cari titik potongnya, yaitu tempat kedua kurva bertemu. Samakan: x kuadrat sama dengan x. Pindahkan ruas lalu faktorkan: x dikali x kurang satu sama dengan nol. Jadi x sama dengan nol atau x sama dengan satu. Dua angka ini menjadi batas integral. [jeda 2]
>
> **[D]** Mana yang di atas? Coba x sama dengan nol koma lima. Garis memberi nol koma lima, parabola memberi nol koma dua lima. Jadi di antara nol dan satu, garis ada di atas parabola. [jeda 2]
>
> **[E]** Daerah di antara keduanya inilah yang diputar. Perhatikan, ada celah di antara daerah ini dan sumbu x. Celah itu nantinya menjadi rongga. [jeda 2]

**4. Visual yang harus muncul**
- Garis biru y = x, parabola ungu y = x², dua titik potong, garis uji x = 0,5, daerah diarsir, celah disorot.

**5. Animasi yang terjadi**
- (B) Dua kurva digambar bergantian.
- (C) Langkah aljabar muncul di panel; titik (0,0) dan (1,1) menyala saat jawabannya disebut.
- (D) Garis uji naik dari sumbu dan menabrak parabola lalu garis.
- (E) Daerah terisi; celah berarsir merah redup berkedip dua kali.

**6. Rumus / teks di layar**
```text
y = x      y = x²
x² = x  →  x(x − 1) = 0  →  x = 0 atau x = 1
x = 0,5 :  0,5 > 0,25
```

**7. Transisi ke scene berikutnya:** Irisan vertikal muncul di dalam daerah.

---

## S12 · Jari-jari luar dan jari-jari dalam

**1. Nomor scene:** S12 (Cincin)

**2. Estimasi durasi:** 1 mnt 00,6 dtk · mulai 12:17 · frame 22114–23931 (1818 frame)

**3. Narasi lengkap**

> **[A]** Ambil irisan vertikal tipis selebar de x. Sama seperti tadi, arahnya tegak lurus terhadap sumbu putar. Bedanya, kali ini ujung bawah irisan tidak menyentuh sumbu. [jeda 1]
>
> **[B]** Ada dua jarak penting. Pertama, jari-jari luar, ditulis R besar x. Ini jarak dari sumbu putar ke ujung irisan yang paling jauh. Ujung itu ada di garis, jadi R besar x sama dengan x. [jeda 2]
>
> **[C]** Kedua, jari-jari dalam, ditulis r kecil x. Ini jarak dari sumbu putar ke ujung irisan yang paling dekat. Ujung itu ada di parabola, jadi r kecil x sama dengan x kuadrat. [jeda 2]
>
> **[D]** Hati-hati di sini. Dua jari-jari ini sama-sama diukur dari sumbu putar. Jari-jari dalam bukan panjang irisannya. Panjang irisan hanyalah selisih R dan r. [jeda 2]

**4. Visual yang harus muncul**
- Irisan di x = 0,6; panah R oranye dari sumbu ke garis; panah r hijau dari sumbu ke parabola; kurung selisih R − r.

**5. Animasi yang terjadi**
- (B), (C) Panah tumbuh dari sumbu ke atas.
- (D) Irisan digeser 0,3 → 0,8 → 0,6 dan kedua panah ikut berubah; kurung R − r ditandai "bukan jari-jari dalam".

**6. Rumus / teks di layar**
```text
R(x) = x      (jari-jari luar)
r(x) = x²     (jari-jari dalam)
diukur dari sumbu putar
```

**7. Transisi ke scene berikutnya:** Kamera miring sambil panah tetap menempel pada irisan.

---

## S13 · Rotasi: terbentuk cincin dan rongga

**1. Nomor scene:** S13 (Cincin)

**2. Estimasi durasi:** 1 mnt 17,5 dtk · mulai 13:17 · frame 23932–26257 (2326 frame)

**3. Narasi lengkap**

> **[A]** Putar irisan ini tiga ratus enam puluh derajat. Ujung luar menyapu lingkaran besar berjari-jari R. Ujung dalam menyapu lingkaran kecil berjari-jari r. [jeda 4]
>
> **[B]** Bagian di antara dua lingkaran itu terisi. Bagian di dalam lingkaran kecil tetap kosong, karena dari awal tidak ada daerah di sana. Hasilnya cakram yang berlubang di tengah, yaitu cincin. [jeda 2]
>
> **[C]** Sekarang putar seluruh daerah. Terbentuklah benda utuhnya. Dari luar, bentuknya mirip kerucut. [jeda 3]
>
> **[D]** Tetapi mari kita belah dan buang sebagian bendanya. Di dalamnya ada rongga. Dinding luar berasal dari garis y sama dengan x, dinding rongganya berasal dari parabola y sama dengan x kuadrat. [jeda 3]
>
> **[E]** Kita intip dari ujung kanan. Rongga itu terbuka lebar di x sama dengan satu, lalu menyempit sampai ke titik di x sama dengan nol. Di kedua ujung, tebal dindingnya menjadi nol, karena di sana kedua kurva bertemu. [jeda 3]

**4. Visual yang harus muncul**
- Dua lingkaran jejak (oranye, hijau); cincin; benda utuh; potongan 3/4 dengan permukaan luar biru dan rongga ungu.

**5. Animasi yang terjadi**
- (A) θ 0° → 360°, kedua ujung panah meninggalkan lintasan.
- (C) Seluruh daerah menyapu 360°.
- (D) Seperempat benda terangkat keluar.
- (E) Kamera mengorbit ke sisi x = 1 dan menatap ke dalam rongga.

**6. Rumus / teks di layar**
```text
luar  : R = x
dalam : r = x²
x = 0 dan x = 1 : R = r
```

**7. Transisi ke scene berikutnya:** Satu cincin pada x = 0,6 dikeluarkan dan diputar menghadap kamera.

---

## S14 · Luas penampang cincin

**1. Nomor scene:** S14 (Cincin)

**2. Estimasi durasi:** 1 mnt 13,2 dtk · mulai 14:35 · frame 26258–28452 (2195 frame)

**3. Narasi lengkap**

> **[A]** Kita lihat penampang satu cincin tepat dari depan. Mulai dari lingkaran penuh berjari-jari R besar. Luasnya pi R kuadrat. [jeda 2]
>
> **[B]** Lalu keluarkan lingkaran berjari-jari r kecil dari tengahnya. Luas yang dibuang pi r kuadrat. [jeda 3]
>
> **[C]** Yang tersisa adalah luas cincin: pi R kuadrat dikurangi pi r kuadrat. Pi bisa difaktorkan, sehingga A sama dengan pi, dikali R kuadrat dikurangi r kuadrat. [jeda 3]
>
> **[D]** Awas jebakan yang sering muncul: pi dikali R kurang r, lalu dikuadratkan. Itu salah. Rumus itu hanya menghitung luas lingkaran kecil yang jari-jarinya selebar cincin. [jeda 2]
>
> **[E]** Buktikan dengan angka di x sama dengan nol koma enam. R sama dengan nol koma enam, r sama dengan nol koma tiga enam. Luas yang benar sekitar nol koma tujuh dua empat. Rumus yang salah hanya memberi nol koma satu delapan satu. Jauh sekali bedanya. [jeda 2]

**4. Visual yang harus muncul**
- Lingkaran luar, lingkaran dalam, cincin, kartu "salah" dengan tanda silang, perbandingan dua luas.

**5. Animasi yang terjadi**
- (B) Lingkaran dalam terangkat dan pindah ke samping, meninggalkan lubang.
- (D) Lingkaran berjari-jari R − r muncul di samping cincin, ukurannya dibandingkan.
- (E) Dua batang luas tumbuh sesuai nilai.

**6. Rumus / teks di layar**
```text
A = πR² − πr² = π(R² − r²)
π(R − r)²   ✗
x = 0,6 :  π(0,6² − 0,36²) ≈ 0,724
           π(0,6 − 0,36)²  ≈ 0,181
```

**7. Transisi ke scene berikutnya:** Cincin diberi ketebalan dan kembali miring.

---

## S15 · Menurunkan rumus integral cincin

**1. Nomor scene:** S15 (Cincin)

**2. Estimasi durasi:** 1 mnt 07,1 dtk · mulai 15:48 · frame 28453–30465 (2013 frame)

**3. Narasi lengkap**

> **[A]** Cincin ini punya ketebalan de x. Sama seperti cakram, volumenya adalah luas penampang dikali tebal. [jeda 1]
>
> **[B]** Jadi volume satu cincin, de V sama dengan pi, dikali R kuadrat dikurangi r kuadrat, dikali de x. [jeda 2]
>
> **[C]** Jumlahkan semua cincin dari a sampai b. Diperoleh rumus metode cincin: V sama dengan pi kali integral dari a sampai b, R x kuadrat dikurangi r x kuadrat, de x. Syaratnya, kedua kurva berada di sisi yang sama dari sumbu, dan kurva luar selalu lebih jauh dari kurva dalam. [jeda 3]
>
> **[D]** Untuk soal kita, R sama dengan x dan r sama dengan x kuadrat. Perhatikan, x kuadrat yang dikuadratkan lagi menjadi x pangkat empat. Maka V sama dengan pi kali integral nol sampai satu, x kuadrat dikurangi x pangkat empat, de x. [jeda 3]

**4. Visual yang harus muncul**
- Cincin tebal di kiri; rumus tersusun di kanan; deretan cincin sepanjang [0, 1].

**5. Animasi yang terjadi**
- (A) Penampang diekstrusi setebal dx.
- (C) Cincin-cincin muncul dari kiri ke kanan.
- (D) R dan r di rumus diganti x dan x² dengan warna yang sama.

**6. Rumus / teks di layar**
```text
dV = π (R² − r²) dx
V = π ∫ₐᵇ ([R(x)]² − [r(x)]²) dx
(x²)² = x⁴
V = π ∫₀¹ (x² − x⁴) dx
```

**7. Transisi ke scene berikutnya:** Integral terakhir naik ke baris atas papan hitung.

---

## S16 · Menyelesaikan contoh cincin

**1. Nomor scene:** S16 (Cincin)

**2. Estimasi durasi:** 1 mnt 42,7 dtk · mulai 16:55 · frame 30466–33547 (3082 frame)

**3. Narasi lengkap**

> **[A]** Integralkan suku demi suku dengan aturan pangkat. Antiturunan x kuadrat adalah x pangkat tiga per tiga. Antiturunan x pangkat empat adalah x pangkat lima per lima. [jeda 2]
>
> **[B]** Jadi V sama dengan pi, dikali x pangkat tiga per tiga dikurangi x pangkat lima per lima, dengan batas nol sampai satu. [jeda 2]
>
> **[C]** Masukkan batas atas, x sama dengan satu: sepertiga dikurangi seperlima. Batas bawah, x sama dengan nol, menghasilkan nol. [jeda 2]
>
> **[D]** Samakan penyebutnya menjadi lima belas. Lima per lima belas dikurangi tiga per lima belas, hasilnya dua per lima belas. [jeda 2]
>
> **[E]** Kalikan dengan pi. Volume bendanya dua pi per lima belas, kira-kira nol koma empat satu sembilan satuan volume. [jeda 3]
>
> **[F]** Kita cek dengan cara lain: volume benda luar dikurangi volume rongga. Benda luarnya pi per tiga, rongganya pi per lima. Selisihnya dua pi per lima belas. Cocok. [jeda 2]
>
> **[G]** Bagaimana kalau sumbu putarnya bukan sumbu x, misalnya garis y sama dengan minus satu? Jari-jari tetap diukur dari sumbu putar. Jadi R menjadi x tambah satu, dan r menjadi x kuadrat tambah satu. [jeda 3]
>
> **[H]** Kalau sumbu putarnya sumbu y, irisannya mendatar, jari-jarinya dinyatakan dalam y, dan integralnya memakai de y. [jeda 2]

**4. Visual yang harus muncul**
- (A)–(E) Benda terbelah di kiri, papan hitung di kanan.
- (F) Benda luar dan rongga dipisahkan seperti dua cetakan.
- (G) Sumbu bergeser ke y = −1, panah R dan r memanjang.
- (H) Kartu rumus versi dy.

**5. Animasi yang terjadi**
- Langkah hitung muncul satu per satu.
- (F) Rongga ditarik keluar dari benda luar, volume masing-masing ditulis.
- (G) Garis sumbu turun satu satuan; kedua panah bertambah panjang tepat 1.

**6. Rumus / teks di layar**
```text
V = π [x³/3 − x⁵/5]₀¹
  = π [(1/3 − 1/5) − 0]
  = π (5/15 − 3/15) = π · 2/15
V = 2π/15 ≈ 0,419
π/3 − π/5 = 2π/15
sumbu y = −1 :  R = x + 1,  r = x² + 1
sumbu-y      :  V = π ∫ ([f(y)]² − [g(y)]²) dy   (dari y = c sampai y = d)
```

**7. Transisi ke scene berikutnya:** Kurva berganti bentuk menjadi y = 2x² − x³; sumbu putar berpindah ke garis tegak.

---

# BAGIAN 3 · METODE KULIT TABUNG

## S17 · Daerah dan batas integral

**1. Nomor scene:** S17 (Kulit tabung)

**2. Estimasi durasi:** 59,3 dtk · mulai 18:38 · frame 33548–35326 (1779 frame)

**3. Narasi lengkap**

> **[A]** Sekarang metode ketiga, yang paling butuh imajinasi: metode kulit tabung. Soalnya, daerah yang dibatasi y sama dengan dua x kuadrat dikurangi x pangkat tiga, dan y sama dengan nol, diputar mengelilingi sumbu y. [jeda 2]
>
> **[B]** Perhatikan dua hal baru. Kurvanya berbentuk bukit, dan sumbu putarnya sekarang garis yang tegak. [jeda 1]
>
> **[C]** Cari titik potong dengan y sama dengan nol. Dua x kuadrat dikurangi x pangkat tiga sama dengan nol. Faktorkan: x kuadrat dikali dua kurang x sama dengan nol. Jadi x sama dengan nol atau x sama dengan dua. [jeda 3]
>
> **[D]** Daerahnya membentang dari nol sampai dua. Puncak bukitnya ada di x sama dengan empat per tiga, dengan tinggi sekitar satu koma satu sembilan. [jeda 2]

**4. Visual yang harus muncul**
- Grafik pada x ∈ [0, 2], sumbu-y menyala sebagai sumbu putar, titik (0,0), (2,0), puncak (4/3, 32/27).

**5. Animasi yang terjadi**
- (A) Kurva digambar, daerah diarsir.
- (B) Panah melingkar muncul mengelilingi sumbu-y.
- (C) Langkah faktorisasi di panel; titik potong menyala.

**6. Rumus / teks di layar**
```text
y = 2x² − x³,   y = 0,   diputar pada sumbu-y
2x² − x³ = 0  →  x²(2 − x) = 0  →  x = 0 atau x = 2
puncak (4/3 ; 32/27 ≈ 1,185)
```

**7. Transisi ke scene berikutnya:** Sebuah irisan mendatar memotong bukit.

---

## S18 · Mengapa metode cincin menyulitkan

**1. Nomor scene:** S18 (Kulit tabung)

**2. Estimasi durasi:** 45,1 dtk · mulai 19:37 · frame 35327–36679 (1353 frame)

**3. Narasi lengkap**

> **[A]** Coba dulu metode cincin. Irisannya harus tegak lurus terhadap sumbu putar. Karena sumbunya tegak, irisannya mendatar. [jeda 1]
>
> **[B]** Lihat ujung-ujungnya. Ujung kiri dan ujung kanan irisan sama-sama berada pada kurva yang sama. Jari-jari dalam adalah x di sisi kiri, jari-jari luar adalah x di sisi kanan. [jeda 2]
>
> **[C]** Untuk mendapatkannya, kita harus menyatakan x dalam y dari persamaan pangkat tiga ini. Bisa, tetapi rumit sekali. [jeda 2]
>
> **[D]** Jadi kita ganti strategi. Daripada mengiris tegak lurus sumbu, kita buat irisan vertikal yang sejajar dengan sumbu putar. [jeda 2]

**4. Visual yang harus muncul**
- Irisan mendatar pada y = 0,7; dua titik potong; panah r dan R; kotak "x = ?"; lalu irisan vertikal.

**5. Animasi yang terjadi**
- (B) Irisan naik-turun; kedua ujungnya selalu menempel pada kurva.
- (C) Persamaan bergetar halus dan diberi label "sulit".
- (D) Irisan mendatar memudar, diputar 90° menjadi irisan vertikal.

**6. Rumus / teks di layar**
```text
y = 2x² − x³   →   x = ?
irisan ∥ sumbu putar
```

**7. Transisi ke scene berikutnya:** Irisan vertikal berhenti di x = 1,2.

---

## S19 · Jari-jari, tinggi, dan ketebalan

**1. Nomor scene:** S19 (Kulit tabung)

**2. Estimasi durasi:** 55,1 dtk · mulai 20:22 · frame 36680–38333 (1654 frame)

**3. Narasi lengkap**

> **[A]** Inilah irisan vertikal tipis di posisi x, dengan lebar de x. Ada tiga ukuran yang perlu dicatat. [jeda 1]
>
> **[B]** Pertama, jarak irisan ke sumbu y. Jarak ini nanti menjadi jari-jari. Besarnya persis x, jadi r sama dengan x. [jeda 2]
>
> **[C]** Kedua, tinggi irisan. Dia berdiri dari y sama dengan nol sampai menyentuh kurva. Jadi h sama dengan dua x kuadrat dikurangi x pangkat tiga. [jeda 2]
>
> **[D]** Ketiga, ketebalannya, yaitu de x. [jeda 1]
>
> **[E]** Coba geser irisannya. Jari-jari dan tingginya ikut berubah. Keduanya bergantung pada x. Misalnya di x sama dengan satu koma dua, jari-jarinya satu koma dua dan tingginya satu koma satu lima dua. [jeda 3]

**4. Visual yang harus muncul**
- Panah r mendatar oranye, panah h tegak hijau, tanda dx merah muda, pembacaan angka x, r, h.

**5. Animasi yang terjadi**
- (B)–(D) Tiap ukuran muncul sendiri-sendiri.
- (E) Irisan bergeser x = 0,4 → 1,8 → 1,2; angka diperbarui langsung.

**6. Rumus / teks di layar**
```text
r = x
h = 2x² − x³
tebal = dx
x = 1,2 :  r = 1,2   h = 1,152
```

**7. Transisi ke scene berikutnya:** Kamera naik ke tampak serong.

---

## S20 · Rotasi menjadi kulit tabung

**1. Nomor scene:** S20 (Kulit tabung)

**2. Estimasi durasi:** 1 mnt 05,3 dtk · mulai 21:17 · frame 38334–40293 (1960 frame)

**3. Narasi lengkap**

> **[A]** Sekarang putar irisan ini mengelilingi sumbu y. Jaraknya ke sumbu tidak berubah, tingginya juga tidak berubah. Dia menyapu sebuah dinding yang melingkari sumbu. [jeda 5]
>
> **[B]** Hasilnya tabung berdinding sangat tipis, kosong di tengah, terbuka di atas dan di bawah. Inilah kulit tabung. [jeda 2]
>
> **[C]** Lihat dari atas. Jarak dari sumbu ke dinding adalah r, dan tebal dindingnya de x. Dari samping, tinggi dindingnya h. [jeda 3]
>
> **[D]** Irisan di posisi lain menghasilkan kulit lain. Yang dekat sumbu ramping, yang jauh lebih lebar, dengan tinggi mengikuti kurva. [jeda 2]
>
> **[E]** Semua kulit tersusun berlapis seperti lapisan bawang bombai. Makin tipis kulitnya, makin mirip susunan itu dengan benda aslinya: sebuah kubah dengan cekungan di tengah. [jeda 4]

**4. Visual yang harus muncul**
- Sapuan irisan; kulit tabung utuh; tampak atas dengan r dan dx (dx diberi catatan "diperbesar"); kulit bersarang dengan potongan agar lapisan terlihat; benda mulus.

**5. Animasi yang terjadi**
- (A) θ 0° → 360° nyata.
- (C) Kamera naik ke atas, lalu turun ke samping.
- (E) 6 kulit → 14 kulit → permukaan mulus, dengan seperempat dibuang.

**6. Rumus / teks di layar**
```text
r = x     h = 2x² − x³     tebal = dx
(tebal diperbesar agar terlihat)
```

**7. Transisi ke scene berikutnya:** Semua kulit memudar kecuali satu, yang terangkat keluar.

---

## S21 · Membelah dan membentangkan kulit tabung

**1. Nomor scene:** S21 (Kulit tabung)

**2. Estimasi durasi:** 44,2 dtk · mulai 22:23 · frame 40294–41618 (1325 frame)

**3. Narasi lengkap**

> **[A]** Ini bagian terpentingnya. Berapa volume satu kulit tabung? Kita ambil satu dan perhatikan baik-baik. [jeda 3]
>
> **[B]** Tandai tepi lingkaran bagian atas. Lingkaran itu berjari-jari r. [jeda 2]
>
> **[C]** Sekarang belah dindingnya lurus dari atas ke bawah. [jeda 3]
>
> **[D]** Buka perlahan, lalu bentangkan sampai rata. [jeda 7]
>
> **[E]** Dinding yang tadinya melengkung berubah menjadi lembaran persegi panjang yang tipis, mirip sebuah balok pipih. [jeda 3]

**4. Visual yang harus muncul**
- Satu kulit besar di tengah; tepi atas oranye; garis belah; lembaran rata.

**5. Animasi yang terjadi**
- (A) Kulit lain menghilang, satu kulit diperbesar.
- (C) Garis potong turun, celah terbuka.
- (D) Kelengkungan berkurang bertahap sampai nol, **panjang busur dijaga tetap** (rumus parametrik ada di storyboard).
- (E) Kamera menghadap lembaran sedikit serong supaya tebalnya tampak.

**6. Rumus / teks di layar**
```text
jari-jari = r
belah → buka → bentangkan
```

**7. Transisi ke scene berikutnya:** Lembaran tetap di layar; garis ukur mulai muncul.

---

## S22 · Mengapa keliling × tinggi × tebal

**1. Nomor scene:** S22 (Kulit tabung)

**2. Estimasi durasi:** 1 mnt 38,3 dtk · mulai 23:07 · frame 41619–44567 (2949 frame)

**3. Narasi lengkap**

> **[A]** Dari mana panjang lembaran ini? Kita gulung lagi sebentar. Tepi lembaran tadi adalah lingkaran berjari-jari r. Panjang satu lingkaran disebut keliling, yaitu dua pi r. Saat diluruskan, panjangnya tetap. Jadi panjang lembaran sama dengan dua pi r. [jeda 5]
>
> **[B]** Tingginya tidak berubah selama dibentangkan, tetap h. Dan tebalnya adalah lebar irisan semula, de x. [jeda 3]
>
> **[C]** Volume balok adalah panjang dikali tinggi dikali tebal. Maka volume satu kulit tabung, de V sama dengan dua pi r, dikali h, dikali de x. [jeda 4]
>
> **[D]** Mungkin kamu bertanya: bukankah lingkaran luar sedikit lebih panjang daripada lingkaran dalam? Betul. Mari cek secara tepat, seperti metode cincin. Volume kulit sama dengan pi, dikali r luar kuadrat dikurangi r dalam kuadrat, dikali h. [jeda 2]
>
> **[E]** Faktorkan selisih kuadratnya menjadi r luar tambah r dalam, dikali r luar kurang r dalam. Sekarang misalkan r adalah rata-rata keduanya. Maka jumlahnya dua r, dan selisihnya tebal dinding, delta x. [jeda 3]
>
> **[F]** Hasilnya tepat dua pi r, dikali h, dikali delta x. Jadi rumus tadi bukan sekadar kira-kira, asalkan r diukur sampai ke tengah dinding. [jeda 3]

**4. Visual yang harus muncul**
- Lembaran dengan tiga garis ukur berwarna; kotak rumus tersusun sepotong demi sepotong; tampak atas cincin untuk bukti eksak.

**5. Animasi yang terjadi**
- (A) Gulung ulang (1,5 dtk) lalu bentangkan lagi; tepi oranye menjadi garis lurus.
- (B) Panah tinggi, lalu panah tebal dengan perbesaran sudut lembaran.
- (C) Tiga faktor terbang dari garis ukur ke rumus.
- (D)–(F) Lingkaran luar, dalam, dan tengah disorot sesuai faktornya.

**6. Rumus / teks di layar**
```text
panjang = 2πr    tinggi = h    tebal = dx
dV = 2πr · h · dx
ΔV = π (r_luar² − r_dalam²) h
   = π (r_luar + r_dalam)(r_luar − r_dalam) h
r = (r_luar + r_dalam)/2,   Δx = r_luar − r_dalam
ΔV = 2πr · h · Δx
```

**7. Transisi ke scene berikutnya:** Rumus dV pindah ke atas; grafik soal kembali.

---

## S23 · Menurunkan rumus integral kulit tabung

**1. Nomor scene:** S23 (Kulit tabung)

**2. Estimasi durasi:** 1 mnt 26,4 dtk · mulai 24:45 · frame 44568–47159 (2592 frame)

**3. Narasi lengkap**

> **[A]** Sekarang isi dengan data soal. Jari-jarinya x, tingginya dua x kuadrat dikurangi x pangkat tiga, tebalnya de x. [jeda 2]
>
> **[B]** Volume satu kulit menjadi de V sama dengan dua pi x, dikali dua x kuadrat dikurangi x pangkat tiga, de x. [jeda 2]
>
> **[C]** Jumlahkan semua kulit, mulai dari yang paling dalam di x sama dengan nol sampai yang paling luar di x sama dengan dua. [jeda 3]
>
> **[D]** Kenapa bukan dari minus dua sampai dua? Karena satu putaran penuh dari daerah di sisi kanan sudah mencakup sisi kiri. Sisi kiri itu hasil putaran, bukan daerah baru. Kalau dimasukkan lagi, volumenya terhitung dua kali. [jeda 3]
>
> **[E]** Jadi V sama dengan integral dari nol sampai dua, dua pi x, dikali dua x kuadrat dikurangi x pangkat tiga, de x. [jeda 2]
>
> **[F]** Bentuk umumnya, V sama dengan integral dari a sampai b, dua pi x, f x, de x, dengan a tidak negatif. Dua pi x itu keliling, f x tinggi, dan de x tebal. [jeda 3]

**4. Visual yang harus muncul**
- Grafik dan benda 3D berdampingan dengan panel rumus.

**5. Animasi yang terjadi**
- (A) Panah r dan h pada kulit 3D menyala bergantian.
- (C) Kulit tumbuh dari tengah ke luar mengisi benda.
- (D) Irisan di x = 1,2 berputar dan tepat menempati posisi cerminnya di x = −1,2.
- (F) Setiap faktor rumus disorot bersama objeknya.

**6. Rumus / teks di layar**
```text
dV = 2πx (2x² − x³) dx
V = ∫₀² 2πx (2x² − x³) dx
V = ∫ₐᵇ 2πx f(x) dx    (a ≥ 0)
```

**7. Transisi ke scene berikutnya:** Integral menjadi baris pertama papan hitung.

---

## S24 · Menyelesaikan contoh kulit tabung

**1. Nomor scene:** S24 (Kulit tabung)

**2. Estimasi durasi:** 2 mnt 14,4 dtk · mulai 26:12 · frame 47160–51192 (4033 frame)

**3. Narasi lengkap**

> **[A]** Kita hitung pelan-pelan. Pertama, keluarkan konstanta dua pi dari integral. [jeda 2]
>
> **[B]** Lalu kalikan x ke dalam kurung. x kali dua x kuadrat menjadi dua x pangkat tiga. x kali x pangkat tiga menjadi x pangkat empat. [jeda 2]
>
> **[C]** Sekarang integralnya: dua pi kali integral nol sampai dua, dua x pangkat tiga dikurangi x pangkat empat, de x. [jeda 2]
>
> **[D]** Antiturunan dua x pangkat tiga adalah dua x pangkat empat per empat, disederhanakan menjadi x pangkat empat per dua. Antiturunan x pangkat empat adalah x pangkat lima per lima. [jeda 3]
>
> **[E]** Jadi V sama dengan dua pi, dikali x pangkat empat per dua dikurangi x pangkat lima per lima, dari nol sampai dua. [jeda 2]
>
> **[F]** Masukkan x sama dengan dua. Dua pangkat empat itu enam belas, dibagi dua menjadi delapan. Dua pangkat lima itu tiga puluh dua, dibagi lima menjadi tiga puluh dua per lima. Batas bawah menghasilkan nol. [jeda 3]
>
> **[G]** Delapan sama dengan empat puluh per lima. Empat puluh per lima dikurangi tiga puluh dua per lima sama dengan delapan per lima. [jeda 2]
>
> **[H]** Terakhir, dua pi dikali delapan per lima, hasilnya enam belas pi per lima. Itulah volumenya, kira-kira sepuluh koma nol lima satuan volume. [jeda 4]
>
> **[I]** Cek dengan kulit berhingga, jari-jari diambil di tengah tiap irisan. Empat kulit memberi sepuluh koma lima lima, delapan kulit sepuluh koma satu delapan, empat puluh kulit sepuluh koma nol enam. Mendekati hasil kita. [jeda 3]
>
> **[J]** Kalau sumbu putarnya sumbu x, kulitnya rebah. Jari-jarinya y, tingginya g y, dan tebalnya de y. [jeda 2]

**4. Visual yang harus muncul**
- Benda di kiri (kulit bersarang), papan hitung di kanan, tabel n, kartu versi sumbu-x.

**5. Animasi yang terjadi**
- (B) Faktor x "didistribusikan" dengan garis lengkung ke dua suku.
- (F) Angka 2 masuk menggantikan x.
- (H) Kotak hasil menyala.
- (I) Kulit 4 → 8 → 40 dengan angka taksiran.
- (J) Satu kulit rebah mengelilingi sumbu-x.

**6. Rumus / teks di layar**
```text
V = 2π ∫₀² x (2x² − x³) dx
  = 2π ∫₀² (2x³ − x⁴) dx
  = 2π [2x⁴/4 − x⁵/5]₀²  =  2π [x⁴/2 − x⁵/5]₀²
  = 2π (8 − 32/5)
  = 2π · 8/5
V = 16π/5 ≈ 10,05
n = 4 → 10,55   n = 8 → 10,18   n = 40 → 10,06
Sumbu-x:  V = ∫ 2πy g(y) dy       (dari y = c sampai y = d, c ≥ 0)
```

**7. Transisi ke scene berikutnya:** Layar terbagi tiga; benda dari tiap contoh masuk ke kolomnya.

---

# BAGIAN 4 · PERBANDINGAN

## S25 · Tiga metode berdampingan

**1. Nomor scene:** S25 (Perbandingan)

**2. Estimasi durasi:** 1 mnt 09,1 dtk · mulai 28:26 · frame 51193–53266 (2074 frame)

**3. Narasi lengkap**

> **[A]** Sekarang kita jajarkan ketiganya. Sebelum diputar, ketiganya sama-sama persegi panjang tipis. Bedanya ada pada posisinya terhadap sumbu putar. [jeda 2]
>
> **[B]** Pada cakram, irisan menempel pada sumbu. Pada cincin, ada celah antara irisan dan sumbu. Keduanya tegak lurus sumbu putar. Pada kulit tabung, irisan berdiri sejajar dengan sumbu. [jeda 3]
>
> **[C]** Putar ketiganya bersamaan. [jeda 5] Hasilnya cakram penuh, cincin berlubang, dan kulit tabung. [jeda 2]
>
> **[D]** Soal lubang: bendanya cakram padat, bendanya cincin berongga. Satu kulit tabung memang selalu kosong di tengah, tetapi gabungan semua kulit bisa membentuk benda padat maupun berongga. [jeda 2]
>
> **[E]** Komponen hitungannya begini. Cakram: pi r kuadrat dikali tebal. Cincin: pi, R kuadrat dikurangi r kuadrat, dikali tebal. Kulit tabung: keliling dikali tinggi dikali tebal. [jeda 4]

**4. Visual yang harus muncul**
- Tiga kolom; baris informasi: irisan, arah, hasil, lubang, komponen volume.

**5. Animasi yang terjadi**
- Baris muncul satu per satu mengikuti narasi.
- (C) Rotasi 360° serempak pada ketiga kolom.

**6. Rumus / teks di layar**
```text
              Cakram         Cincin              Kulit tabung
Arah irisan   tegak lurus    tegak lurus         sejajar
Lubang        tidak          ya                  per kulit selalu ada
Volume irisan πr²·tebal      π(R² − r²)·tebal    2πr·h·tebal
```

**7. Transisi ke scene berikutnya:** Baris komponen menyusut menjadi tabel pemilihan.

---

## S26 · Kapan memakai metode yang mana

**1. Nomor scene:** S26 (Perbandingan)

**2. Estimasi durasi:** 1 mnt 10,5 dtk · mulai 29:35 · frame 53267–55381 (2115 frame)

**3. Narasi lengkap**

> **[A]** Mau pakai de x atau de y? Ikuti arah ketebalan irisan. Kalau diputar pada sumbu x, cakram dan cincin memakai de x, sedangkan kulit tabung memakai de y. [jeda 2]
>
> **[B]** Kalau diputar pada sumbu y, kebalikannya. Cakram dan cincin memakai de y, kulit tabung memakai de x. [jeda 3]
>
> **[C]** Cara memilih metodenya: lihat dulu, irisan arah mana yang batasnya paling mudah ditulis sebagai fungsi. Kalau irisan tegak lurus mudah dibuat, cek celahnya. Tidak ada celah, pakai cakram. Ada celah, pakai cincin. [jeda 3]
>
> **[D]** Kalau irisan tegak lurus memaksa kita membalik fungsi yang rumit, coba irisan sejajar, yaitu kulit tabung. [jeda 2]
>
> **[E]** Kadang dua cara sama-sama bisa. Contoh cincin tadi, kalau dikerjakan dengan kulit tabung terhadap y, hasilnya juga dua pi per lima belas. Metode boleh beda, volumenya tetap sama. [jeda 3]

**4. Visual yang harus muncul**
- Tabel dx/dy; diagram alur pemilihan; dua cara menghitung benda cincin berdampingan.

**5. Animasi yang terjadi**
- (A), (B) Sel tabel yang disebut menyala.
- (C), (D) Diagram alur ditelusuri titik cahaya.
- (E) Cincin dan kulit mengisi benda yang sama; dua angka bertemu.

**6. Rumus / teks di layar**
```text
Putar sumbu-x:  cakram dx, cincin dx, kulit dy
Putar sumbu-y:  cakram dy, cincin dy, kulit dx
π ∫₀¹ (x² − x⁴) dx  =  ∫₀¹ 2πy (√y − y) dy  =  2π/15
```

**7. Transisi ke scene berikutnya:** Diagram alur memudar; tiga kartu rangkuman naik.

---

# PENUTUP

## S27 · Rangkuman konsep dan rumus

**1. Nomor scene:** S27 (Penutup)

**2. Estimasi durasi:** 1 mnt 00,0 dtk · mulai 30:46 · frame 55382–57182 (1801 frame)

**3. Narasi lengkap**

> **[A]** Mari kita rangkum. Ide besarnya cuma satu: volume sama dengan jumlah dari bagian-bagian yang sangat tipis. Cari volume satu bagian, lalu integralkan. [jeda 2]
>
> **[B]** Metode cakram: luas lingkaran dikali tebal. V sama dengan pi kali integral f x kuadrat, de x. [jeda 3]
>
> **[C]** Metode cincin: lingkaran luar dikurangi lingkaran dalam, dikali tebal. V sama dengan pi kali integral R kuadrat dikurangi r kuadrat, de x. [jeda 3]
>
> **[D]** Metode kulit tabung: keliling dikali tinggi dikali tebal. V sama dengan integral dua pi x, f x, de x. [jeda 3]
>
> **[E]** Tiga contoh kita hasilnya pi per dua, dua pi per lima belas, dan enam belas pi per lima. [jeda 2]

**4. Visual yang harus muncul**
- Tiga kartu: benda 3D, irisan khas, rumus, hasil contoh. Rumus ditulis untuk kasus pada contoh (sumbu-x untuk cakram dan cincin, sumbu-y untuk kulit).

**5. Animasi yang terjadi**
- Kartu aktif membesar sedikit dan irisannya berputar membentuk bentuk khas.

**6. Rumus / teks di layar**
```text
V = ∫ dV
Cakram  (sumbu-x): V = π ∫ₐᵇ [f(x)]² dx              contoh: π/2
Cincin  (sumbu-x): V = π ∫ₐᵇ (R² − r²) dx            contoh: 2π/15
Kulit   (sumbu-y): V = ∫ₐᵇ 2πx f(x) dx               contoh: 16π/5
```

**7. Transisi ke scene berikutnya:** Kartu mengecil ke bawah; muncul layar pertanyaan.

---

## S28 · Uji pemahaman dan penutup

**1. Nomor scene:** S28 (Penutup)

**2. Estimasi durasi:** 1 mnt 58,6 dtk · mulai 31:46 · frame 57183–60741 (3559 frame)

**3. Narasi lengkap**

> **[A]** Sekarang uji pemahamanmu. Jeda videonya kalau perlu, dan jawab dulu sebelum jawabannya muncul. [jeda 1]
>
> **[B]** Satu. Kenapa luas cincin pi R kuadrat dikurangi r kuadrat, bukan pi R kurang r dikuadratkan? [jeda 6]
>
> **[C]** Karena kita mengurangkan dua luas, lingkaran luar dikurangi lingkaran dalam. [jeda 2]
>
> **[D]** Dua. Daerah di bawah garis y sama dengan x, dari nol sampai dua, diputar pada sumbu x. Berapa volumenya? [jeda 8]
>
> **[E]** Pakai cakram. Pi kali integral x kuadrat dari nol sampai dua, hasilnya delapan pi per tiga. Bendanya sebuah kerucut. [jeda 2]
>
> **[F]** Tiga. Dalam rumus kulit tabung, apa arti dua pi x, f x, dan de x? [jeda 6]
>
> **[G]** Keliling, tinggi, dan tebal. [jeda 2]
>
> **[H]** Empat. Daerah di antara y sama dengan x kurang x kuadrat dan sumbu x diputar pada sumbu y. Berapa volumenya? [jeda 8]
>
> **[I]** Pakai kulit tabung dari nol sampai satu. Dua pi, dikali sepertiga dikurangi seperempat, hasilnya pi per enam. [jeda 3]
>
> **[J]** Tantangan terakhir: jelaskan kepada temanmu, tanpa melihat catatan, mengapa volume kulit tabung adalah keliling kali tinggi kali tebal. Kalau bisa, kamu sudah siap presentasi. Selamat belajar, dan sampai jumpa. [jeda 3]

**4. Visual yang harus muncul**
- Kartu pertanyaan dengan gambar kecil, lingkaran hitung mundur, kartu jawaban, layar penutup.

**5. Animasi yang terjadi**
- Hitung mundur berjalan selama jeda; jawaban baru muncul **setelah** hitungan habis.

**6. Rumus / teks di layar**
```text
1) π(R² − r²)  vs  π(R − r)²
2) V = π ∫₀² x² dx = 8π/3
3) 2πx = keliling, f(x) = tinggi, dx = tebal
4) V = 2π ∫₀¹ (x² − x³) dx = π/6
Terima kasih
```

**7. Transisi ke scene berikutnya:** Layar memudar ke gelap. Video selesai.
