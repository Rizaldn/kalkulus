// Kurva ilustrasi S02-S03 (STORYBOARD.md, "Spesifikasi geometri"):
// f(x) = 1 + 0,4 sin(1,7x - 0,4), 0,4 <= x <= 3,8
export const f = (x: number): number => 1 + 0.4 * Math.sin(1.7 * x - 0.4);
export const X_A = 0.4;
export const X_B = 3.8;

/** Garis kurva sebagai path SVG dari x0 sampai x1 (dalam satuan x). */
export const curvePath = (
  toPx: (x: number) => number,
  toPy: (y: number) => number,
  x0 = X_A,
  x1 = X_B,
  steps = 90,
): string => {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    d += `${i === 0 ? 'M' : 'L'}${toPx(x).toFixed(1)} ${toPy(f(x)).toFixed(1)} `;
  }
  return d.trim();
};

// ---- Pemetaan koordinat bersama untuk S02-S03 (area visual x 60-1170, y 120-920) ----
export const AX_Y = 520; // posisi sumbu x di layar
export const SX = 240; // px per satuan x
export const SY = 180; // px per satuan y
export const X0PX = 140; // posisi x = 0 di layar

export const toPx = (x: number): number => X0PX + x * SX;
export const toPyUp = (y: number): number => AX_Y - y * SY;
export const toPyDown = (y: number): number => AX_Y + y * SY;

/** Daerah di bawah kurva dari x = a sampai xEnd (untuk arsiran yang tumbuh). */
export const regionPath = (xEnd: number, steps = 70): string => {
  const end = Math.max(X_A + 0.0001, Math.min(X_B, xEnd));
  let d = `M${toPx(X_A).toFixed(1)} ${AX_Y} `;
  for (let i = 0; i <= steps; i++) {
    const x = X_A + ((end - X_A) * i) / steps;
    d += `L${toPx(x).toFixed(1)} ${toPyUp(f(x)).toFixed(1)} `;
  }
  return `${d}L${toPx(end).toFixed(1)} ${AX_Y} Z`;
};

/** Siluet benda putar (kurva atas + cerminnya) terhadap sumbu x. */
export const bodyPath = (steps = 90): string => {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const x = X_A + ((X_B - X_A) * i) / steps;
    d += `${i === 0 ? 'M' : 'L'}${toPx(x).toFixed(1)} ${toPyUp(f(x)).toFixed(1)} `;
  }
  for (let i = steps; i >= 0; i--) {
    const x = X_A + ((X_B - X_A) * i) / steps;
    d += `L${toPx(x).toFixed(1)} ${toPyDown(f(x)).toFixed(1)} `;
  }
  return `${d}Z`;
};

/** Jumlah Riemann volume (titik kiri): sum pi f(x_i)^2 dx untuk n irisan. */
export const sumVolume = (n: number, upTo = n): number => {
  const dx = (X_B - X_A) / n;
  let s = 0;
  for (let i = 0; i < Math.min(n, upTo); i++) s += Math.PI * f(X_A + i * dx) ** 2 * dx;
  return s;
};

/** Nilai integral sebenarnya (acuan) dengan integrasi titik tengah halus. */
export const TRUE_VOLUME: number = (() => {
  const N = 20000;
  const dx = (X_B - X_A) / N;
  let s = 0;
  for (let i = 0; i < N; i++) s += Math.PI * f(X_A + (i + 0.5) * dx) ** 2 * dx;
  return s;
})();
