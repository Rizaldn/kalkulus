// Proyeksi 3D → 2D (ortografis) untuk scene 3D buatan Claude. Murni matematika,
// semua nilai dihitung dari parameter (tidak ada waktu/acak), jadi render deterministik.
// Dipakai juga oleh S13, S16, S19–S24 (semuanya milik Claude).

export type Cam = {
  /** putaran mengelilingi sumbu vertikal (rad); negatif = ujung +X mendekati penonton */
  yaw: number;
  /** kemiringan kamera dari atas (rad) */
  pitch: number;
  /** piksel per satuan dunia */
  s: number;
  /** titik layar untuk titik dunia (ox, oy, oz) */
  cx: number;
  cy: number;
  ox?: number;
  oy?: number;
  oz?: number;
};

export type P3 = { x: number; y: number; d: number };

/** Sumbu dunia: X ke kanan (sumbu putar), Y ke atas, Z ke arah penonton. d > 0 berarti dekat penonton. */
export const rot = (cam: Cam, X: number, Y: number, Z: number): P3 => {
  const x0 = X - (cam.ox ?? 0);
  const y0 = Y - (cam.oy ?? 0);
  const z0 = Z - (cam.oz ?? 0);
  const cy = Math.cos(cam.yaw);
  const sy = Math.sin(cam.yaw);
  const x1 = x0 * cy + z0 * sy;
  const z1 = -x0 * sy + z0 * cy;
  const cp = Math.cos(cam.pitch);
  const sp = Math.sin(cam.pitch);
  const y2 = y0 * cp - z1 * sp;
  const d = z1 * cp + y0 * sp;
  return { x: x1, y: y2, d };
};

export const project = (cam: Cam, X: number, Y: number, Z: number): P3 => {
  const r = rot(cam, X, Y, Z);
  return { x: cam.cx + r.x * cam.s, y: cam.cy - r.y * cam.s, d: r.d };
};

/** Arah (vektor) setelah rotasi kamera, tanpa translasi: untuk normal permukaan. */
export const rotDir = (cam: Cam, X: number, Y: number, Z: number): P3 => {
  const cy = Math.cos(cam.yaw);
  const sy = Math.sin(cam.yaw);
  const x1 = X * cy + Z * sy;
  const z1 = -X * sy + Z * cy;
  const cp = Math.cos(cam.pitch);
  const sp = Math.sin(cam.pitch);
  return { x: x1, y: Y * cp - z1 * sp, d: z1 * cp + Y * sp };
};

/** Campur dua warna heks (t=0 → a, t=1 → b). */
export const mix = (a: string, b: string, t: number): string => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const m = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return `#${m.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

/** Warna gelap-terang berdasarkan normal (di ruang kamera) terhadap cahaya dari kiri-atas-depan. */
export const shade = (base: string, n: P3, floor = 0.35): string => {
  const len = Math.hypot(n.x, n.y, n.d) || 1;
  const lx = -0.45;
  const ly = 0.65;
  const ld = 0.62;
  const dot = (n.x * lx + n.y * ly + n.d * ld) / len;
  const k = Math.max(0, Math.min(1, (dot + 1) / 2));
  const t = floor + (1 - floor) * k;
  return t < 0.75 ? mix('#10162b', base, t / 0.75) : mix(base, '#ffffff', (t - 0.75) * 0.8);
};

/**
 * Silinder/kerucut terpancung dengan sumbu X dari x0 (jari-jari r0) ke x1 (jari-jari r1).
 * Mengembalikan poligon sisi yang menghadap penonton dan tutup kanan (x1).
 * Gambarkan dari kecil ke besar X agar urutan lukis benar saat ujung +X mendekati penonton.
 */
export type Poly = { pts: string; fill: string };

export const slabPolys = (
  cam: Cam,
  x0: number,
  x1: number,
  r0: number,
  r1: number,
  base: string,
  seg = 32,
): Poly[] => {
  const out: Poly[] = [];
  const th = (k: number): number => (k / seg) * Math.PI * 2;
  const pt = (X: number, r: number, t: number): P3 => project(cam, X, r * Math.cos(t), r * Math.sin(t));
  for (let k = 0; k < seg; k++) {
    const ta = th(k);
    const tb = th(k + 1);
    const tm = (ta + tb) / 2;
    // normal sisi luar: (dr, cos, sin) dengan kemiringan kecil diabaikan
    const nrm = rotDir(cam, (r0 - r1) / Math.max(1e-6, x1 - x0) * 0.5, Math.cos(tm), Math.sin(tm));
    if (nrm.d <= 0) continue;
    const p = [pt(x0, r0, ta), pt(x0, r0, tb), pt(x1, r1, tb), pt(x1, r1, ta)];
    out.push({ pts: p.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' '), fill: shade(base, nrm) });
  }
  return out;
};

/** Titik-titik lingkaran (jari-jari r) pada bidang X tetap, sebagai string path tertutup. */
export const ringPath = (cam: Cam, X: number, r: number, seg = 48): string => {
  let d = '';
  for (let k = 0; k < seg; k++) {
    const t = (k / seg) * Math.PI * 2;
    const q = project(cam, X, r * Math.cos(t), r * Math.sin(t));
    d += `${k === 0 ? 'M' : 'L'}${q.x.toFixed(1)},${q.y.toFixed(1)}`;
  }
  return `${d}Z`;
};
