import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, fadeIn, ramp } from '../anim';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';
import { Cam, project } from './S07/proj';
import { WasherBody } from './S13/WasherBody';

/**
 * S13 · Rotasi: terbentuk cincin dan rongga
 * Benda cincin: (x, ρ cos θ, ρ sin θ), 0 ≤ x ≤ 1, x² ≤ ρ ≤ x (spesifikasi geometri STORYBOARD.md).
 */
const ID = 'S13';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const TAU = Math.PI * 2;
const X0 = 0.6; // posisi irisan contoh
const DX = 0.03; // setengah tebal cincin contoh
const R0 = X0;
const R_IN = X0 * X0;

const rOut = (x: number): number => x;
const rIn = (x: number): number => x * x;

export const S13_RotasiCincinRongga: React.FC = () => {
  const frame = useCurrentFrame();

  const tSpin = c(/Putar irisan ini/);
  const tOuter = c(/Ujung luar menyapu/);
  const tInner = c(/Ujung dalam menyapu/);
  const tSpinEnd = c(/-jari r\./, 1);
  const tFilled = c(/Bagian di antara dua lingkaran/);
  const tHole = c(/Bagian di dalam lingkaran kecil/);
  const tResult = c(/Hasilnya,/);
  const tRing = c(/Yaitu cincin/);
  const tNow = c(/Sekarang putar seluruh daerah/);
  const tWhole = c(/Terbentuklah benda utuhnya/);
  const tCone = c(/mirip kerucut/);
  const tCut = c(/Tetapi mari kita belah/);
  const tCavity = c(/Di dalamnya ada rongga/);
  const tWallOut = c(/Dinding luar berasal/);
  const tWallIn = c(/Dinding rongganya berasal/);
  const tPeek = c(/Kita intip dari ujung kanan/);
  const tOpen = c(/terbuka lebar/);
  const tNarrow = c(/menyempit/);
  const tZero = c(/tebal dindingnya menjadi 0/);
  const tMeet = c(/kedua kurva bertemu/);

  // ---- kamera ----
  const faceB = ramp(frame, tResult, tResult + 40, 0, 1, easeInOut) - ramp(frame, tNow, tNow + 40, 0, 1, easeInOut);
  const faceE = ramp(frame, tPeek, tPeek + 60, 0, 1, easeInOut);
  const face = Math.max(0, Math.min(1, faceB + faceE));
  const tilt = ramp(frame, tCut, tCut + 40, 0, 1, easeInOut) * (1 - faceE);
  const cam: Cam = {
    yaw: -0.42 + (-1.1 + 0.42) * face + 0.05 * Math.sin(frame / 70) * (1 - face),
    pitch: 0.34 + (0.1 - 0.34) * face + 0.16 * tilt,
    s: 400,
    cx: 1050,
    cy: 540,
    ox: 0.5,
  };

  // ---- sapuan irisan (shot A) ----
  const theta = ramp(frame, tSpin, tSpinEnd, 0, TAU);
  const ringVis = 1 - ramp(frame, tNow, tNow + 12);
  const ringOn = frame >= tSpin - 12;
  const fillOp = 0.55 + 0.4 * ramp(frame, tFilled, tFilled + 20);

  // ---- benda utuh (shot C-E) ----
  const bodyTh1 = ramp(frame, tNow, tWhole + 30, 0, TAU, easeInOut);
  const bodyTh0 = ramp(frame, tCut, tCut + 45, 0, Math.PI / 2, easeInOut);

  // garis irisan dan lintasan (di bidang x = X0)
  const dir = (t: number, r: number): { x: number; y: number } => {
    const q = project(cam, X0 + DX, r * Math.cos(t), r * Math.sin(t));
    return { x: q.x, y: q.y };
  };
  const arc = (r: number, t1: number): string => {
    let d = '';
    const n = Math.max(2, Math.ceil((t1 / TAU) * 72));
    for (let k = 0; k <= n; k++) {
      const q = dir((t1 * k) / n, r);
      d += `${k === 0 ? 'M' : 'L'}${q.x.toFixed(1)},${q.y.toFixed(1)}`;
    }
    return d;
  };
  const sliceO = dir(theta, R0);
  const sliceI = dir(theta, R_IN);

  // ---- kurva datar di bidang depan (θ = 0) ----
  const curveVis = fadeIn(frame, 6, 24) * (1 - ramp(frame, tNow, tNow + 12));
  let lineD = '';
  let parD = '';
  let regD = '';
  for (let i = 0; i <= 40; i++) {
    const x = i / 40;
    const a = project(cam, x, x, 0);
    const b = project(cam, x, x * x, 0);
    lineD += `${i === 0 ? 'M' : 'L'}${a.x.toFixed(1)},${a.y.toFixed(1)}`;
    parD += `${i === 0 ? 'M' : 'L'}${b.x.toFixed(1)},${b.y.toFixed(1)}`;
    regD += `${i === 0 ? 'M' : 'L'}${a.x.toFixed(1)},${a.y.toFixed(1)}`;
  }
  for (let i = 40; i >= 0; i--) {
    const x = i / 40;
    const b = project(cam, x, x * x, 0);
    regD += `L${b.x.toFixed(1)},${b.y.toFixed(1)}`;
  }
  regD += 'Z';

  // sumbu putar
  const ax0 = project(cam, -0.2, 0, 0);
  const ax1 = project(cam, 1.25, 0, 0);
  const axisOp = fadeIn(frame, 4, 20);

  // sorotan ujung (shot E)
  const apexP = project(cam, 0, 0, 0);
  const rimOp = fadeIn(frame, tOpen, 14) * (1 - ramp(frame, tNarrow, tNarrow + 14));
  const apexOp = fadeIn(frame, tNarrow, 14);
  const zeroOp = fadeIn(frame, tZero, 14);
  const rimRing: string = (() => {
    let d = '';
    for (let k = 0; k < 72; k++) {
      const t = (k / 72) * TAU;
      const q = project(cam, 1, Math.cos(t), Math.sin(t));
      d += `${k === 0 ? 'M' : 'L'}${q.x.toFixed(1)},${q.y.toFixed(1)}`;
    }
    return `${d}Z`;
  })();

  const T = (x: number, y: number, size: number, fill: string, op: number, text: string, italic = false): React.ReactNode => (
    <text x={x} y={y} fontSize={size} fill={fill} opacity={op} fontFamily="Georgia, serif" fontStyle={italic ? 'italic' : 'normal'}>
      {text}
    </text>
  );

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        <line x1={ax0.x} y1={ax0.y} x2={ax1.x} y2={ax1.y} stroke={WARNA.sumbuPutar} strokeWidth={3} strokeDasharray="10 8" opacity={axisOp * 0.8} />

        {/* daerah datar dan kurva (sebelum diputar) */}
        <path d={regD} fill={WARNA.kurvaUtama} opacity={0.35 * curveVis} />
        <path d={lineD} fill="none" stroke={WARNA.jariJari} strokeWidth={5} opacity={curveVis} />
        <path d={parD} fill="none" stroke={WARNA.jariJariDalam} strokeWidth={5} opacity={curveVis} />

        {/* cincin tunggal yang tersapu */}
        {ringOn && ringVis > 0 && (
          <g opacity={ringVis}>
            <WasherBody
              cam={cam}
              rOut={() => R0}
              rIn={() => R_IN}
              x0={X0 - DX}
              x1={X0 + DX}
              th0={0}
              th1={frame >= tResult ? TAU : Math.max(0.001, theta)}
              nx={1}
              nth={72}
              colOut={WARNA.kurvaUtama}
              colIn={WARNA.kurvaUtama}
              colCut={WARNA.kurvaUtama}
              opacity={fillOp}
            />
            <path d={arc(R0, theta)} fill="none" stroke={WARNA.jariJari} strokeWidth={5} opacity={fadeIn(frame, tOuter, 10)} />
            <path d={arc(R_IN, theta)} fill="none" stroke={WARNA.jariJariDalam} strokeWidth={5} opacity={fadeIn(frame, tInner, 10)} />
            {theta < TAU - 0.01 && frame < tResult && (
              <g>
                <line x1={sliceI.x} y1={sliceI.y} x2={sliceO.x} y2={sliceO.y} stroke="#ffffff" strokeWidth={5} />
                <circle cx={sliceO.x} cy={sliceO.y} r={9} fill={WARNA.jariJari} />
                <circle cx={sliceI.x} cy={sliceI.y} r={9} fill={WARNA.jariJariDalam} />
              </g>
            )}
          </g>
        )}

        {/* benda utuh dan potongannya */}
        {frame >= tNow && (
          <WasherBody
            cam={cam}
            rOut={rOut}
            rIn={rIn}
            x0={0}
            x1={1}
            th0={bodyTh0}
            th1={Math.max(bodyTh0 + 0.001, bodyTh1)}
            nx={36}
            nth={48}
            colOut={WARNA.kurvaUtama}
            colIn={WARNA.kurvaKedua}
            colCut="#8fe3ff"
          />
        )}

        {/* sorotan ujung terbuka */}
        <path d={rimRing} fill="none" stroke="#ffffff" strokeWidth={4} opacity={rimOp} />
        <circle cx={apexP.x} cy={apexP.y} r={12} fill="#ffffff" opacity={apexOp} />

        {/* teks */}
        {T(110, 300, 44, WARNA.jariJari, fadeIn(frame, tOuter, 12) * (1 - ramp(frame, tNow, tNow + 12)), 'ujung luar → lingkaran R', true)}
        {T(110, 372, 44, WARNA.jariJariDalam, fadeIn(frame, tInner, 12) * (1 - ramp(frame, tNow, tNow + 12)), 'ujung dalam → lingkaran r', true)}
        {T(110, 444, 40, WARNA.kurvaUtama, fadeIn(frame, tFilled, 12) * (1 - ramp(frame, tNow, tNow + 12)), 'bagian di antaranya terisi')}
        {T(110, 516, 40, WARNA.teksRedup, fadeIn(frame, tHole, 12) * (1 - ramp(frame, tNow, tNow + 12)), 'di dalam lingkaran kecil: kosong')}
        {T(110, 620, 56, WARNA.teks, fadeIn(frame, tRing, 14) * (1 - ramp(frame, tNow, tNow + 12)), 'cincin')}
        {T(110, 300, 44, WARNA.teks, fadeIn(frame, tWhole, 12) * (1 - ramp(frame, tCut, tCut + 10)), 'benda utuh: mirip kerucut')}
        {T(110, 300, 44, WARNA.teks, fadeIn(frame, tCavity, 12), 'ada rongga di dalamnya')}
        {T(110, 380, 44, WARNA.kurvaUtama, fadeIn(frame, tWallOut, 12), 'dinding luar: y = x', true)}
        {T(110, 452, 44, WARNA.kurvaKedua, fadeIn(frame, tWallIn, 12), 'dinding rongga: y = x²', true)}
        {T(110, 600, 40, WARNA.teks, rimOp, 'x = 1: rongga terbuka lebar')}
        {T(110, 600, 40, WARNA.teks, apexOp, 'x = 0: menyempit jadi titik')}
        {T(110, 680, 40, WARNA.sumbuPutar, zeroOp, 'tebal dinding = 0 di kedua ujung')}
        {T(110, 740, 36, WARNA.teksRedup, fadeIn(frame, tMeet, 12), 'karena di sana kedua kurva bertemu')}
      </svg>
      <Sfx name="pop" at={tSpin} />
      <Sfx name="click" at={tOuter} />
      <Sfx name="click" at={tInner} />
      <Sfx name="activation" at={tNow} />
      <Sfx name="sweep" at={tCut} />
      <Sfx name="pop" at={tPeek} />
      <Sfx name="chime" at={tRing} />
      <Sfx name="click" at={tCone} />
    </>
  );
};

