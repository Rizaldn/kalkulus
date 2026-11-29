import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, easeOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S11';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const PANEL_X = 1230;
const AX_Y = 730; // posisi sumbu x
const X0 = 240; // px posisi x = 0
const SXU = 640; // px tiap satuan x (0 -> 1)
const SYU = 520; // px tiap satuan y (0 -> 1)

const px = (x: number): number => X0 + x * SXU;
const py = (y: number): number => AX_Y - y * SYU;

/** Garis lurus y = x dari 0 sampai p (sebagian). */
const lineD = (p: number): string => `M${px(0)} ${py(0)} L${px(p)} ${py(p)}`;

/** Parabola y = x^2 dari 0 sampai p (sebagian). */
const paraD = (p: number, steps = 60): string => {
  const end = Math.max(0.0005, Math.min(1, p));
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const x = (end * i) / steps;
    d += `${i === 0 ? 'M' : 'L'}${px(x).toFixed(1)} ${py(x * x).toFixed(1)} `;
  }
  return d.trim();
};

/** Daerah di antara garis (atas) dan parabola (bawah), tumbuh dari kiri. */
const regionD = (p: number, steps = 60): string => {
  const end = Math.max(0.0005, Math.min(1, p));
  let d = `M${px(0)} ${py(0)} `;
  for (let i = 1; i <= steps; i++) {
    const x = (end * i) / steps;
    d += `L${px(x).toFixed(1)} ${py(x).toFixed(1)} `;
  }
  for (let i = steps; i >= 0; i--) {
    const x = (end * i) / steps;
    d += `L${px(x).toFixed(1)} ${py(x * x).toFixed(1)} `;
  }
  return `${d}Z`;
};

/** Celah: daerah di bawah parabola sampai sumbu x. */
const gapD = (steps = 60): string => {
  let d = `M${px(0)} ${AX_Y} `;
  for (let i = 0; i <= steps; i++) {
    const x = i / steps;
    d += `L${px(x).toFixed(1)} ${py(x * x).toFixed(1)} `;
  }
  return `${d}L${px(1)} ${AX_Y} Z`;
};

export const S11_DaerahDuaKurva: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Waktu kunci (frame lokal, dari cue narasi) ----
  const tCincin = c(/Metode cincin adalah pengembangan/);
  const tCakram = c(/^cakram\.$/);
  const tCelah = c(/Dipakai ketika ada celah/);
  const tBerongga = c(/bendanya berongga/);
  const tContoh = c(/^Contohnya,$/);
  const tYx = c(/daerah yang dibatasi y sama dengan/);
  const tYx2 = c(/dan y sama dengan/);
  const tPutar = c(/diputar mengelilingi sumbu x/);
  const tLurus = c(/Yang satu garis lurus/);
  const tParab = c(/yang satu lagi parabola/);
  const tPertama = c(/^Pertama,$/);
  const tPotong = c(/cari titik potongnya/);
  const tBertemu = c(/tempat kedua kurva bertemu/);
  const tSamakan = c(/^Sama kan,$/);
  const tX2X = c(/sama dengan x\.$/);
  const tFaktor = c(/Pindahkan ruas lalu faktorkan/);
  const tFaktorkan = c(/x dikali x kurang 1/);
  const tX0 = c(/Jadi x sama dengan 0 atau/);
  const tX1 = c(/x sama dengan 1\.$/);
  const tBatas = c(/Dua angka ini menjadi batas integral/);
  const tMana = c(/Mana yang di atas/);
  const tCoba = c(/^Coba,$/);
  const t05 = c(/x sama dengan 0,5/);
  const tGaris05 = c(/Garis memberi 0,5/);
  const tPar025 = c(/Parabola memberi 0,25/);
  const tJadi01 = c(/Jadi di antara 0 dan 1/);
  const tAtasPar = c(/garis ada di atas parabola/);
  const tDiputar = c(/Daerah di antara keduanya inilah yang diputar/);
  const tPerhatikan = c(/^Perhatikan,$/);
  const tAdaCelah = c(/ada celah di antara daerah/);
  const tRongga = c(/Celah itu nantinya menjadi rongga/);

  // ---- A: dua diagram perbandingan ----
  const axisIn = fadeIn(frame, tCincin, 18);
  const aOut = 1 - fadeIn(frame, tContoh - 10, 18);
  const blobKiri = fadeIn(frame, tCincin + 8, 18) * aOut;
  const blobKanan = fadeIn(frame, tCelah, 18) * aOut;
  const gapA = fadeIn(frame, tCelah + 10, 16) * aOut;
  const beronggaIn = fadeIn(frame, tBerongga, 16) * aOut;

  // ---- B: dua kurva digambar bergantian ----
  const phaseB = fadeIn(frame, tContoh, 16);
  const lineP = ramp(frame, tYx, tYx2, 0, 1, easeOut);
  const paraP = ramp(frame, tYx2, tPutar, 0, 1, easeOut);
  const rotIn = fadeIn(frame, tPutar, 18);
  const labLine = fadeIn(frame, tLurus, 14) * (1 - fadeIn(frame, tMana, 14));
  const labPara = fadeIn(frame, tParab, 14) * (1 - fadeIn(frame, tMana, 14));

  // ---- C: titik potong menyala ----
  const ptIn = fadeIn(frame, tPertama, 16);
  const potongLab = fadeIn(frame, tPotong, 14) * (1 - fadeIn(frame, tSamakan, 14));
  const pt0Glow = fadeIn(frame, tX0, 16);
  const pt1Glow = fadeIn(frame, tX1, 16);
  const dOut = 1 - fadeIn(frame, tDiputar, 16); // penanda shot D hilang saat shot E

  // ---- D: garis uji x = 0,5 ----
  const testP = ramp(frame, tCoba, t05 + 16, 0, 1, easeOut);
  const m1In = fadeIn(frame, tGaris05, 14) * dOut;
  const m2In = fadeIn(frame, tPar025, 14) * dOut;
  const aboveIn = fadeIn(frame, tAtasPar, 16) * dOut;
  const testLab = fadeIn(frame, t05, 14) * dOut;

  // ---- E: daerah terisi + celah berkedip dua kali ----
  const regionP = ramp(frame, tDiputar, tPerhatikan, 0, 1, easeInOut);
  const blinkT = ramp(frame, tAdaCelah, tAdaCelah + 100);
  const blink = Math.abs(Math.sin(Math.PI * 2 * blinkT));
  const gapOp = fadeIn(frame, tAdaCelah, 12) * (0.3 + 0.5 * blink);
  const celahLab = fadeIn(frame, tAdaCelah, 14);
  const ronggaLab = fadeIn(frame, tRongga, 16);

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* ====== Sumbu x (dipakai sejak shot A) ====== */}
        <line x1={150} y1={AX_Y} x2={150 + 940 * axisIn} y2={AX_Y} stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="16 9" opacity={0.95} />
        <text x={1010} y={AX_Y + 44} fontSize={34} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} opacity={phaseB}>
          x
        </text>

        {/* ====== Shot A: cakram menempel vs cincin berongga ====== */}
        <g>
          <text x={615} y={300} fontSize={46} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" fontWeight={700} opacity={fadeIn(frame, tCincin, 16) * aOut}>
            metode cincin
          </text>

          {/* kiri: daerah menempel sumbu */}
          <g opacity={blobKiri}>
            <path d="M240 560 C 300 470, 430 470, 470 560 L470 730 L240 730 Z" fill={WARNA.jariJari} fillOpacity={0.45} stroke={WARNA.jariJari} strokeWidth={4} />
            <text x={355} y={790} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle">
              menempel pada sumbu
            </text>
          </g>

          {/* kanan: daerah dengan celah */}
          <g opacity={blobKanan}>
            <path d="M660 480 C 720 390, 850 390, 890 480 L890 620 L660 620 Z" fill={WARNA.jariJari} fillOpacity={0.45} stroke={WARNA.jariJari} strokeWidth={4} />
            <text x={775} y={790} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle" fontWeight={700} opacity={beronggaIn}>
              bendanya berongga
            </text>
          </g>
          <g opacity={gapA}>
            <rect x={660} y={620} width={230} height={110} fill={WARNA.ketebalan} fillOpacity={0.26} stroke={WARNA.ketebalan} strokeWidth={4} strokeDasharray="12 8" />
            <text x={775} y={690} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle">
              celah
            </text>
          </g>
        </g>

        {/* ====== Shot B-E: grafik y = x dan y = x^2 ====== */}
        <g opacity={phaseB}>
          {/* sumbu y */}
          <line x1={X0} y1={AX_Y} x2={X0} y2={AX_Y - 560 * ramp(frame, tContoh, tContoh + 18, 0, 1, easeOut)} stroke="#cfd3e6" strokeWidth={3} />
          <text x={X0 - 20} y={py(1) - 26} fontSize={34} fontStyle="italic" fontFamily="Georgia, serif" fill="#cfd3e6" opacity={fadeIn(frame, tContoh + 6, 10)}>
            y
          </text>
          <text x={X0 - 16} y={AX_Y + 44} fontSize={36} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} opacity={fadeIn(frame, tPutar, 14)}>
            0
          </text>
          <text x={px(1)} y={AX_Y + 44} fontSize={36} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="middle" opacity={fadeIn(frame, tPutar, 14)}>
            1
          </text>
          <text x={X0 - 16} y={py(1) + 14} fontSize={36} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="end" opacity={fadeIn(frame, tPutar, 14)}>
            1
          </text>

          {/* garis lurus y = x */}
          <path d={lineD(1)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lineP} stroke={WARNA.kurvaUtama} strokeWidth={7} strokeLinecap="round" fill="none" />

          {/* parabola y = x^2 */}
          <path d={paraD(1)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - paraP} stroke={WARNA.kurvaKedua} strokeWidth={7} strokeLinecap="round" fill="none" />

          {/* label kurva (hilang saat shot D mulai) */}
          <text x={px(0.7)} y={py(0.7) - 44} fontSize={42} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaUtama} textAnchor="middle" opacity={labLine}>
            y = x
          </text>
          <text x={px(0.62)} y={(py(0.62) + py(0.62 * 0.62)) / 2 + 14} fontSize={42} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="middle" opacity={labPara}>
            y = x²
          </text>

          {/* indikator putar terhadap sumbu x */}
          <g opacity={rotIn}>
            <ellipse cx={px(1.06)} cy={AX_Y} rx={26} ry={78} fill="none" stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="12 8" />
            <polygon
              points={`${px(1.06) - 12},${AX_Y - 78 - 15} ${px(1.06) - 12},${AX_Y - 78 + 15} ${px(1.06) + 16},${AX_Y - 78}`}
              fill={WARNA.sumbuPutar}
            />
          </g>

          {/* label "titik potong" saat dicari */}
          <text x={px(0.35)} y={300} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle" opacity={potongLab}>
            titik potong
          </text>

          {/* ====== Shot C: celah di bawah parabola + dua titik potong ====== */}
          <path d={gapD()} fill={WARNA.ketebalan} fillOpacity={gapOp} stroke={gapOp > 0.02 ? WARNA.ketebalan : 'none'} strokeWidth={4} strokeDasharray="12 8" />
          <text x={px(0.5)} y={AX_Y - 40} fontSize={38} fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle" opacity={celahLab}>
            celah
          </text>
          <text x={px(0.5)} y={AX_Y + 88} fontSize={42} fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle" fontWeight={700} opacity={ronggaLab}>
            celah menjadi rongga
          </text>

          <g opacity={ptIn}>
            <circle cx={px(0)} cy={py(0)} r={12 + 12 * pt0Glow} fill={WARNA.sumbuPutar} fillOpacity={0.35 * pt0Glow} stroke="#ffffff" strokeWidth={4 + 3 * pt0Glow} />
            <circle cx={px(1)} cy={py(1)} r={12 + 12 * pt1Glow} fill={WARNA.sumbuPutar} fillOpacity={0.35 * pt1Glow} stroke="#ffffff" strokeWidth={4 + 3 * pt1Glow} />
            <text x={px(0) + 24} y={py(0) - 24} fontSize={38} fontStyle="italic" fontFamily="Georgia, serif" fill="#ffffff" opacity={0.55 + 0.45 * pt0Glow}>
              (0, 0)
            </text>
            <text x={px(1) + 26} y={py(1) - 22} fontSize={38} fontStyle="italic" fontFamily="Georgia, serif" fill="#ffffff" opacity={0.55 + 0.45 * pt1Glow}>
              (1, 1)
            </text>
          </g>

          {/* ====== Shot D: garis uji x = 0,5 ====== */}
          <g opacity={testP * dOut}>
            <line x1={px(0.5)} y1={AX_Y} x2={px(0.5)} y2={AX_Y - 260 * testP} stroke={WARNA.jariJari} strokeWidth={5} strokeDasharray="10 8" />
          </g>
          <text x={px(0.5)} y={AX_Y + 78} fontSize={38} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJari} textAnchor="middle" opacity={testLab}>
            x = 0,5
          </text>

          <g opacity={m1In}>
            <circle cx={px(0.5)} cy={py(0.5)} r={13} fill={WARNA.kurvaUtama} stroke="#ffffff" strokeWidth={3} />
            <text x={px(0.5) + 22} y={py(0.5) + 14} fontSize={38} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaUtama}>
              0,5
            </text>
          </g>
          <g opacity={m2In}>
            <circle cx={px(0.5)} cy={py(0.25)} r={13} fill={WARNA.kurvaKedua} stroke="#ffffff" strokeWidth={3} />
            <text x={px(0.5) + 22} y={py(0.25) + 14} fontSize={38} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua}>
              0,25
            </text>
          </g>

          <g opacity={aboveIn}>
            <line x1={px(0.5) + 14} y1={py(0.5)} x2={px(0.5) + 85} y2={py(0.5)} stroke={WARNA.jariJariDalam} strokeWidth={3} strokeDasharray="7 6" />
            <line x1={px(0.5) + 14} y1={py(0.25)} x2={px(0.5) + 85} y2={py(0.25)} stroke={WARNA.jariJariDalam} strokeWidth={3} strokeDasharray="7 6" />
            <line x1={px(0.5) + 85} y1={py(0.5)} x2={px(0.5) + 85} y2={py(0.25)} stroke={WARNA.jariJariDalam} strokeWidth={5} />
            <polygon points={`${px(0.5) + 85},${py(0.5)} ${px(0.5) + 73},${py(0.5) + 24} ${px(0.5) + 97},${py(0.5) + 24}`} fill={WARNA.jariJariDalam} />
            <polygon points={`${px(0.5) + 85},${py(0.25)} ${px(0.5) + 73},${py(0.25) - 24} ${px(0.5) + 97},${py(0.25) - 24}`} fill={WARNA.jariJariDalam} />
            <text x={px(0.5) + 110} y={(py(0.5) + py(0.25)) / 2 + 14} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam}>
              garis di atas
            </text>
          </g>

          {/* ====== Shot E: daerah terisi ====== */}
          {regionP > 0 && <path d={regionD(regionP)} fill={WARNA.kurvaUtama} fillOpacity={0.32} stroke={WARNA.kurvaUtama} strokeWidth={4} strokeOpacity={0.8} />}
        </g>

        {/* ====== Panel rumus kanan ====== */}
        {/* Shot A */}
        <PanelLine frame={frame} at={tCincin} x={PANEL_X} y={250} size={54} fill="#ffffff" weight={700} out={tContoh}>
          Metode cincin
        </PanelLine>
        <PanelLine frame={frame} at={tCakram} x={PANEL_X} y={332} size={40} fill={WARNA.jariJari} out={tContoh}>
          lanjutan metode cakram
        </PanelLine>
        <PanelLine frame={frame} at={tCelah} x={PANEL_X} y={410} size={40} fill={WARNA.ketebalan} out={tContoh}>
          ada celah dari sumbu
        </PanelLine>
        <PanelLine frame={frame} at={tBerongga} x={PANEL_X} y={488} size={44} fill={WARNA.ketebalan} weight={700} out={tContoh}>
          bendanya berongga
        </PanelLine>

        {/* Shot B */}
        <PanelLine frame={frame} at={tContoh} x={PANEL_X} y={250} size={46} fill={WARNA.sumbuPutar} weight={700} out={tSamakan}>
          Contoh daerah
        </PanelLine>
        <PanelLine frame={frame} at={tYx} x={PANEL_X} y={356} size={62} fill={WARNA.kurvaUtama} italic out={tSamakan}>
          y = x
        </PanelLine>
        <PanelLine frame={frame} at={tYx2} x={PANEL_X} y={462} size={62} fill={WARNA.kurvaKedua} italic out={tSamakan}>
          y = x²
        </PanelLine>
        <PanelLine frame={frame} at={tPutar} x={PANEL_X} y={556} size={38} fill={WARNA.jariJari} out={tSamakan}>
          putar terhadap sumbu-x
        </PanelLine>

        {/* Shot C: aljabar titik potong */}
        <PanelLine frame={frame} at={tX2X} x={PANEL_X} y={300} size={56} fill={WARNA.teks} out={tMana}>
          x² = x
        </PanelLine>
        <PanelLine frame={frame} at={tFaktor} x={PANEL_X} y={392} size={52} fill={WARNA.kurvaKedua} out={tMana}>
          x² − x = 0
        </PanelLine>
        <PanelLine frame={frame} at={tFaktorkan} x={PANEL_X} y={484} size={52} fill={WARNA.kurvaKedua} out={tMana}>
          x(x − 1) = 0
        </PanelLine>
        <PanelLine frame={frame} at={tX0} x={PANEL_X} y={576} size={50} fill={WARNA.jariJariDalam} weight={700} out={tMana}>
          x = 0 atau x = 1
        </PanelLine>
        <PanelLine frame={frame} at={tBatas} x={PANEL_X} y={668} size={42} fill={WARNA.sumbuPutar} out={tMana}>
          batas integral: 0 dan 1
        </PanelLine>

        {/* Shot D: garis uji */}
        <PanelLine frame={frame} at={tMana} x={PANEL_X} y={300} size={44} fill={WARNA.teksRedup} out={tDiputar}>
          mana yang di atas?
        </PanelLine>
        <PanelLine frame={frame} at={t05} x={PANEL_X} y={392} size={52} fill={WARNA.jariJari} italic out={tDiputar}>
          uji x = 0,5
        </PanelLine>
        <PanelLine frame={frame} at={tGaris05} x={PANEL_X} y={484} size={44} fill={WARNA.kurvaUtama} out={tDiputar}>
          garis memberi 0,5
        </PanelLine>
        <PanelLine frame={frame} at={tPar025} x={PANEL_X} y={572} size={44} fill={WARNA.kurvaKedua} out={tDiputar}>
          parabola memberi 0,25
        </PanelLine>
        <PanelLine frame={frame} at={tJadi01} x={PANEL_X} y={664} size={48} fill={WARNA.jariJariDalam} weight={700} out={tDiputar}>
          {'0,5 > 0,25'}
        </PanelLine>

        {/* Shot E */}
        <PanelLine frame={frame} at={tDiputar} x={PANEL_X} y={340} size={46} fill={WARNA.teks} weight={700}>
          daerah ini diputar
        </PanelLine>
        <PanelLine frame={frame} at={tAdaCelah} x={PANEL_X} y={432} size={42} fill={WARNA.ketebalan}>
          celah di bawah parabola
        </PanelLine>
        <PanelLine frame={frame} at={tRongga} x={PANEL_X} y={524} size={46} fill={WARNA.ketebalan} weight={700}>
          celah = rongga
        </PanelLine>
      </svg>

      {/* SFX di luar <svg> agar elemen audio berada di namespace HTML */}
      <Sfx name="pop" at={tCincin} />
      <Sfx name="click" at={tCelah} />
      <Sfx name="chime" at={tBerongga} />
      <Sfx name="sweep" at={tContoh} volume={0.18} />
      <Sfx name="click" at={tYx2} />
      <Sfx name="activation" at={tPutar} />
      <Sfx name="pop" at={tBertemu} />
      <Sfx name="click" at={tSamakan} />
      <Sfx name="click" at={tX2X} />
      <Sfx name="click" at={tFaktor} />
      <Sfx name="click" at={tFaktorkan} />
      <Sfx name="chime" at={tX0} />
      <Sfx name="click" at={tBatas} />
      <Sfx name="pop" at={tMana} />
      <Sfx name="click" at={t05} />
      <Sfx name="click" at={tGaris05} />
      <Sfx name="click" at={tPar025} />
      <Sfx name="chime" at={tAtasPar} />
      <Sfx name="activation" at={tDiputar} />
      <Sfx name="click" at={tAdaCelah} />
      <Sfx name="chime" at={tRongga} />
    </>
  );
};
