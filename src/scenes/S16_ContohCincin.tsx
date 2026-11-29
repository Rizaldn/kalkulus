import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';
import { Cam } from './S07/proj';
import { WasherBody } from './S13/WasherBody';

/**
 * S16 · Menyelesaikan contoh cincin
 * y = x dan y = x² diputar mengelilingi sumbu x → V = 2π/15 ≈ 0,419.
 * Benda: (x, ρ cos θ, ρ sin θ), x² ≤ ρ ≤ x (spesifikasi geometri STORYBOARD.md).
 */
const ID = 'S16';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const PX = 1230; // kolom kiri panel rumus
const NO_R = (): number => 0;
const rOut = (x: number): number => x;
const rIn = (x: number): number => x * x;
const rCav = (x: number): number => x * x;

// grafik 2D untuk shot G
const gx = (x: number): number => 190 + 760 * x;
const gy = (y: number): number => 560 - 330 * y;

export const S16_ContohCincin: React.FC = () => {
  const frame = useCurrentFrame();

  const tInt = c(/Integralkan suku demi suku/);
  const tX2 = c(/Antiturunan x² adalah/);
  const tX4 = c(/Antiturunan x⁴ adalah/);
  const tB = c(/V sama dengan pi/);
  const tC = c(/Masukkan batas atas/);
  const tZero = c(/Batas bawah/);
  const tD = c(/Samakan penyebutnya/);
  const tD2 = c(/Hasilnya 2 per lima belas/);
  const tE = c(/Volume bendanya/);
  const tCheck = c(/Kita cek dengan cara lain/);
  const tOuter = c(/Benda luarnya pi per tiga/);
  const tCav = c(/Rongganya pi per lima/);
  const tDiff = c(/Selisihnya/);
  const tQ = c(/Bagaimana kalau sumbu putarnya bukan sumbu/);
  const tAxis = c(/Misalnya garis y sama dengan minus/);
  const tMeasured = c(/Jari-jari tetap diukur/);
  const tR = c(/Jadi R menjadi/);
  const tr = c(/Dan r menjadi/);
  const tH = c(/Kalau sumbu putarnya sumbu y/);
  const tFlat = c(/irisannya mendatar/);
  const tDy = c(/Dan integralnya memakai dy/);

  // ---------- fase tampilan kiri ----------
  const show3D = 1 - ramp(frame, tQ - 6, tQ + 8);
  const split = ramp(frame, tCheck + 30, tOuter, 0, 1, easeInOut);
  const graph = fadeIn(frame, tQ + 6, 16) * (1 - ramp(frame, tH - 6, tH + 8));

  const cam: Cam = {
    yaw: -0.42 + 0.05 * Math.sin(frame / 70),
    pitch: 0.36,
    s: 300 - 85 * split,
    cx: 620,
    cy: 560,
    ox: 0.5 + 0.7 * split,
  };
  const camCav: Cam = { ...cam, ox: (cam.ox ?? 0) - 1.6 * split };
  const showCavity = frame >= tCheck + 30;

  // sumbu putar bergeser ke y = −1
  const axisY = ramp(frame, tAxis, tMeasured, 0, -1, easeInOut);
  const XS = 0.6; // posisi irisan contoh
  const arrowTop = (y: number): number => gy(y);

  // sorotan hasil
  const boxOp = fadeIn(frame, tE, 12);
  const glow = 0.55 + 0.45 * Math.sin((frame - tE) / 6);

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

        {/* ====== benda 3D (A–F) ====== */}
        {show3D > 0 && (
          <g opacity={show3D}>
            <WasherBody
              cam={cam}
              rOut={rOut}
              rIn={split > 0 ? NO_R : rIn}
              x0={0}
              x1={1}
              th0={Math.PI / 2}
              th1={Math.PI * 2}
              nx={32}
              nth={44}
              colOut={WARNA.kurvaUtama}
              colIn={WARNA.kurvaKedua}
              colCut="#8fe3ff"
            />
            {showCavity && (
              <WasherBody
                cam={camCav}
                rOut={rCav}
                rIn={NO_R}
                x0={0}
                x1={1}
                th0={Math.PI / 2}
                th1={Math.PI * 2}
                nx={32}
                nth={44}
                colOut={WARNA.kurvaKedua}
                colIn={WARNA.kurvaKedua}
                colCut="#d9c4ff"
              />
            )}
            {label(110, 300, 44, WARNA.kurvaUtama, fadeIn(frame, tOuter, 12) * (1 - ramp(frame, tQ - 6, tQ + 8)), 'benda luar: π/3', true)}
            {label(110, 372, 44, WARNA.kurvaKedua, fadeIn(frame, tCav, 12) * (1 - ramp(frame, tQ - 6, tQ + 8)), 'rongga: π/5', true)}
          </g>
        )}

        {/* ====== grafik sumbu putar y = −1 (G) ====== */}
        {graph > 0 && (
          <g opacity={graph} fontFamily="Georgia, serif">
            <path
              d={(() => {
                let d = `M${gx(0)},${gy(0)}`;
                for (let i = 0; i <= 40; i++) d += `L${gx(i / 40)},${gy(i / 40)}`;
                for (let i = 40; i >= 0; i--) d += `L${gx(i / 40)},${gy((i / 40) ** 2)}`;
                return `${d}Z`;
              })()}
              fill={WARNA.kurvaUtama}
              opacity={0.35}
            />
            <path d={(() => {
              let d = '';
              for (let i = 0; i <= 40; i++) d += `${i === 0 ? 'M' : 'L'}${gx(i / 40)},${gy(i / 40)}`;
              return d;
            })()} fill="none" stroke={WARNA.jariJari} strokeWidth={5} />
            <path d={(() => {
              let d = '';
              for (let i = 0; i <= 40; i++) d += `${i === 0 ? 'M' : 'L'}${gx(i / 40)},${gy((i / 40) ** 2)}`;
              return d;
            })()} fill="none" stroke={WARNA.jariJariDalam} strokeWidth={5} />
            {/* sumbu x semula (redup) */}
            <line x1={gx(-0.12)} y1={gy(0)} x2={gx(1.15)} y2={gy(0)} stroke={WARNA.teksRedup} strokeWidth={2} opacity={0.6} />
            {/* sumbu putar */}
            <line x1={gx(-0.12)} y1={gy(axisY)} x2={gx(1.15)} y2={gy(axisY)} stroke={WARNA.sumbuPutar} strokeWidth={5} />
            {label(gx(-0.1), gy(axisY) - 16, 36, WARNA.sumbuPutar, 1, axisY < -0.5 ? 'sumbu putar: y = −1' : 'sumbu putar: y = 0', true)}
            {/* panah R dan r dari sumbu putar */}
            <line x1={gx(XS)} y1={gy(axisY)} x2={gx(XS)} y2={arrowTop(XS)} stroke={WARNA.jariJari} strokeWidth={6} opacity={fadeIn(frame, tR, 10)} />
            <line x1={gx(XS) + 34} y1={gy(axisY)} x2={gx(XS) + 34} y2={arrowTop(XS * XS)} stroke={WARNA.jariJariDalam} strokeWidth={6} opacity={fadeIn(frame, tr, 10)} />
            {/* tambahan 1 satuan */}
            <line x1={gx(XS) - 34} y1={gy(0)} x2={gx(XS) - 34} y2={gy(axisY)} stroke={WARNA.ketebalan} strokeWidth={6} opacity={ramp(frame, tAxis, tMeasured)} />
            {label(gx(XS) - 120, (gy(0) + gy(axisY)) / 2 + 12, 40, WARNA.ketebalan, ramp(frame, tAxis, tMeasured) * 0.95, '+1')}
            {label(gx(XS) + 56, (gy(axisY) + arrowTop(XS)) / 2, 40, WARNA.jariJari, fadeIn(frame, tR, 12), 'R', true)}
            {label(gx(XS) + 78, (gy(axisY) + arrowTop(XS * XS)) / 2 + 40, 40, WARNA.jariJariDalam, fadeIn(frame, tr, 12), 'r', true)}
          </g>
        )}

        {/* ====== papan hitung: contoh x ====== */}
        <PanelLine frame={frame} at={tInt} out={tCheck} x={PX} y={200} size={42}>
          V = π ∫₀¹ (x² − x⁴) dx
        </PanelLine>
        <PanelLine frame={frame} at={tX2} out={tCheck} x={PX} y={262} size={40} fill={WARNA.jariJari}>
          x² → x³/3
        </PanelLine>
        <PanelLine frame={frame} at={tX4} out={tCheck} x={PX} y={318} size={40} fill={WARNA.jariJariDalam}>
          x⁴ → x⁵/5
        </PanelLine>
        <PanelLine frame={frame} at={tB} out={tCheck} x={PX} y={388} size={42}>
          V = π [ x³/3 − x⁵/5 ]₀¹
        </PanelLine>
        <PanelLine frame={frame} at={tC} out={tCheck} x={PX} y={450} size={42}>
          = π [ (1/3 − 1/5) − 0 ]
        </PanelLine>
        <PanelLine frame={frame} at={tD} out={tCheck} x={PX} y={512} size={42}>
          = π ( 5/15 − 3/15 )
        </PanelLine>
        <PanelLine frame={frame} at={tD2} out={tCheck} x={PX} y={574} size={42}>
          = π · 2/15
        </PanelLine>
        {boxOp > 0 && frame < tCheck + 12 && (
          <g opacity={boxOp * (1 - ramp(frame, tCheck, tCheck + 12))}>
            <rect x={PX - 18} y={624} width={600} height={84} rx={14} fill="none" stroke={WARNA.sumbuPutar} strokeWidth={4} opacity={glow} />
          </g>
        )}
        <PanelLine frame={frame} at={tE} out={tCheck} x={PX} y={680} size={46} fill={WARNA.sumbuPutar} weight={700}>
          V = 2π/15 ≈ 0,419
        </PanelLine>

        {/* ====== papan hitung: pengecekan ====== */}
        <PanelLine frame={frame} at={tOuter} out={tQ} x={PX} y={250} size={42} fill={WARNA.kurvaUtama}>
          benda luar: π/3
        </PanelLine>
        <PanelLine frame={frame} at={tCav} out={tQ} x={PX} y={320} size={42} fill={WARNA.kurvaKedua}>
          rongga: π/5
        </PanelLine>
        <PanelLine frame={frame} at={tDiff} out={tQ} x={PX} y={410} size={44} fill={WARNA.sumbuPutar}>
          π/3 − π/5 = 2π/15
        </PanelLine>

        {/* ====== papan: sumbu bergeser ====== */}
        <PanelLine frame={frame} at={tAxis} out={tH} x={PX} y={250} size={42} fill={WARNA.sumbuPutar}>
          sumbu putar: y = −1
        </PanelLine>
        <PanelLine frame={frame} at={tMeasured} out={tH} x={PX} y={320} size={36} fill={WARNA.teksRedup}>
          jari-jari diukur dari sumbu putar
        </PanelLine>
        <PanelLine frame={frame} at={tR} out={tH} x={PX} y={410} size={46} fill={WARNA.jariJari}>
          R = x + 1
        </PanelLine>
        <PanelLine frame={frame} at={tr} out={tH} x={PX} y={480} size={46} fill={WARNA.jariJariDalam}>
          r = x² + 1
        </PanelLine>

        {/* ====== papan: versi dy ====== */}
        <PanelLine frame={frame} at={tH} x={PX} y={250} size={42} fill={WARNA.sumbuPutar}>
          sumbu putar: sumbu y
        </PanelLine>
        <PanelLine frame={frame} at={tFlat} x={PX} y={320} size={36} fill={WARNA.teksRedup}>
          irisan mendatar, jari-jari dalam y
        </PanelLine>
        <PanelLine frame={frame} at={tDy} x={PX} y={410} size={42}>
          V = π ∫ ( [f(y)]²
        </PanelLine>
        <PanelLine frame={frame} at={tDy} x={PX} y={470} size={42}>
          {'      '}− [g(y)]² ) dy
        </PanelLine>
        <PanelLine frame={frame} at={tDy} x={PX} y={550} size={38} fill={WARNA.teksRedup}>
          dari y = c sampai y = d
        </PanelLine>
      </svg>
      <Sfx name="pop" at={tInt} />
      <Sfx name="click" at={tB} />
      <Sfx name="click" at={tC} />
      <Sfx name="click" at={tD} />
      <Sfx name="click" at={tD2} />
      <Sfx name="chime" at={tE} />
      <Sfx name="sweep" at={tCheck + 30} />
      <Sfx name="activation" at={tAxis} />
      <Sfx name="pop" at={tR} />
      <Sfx name="pop" at={tr} />
      <Sfx name="click" at={tH} />
    </>
  );
};
