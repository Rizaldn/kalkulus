import { Easing, interpolate } from 'remotion';

// Warna tetap di seluruh video (lihat NASKAH_VIDEO.md bagian B)
export const WARNA = {
  latar: '#1a1a2e',
  kurvaUtama: '#4CC9F0',
  kurvaKedua: '#B794FF',
  sumbuPutar: '#FFD166',
  jariJari: '#FFA53D',
  jariJariDalam: '#3DDC97',
  ketebalan: '#FF6B9D',
  teks: '#ffffff',
  teksRedup: '#9aa0b4',
};

/** Interpolasi frame -> nilai, dengan penjagaan bila from >= to. */
export const ramp = (
  frame: number,
  from: number,
  to: number,
  a = 0,
  b = 1,
  easing?: (t: number) => number,
): number => {
  if (to <= from) return frame >= from ? b : a;
  return interpolate(frame, [from, to], [a, b], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
};

export const fadeIn = (frame: number, start: number, dur = 12): number =>
  ramp(frame, start, start + dur);

export const easeOut = Easing.out(Easing.cubic);
export const easeInOut = Easing.inOut(Easing.cubic);

/** Angka dengan 2 desimal, koma sebagai pemisah (format Indonesia). */
export const fmt2 = (v: number): string => v.toFixed(2).replace('.', ',');
