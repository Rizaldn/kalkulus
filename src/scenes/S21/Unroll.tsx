import * as React from 'react';
import { Cam, project, rotDir, shade } from '../S07/proj';

// Pembentangan kulit tabung (rumus di STORYBOARD.md, bagian "Pembentangan kulit").
// α ∈ [−π, π], tinggi y ∈ [0, h], posisi dalam tebal w ∈ [−t, t], kemajuan s ∈ [0, 1].
//   s < 1 :  ρ = r/(1 − s)   β = α(1 − s)
//            X = (ρ + w) sin β,   Y = y,   Z = −r + ρ − (ρ + w) cos β
//   s = 1 :  X = α r,   Y = y,   Z = −r − w
// Saat s = 0 hasilnya kulit tabung; saat s = 1 lembaran sepanjang tepat 2πr.
// Dipakai S21 dan S22 (milik Claude).

export type UnrollSpec = {
  r: number;
  t: number;
  h: number;
  s: number;
  color: string;
  /** celah di sambungan (rad): dinding dibelah, α ∈ [−π + gap, π − gap] */
  gap?: number;
  opacity?: number;
};

type V3 = [number, number, number];

export const unrollPoint = (r: number, s: number, alpha: number, y: number, w: number): V3 => {
  if (s >= 0.9999) return [alpha * r, y, -r - w];
  const rho = r / (1 - s);
  const beta = alpha * (1 - s);
  return [(rho + w) * Math.sin(beta), y, -r + rho - (rho + w) * Math.cos(beta)];
};

/** Arah normal luar (arah naiknya w) pada α tertentu. */
const wDir = (s: number, alpha: number): V3 => {
  if (s >= 0.9999) return [0, 0, -1];
  const beta = alpha * (1 - s);
  return [Math.sin(beta), 0, -Math.cos(beta)];
};

export type Poly = { pts: string; fill: string; d: number };

export const unrollPolys = (cam: Cam, u: UnrollSpec, seg = 72): Poly[] => {
  const gap = u.gap ?? 0;
  const a0 = -Math.PI + gap;
  const a1 = Math.PI - gap;
  const out: Poly[] = [];
  const P = (alpha: number, y: number, w: number): { x: number; y: number; d: number } => {
    const q = unrollPoint(u.r, u.s, alpha, y, w);
    return project(cam, q[0], q[1], q[2]);
  };
  const push = (pts: { x: number; y: number; d: number }[], fill: string): void => {
    out.push({ pts: pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '), fill, d: pts.reduce((a, p) => a + p.d, 0) / pts.length });
  };
  for (let j = 0; j < seg; j++) {
    const ta = a0 + ((a1 - a0) * j) / seg;
    const tb = a0 + ((a1 - a0) * (j + 1)) / seg;
    const nw = wDir(u.s, (ta + tb) / 2);
    const nOut = rotDir(cam, nw[0], nw[1], nw[2]);
    if (nOut.d > 0) push([P(ta, 0, u.t), P(tb, 0, u.t), P(tb, u.h, u.t), P(ta, u.h, u.t)], shade(u.color, nOut));
    const nIn = rotDir(cam, -nw[0], 0, -nw[2]);
    if (nIn.d > 0) push([P(ta, 0, -u.t), P(tb, 0, -u.t), P(tb, u.h, -u.t), P(ta, u.h, -u.t)], shade(u.color, nIn, 0.3));
    const nTop = rotDir(cam, 0, 1, 0);
    if (nTop.d > 0) push([P(ta, u.h, -u.t), P(ta, u.h, u.t), P(tb, u.h, u.t), P(tb, u.h, -u.t)], shade(u.color, nTop, 0.6));
    const nBot = rotDir(cam, 0, -1, 0);
    if (nBot.d > 0) push([P(ta, 0, -u.t), P(ta, 0, u.t), P(tb, 0, u.t), P(tb, 0, -u.t)], shade(u.color, nBot, 0.3));
  }
  // ujung belahan di α = a0 dan a1
  const endFace = (alpha: number, sg: 1 | -1): void => {
    const e = 1e-3;
    const p1 = unrollPoint(u.r, u.s, alpha + e, 0, 0);
    const p0 = unrollPoint(u.r, u.s, alpha - e, 0, 0);
    const tg: V3 = [p1[0] - p0[0], 0, p1[2] - p0[2]];
    const n = rotDir(cam, sg * tg[0], 0, sg * tg[2]);
    if (n.d <= 0) return;
    push([P(alpha, 0, -u.t), P(alpha, 0, u.t), P(alpha, u.h, u.t), P(alpha, u.h, -u.t)], shade(u.color, n, 0.5));
  };
  endFace(a0, -1);
  endFace(a1, 1);
  return out;
};

export const UnrollShell: React.FC<{ cam: Cam; spec: UnrollSpec }> = ({ cam, spec }) => {
  const polys = unrollPolys(cam, spec).sort((a, b) => a.d - b.d);
  return (
    <g opacity={spec.opacity ?? 1}>
      {polys.map((p, i) => (
        <polygon key={i} points={p.pts} fill={p.fill} stroke={p.fill} strokeWidth={0.8} />
      ))}
    </g>
  );
};

/** Garis sepanjang tepi (w = 0) pada tinggi y: path dari α = a0 sampai a1. */
export const edgePath = (cam: Cam, r: number, s: number, y: number, gap = 0, w = 0, upTo = 1): string => {
  const a0 = -Math.PI + gap;
  const a1 = a0 + (Math.PI - gap - a0) * upTo;
  let d = '';
  const n = 90;
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    const q = unrollPoint(r, s, a, y, w);
    const p = project(cam, q[0], q[1], q[2]);
    d += `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }
  return d;
};
