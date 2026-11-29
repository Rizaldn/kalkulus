import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, easeOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S09';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

// ===== Bagian A-C: satu cakram tampak serong =====
const DCX = 600;
const DCY = 470;
const DRX = 78;
const DRY = 230;
const DEP = 58; // kedalaman cakram (dx)

// ===== Bagian D-E: grafik y = sqrt(x), 0 <= x <= 1 =====
const AX_Y = 470;
const BX0 = 200;
const BSX = 620;
const BSY = 340;
const bx = (xu: number): number => BX0 + xu * BSX;
const by = (yu: number): number => AX_Y - yu * BSY;

/** Garis kurva y = sqrt(x) dari 0 sampai p (satuan x). */
const topArc = (p: number, steps = 60): string => {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const xu = (p * i) / steps;
    d += `${i === 0 ? 'M' : 'L'}${bx(xu).toFixed(1)} ${by(Math.sqrt(xu)).toFixed(1)} `;
  }
  return d.trim();
};

/** Siluet benda putar (atas + cermin bawah) sampai porsi p. */
const bodyPath = (p: number, steps = 48): string => {
  if (p <= 0) return '';
  let d = `M${bx(0)} ${AX_Y} `;
  for (let i = 1; i <= steps; i++) {
    const xu = (p * i) / steps;
    d += `L${bx(xu).toFixed(1)} ${by(Math.sqrt(xu)).toFixed(1)} `;
  }
  d += `L${bx(p).toFixed(1)} ${by(-Math.sqrt(p)).toFixed(1)} `;
  for (let i = steps - 1; i >= 1; i--) {
    const xu = (p * i) / steps;
    d += `L${bx(xu).toFixed(1)} ${by(-Math.sqrt(xu)).toFixed(1)} `;
  }
  return `${d}Z`;
};

export const S09_RumusIntegralCakram: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Waktu kunci (frame lokal, dari cue narasi) ----
  const tVol = c(/Volume tabung sama dengan luas/);
  const tLuas = c(/Luas alasnya πr²/);
  const tTebal = c(/Tebalnya dx/);
  const tVolume = c(/Jadi volume satu cakram/);
  const tSama = c(/Sama dengan πr² dx/);
  const tGanti = c(/Sekarang ganti r dengan akar/);
  const tAkar2 = c(/dikuadratkan kembali menjadi/);
  const tX = c(/^x\.$/);
  const tJadi = c(/Jadi dV sama dengan/);
  const tJumlah = c(/Terakhir jumlahkan semua cakram/);
  const tSampai = c(/Dari x sama dengan 0/);
  const tSatu = c(/x sama dengan 1/);
  const tPenj = c(/Penjumlahan itu adalah integral/);
  const tV = c(/V sama dengan integral dari 0/);
  const tUmum = c(/Bentuk umumnya/);
  const tPi2 = c(/pangkat 2 datang dari/);
  const tDx = c(/dx datang dari tebal/);
  const tBatas = c(/batas integral datang dari ujung/);

  // ---- A: cakram beserta penanda ----
  const discOp = 1 - ramp(frame, tJumlah - 14, tJumlah + 16);
  const volIn = fadeIn(frame, tVol, 16) * discOp;
  const faceIn = fadeIn(frame, tLuas, 16) * discOp;
  const thickIn = fadeIn(frame, tTebal, 16) * discOp;
  const dvIn = fadeIn(frame, tVolume, 16) * (1 - fadeIn(frame, tGanti + 10, 14)) * discOp;

  // ---- C: substitusi r -> sqrt(x) -> x ----
  const rOut = fadeIn(frame, tGanti, 16);
  const rLabel = 1 - rOut;
  const sqrtIn = rOut * (1 - fadeIn(frame, tX, 14));
  const powIn = fadeIn(frame, tAkar2, 16) * (1 - fadeIn(frame, tX, 14));
  const xIn = fadeIn(frame, tX, 14);

  // ---- D: menyapu dari x = 0 ke x = 1 ----
  const bodyOp = fadeIn(frame, tJumlah + 8, 26);
  const sweepP = ramp(frame, tJumlah + 40, tSampai + 48, 0, 1, easeInOut);
  const leadY = Math.sqrt(sweepP) * BSY;
  const leadIn = sweepP > 0 && sweepP < 1 ? 1 : 0;
  const endFaceIn = ramp(frame, tSampai + 20, tSampai + 60);
  const lim0In = fadeIn(frame, tSampai, 18);
  const lim1In = fadeIn(frame, tSatu, 18);
  const sumIn = fadeIn(frame, tJumlah + 16, 14) * (1 - fadeIn(frame, tPenj, 16));
  const intIn = fadeIn(frame, tPenj, 16);

  // ---- E: sorotan bagian rumus ----
  const faceHi = fadeIn(frame, tPi2, 18);
  const sliceHi = fadeIn(frame, tDx, 18);
  const endsHi = fadeIn(frame, tBatas, 18);
  const limW = 4 + 5 * endsHi;

  const facePath = (cx: number, rx: number, ry: number): string =>
    `M${cx} ${AX_Y - ry} A${rx} ${ry} 0 0 1 ${cx} ${AX_Y + ry} A${rx} ${ry} 0 0 1 ${cx} ${AX_Y - ry}`;

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* ============ A-C: satu cakram ============ */}
        <g opacity={discOp}>
          {/* sisi cakram (ketebalan) */}
          <path
            d={`M${DCX} ${DCY - DRY} L${DCX + DEP} ${DCY - DRY} L${DCX + DEP} ${DCY + DRY} L${DCX} ${DCY + DRY} Z`}
            fill={WARNA.jariJari}
            fillOpacity={0.95}
          />
          <ellipse cx={DCX + DEP} cy={DCY} rx={DRX} ry={DRY} fill={WARNA.jariJariDalam} fillOpacity={0.35} stroke={WARNA.jariJariDalam} strokeWidth={4} />
          <ellipse cx={DCX} cy={DCY} rx={DRX} ry={DRY} fill={WARNA.jariJari} fillOpacity={0.6} stroke="#ffffff" strokeOpacity={0.75} strokeWidth={4} />

          {/* penanda volume tabung: luas alas x tebal */}
          <text x={DCX} y={850} fontSize={38} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle" opacity={volIn}>
            V = luas alas × tebal
          </text>

          {/* luas muka = pi r^2 */}
          <g opacity={faceIn}>
            <text x={DCX} y={DCY + 40} fontSize={38} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle">
              luas muka
            </text>
            <text x={DCX} y={DCY + 92} fontSize={44} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle" fontWeight={700}>
              πr²
            </text>
          </g>

          {/* tebal = dx */}
          <g opacity={thickIn}>
            <line x1={DCX} y1={DCY + DRY + 26} x2={DCX + DEP} y2={DCY + DRY + 26} stroke={WARNA.ketebalan} strokeWidth={5} />
            <line x1={DCX} y1={DCY + DRY + 12} x2={DCX} y2={DCY + DRY + 40} stroke={WARNA.ketebalan} strokeWidth={5} />
            <line x1={DCX + DEP} y1={DCY + DRY + 12} x2={DCX + DEP} y2={DCY + DRY + 40} stroke={WARNA.ketebalan} strokeWidth={5} />
            <text x={DCX + DEP / 2} y={DCY + DRY + 90} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle" fontStyle="italic">
              dx
            </text>
          </g>

          {/* panah jari-jari r (lalu berubah menjadi akar x) */}
          <g opacity={fadeIn(frame, tVolume - 20, 16) * discOp}>
            <line x1={DCX} y1={DCY} x2={DCX} y2={DCY - DRY + 8} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" />
            <polygon points={`${DCX},${DCY - DRY} ${DCX - 15},${DCY - DRY + 32} ${DCX + 15},${DCY - DRY + 32}`} fill="#ffffff" />
            <text x={DCX + 26} y={DCY - DRY + 74} fontSize={46} fontStyle="italic" fontFamily="Georgia, serif" fill="#ffffff" opacity={rLabel}>
              r
            </text>
            <text x={DCX + 26} y={DCY - DRY + 74} fontSize={46} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} opacity={sqrtIn}>
              √x
            </text>
          </g>

          {/* nama volume satu cakram */}
          <text x={DCX} y={190} fontSize={64} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle" fontWeight={700} opacity={dvIn}>
            dV
          </text>

          {/* ekspresi (akar x)^2 lalu menjadi x */}
          <text x={830} y={330} fontSize={62} fontFamily="Georgia, serif" fill={WARNA.jariJari} textAnchor="middle" opacity={powIn}>
            (√x)²
          </text>
          <text x={830} y={330} fontSize={62} fontFamily="Georgia, serif" fill={WARNA.jariJari} textAnchor="middle" fontWeight={700} opacity={xIn}>
            x
          </text>
        </g>

        {/* ============ D-E: benda putar tersapu ============ */}
        <g opacity={bodyOp}>
          {/* sumbu putar */}
          <line x1={120} y1={AX_Y} x2={940} y2={AX_Y} stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="16 9" opacity={0.9} />
          <text x={960} y={AX_Y + 12} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar}>
            x
          </text>

          {/* kurva atas dan cermin bawah */}
          <path d={topArc(1)} fill="none" stroke={WARNA.kurvaUtama} strokeWidth={6} strokeLinecap="round" />
          <path d={topArc(1)} fill="none" stroke={WARNA.kurvaUtama} strokeWidth={6} strokeLinecap="round" opacity={0.55} transform={`translate(0 ${2 * AX_Y}) scale(1 -1)`} />

          {/* siluet terisi */}
          <path d={bodyPath(sweepP)} fill={WARNA.jariJari} fillOpacity={0.5} stroke="none" />

          {/* cakram terdepan saat menyapu */}
          {leadIn > 0 ? (
            <ellipse cx={bx(sweepP)} cy={AX_Y} rx={0.3 * leadY} ry={leadY} fill={WARNA.jariJari} fillOpacity={0.55} stroke="#ffffff" strokeWidth={4} strokeOpacity={0.8} />
          ) : null}

          {/* muka akhir (sisi kanan) */}
          <g opacity={endFaceIn}>
            <path d={facePath(bx(1), 102, BSY)} fill={WARNA.jariJari} fillOpacity={0.35} stroke={WARNA.jariJari} strokeWidth={4} />
            <path d={facePath(bx(1), 102, BSY)} fill="none" stroke={WARNA.jariJariDalam} strokeWidth={9} opacity={faceHi} />
            <text x={950} y={450} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} opacity={faceHi}>
              luas
            </text>
            <text x={950} y={500} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} opacity={faceHi}>
              lingkaran
            </text>
          </g>

          {/* irisan tebal dx di tengah benda */}
          <g opacity={sliceHi}>
            <line x1={bx(0.645)} y1={by(Math.sqrt(0.645))} x2={bx(0.645)} y2={by(-Math.sqrt(0.645))} stroke={WARNA.ketebalan} strokeWidth={8} />
            <text x={bx(0.645)} y={790} fontSize={40} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle">
              dx
            </text>
          </g>

          {/* batas kiri dan kanan daerah */}
          <g>
            <line x1={bx(0)} y1={160} x2={bx(0)} y2={830} stroke={WARNA.sumbuPutar} strokeWidth={limW} strokeDasharray="12 10" opacity={lim0In * (0.55 + 0.45 * endsHi)} />
            <line x1={bx(1)} y1={160} x2={bx(1)} y2={830} stroke={WARNA.sumbuPutar} strokeWidth={limW} strokeDasharray="12 10" opacity={lim1In * (0.55 + 0.45 * endsHi)} />
            <text x={bx(0)} y={880} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" opacity={lim0In}>
              x = 0
            </text>
            <text x={bx(1)} y={880} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" opacity={lim1In}>
              x = 1
            </text>
            <text x={bx(0)} y={395} fontSize={44} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" opacity={endsHi}>
              a
            </text>
            <text x={965} y={395} fontSize={44} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" opacity={endsHi}>
              b
            </text>
          </g>

          {/* sigma lalu menjadi integral */}
          <text x={1000} y={300} fontSize={84} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" opacity={sumIn}>
            Σ
          </text>
          <text x={1000} y={340} fontSize={150} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle" opacity={intIn}>
            ∫
          </text>
        </g>

        {/* ============ Panel rumus ============ */}
        <PanelLine frame={frame} at={tSama} out={tJumlah} x={1240} y={300} size={56} fill={WARNA.jariJariDalam} weight={700}>
          dV = πr² dx
        </PanelLine>
        <PanelLine frame={frame} at={tGanti} out={tJumlah} x={1240} y={410} size={50} fill={WARNA.jariJari}>
          dV = π (√x)² dx
        </PanelLine>
        <PanelLine frame={frame} at={tJadi} out={tJumlah} x={1240} y={515} size={54} fill={WARNA.jariJariDalam} weight={700}>
          dV = π x dx
        </PanelLine>
        <PanelLine frame={frame} at={tV} x={1240} y={330} size={50} fill={WARNA.teks}>
          V = ∫₀¹ π (√x)² dx
        </PanelLine>
        <PanelLine frame={frame} at={tUmum} x={1240} y={460} size={56} fill={WARNA.sumbuPutar} weight={700}>
          V = π ∫ₐᵇ [f(x)]² dx
        </PanelLine>
        <PanelLine frame={frame} at={tPi2} x={1240} y={590} size={40} fill={WARNA.jariJariDalam}>
          π dan ² → luas lingkaran
        </PanelLine>
        <PanelLine frame={frame} at={tDx} x={1240} y={670} size={40} fill={WARNA.ketebalan}>
          dx → tebal cakram
        </PanelLine>
        <PanelLine frame={frame} at={tBatas} x={1240} y={750} size={40} fill={WARNA.sumbuPutar}>
          a, b → ujung daerah
        </PanelLine>
      </svg>

      {/* SFX di luar <svg> agar elemen audio berada di namespace HTML */}
      <Sfx name="click" at={tLuas} />
      <Sfx name="click" at={tTebal} />
      <Sfx name="pop" at={tVolume} />
      <Sfx name="chime" at={tSama} />
      <Sfx name="activation" at={tGanti} />
      <Sfx name="click" at={tX} />
      <Sfx name="chime" at={tJadi} />
      <Sfx name="activation" at={tJumlah} />
      <Sfx name="chime" at={tPenj} />
      <Sfx name="click" at={tV} />
      <Sfx name="chime" at={tUmum} />
      <Sfx name="click" at={tPi2} />
      <Sfx name="click" at={tDx} />
      <Sfx name="chime" at={tBatas} />
    </>
  );
};
