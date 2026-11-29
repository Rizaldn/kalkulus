import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, easeOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S06';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const PANEL_X = 1230;
const AX_Y = 560; // sumbu x ditengah agar cakram (atas+bawah) muat di layar
const X0 = 300; // px posisi x = 0
const SXU = 650; // px tiap satuan x (0 -> 1)
const SYU = 400; // px tiap satuan y (0 -> 1)
const X_SLICE = 0.64; // posisi irisan (lihat STORYBOARD shot A)

const px = (x: number): number => X0 + x * SXU;
const py = (y: number): number => AX_Y - y * SYU;
const CX = px(X_SLICE); // pusat irisan di layar
const R = Math.sqrt(X_SLICE) * SYU; // tinggi irisan = jari-jari cakram
const TOP_Y = AX_Y - R; // puncak irisan

/** Garis kurva y = sqrt(x) dari 0 sampai 1. */
const curveD = (steps = 90): string => {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const x = i / steps;
    d += `${i === 0 ? 'M' : 'L'}${px(x).toFixed(1)} ${py(Math.sqrt(x)).toFixed(1)} `;
  }
  return d.trim();
};

/** Irisan vertikal selebar w (px) di bawah kurva. */
const sliceD = (w: number): string => {
  const half = w / 2 / SXU;
  const xa = Math.max(0, X_SLICE - half);
  const xb = Math.min(1, X_SLICE + half);
  const steps = 30;
  let d = `M${px(xa).toFixed(1)} ${AX_Y} `;
  for (let i = 0; i <= steps; i++) {
    const x = xa + ((xb - xa) * i) / steps;
    d += `L${px(x).toFixed(1)} ${py(Math.sqrt(x)).toFixed(1)} `;
  }
  return `${d}L${px(xb).toFixed(1)} ${AX_Y} Z`;
};

/** Jejak lengkung (elips tampak serong) yang dimulai dari atas, searah jarum jam. */
const traceD = (k: number): string => {
  const rx = (k * R).toFixed(1);
  const ry = R.toFixed(1);
  return `M${CX} ${TOP_Y} A${rx} ${ry} 0 0 1 ${CX} ${AX_Y + R} A${rx} ${ry} 0 0 1 ${CX} ${TOP_Y}`;
};

/** Sektor yang disapu irisan dari atas sejauh theta (rad), tampak serong faktor k. */
const sectorD = (theta: number, k: number): string => {
  const rx = k * R;
  const steps = Math.max(8, Math.ceil((theta * 180) / Math.PI / 4));
  let d = `M${CX} ${AX_Y} L${CX} ${TOP_Y} `;
  for (let i = 1; i <= steps; i++) {
    const a = (theta * i) / steps;
    d += `L${(CX + rx * Math.sin(a)).toFixed(1)} ${(AX_Y - R * Math.cos(a)).toFixed(1)} `;
  }
  return `${d}Z`;
};

/** Irisan tegak (persegi panjang tipis) yang ikut berputar theta di sekitar sumbu x. */
const sliceRotD = (theta: number, k: number, w: number): string => {
  const rx = k * R;
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  const yTop = AX_Y - R * cos;
  const dxTop = rx * sin;
  const half = w / 2;
  const yBot = AX_Y;
  return (
    `M${CX - half} ${yBot} L${CX + half} ${yBot} ` +
    `L${(CX + half + dxTop).toFixed(1)} ${yTop.toFixed(1)} ` +
    `L${(CX - half + dxTop).toFixed(1)} ${yTop.toFixed(1)} Z`
  );
};

export const S06_IrisanJadiCakram: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Waktu kunci (frame lokal) ----
  const tA0 = c(/Ambil satu irisan vertikal/);
  const tA1 = c(/tipis di posisi x/, 1);
  const tDx = c(/Lebarnya kita sebut dx/);
  const tThin = c(/Saking tipisnya/);
  const tFlat = c(/sisi kiri sampai sisi kanan/);
  const tH0 = c(/Tinggi irisan ini sama dengan tinggi/);
  const tH1 = c(/yaitu akar x/);
  const tDir = c(/Perhatikan juga arahnya/);
  const tPerp = c(/berdiri tegak lurus terhadap/);
  const t90 = c(/sudut 90 derajat/);
  const tRot = c(/putar hanya irisan ini/);
  const tQ1 = c(/seperempat putaran/);
  const tQ2 = c(/setengah putaran/);
  const tQ3 = c(/tiga perempat putaran/);
  const tQ4 = c(/satu putaran penuh/);
  const tTrace = c(/Jejaknya membentuk lingkaran penuh/);
  const tThick = c(/sedikit ketebalan/);
  const tKoin = c(/Bentuk seperti koin/);
  const tName = c(/sebut cakram/);
  const tFormal = c(/tabung yang sangat pendek/);

  // ---- Nilai animasi ----
  const axisIn = fadeIn(frame, tA0, 16);
  const curveP = ramp(frame, tA0, tA1, 0, 1, easeOut);

  // irisan menyempit: lebar -> tipis
  const wideW = 150;
  const thinW = 22;
  const wP = ramp(frame, tA0, tA1, 0, 1, easeInOut);
  const sliceW = wideW + (thinW - wideW) * wP;
  const outRot = 1 - ramp(frame, tRot, tRot + 14); // annotasi 2D memudar saat putaran
  const sliceIn = fadeIn(frame, tA0, 14) * outRot;

  const dxIn = fadeIn(frame, tDx, 14) * outRot;
  const flatIn = fadeIn(frame, tFlat, 14) * (1 - ramp(frame, tH0, tH0 + 14));
  const hIn = fadeIn(frame, tH0, 14) * outRot;
  const akarIn = fadeIn(frame, tH1, 14) * outRot;
  const dirIn = fadeIn(frame, tDir, 14) * outRot;
  const perpIn = fadeIn(frame, tPerp, 14) * outRot;
  const deg90In = fadeIn(frame, t90, 14) * outRot;

  // fase putar: tampil serong lalu sektor menyapu 0 -> 360 derajat
  const showRot = fadeIn(frame, tRot, 16);
  const oblique = ramp(frame, tRot, tRot + 30, 0, 1, easeInOut); // kamera ke tampak serong
  const k = 0.34 * oblique;
  const theta =
    ramp(frame, tQ1, tQ1 + 14, 0, Math.PI / 2, easeOut) +
    ramp(frame, tQ2, tQ2 + 14, 0, Math.PI / 2, easeOut) +
    ramp(frame, tQ3, tQ3 + 14, 0, Math.PI / 2, easeOut) +
    ramp(frame, tQ4, tQ4 + 16, 0, Math.PI / 2, easeOut);
  const thetaDeg = Math.round((theta * 180) / Math.PI);
  const rotIn = fadeIn(frame, tRot, 14);
  const sweepIn = theta > 0.01 ? rotIn : 0;
  const traceIn = fadeIn(frame, tTrace, 18);
  const thetaLabIn = sweepIn * (1 - ramp(frame, tTrace, tTrace + 14));

  // cakram utuh: ketebalan lalu orbit tampak muka
  const thick = ramp(frame, tThick, tThick + 40, 0, 34, easeOut);
  const orbit = ramp(frame, tKoin, tKoin + 60, 0, 1, easeInOut);
  const diskIn = fadeIn(frame, tTrace, 18);
  const shrink = 1 - 0.06 * ramp(frame, tFormal, tFormal + 40, 0, 1, easeInOut);

  // label sudut theta diletakkan tetap di kanan luar cakram
  const labX = CX + 210;
  const labY = AX_Y - 260;

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* ====== Sumbu x (sumbu putar) ====== */}
        <line
          x1={X0 - 110}
          y1={AX_Y}
          x2={X0 - 110 + (1140 - (X0 - 110)) * axisIn}
          y2={AX_Y}
          stroke={WARNA.sumbuPutar}
          strokeWidth={4}
          strokeDasharray="16 9"
          opacity={0.95}
        />
        <text x={1060} y={AX_Y + 44} fontSize={34} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} opacity={axisIn}>
          x
        </text>
        <text x={X0 - 130} y={AX_Y + 44} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} opacity={fadeIn(frame, tDir, 14)}>
          sumbu putar
        </text>

        {/* ====== Kurva y = sqrt(x) ====== */}
        <path
          d={curveD()}
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - curveP}
          stroke={WARNA.kurvaUtama}
          strokeWidth={7}
          strokeLinecap="round"
          fill="none"
        />
        <text x={px(0.9)} y={py(Math.sqrt(0.9)) - 40} fontSize={40} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaUtama} textAnchor="middle" opacity={fadeIn(frame, tH1, 14)}>
          y = &#8730;x
        </text>

        {/* ====== Shot A: irisan menyempit + label dx ====== */}
        <g opacity={sliceIn}>
          <path d={sliceD(sliceW)} fill={WARNA.jariJari} fillOpacity={0.75} stroke={WARNA.jariJari} strokeWidth={4} />
        </g>

        {/* tanda ukur lebar dx */}
        <g opacity={dxIn}>
          <line x1={CX - sliceW / 2} y1={AX_Y + 8} x2={CX - sliceW / 2} y2={AX_Y + 74} stroke={WARNA.jariJari} strokeWidth={3} />
          <line x1={CX + sliceW / 2} y1={AX_Y + 8} x2={CX + sliceW / 2} y2={AX_Y + 74} stroke={WARNA.jariJari} strokeWidth={3} />
          <line x1={CX - sliceW / 2} y1={AX_Y + 58} x2={CX + sliceW / 2} y2={AX_Y + 58} stroke={WARNA.jariJari} strokeWidth={4} />
          <polygon points={`${CX - sliceW / 2},${AX_Y + 58} ${CX - sliceW / 2 + 14},${AX_Y + 50} ${CX - sliceW / 2 + 14},${AX_Y + 66}`} fill={WARNA.jariJari} />
          <polygon points={`${CX + sliceW / 2},${AX_Y + 58} ${CX + sliceW / 2 - 14},${AX_Y + 50} ${CX + sliceW / 2 - 14},${AX_Y + 66}`} fill={WARNA.jariJari} />
          <text x={CX} y={AX_Y + 116} fontSize={46} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJari} textAnchor="middle">
            dx
          </text>
        </g>

        {/* ====== Shot A akhir: tinggi kiri = kanan ====== */}
        <g opacity={flatIn}>
          <line x1={CX - 150} y1={TOP_Y} x2={CX + 150} y2={TOP_Y} stroke="#ffffff" strokeWidth={3} strokeDasharray="10 8" />
          <text x={CX - 170} y={TOP_Y + 6} fontSize={34} textAnchor="end" fontFamily="Georgia, serif" fill={WARNA.teksRedup}>
            tinggi kiri = tinggi kanan
          </text>
        </g>

        {/* ====== Shot B: panah tinggi + tanda siku-siku ====== */}
        <g opacity={hIn}>
          <line x1={CX} y1={AX_Y} x2={CX} y2={TOP_Y} stroke={WARNA.jariJariDalam} strokeWidth={6} />
          <polygon points={`${CX},${TOP_Y} ${CX - 13},${TOP_Y + 26} ${CX + 13},${TOP_Y + 26}`} fill={WARNA.jariJariDalam} />
          <polygon points={`${CX},${AX_Y} ${CX - 13},${AX_Y - 26} ${CX + 13},${AX_Y - 26}`} fill={WARNA.jariJariDalam} />
        </g>
        <text x={CX + 34} y={(AX_Y + TOP_Y) / 2 + 14} fontSize={48} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} opacity={akarIn}>
          &#8730;x
        </text>

        {/* tanda siku-siku pada sumbu */}
        <g opacity={perpIn}>
          <path d={`M${CX - 46} ${AX_Y} L${CX - 46} ${AX_Y - 46} L${CX} ${AX_Y - 46}`} fill="none" stroke={WARNA.sumbuPutar} strokeWidth={4} />
          <text x={CX - 62} y={AX_Y - 60} fontSize={44} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="end" opacity={deg90In}>
            90&#176;
          </text>
        </g>

        {/* ====== Shot C: irisan berputar, sektor disapu ====== */}
        <g transform={`translate(${CX} ${AX_Y}) scale(${shrink}) translate(${-CX} ${-AX_Y})`}>
          {/* jejak lengkung penuh */}
          <path d={traceD(k)} fill="none" stroke={WARNA.sumbuPutar} strokeWidth={3} strokeDasharray="12 9" opacity={traceIn * 0.8} />

          {/* sektor yang disapu */}
          {sweepIn > 0 && <path d={sectorD(theta, k)} fill={WARNA.jariJari} fillOpacity={0.3} stroke={WARNA.jariJari} strokeWidth={3} opacity={sweepIn} />}

          {/* irisan tegak ikut berputar */}
          {rotIn > 0 && <path d={sliceRotD(theta, k, thinW)} fill={WARNA.jariJari} fillOpacity={0.9} stroke="#ffffff" strokeWidth={2} opacity={rotIn} />}

          {/* ====== Shot D: cakram utuh dengan ketebalan ====== */}
          {diskIn > 0 && thick > 1 && (
            <g opacity={diskIn}>
              <ellipse cx={CX - thick / 2} cy={AX_Y} rx={k * R || 1} ry={R} fill={WARNA.jariJari} fillOpacity={0.45} />
              <rect x={CX - thick / 2} y={AX_Y - R} width={thick} height={2 * R} fill={WARNA.jariJari} fillOpacity={0.45} />
              <ellipse cx={CX + thick / 2} cy={AX_Y} rx={k * R || 1} ry={R} fill={WARNA.jariJari} fillOpacity={0.85} stroke="#ffffff" strokeWidth={3} strokeOpacity={0.7} />
              <ellipse
                cx={CX + thick / 2}
                cy={AX_Y}
                rx={(k * R || 1) * (0.35 + 0.3 * orbit)}
                ry={R * (0.35 + 0.3 * orbit)}
                fill="none"
                stroke="#ffffff"
                strokeWidth={3}
                strokeOpacity={0.55}
              />
            </g>
          )}
        </g>

        {/* label sudut theta */}
        <text x={labX} y={labY} fontSize={46} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} opacity={thetaLabIn}>
          {`θ = ${thetaDeg}°`}
        </text>

        {/* nama hasil */}
        <PanelLine frame={frame} at={tName} x={910} y={AX_Y - R * 0.2} size={54} fill={WARNA.jariJariDalam} weight={700}>
          cakram
        </PanelLine>
        <PanelLine frame={frame} at={tFormal} x={910} y={640} size={34} fill={WARNA.teksRedup}>
          tabung yang
        </PanelLine>
        <PanelLine frame={frame} at={tFormal} x={910} y={692} size={34} fill={WARNA.teksRedup}>
          sangat pendek
        </PanelLine>

        {/* ====== Panel rumus kanan ====== */}
        <PanelLine frame={frame} at={tDx} x={PANEL_X} y={260} size={52} fill={WARNA.jariJari} italic>
          lebar irisan = dx
        </PanelLine>
        <PanelLine frame={frame} at={tH1} x={PANEL_X} y={350} size={52} fill={WARNA.jariJariDalam} italic>
          tinggi irisan = &#8730;x
        </PanelLine>
        <PanelLine frame={frame} at={t90} x={PANEL_X} y={440} size={44} fill={WARNA.sumbuPutar}>
          irisan &#8869; sumbu putar
        </PanelLine>
        <PanelLine frame={frame} at={tQ1} x={PANEL_X} y={540} size={46} fill={WARNA.sumbuPutar}>
          θ = 90°, 180°,
        </PanelLine>
        <PanelLine frame={frame} at={tQ3} x={PANEL_X} y={610} size={46} fill={WARNA.sumbuPutar}>
          270°, 360°
        </PanelLine>
        <PanelLine frame={frame} at={tName} x={PANEL_X} y={730} size={56} fill={WARNA.jariJariDalam} weight={700}>
          cakram
        </PanelLine>
        <PanelLine frame={frame} at={tFormal} x={PANEL_X} y={800} size={38} fill={WARNA.teksRedup}>
          tabung yang sangat pendek
        </PanelLine>
      </svg>

      {/* SFX di luar <svg>: elemen <audio> harus ada di namespace HTML */}
      <Sfx name="pop" at={tA0} />
      <Sfx name="click" at={tDx} />
      <Sfx name="click" at={tThin} />
      <Sfx name="pop" at={tH0} />
      <Sfx name="click" at={tH1} />
      <Sfx name="click" at={t90} />
      <Sfx name="activation" at={tRot} />
      <Sfx name="click" at={tQ1} />
      <Sfx name="click" at={tQ2} />
      <Sfx name="click" at={tQ3} />
      <Sfx name="chime" at={tQ4} />
      <Sfx name="pop" at={tTrace} />
      <Sfx name="pop" at={tKoin} />
      <Sfx name="chime" at={tName} />
    </>
  );
};
