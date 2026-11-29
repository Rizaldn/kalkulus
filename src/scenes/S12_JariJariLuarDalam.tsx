import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S12';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const PANEL_X = 1230;
const AX_Y = 730; // posisi sumbu x
const X0 = 240; // px posisi x = 0
const SXU = 640; // px tiap satuan x (0 -> 1)
const SYU = 520; // px tiap satuan y (0 -> 1)

const px = (x: number): number => X0 + x * SXU;
const py = (y: number): number => AX_Y - y * SYU;

// Irisan tegak di x = 0,6
const XS = 0.6;
const SLICE_X = px(XS); // 624
const SLICE_W = 13; // setengah lebar irisan (px)
const TOP_Y = py(XS); // ujung atas (garis y = x)     -> 418
const BOT_Y = py(XS * XS); // ujung bawah (parabola)   -> 543

const lineD = (): string => `M${px(0)} ${py(0)} L${px(1)} ${py(1)}`;

const paraD = (steps = 60): string => {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const x = i / steps;
    d += `${i === 0 ? 'M' : 'L'}${px(x).toFixed(1)} ${py(x * x).toFixed(1)} `;
  }
  return d.trim();
};

export const S12_JariJariLuarDalam: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Waktu kunci (frame lokal, dari cue narasi) ----
  const tAmbil = c(/Ambil irisan vertikal tipis/);
  const tTegak = c(/arahnya tegak lurus terhadap sumbu putar/);
  const tBedanya = c(/^Bedanya,$/);
  const tMenyentuh = c(/ujung bawah irisan tidak/);
  const tPenting = c(/Ada dua jarak penting/);
  const tJariLuar = c(/jari-jari luar/);
  const tDitulisR = c(/Ditulis R besar x/);
  const tLurus = c(/Ujung itu ada di garis/);
  const tRx = c(/R besar x sama dengan/);
  const tKedua = c(/^Kedua,$/);
  const tDitulisr = c(/Ditulis r kecil x/);
  const tPar = c(/Ujung itu ada di parabola/);
  const tRkecil = c(/r kecil x sama dengan/);
  const tHati = c(/Hati-hati di sini/);
  const tSama2 = c(/sama-sama/);
  const tDariSumbu = c(/diukur dari sumbu putar/);
  const tBukan = c(/Jari-jari dalam bukan panjang irisannya/);
  const tPanjang = c(/Panjang irisan hanyalah selisih/);

  // ---- Dasar: sumbu, kurva, irisan ----
  const baseIn = fadeIn(frame, tAmbil, 16);
  const curveIn = ramp(frame, tAmbil + 6, tAmbil + 34, 0, 1, easeOut);
  const sliceIn = fadeIn(frame, tAmbil + 10, 18);

  // ---- A: tegak lurus + ujung bawah melayang ----
  const rightIn = fadeIn(frame, tTegak, 14) * (1 - fadeIn(frame, tBedanya, 14));
  const gapLineIn = fadeIn(frame, tBedanya, 14) * (1 - fadeIn(frame, tKedua, 14));
  const melayangIn = fadeIn(frame, tMenyentuh, 14) * (1 - fadeIn(frame, tKedua, 14));

  // ---- B: panah R tumbuh dari sumbu ----
  const rBigP = ramp(frame, tJariLuar, tJariLuar + 22, 0, 1, easeOut);
  const rBigLab = fadeIn(frame, tDitulisR, 14);
  const tipLineIn = fadeIn(frame, tLurus, 14);

  // ---- C: panah r tumbuh dari sumbu ----
  const rSmallP = ramp(frame, tKedua, tKedua + 22, 0, 1, easeOut);
  const rSmallLab = fadeIn(frame, tDitulisr, 14);
  const tipParaIn = fadeIn(frame, tPar, 14);

  // ---- D: peringatan + kurung selisih ----
  const pulsePhase = Math.sin(Math.PI * 2 * ((frame - tSama2) / 60));
  const arrowPulse = frame >= tSama2 ? 0.72 + 0.28 * pulsePhase : 1;
  const axisGlow = fadeIn(frame, tDariSumbu, 16) * (0.4 + 0.6 * (0.5 + 0.5 * pulsePhase));
  const bracketIn = fadeIn(frame, tPanjang, 16);
  const warnIn = fadeIn(frame, tBukan, 16);

  // Panah digambar dari sumbu ke atas
  const arrow = (p: number, yTop: number): { y: number; head: number } => ({
    y: AX_Y + (yTop - AX_Y) * p,
    head: p,
  });
  const big = arrow(rBigP, TOP_Y);
  const small = arrow(rSmallP, BOT_Y);

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* ====== Dasar: sumbu x, sumbu y, dua kurva ====== */}
        <g opacity={baseIn}>
          <line x1={150} y1={AX_Y} x2={1090} y2={AX_Y} stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="16 9" opacity={0.95} />
          <line x1={X0} y1={AX_Y} x2={X0} y2={py(1) - 40} stroke="#cfd3e6" strokeWidth={3} />
          <path d={lineD()} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - curveIn} stroke={WARNA.kurvaUtama} strokeWidth={7} strokeLinecap="round" fill="none" />
          <path d={paraD()} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - curveIn} stroke={WARNA.kurvaKedua} strokeWidth={7} strokeLinecap="round" fill="none" />
          <text x={1010} y={AX_Y + 44} fontSize={34} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.sumbuPutar}>
            x
          </text>
          <text x={X0 - 16} y={AX_Y + 44} fontSize={36} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="end">
            0
          </text>
          <text x={688} y={322} fontSize={42} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaUtama} textAnchor="middle" opacity={fadeIn(frame, tAmbil + 24, 14)}>
            y = x
          </text>
          <text x={470} y={700} fontSize={42} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="middle" opacity={fadeIn(frame, tAmbil + 30, 14)}>
            y = x²
          </text>
        </g>

        {/* ====== Irisan tegak selebar dx ====== */}
        <g opacity={sliceIn}>
          <rect
            x={SLICE_X - SLICE_W}
            y={TOP_Y}
            width={SLICE_W * 2}
            height={BOT_Y - TOP_Y}
            fill={WARNA.jariJari}
            fillOpacity={0.55}
            stroke={WARNA.jariJari}
            strokeWidth={3}
          />
          <text x={650} y={585} fontSize={38} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJari}>
            dx
          </text>
        </g>

        {/* ====== A: sudut tegak lurus ====== */}
        <g opacity={rightIn}>
          <polyline points="604,730 604,706 628,706" fill="none" stroke={WARNA.sumbuPutar} strokeWidth={5} />
          <text x={650} y={712} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar}>
            90°
          </text>
        </g>

        {/* ====== A: ujung bawah tidak menyentuh sumbu ====== */}
        <g opacity={gapLineIn}>
          <line x1={SLICE_X} y1={BOT_Y} x2={SLICE_X} y2={AX_Y} stroke={WARNA.ketebalan} strokeWidth={5} strokeDasharray="10 8" />
        </g>
        <text x={760} y={660} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.ketebalan} opacity={melayangIn}>
          ujung bawah melayang
        </text>

        {/* ====== B: panah R (sumbu -> garis) ====== */}
        <g opacity={rBigP > 0 ? arrowPulse : 0}>
          <line x1={SLICE_X} y1={AX_Y} x2={SLICE_X} y2={big.y} stroke={WARNA.jariJari} strokeWidth={8} strokeLinecap="round" />
          {big.head > 0.92 ? (
            <polygon points={`${SLICE_X},${TOP_Y} ${SLICE_X - 15},${TOP_Y + 30} ${SLICE_X + 15},${TOP_Y + 30}`} fill={WARNA.jariJari} />
          ) : null}
          <circle cx={SLICE_X} cy={TOP_Y} r={11 * tipLineIn} fill={WARNA.jariJari} stroke="#ffffff" strokeWidth={3} />
          <text x={650} y={372} fontSize={52} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJari} opacity={rBigLab}>
            R
          </text>
        </g>

        {/* ====== C: panah r (sumbu -> parabola) ====== */}
        <g opacity={rSmallP > 0 ? arrowPulse : 0}>
          <line x1={SLICE_X} y1={AX_Y} x2={SLICE_X} y2={small.y} stroke={WARNA.jariJariDalam} strokeWidth={8} strokeLinecap="round" />
          {small.head > 0.92 ? (
            <polygon points={`${SLICE_X},${BOT_Y} ${SLICE_X - 15},${BOT_Y + 30} ${SLICE_X + 15},${BOT_Y + 30}`} fill={WARNA.jariJariDalam} />
          ) : null}
          <circle cx={SLICE_X} cy={BOT_Y} r={11 * tipParaIn} fill={WARNA.jariJariDalam} stroke="#ffffff" strokeWidth={3} />
          <text x={700} y={700} fontSize={52} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} opacity={rSmallLab}>
            r
          </text>
        </g>

        {/* ====== D: kedua jari-jari diukur dari sumbu ====== */}
        <line x1={X0} y1={AX_Y} x2={SLICE_X} y2={AX_Y} stroke={WARNA.sumbuPutar} strokeWidth={14} strokeLinecap="round" opacity={axisGlow} />
        <text x={SLICE_X + 40} y={AX_Y + 70} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" opacity={fadeIn(frame, tDariSumbu, 14)}>
          dasar pengukuran
        </text>

        {/* ====== D: kurung selisih R - r ====== */}
        <g opacity={bracketIn}>
          <line x1={678} y1={TOP_Y} x2={678} y2={BOT_Y} stroke={WARNA.ketebalan} strokeWidth={6} />
          <line x1={664} y1={TOP_Y} x2={692} y2={TOP_Y} stroke={WARNA.ketebalan} strokeWidth={6} />
          <line x1={664} y1={BOT_Y} x2={692} y2={BOT_Y} stroke={WARNA.ketebalan} strokeWidth={6} />
          <text x={706} y={500} fontSize={44} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.ketebalan} fontWeight={700}>
            R − r
          </text>
        </g>

        {/* ====== D: peringatan ====== */}
        <text x={SLICE_X} y={850} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle" opacity={warnIn}>
          r bukan panjang irisan
        </text>

        {/* ====== Panel rumus kanan ====== */}
        <PanelLine frame={frame} at={tAmbil} x={PANEL_X} y={250} size={44} fill={WARNA.teks} out={tPenting}>
          iris tipis selebar dx
        </PanelLine>
        <PanelLine frame={frame} at={tTegak} x={PANEL_X} y={332} size={40} fill={WARNA.sumbuPutar} out={tPenting}>
          tegak lurus ke sumbu
        </PanelLine>
        <PanelLine frame={frame} at={tMenyentuh} x={PANEL_X} y={412} size={40} fill={WARNA.ketebalan} out={tPenting}>
          ujung bawah melayang
        </PanelLine>

        <PanelLine frame={frame} at={tPenting} x={PANEL_X} y={250} size={44} fill="#ffffff" weight={700}>
          dua jarak penting
        </PanelLine>
        <PanelLine frame={frame} at={tDitulisR} x={PANEL_X} y={340} size={46} fill={WARNA.jariJari}>
          ditulis R(x)
        </PanelLine>
        <PanelLine frame={frame} at={tRx} x={PANEL_X} y={432} size={54} fill={WARNA.jariJari} weight={700}>
          R(x) = x
        </PanelLine>
        <PanelLine frame={frame} at={tDitulisr} x={PANEL_X} y={524} size={46} fill={WARNA.jariJariDalam}>
          ditulis r(x)
        </PanelLine>
        <PanelLine frame={frame} at={tRkecil} x={PANEL_X} y={616} size={54} fill={WARNA.jariJariDalam} weight={700}>
          r(x) = x²
        </PanelLine>
        <PanelLine frame={frame} at={tDariSumbu} x={PANEL_X} y={708} size={40} fill={WARNA.sumbuPutar}>
          diukur dari sumbu putar
        </PanelLine>
        <PanelLine frame={frame} at={tBukan} x={PANEL_X} y={792} size={40} fill={WARNA.ketebalan}>
          r bukan panjang irisan
        </PanelLine>
        <PanelLine frame={frame} at={tPanjang} x={PANEL_X} y={876} size={44} fill={WARNA.jariJari} weight={700}>
          panjang = R − r
        </PanelLine>
      </svg>

      {/* SFX di luar <svg> agar elemen audio berada di namespace HTML */}
      <Sfx name="pop" at={tAmbil} />
      <Sfx name="click" at={tTegak} />
      <Sfx name="click" at={tBedanya} />
      <Sfx name="activation" at={tPenting} />
      <Sfx name="pop" at={tJariLuar} />
      <Sfx name="click" at={tLurus} />
      <Sfx name="chime" at={tRx} />
      <Sfx name="pop" at={tKedua} />
      <Sfx name="click" at={tPar} />
      <Sfx name="chime" at={tRkecil} />
      <Sfx name="click" at={tHati} />
      <Sfx name="activation" at={tSama2} />
      <Sfx name="click" at={tBukan} />
      <Sfx name="chime" at={tPanjang} />
    </>
  );
};
