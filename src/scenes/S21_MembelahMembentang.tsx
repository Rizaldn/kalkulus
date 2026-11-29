import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, fadeIn, ramp } from '../anim';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';
import { Cam, mix, project } from './S07/proj';
import { ShellStack, Shell } from './S20/ShellStack';
import { UnrollShell, edgePath, unrollPoint } from './S21/Unroll';

/**
 * S21 · Membelah dan membentangkan kulit tabung
 * Rumus pembentangan: lihat S21/Unroll.tsx dan STORYBOARD.md. Panjang busur lapisan tengah tetap 2πr.
 */
const ID = 'S21';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const f = (x: number): number => 2 * x * x - x * x * x;
const R = 1.2;
const H = f(R); // 1,152
const T = 0.07;
const colorAt = (r: number): string => mix(WARNA.kurvaUtama, WARNA.kurvaKedua, Math.min(1, r / 2));

const others = (opacity: number): Shell[] => {
  const out: Shell[] = [];
  const n = 14;
  for (let i = 0; i < n; i++) {
    const w = 2 / n;
    const r = w * (i + 0.5);
    if (Math.abs(r - R) < 0.1) continue;
    out.push({ r, t: w / 2, h: f(r), color: colorAt(r), opacity });
  }
  return out;
};

export const S21_MembelahMembentang: React.FC = () => {
  const frame = useCurrentFrame();

  const tTake = c(/kita ambil satu/);
  const tMark = c(/Tandai tepi lingkaran bagian atas/);
  const tRad = c(/Lingkaran itu berjari-jari r/);
  const tCut = c(/belah dindingnya lurus/);
  const tOpen = c(/Buka perlahan/);
  const tE = c(/Dinding yang tadinya melengkung/);
  const tSheet = c(/berubah menjadi lembaran persegi panjang/);
  const tBox = c(/mirip sebuah balok pipih/);

  const s = ramp(frame, tOpen, tE + 20, 0, 1, easeInOut);
  const gap = 0.14 * ramp(frame, tCut + 30, tCut + 70) * (1 - s);
  const enlarge = ramp(frame, tTake, tMark, 0, 1, easeInOut);
  const view = ramp(frame, tE, tSheet + 40, 0, 1, easeInOut);

  const cam: Cam = {
    yaw: -0.3 + (-0.18 + 0.3) * view,
    pitch: 0.4 + 0.04 * view,
    s: (235 + 65 * enlarge) - 105 * s,
    cx: 960,
    cy: 600 + 60 * s,
    oy: 0.55,
    oz: -0.6 * s,
  };

  const spec = { r: R, t: T, h: H, s, color: WARNA.kurvaUtama, gap };
  const fadeOthers = 1 - ramp(frame, tTake, tTake + 30);

  // tepi atas (lingkaran r) yang ditandai
  const rimOp = fadeIn(frame, tMark, 14);
  const rim = edgePath(cam, R, s, H, gap, 0);
  const pulse = 0.7 + 0.3 * Math.sin((frame - tMark) / 5) * (1 - ramp(frame, tMark + 50, tMark + 80));

  // jari-jari r di tampak atas (dari sumbu ke tepi)
  const c0 = project(cam, 0, H, 0);
  const ph = unrollPoint(R, 0, Math.PI / 2, H, 0);
  const c1 = project(cam, ph[0], ph[1], ph[2]);
  const rOp = fadeIn(frame, tRad, 12) * (1 - ramp(frame, tOpen, tOpen + 20));

  // garis belah: turun dari atas ke bawah di α = ±π
  const cutLen = ramp(frame, tCut, tCut + 40, 0, 1, easeInOut);
  const q0 = unrollPoint(R, 0, Math.PI, H, 0);
  const q1 = unrollPoint(R, 0, Math.PI, H - H * cutLen, 0);
  const k0 = project(cam, q0[0], q0[1], q0[2]);
  const k1 = project(cam, q1[0], q1[1], q1[2]);
  const cutOp = cutLen > 0 ? 1 - ramp(frame, tCut + 80, tCut + 110) : 0;

  const label = (x: number, y: number, size: number, fill: string, op: number, text: string, italic = false): React.ReactNode =>
    op > 0 ? (
      <text x={x} y={y} fontSize={size} fill={fill} opacity={op} fontFamily="Georgia, serif" fontStyle={italic ? 'italic' : 'normal'}>
        {text}
      </text>
    ) : null;

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {fadeOthers > 0 && <ShellStack cam={cam} shells={others(fadeOthers)} seg={40} />}
        <UnrollShell cam={cam} spec={spec} />

        {/* tepi atas oranye */}
        <path d={rim} fill="none" stroke={WARNA.jariJari} strokeWidth={8} strokeLinecap="round" opacity={rimOp * pulse} />

        {/* jari-jari r */}
        <g opacity={rOp}>
          <line x1={c0.x} y1={c0.y} x2={c1.x} y2={c1.y} stroke={WARNA.jariJari} strokeWidth={6} />
          <circle cx={c1.x} cy={c1.y} r={8} fill={WARNA.jariJari} />
        </g>
        {label((c0.x + c1.x) / 2, (c0.y + c1.y) / 2 - 22, 44, WARNA.jariJari, rOp, 'r', true)}

        {/* garis belah */}
        <line x1={k0.x} y1={k0.y} x2={k1.x} y2={k1.y} stroke={WARNA.ketebalan} strokeWidth={6} opacity={cutOp} />

        {/* keterangan */}
        {label(90, 170, 44, WARNA.teks, fadeIn(frame, tTake, 12), 'satu kulit tabung', false)}
        {label(90, 232, 42, WARNA.jariJari, fadeIn(frame, tRad, 12), 'jari-jari = r', true)}
        {label(90, 294, 42, WARNA.ketebalan, fadeIn(frame, tCut, 12) * (1 - ramp(frame, tE, tE + 12)), 'belah → buka → bentangkan', false)}
        {label(90, 356, 42, WARNA.kurvaUtama, fadeIn(frame, tSheet, 12), 'lembaran persegi panjang yang tipis', false)}
        {label(90, 418, 40, WARNA.teksRedup, fadeIn(frame, tBox, 12), 'mirip balok pipih', false)}
      </svg>
      <Sfx name="pop" at={tTake} />
      <Sfx name="click" at={tMark} />
      <Sfx name="activation" at={tCut} />
      <Sfx name="sweep" at={tOpen} />
      <Sfx name="chime" at={tBox} />
    </>
  );
};
