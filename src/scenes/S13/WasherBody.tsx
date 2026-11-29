import * as React from 'react';
import { Cam, project, rotDir, shade } from '../S07/proj';

// Benda putar berongga mengelilingi sumbu x: (x, ρ cos θ, ρ sin θ), rIn(x) ≤ ρ ≤ rOut(x).
// Dipakai S13 dan S16 (milik Claude). Bagian θ ∈ [th0, th1] saja yang digambar,
// dengan bidang potong di kedua ujung sudut bila bukan putaran penuh.

export type Prof = (x: number) => number;

type Poly = { pts: [number, number][]; fill: string; d: number };

export type WasherBodyProps = {
  cam: Cam;
  rOut: Prof;
  rIn: Prof;
  x0: number;
  x1: number;
  th0?: number;
  th1?: number;
  nx?: number;
  nth?: number;
  colOut: string;
  colIn: string;
  colCut: string;
  opacity?: number;
};

const str = (pts: [number, number][]): string => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const FULL = Math.PI * 2;

export const washerPolys = (p: WasherBodyProps): { inner: Poly[]; cuts: Poly[]; outer: Poly[]; caps: Poly[] } => {
  const { cam, rOut, rIn, x0, x1 } = p;
  const th0 = p.th0 ?? 0;
  const th1 = p.th1 ?? FULL;
  const nx = p.nx ?? 36;
  const sweep = th1 - th0;
  if (sweep <= 1e-4) return { inner: [], cuts: [], outer: [], caps: [] };
  const nth = Math.max(2, Math.ceil(((p.nth ?? 48) * sweep) / FULL));
  const dx = 1e-3;
  const pt = (x: number, r: number, t: number): [number, number, number] => {
    const q = project(cam, x, r * Math.cos(t), r * Math.sin(t));
    return [q.x, q.y, q.d];
  };
  const inner: Poly[] = [];
  const outer: Poly[] = [];
  const cuts: Poly[] = [];
  const caps: Poly[] = [];

  const surface = (r: Prof, sign: 1 | -1, col: string, into: Poly[]): void => {
    for (let i = 0; i < nx; i++) {
      const xa = x0 + ((x1 - x0) * i) / nx;
      const xb = x0 + ((x1 - x0) * (i + 1)) / nx;
      const xm = (xa + xb) / 2;
      const slope = (r(Math.min(x1, xm + dx)) - r(Math.max(x0, xm - dx))) / (2 * dx);
      for (let j = 0; j < nth; j++) {
        const ta = th0 + (sweep * j) / nth;
        const tb = th0 + (sweep * (j + 1)) / nth;
        const tm = (ta + tb) / 2;
        const n = rotDir(cam, -sign * slope, sign * Math.cos(tm), sign * Math.sin(tm));
        if (n.d <= 0) continue;
        const a = pt(xa, r(xa), ta);
        const b = pt(xa, r(xa), tb);
        const c2 = pt(xb, r(xb), tb);
        const d2 = pt(xb, r(xb), ta);
        into.push({
          pts: [[a[0], a[1]], [b[0], b[1]], [c2[0], c2[1]], [d2[0], d2[1]]],
          fill: shade(col, n),
          d: (a[2] + b[2] + c2[2] + d2[2]) / 4,
        });
      }
    }
  };
  if (rIn(x0) + rIn(x1) + rIn((x0 + x1) / 2) > 1e-6) surface(rIn, -1, p.colIn, inner);
  surface(rOut, 1, p.colOut, outer);

  // bidang potong di θ = th0 dan θ = th1 (hanya bila bukan putaran penuh)
  if (sweep < FULL - 1e-3) {
    const face = (t: number, sgn: 1 | -1): void => {
      // normal keluar benda: sgn=+1 di th1 → +θ̂ ; sgn=-1 di th0 → −θ̂ ; θ̂ = (0, −sin, cos)
      const n = rotDir(cam, 0, -sgn * Math.sin(t), sgn * Math.cos(t));
      if (n.d <= 0) return;
      const pts: [number, number][] = [];
      let dsum = 0;
      for (let i = 0; i <= nx; i++) {
        const x = x0 + ((x1 - x0) * i) / nx;
        const q = pt(x, rOut(x), t);
        pts.push([q[0], q[1]]);
        dsum += q[2];
      }
      for (let i = nx; i >= 0; i--) {
        const x = x0 + ((x1 - x0) * i) / nx;
        const q = pt(x, rIn(x), t);
        pts.push([q[0], q[1]]);
      }
      cuts.push({ pts, fill: shade(p.colCut, n, 0.5), d: dsum / (nx + 1) });
    };
    face(th0, -1);
    face(th1, 1);
  }

  // tutup di x = x0 (normal −X) dan x = x1 (normal +X) bila ada tebal
  const cap = (x: number, sgn: 1 | -1): void => {
    const ro = rOut(x);
    const ri = rIn(x);
    if (ro - ri < 1e-3) return;
    const n = rotDir(cam, sgn, 0, 0);
    if (n.d <= 0) return;
    const pts: [number, number][] = [];
    let dsum = 0;
    for (let j = 0; j <= nth; j++) {
      const t = th0 + (sweep * j) / nth;
      const q = pt(x, ro, t);
      pts.push([q[0], q[1]]);
      dsum += q[2];
    }
    for (let j = nth; j >= 0; j--) {
      const t = th0 + (sweep * j) / nth;
      const q = pt(x, ri, t);
      pts.push([q[0], q[1]]);
    }
    caps.push({ pts, fill: shade(p.colOut, n, 0.55), d: dsum / (nth + 1) });
  };
  cap(x0, -1);
  cap(x1, 1);
  return { inner, cuts, outer, caps };
};

const draw = (list: Poly[], key: string): React.ReactNode =>
  [...list]
    .sort((a, b) => a.d - b.d)
    .map((q, i) => <polygon key={`${key}${i}`} points={str(q.pts)} fill={q.fill} stroke={q.fill} strokeWidth={0.8} />);

export const WasherBody: React.FC<WasherBodyProps> = (props) => {
  const { inner, cuts, outer, caps } = washerPolys(props);
  return (
    <g opacity={props.opacity ?? 1}>
      {draw(inner, 'i')}
      {draw(cuts, 'c')}
      {draw(caps, 'p')}
      {draw(outer, 'o')}
    </g>
  );
};
