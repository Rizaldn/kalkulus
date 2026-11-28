import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, easeOut, fadeIn, fmt2, ramp } from '../anim';
import { Body } from '../components/Body';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import {
  AX_Y,
  SX,
  SY,
  TRUE_VOLUME,
  X_A,
  X_B,
  curvePath,
  f,
  sumVolume,
  toPx,
  toPyUp,
} from '../geometry';
import { cueFrame } from '../timing';

const ID = 'S03';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const PANEL_X = 1230;
const LIFT_INDEX = 2; // irisan yang ditarik keluar (dari n = 6)

/** Irisan tabung pendek: persegi panjang + sisi kanan elips, tinggi = 2 f(x_i). */
const Slices: React.FC<{
  n: number;
  opacity: number;
  /** jumlah irisan yang menyala (sisanya redup) */
  lit?: number;
  liftIndex?: number;
  lift?: number;
}> = ({ n, opacity, lit = n, liftIndex = -1, lift = 0 }) => {
  if (opacity <= 0) return null;
  const dx = (X_B - X_A) / n;
  const w = dx * SX;
  return (
    <g opacity={opacity}>
      {Array.from({ length: n }, (_, i) => {
        const x = X_A + i * dx;
        const r = f(x) * SY;
        const on = i < lit;
        const dy = i === liftIndex ? -lift : 0;
        return (
          <g key={i} transform={`translate(0 ${dy})`}>
            <rect
              x={toPx(x)}
              y={AX_Y - r}
              width={w}
              height={2 * r}
              fill={WARNA.jariJari}
              fillOpacity={on ? 0.72 : 0.22}
              stroke="#ffffff"
              strokeOpacity={n > 24 ? 0.25 : 0.55}
              strokeWidth={n > 24 ? 1 : 2}
            />
            <ellipse
              cx={toPx(x) + w}
              cy={AX_Y}
              rx={Math.min(11, w * 0.35)}
              ry={r}
              fill={WARNA.jariJari}
              fillOpacity={on ? 0.9 : 0.3}
              stroke="#ffffff"
              strokeOpacity={n > 24 ? 0.2 : 0.5}
              strokeWidth={1.5}
            />
          </g>
        );
      })}
    </g>
  );
};

export const S03_MengapaIntegral: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Waktu kunci ----
  const tAsk = c(/berapa volumenya/);
  const tCut0 = c(/kita iris benda/);
  const tCut1 = c(/potongan tipis/, 1);
  const tCyl = c(/tabung pendek/);
  const tArea = c(/luas alas/);
  const tDelta = c(/Tebal tiap potongan/);
  const tSum0 = c(/dijumlahkan/);
  const tSum1 = c(/taksiran volumen? benda/, 1);
  const tEdge = c(/Taksiran karena/);
  const tThin = c(/makin tipis/);
  const tN = [c(/^6 potong/), c(/lalu 12/), c(/^24/), c(/^48/)];
  const NS = [6, 12, 24, 48];
  const tSee = c(/^Lihat/);
  const tLimit = c(/Ketika tebal irisan/);
  const tIntegral = c(/penjumlahan itu menjadi integral/);
  const tLetterS = c(/Lambang integral/);
  const tReadAs = c(/Jadi bacanya/);
  const tSumAll = c(/Jumlahkan semua/);
  const tDV = c(/dV mulai dari batas a/);
  const tB = c(/batas b/);
  const tRecipe = c(/Ingat satu resep/);
  const tFirst = c(/^Pertama/);
  const tSecond = c(/^Kedua/);

  // ---- Tahap (fase) ----
  const bodyBase = 0.55 * (1 - ramp(frame, tCyl - 8, tCyl + 14)) + 0.5 * ramp(frame, tLimit, tLimit + 40);
  const bodyOpacity = frame < tReadAs ? 1 - ramp(frame, tReadAs - 20, tReadAs) : 0;

  // garis potong n = 6 muncul berurutan lalu irisan terbentuk
  const cutP = ramp(frame, tCut0, tCut1, 0, 1, easeInOut);
  const dx6 = (X_B - X_A) / 6;

  // satu irisan ditarik keluar, kembali saat penjumlahan dimulai
  const lift = 120 * ramp(frame, tCyl, tCyl + 24, 0, 1, easeOut) * (1 - ramp(frame, tSum0 - 10, tSum0 + 14));

  // irisan menyala berurutan saat dijumlahkan
  const litFrac = ramp(frame, tSum0 + 8, tSum1, 0, 1);
  const lit6 = frame < tSum0 ? 6 : Math.max(0, Math.min(6, Math.ceil(litFrac * 6)));

  // jumlah irisan aktif (6 -> 12 -> 24 -> 48), dengan crossfade
  let nIdx = -1;
  tN.forEach((t, i) => {
    if (frame >= t) nIdx = i;
  });
  const fadeN = (i: number): number => {
    // opasitas kumpulan irisan ke-i (n = NS[i])
    const start = tN[i];
    const next = i < 3 ? tN[i + 1] : tLimit;
    const inP = i === 0 ? ramp(frame, start - 6, start + 6) : ramp(frame, start, start + 10);
    const outP = ramp(frame, next, next + 10);
    return inP * (1 - outP);
  };

  const showN6Base =
    frame >= tCut0 ? ramp(frame, tCut1 - 20, tCut1) * (frame < tN[0] ? 1 : 0) : 0;
  // fase 6 irisan dasar (sebelum urutan "6, 12, 24, 48")
  const baseSlicesOpacity = frame < tN[0] ? showN6Base : 0;

  // taksiran dan acuan
  const currentN = nIdx >= 0 ? NS[nIdx] : 6;
  const est = sumVolume(currentN);
  const runSum = sumVolume(6, lit6);

  // lengkungan asli di atas irisan saat membahas "taksiran"
  const curveOverlay = ramp(frame, tEdge, tEdge + 20) * (1 - ramp(frame, tLimit + 20, tLimit + 40));

  // Δx pada irisan yang ditarik keluar
  const ixL = X_A + LIFT_INDEX * dx6;
  const dxP = ramp(frame, tDelta, tDelta + 16, 0, 1, easeOut) * (1 - ramp(frame, tSum0 - 10, tSum0 + 10));
  const liftedBottom = AX_Y + f(ixL) * SY - lift;

  // ---- Fase rumus besar ----
  const bigP = ramp(frame, tReadAs, tReadAs + 22, 0, 1, easeOut);
  const bigSmall = ramp(frame, tRecipe, tRecipe + 24, 0, 1, easeInOut); // mengecil ke pojok
  const hl = (t0: number, t1: number): string =>
    frame >= t0 && frame < t1 ? WARNA.sumbuPutar : '#ffffff';

  const bigScale = 1 - 0.5 * bigSmall;
  const bigX = 560 - 330 * bigSmall;
  const bigY = 560 - 270 * bigSmall;

  return (
    <>
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      <rect width="1920" height="1080" fill={WARNA.latar} />
      <SceneTitle id={ID} frame={frame} />

      {/* ====== Fase irisan (kiri) ====== */}
      <g opacity={bodyOpacity}>
        {/* sumbu x */}
        <line x1={toPx(0) - 40} y1={AX_Y} x2={toPx(4.2)} y2={AX_Y} stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="16 9" />

        <Body fill={bodyBase} outline={bodyBase > 0.05 ? 1 : 0.4} rings={0.8} caps={1} />

        {/* garis potong */}
        {frame >= tCut0 &&
          frame < tN[0] + 12 &&
          Array.from({ length: 5 }, (_, i) => {
            const x = X_A + (i + 1) * dx6;
            const appear = ramp(cutP * 5 - i, 0, 1);
            const r = f(x) * SY + 24;
            return (
              <line
                key={i}
                x1={toPx(x)}
                y1={AX_Y - r * appear}
                x2={toPx(x)}
                y2={AX_Y + r * appear}
                stroke={WARNA.ketebalan}
                strokeWidth={3}
                strokeDasharray="8 6"
                opacity={1 - ramp(frame, tCut1 + 20, tCut1 + 40) * 0.6}
              />
            );
          })}

        {/* 6 irisan dasar, lalu urutan 6-12-24-48 */}
        <Slices
          n={6}
          opacity={Math.min(1, baseSlicesOpacity + (frame >= tN[0] ? fadeN(0) : 0))}
          lit={frame < tSum0 ? 6 : lit6}
          liftIndex={LIFT_INDEX}
          lift={lift}
        />
        <Slices n={12} opacity={frame >= tN[1] ? fadeN(1) : 0} />
        <Slices n={24} opacity={frame >= tN[2] ? fadeN(2) : 0} />
        <Slices n={48} opacity={frame >= tN[3] ? fadeN(3) : 0} />

        {/* lengkungan asli untuk membandingkan tepi tangga */}
        <path
          d={curvePath(toPx, toPyUp)}
          fill="none"
          stroke={WARNA.kurvaUtama}
          strokeWidth={5}
          opacity={curveOverlay}
        />

        {/* Δx di irisan yang ditarik keluar */}
        {dxP > 0 && (
          <g opacity={dxP}>
            <line
              x1={toPx(ixL)}
              y1={liftedBottom + 22}
              x2={toPx(ixL) + dx6 * SX}
              y2={liftedBottom + 22}
              stroke={WARNA.ketebalan}
              strokeWidth={6}
              strokeLinecap="round"
            />
            <text
              x={toPx(ixL) + (dx6 * SX) / 2}
              y={liftedBottom + 72}
              fontSize={46}
              fontStyle="italic"
              fontFamily="Georgia, serif"
              fill={WARNA.ketebalan}
              textAnchor="middle"
            >
              Δx
            </text>
          </g>
        )}
      </g>

      {/* ====== Panel kanan (fase irisan) ====== */}
      <g opacity={bodyOpacity}>
        <PanelLine frame={frame} at={tAsk} x={PANEL_X} y={250} size={60} fill="#ffffff" weight={700}>
          V = ?
        </PanelLine>
        <PanelLine frame={frame} at={tCyl} x={PANEL_X} y={330} size={34} fill={WARNA.teksRedup} italic>
          tiap irisan ≈ tabung pendek
        </PanelLine>
        <PanelLine frame={frame} at={tArea} x={PANEL_X} y={420} size={46} fill={WARNA.jariJari} italic>
          ΔV ≈ (luas alas) × Δx
        </PanelLine>
        <PanelLine frame={frame} at={tDelta} x={PANEL_X} y={490} size={40} fill={WARNA.ketebalan} italic>
          Δx = tebal irisan
        </PanelLine>

        {/* jumlah berjalan */}
        <PanelLine frame={frame} at={tSum0} x={PANEL_X} y={610} size={54} fill={WARNA.jariJariDalam} italic out={tThin}>
          V ≈ Σ ΔV
        </PanelLine>
        {frame >= tSum0 && frame < tThin && (
          <text x={PANEL_X} y={680} fontSize={50} fontFamily="Georgia, serif" fill="#ffffff" opacity={fadeIn(frame, tSum0 + 8, 10)}>
            {`≈ ${fmt2(runSum)}`}
          </text>
        )}
        <PanelLine frame={frame} at={tEdge} x={PANEL_X} y={770} size={32} fill={WARNA.teksRedup} italic out={tThin}>
          taksiran: tepinya masih rata
        </PanelLine>

        {/* makin banyak irisan */}
        {frame >= tN[0] && frame < tLimit + 6 && (
          <g opacity={fadeIn(frame, tN[0] - 4, 12) * (1 - ramp(frame, tLimit, tLimit + 6))}>
            <text x={PANEL_X} y={610} fontSize={62} fontFamily="Georgia, serif" fill="#ffffff" fontStyle="italic">
              {`n = ${currentN}`}
            </text>
            <text x={PANEL_X} y={690} fontSize={46} fontFamily="Georgia, serif" fill={WARNA.jariJari}>
              {`Σ ΔV ≈ ${fmt2(est)}`}
            </text>
            <text x={PANEL_X} y={760} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.teksRedup}>
              {`integral ≈ ${fmt2(TRUE_VOLUME)}`}
            </text>
          </g>
        )}
        <PanelLine frame={frame} at={tSee} x={PANEL_X} y={830} size={30} fill={WARNA.jariJariDalam} italic out={tLimit}>
          selisihnya makin kecil
        </PanelLine>

        {/* limit lalu integral */}
        <PanelLine frame={frame} at={tLimit} x={PANEL_X} y={330} size={46} fill={WARNA.ketebalan} italic>
          Δx → 0 , n → ∞
        </PanelLine>
        <PanelLine frame={frame} at={tLimit + 6} x={PANEL_X} y={440} size={54} fill="#ffffff" italic out={tIntegral}>
          V = lim Σ ΔV
        </PanelLine>
        <PanelLine frame={frame} at={tIntegral} x={PANEL_X} y={440} size={64} fill={WARNA.jariJariDalam} italic>
          V = ∫ dV
        </PanelLine>
        <PanelLine frame={frame} at={tLetterS} x={PANEL_X} y={540} size={36} fill={WARNA.teksRedup} italic>
          ∫ berasal dari huruf S (sum)
        </PanelLine>
      </g>

      {/* ====== Fase rumus besar: V = ∫ₐᵇ dV ====== */}
      {bigP > 0 && (
        <g opacity={bigP} transform={`translate(${bigX} ${bigY}) scale(${bigScale})`}>
          <text x={-330} y={40} fontSize={150} fontFamily="Georgia, serif" fontStyle="italic" fill="#ffffff">
            V =
          </text>
          <text x={-40} y={80} fontSize={300} fontFamily="Georgia, serif" fill={hl(tSumAll, tDV)}>
            ∫
          </text>
          <text x={80} y={-110} fontSize={88} fontFamily="Georgia, serif" fontStyle="italic" fill={hl(tB, tRecipe)}>
            b
          </text>
          <text x={34} y={150} fontSize={88} fontFamily="Georgia, serif" fontStyle="italic" fill={hl(tDV, tB)}>
            a
          </text>
          <text x={150} y={40} fontSize={150} fontFamily="Georgia, serif" fontStyle="italic" fill={hl(tDV - 30, tDV + 30)}>
            dV
          </text>
        </g>
      )}
      {bigP > 0 && bigSmall < 0.5 && (
        <g opacity={1 - bigSmall * 2}>
          <PanelLine frame={frame} at={tSumAll} x={1000} y={400} size={44} fill={WARNA.sumbuPutar}>
            ∫ = jumlahkan semua
          </PanelLine>
          <PanelLine frame={frame} at={tDV} x={1000} y={480} size={44} fill="#ffffff">
            dV = volume irisan super tipis
          </PanelLine>
          <PanelLine frame={frame} at={tDV + 20} x={1000} y={560} size={44} fill={WARNA.kurvaKedua}>
            a = batas awal
          </PanelLine>
          <PanelLine frame={frame} at={tB} x={1000} y={640} size={44} fill={WARNA.kurvaKedua}>
            b = batas akhir
          </PanelLine>
        </g>
      )}

      {/* ====== Resep dua langkah ====== */}
      <PanelLine frame={frame} at={tRecipe} x={960} y={560} size={52} fill={WARNA.sumbuPutar} anchor="middle" weight={700}>
        Resep
      </PanelLine>
      <PanelLine frame={frame} at={tFirst} x={620} y={680} size={56} fill="#ffffff">
        ①  cari volume satu irisan
      </PanelLine>
      <PanelLine frame={frame} at={tSecond} x={620} y={780} size={56} fill={WARNA.jariJariDalam}>
        ②  integralkan
      </PanelLine>

    </svg>

    {/* SFX di luar <svg>: elemen <audio> harus ada di namespace HTML */}
      <Sfx name="pop" at={tAsk} />
      <Sfx name="sweep" at={tCut0} volume={0.18} />
      <Sfx name="pop" at={tCyl} />
      <Sfx name="click" at={tArea} />
      <Sfx name="pop" at={tDelta} />
      <Sfx name="activation" at={tSum0 + 8} />
      <Sfx name="click" at={tEdge} />
      {tN.map((t, i) => (
        <Sfx key={`n-${i}`} name="pop" at={t} />
      ))}
      <Sfx name="click" at={tLimit} />
      <Sfx name="chime" at={tIntegral} />
      <Sfx name="click" at={tLetterS} />
      <Sfx name="pop" at={tReadAs} />
      <Sfx name="click" at={tSumAll} />
      <Sfx name="click" at={tDV} />
      <Sfx name="click" at={tB} />
      <Sfx name="pop" at={tRecipe} />
      <Sfx name="click" at={tFirst} />
      <Sfx name="click" at={tSecond} />
    </>
  );
};
