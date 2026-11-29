import * as React from 'react';
import { Cam, project, rotDir, shade } from '../S07/proj';

// Kulit tabung (diputar mengelilingi sumbu y): titik (ρ cos θ, y, ρ sin θ).
// Satu kulit: jari-jari tengah r, tebal 2t (t = setengah tebal), tinggi h, sudut θ ∈ [th0, th1].
// Dipakai S20–S24 (milik Claude). Semua poligon dari banyak kulit diurutkan sekaligus menurut kedalaman.

export type Shell = {
  r: number;
  t: number;
  h: number;
  color: string;
  th0?: number;
  th1?: number;
  /** y bawah (default 0) */
  y0?: number;
  opacity?: number;
};

export type Poly = { pts: string; fill: string; d: number; op: number; stroke?: string };

const TAU = Math.PI * 2;

export const shellPolys = (cam: Cam, s: Shell, seg = 48): Poly[] => {
  const th0 = s.th0 ?? 0;
  const th1 = s.th1 ?? TAU;
  const sweep = th1 - th0;
  if (sweep <= 1e-4) return [];
  const n = Math.max(2, Math.ceil((seg * sweep) / TAU));
  const y0 = s.y0 ?? 0;
  const y1 = y0 + s.h;
  const ro = s.r + s.t;
  const ri = Math.max(0, s.r - s.t);
  const op = s.opacity ?? 1;
  const out: Poly[] = [];
  const P = (rho: number, y: number, t: number): { x: number; y: number; d: number } =>
    project(cam, rho * Math.cos(t), y, rho * Math.sin(t));
  const push = (pts: { x: number; y: number; d: number }[], fill: string): void => {
    const d = pts.reduce((a, p) => a + p.d, 0) / pts.length;
    out.push({ pts: pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '), fill, d, op });
  };

  for (let j = 0; j < n; j++) {
    const ta = th0 + (sweep * j) / n;
    const tb = th0 + (sweep * (j + 1)) / n;
    const tm = (ta + tb) / 2;
    const c = Math.cos(tm);
    const sn = Math.sin(tm);
    const nOut = rotDir(cam, c, 0, sn);
    if (nOut.d > 0) push([P(ro, y0, ta), P(ro, y0, tb), P(ro, y1, tb), P(ro, y1, ta)], shade(s.color, nOut));
    if (ri > 1e-4) {
      const nIn = rotDir(cam, -c, 0, -sn);
      if (nIn.d > 0) push([P(ri, y0, ta), P(ri, y0, tb), P(ri, y1, tb), P(ri, y1, ta)], shade(s.color, nIn, 0.3));
    }
    const nTop = rotDir(cam, 0, 1, 0);
    if (nTop.d > 0) push([P(ri, y1, ta), P(ro, y1, ta), P(ro, y1, tb), P(ri, y1, tb)], shade(s.color, nTop, 0.55));
    const nBot = rotDir(cam, 0, -1, 0);
    if (nBot.d > 0) push([P(ri, y0, ta), P(ro, y0, ta), P(ro, y0, tb), P(ri, y0, tb)], shade(s.color, nBot, 0.3));
  }
  if (sweep < TAU - 1e-3) {
    const face = (t: number, sg: 1 | -1): void => {
      const nn = rotDir(cam, -sg * Math.sin(t), 0, sg * Math.cos(t));
      if (nn.d <= 0) return;
      push([P(ri, y0, t), P(ro, y0, t), P(ro, y1, t), P(ri, y1, t)], shade(s.color, nn, 0.5));
    };
    face(th0, -1);
    face(th1, 1);
  }
  return out;
};

export const ShellStack: React.FC<{ cam: Cam; shells: Shell[]; seg?: number; edge?: boolean }> = ({ cam, shells, seg = 48, edge = false }) => {
  const all: Poly[] = [];
  for (const s of shells) all.push(...shellPolys(cam, s, seg));
  all.sort((a, b) => a.d - b.d);
  return (
    <g>
      {all.map((p, i) => (
        <polygon
          key={i}
          points={p.pts}
          fill={p.fill}
          fillOpacity={p.op}
          stroke={edge ? '#10162b' : p.fill}
          strokeOpacity={edge ? 0.35 : p.op}
          strokeWidth={edge ? 0.6 : 0.8}
        />
      ))}
    </g>
  );
};
