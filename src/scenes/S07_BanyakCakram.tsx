import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, easeOut, fadeIn, fmt2, ramp } from '../anim';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';
import { Cam, mix, project, ringPath, shade, slabPolys } from './S07/proj';

/**
 * S07 · Banyak cakram menyusun benda
 * Benda cakram: (x, ρ cos θ, ρ sin θ), 0 ≤ x ≤ 1, 0 ≤ ρ ≤ √x (spesifikasi geometri STORYBOARD.md).
 * Cakram bertingkat memakai jari-jari √x di ujung KANAN tiap irisan.
 * Digambar dengan proyeksi 3D sendiri (SVG), lihat S07/proj.ts.
 */
const ID = 'S07';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const BASE = WARNA.kurvaUtama;
const SEG = 28;

export const S07_BanyakCakram: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- cue narasi ----
  const tEach = c(/Setiap irisan/);
  const tNear = c(/Di dekat x sama dengan nol/);
  const tRight = c(/Makin ke kanan/);
  const tBigEnd = c(/Jadi cakramnya juga makin besar/, 1);
  const tStack = c(/Susun banyak cakram/);
  const tShape = c(/bendanya mulai kelihatan/);
  const tThin = c(/makin tipis/);
  const tCount = c(/jumlahnya/);
  const tSmooth = c(/permukaannya makin halus/);
  const tSmoothEnd = c(/padat yang mulus/, 1);
  const tDome = c(/mirip kubah/);

  // ---- kamera: orbit sangat pelan agar terasa 3D ----
  const cam: Cam = {
    yaw: -0.42 + 0.06 * Math.sin(frame / 60),
    pitch: 0.34,
    s: 400,
    cx: 1020,
    cy: 520,
    ox: 0.5,
  };

  // ---- shot A: satu cakram bergeser ----
  const diskShow = fadeIn(frame, tEach, 10) * (1 - ramp(frame, tStack, tStack + 14));
  const xDisk =
    frame < tRight
      ? ramp(frame, tEach + 20, tNear, 0.5, 0.15, easeInOut)
      : ramp(frame, tRight, tBigEnd, 0.15, 0.95, easeInOut);
  const rDisk = Math.sqrt(xDisk);
  const DT = 0.035; // setengah tebal cakram tunggal

  // ---- shot B/C: cakram bertumpuk ----
  const nSteps = frame < tThin ? 8 : frame < tCount ? 16 : frame < tSmooth ? 40 : 64;
  const smooth = ramp(frame, tSmooth, tSmoothEnd, 0, 1, easeInOut);
  const stackShow = frame >= tStack;
  const stackDur = Math.max(1, tShape - tStack);

  const slabs: React.ReactNode[] = [];
  if (stackShow) {
    for (let k = 0; k < nSteps; k++) {
      const x0 = k / nSteps;
      const x1 = (k + 1) / nSteps;
      // cakram muncul berurutan hanya pada delapan cakram awal
      const appear = nSteps === 8 ? fadeIn(frame, tStack + (k * stackDur) / 8, 10) : 1;
      if (appear <= 0) continue;
      const r1 = Math.sqrt(x1);
      const r0 = r1 + (Math.sqrt(x0) - r1) * smooth;
      const slide = (1 - easeOut(appear)) * 0.18;
      const camK: Cam = { ...cam, ox: (cam.ox ?? 0) - slide };
      const polys = slabPolys(camK, x0, x1, r0, r1, BASE, SEG);
      slabs.push(
        <g key={k} opacity={appear}>
          {polys.map((p, i) => (
            <polygon key={i} points={p.pts} fill={p.fill} stroke={p.fill} strokeWidth={0.8} />
          ))}
          <path
            d={ringPath(camK, x1, r1, 48)}
            fill={shade(BASE, { x: 1, y: 0, d: 0.5 + 0 }, 0.5)}
            stroke={mix(BASE, '#ffffff', 0.55)}
            strokeOpacity={nSteps <= 16 ? 0.7 : 0.25}
            strokeWidth={nSteps <= 16 ? 1.6 : 0.8}
          />
        </g>,
      );
    }
  }

  // ---- kurva √x di bidang depan (Z = 0) ----
  const curveDraw = fadeIn(frame, 6, 24);
  let upper = '';
  let lower = '';
  for (let i = 0; i <= 40; i++) {
    const x = i / 40;
    const r = Math.sqrt(x);
    const a = project(cam, x, r, 0);
    const b = project(cam, x, -r, 0);
    upper += `${i === 0 ? 'M' : 'L'}${a.x.toFixed(1)},${a.y.toFixed(1)}`;
    lower += `${i === 0 ? 'M' : 'L'}${b.x.toFixed(1)},${b.y.toFixed(1)}`;
  }

  // ---- sumbu putar (sumbu x) ----
  const axBack0 = project(cam, -0.18, 0, 0);
  const axBack1 = project(cam, 0, 0, 0);
  const axFront0 = project(cam, 1, 0, 0);
  const axFront1 = project(cam, 1.2, 0, 0);
  const axisOp = fadeIn(frame, 4, 20);

  // ---- cakram tunggal (shot A) ----
  const single = diskShow > 0 ? slabPolys(cam, xDisk - DT, xDisk + DT, rDisk, rDisk, WARNA.jariJari, 36) : [];

  // ---- teks ----
  const readout = fadeIn(frame, tEach, 12) * (1 - ramp(frame, tStack, tStack + 14));
  const nLabel = fadeIn(frame, tStack, 12);
  const domeLabel = fadeIn(frame, tDome, 16);

  const radiusPt = project(cam, xDisk + DT, 0, 0);
  const radiusTip = project(cam, xDisk + DT, rDisk, 0);

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* sumbu putar bagian belakang */}
        <line x1={axBack0.x} y1={axBack0.y} x2={axBack1.x} y2={axBack1.y} stroke={WARNA.sumbuPutar} strokeWidth={3} strokeDasharray="10 8" opacity={axisOp} />

        {/* cakram bertumpuk */}
        {slabs}

        {/* cakram tunggal */}
        <g opacity={diskShow}>
          {single.map((p, i) => (
            <polygon key={i} points={p.pts} fill={p.fill} stroke={p.fill} strokeWidth={0.8} />
          ))}
          <path
            d={ringPath(cam, xDisk + DT, rDisk, 48)}
            fill={shade(WARNA.jariJari, { x: 1, y: 0, d: 0.5 }, 0.5)}
            stroke="#ffffff"
            strokeOpacity={0.7}
            strokeWidth={2}
          />
          <line x1={radiusPt.x} y1={radiusPt.y} x2={radiusTip.x} y2={radiusTip.y} stroke="#ffffff" strokeWidth={4} />
          <circle cx={radiusTip.x} cy={radiusTip.y} r={7} fill="#ffffff" />
        </g>

        {/* sumbu putar bagian depan */}
        <line x1={axFront0.x} y1={axFront0.y} x2={axFront1.x} y2={axFront1.y} stroke={WARNA.sumbuPutar} strokeWidth={3} opacity={axisOp} />

        {/* kurva y = √x di bidang depan */}
        <path d={upper} fill="none" stroke={WARNA.kurvaUtama} strokeWidth={5} strokeLinecap="round" opacity={curveDraw} />
        <path d={lower} fill="none" stroke={WARNA.kurvaUtama} strokeWidth={2.5} strokeDasharray="8 8" opacity={curveDraw * 0.6} />

        {/* keterangan kiri */}
        <g opacity={readout} fontFamily="Georgia, serif">
          <text x={110} y={330} fontSize={44} fill={WARNA.teks} fontStyle="italic">
            x = {fmt2(xDisk)}
          </text>
          <text x={110} y={400} fontSize={44} fill={WARNA.jariJari} fontStyle="italic">
            r = √x = {fmt2(rDisk)}
          </text>
        </g>
        <g opacity={nLabel} fontFamily="Georgia, serif">
          <text x={110} y={330} fontSize={44} fill={WARNA.teks}>
            {nSteps} cakram
          </text>
          <text x={110} y={396} fontSize={36} fill={WARNA.teksRedup}>
            tebal tiap cakram dx = 1/{nSteps}
          </text>
        </g>
        <text x={110} y={800} fontSize={40} fill={WARNA.kurvaUtama} fontFamily="Georgia, serif" opacity={domeLabel}>
          mirip kubah yang direbahkan
        </text>
      </svg>
      <Sfx name="pop" at={tEach} />
      <Sfx name="click" at={tRight} />
      <Sfx name="activation" at={tStack} />
      <Sfx name="click" at={tThin} />
      <Sfx name="click" at={tCount} />
      <Sfx name="sweep" at={tSmooth} />
      <Sfx name="chime" at={tDome} />
    </>
  );
};
