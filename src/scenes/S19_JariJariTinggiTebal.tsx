import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

/**
 * S19 · Jari-jari, tinggi, dan ketebalan
 * Daerah di bawah y = 2x² − x³ (0 ≤ x ≤ 2). Irisan vertikal di x: r = x, h = 2x² − x³, tebal = dx.
 * Di x = 1,2: r = 1,2 dan h = 1,152.
 */
const ID = 'S19';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const PX = 1230;
const f = (x: number): number => 2 * x * x - x * x * x;
const gx = (x: number): number => 150 + 460 * x;
const gy = (y: number): number => 800 - 430 * y;
const fmt3 = (v: number): string => v.toFixed(3).replace('.', ',');
const HALF_DX = 0.035; // setengah lebar irisan (diperbesar agar terlihat)

export const S19_JariJariTinggiTebal: React.FC = () => {
  const frame = useCurrentFrame();

  const tSlice = c(/Inilah irisan vertikal/);
  const tDx = c(/dengan lebar dx/);
  const tThree = c(/Ada 3 ukuran/);
  const tFirst = c(/jarak irisan ke sumbu y/);
  const tRadius = c(/Besarnya persis x/);
  const tR = c(/jadi r sama dengan x/);
  const tSecond = c(/tinggi irisan/);
  const tStand = c(/Dia berdiri dari y sama dengan/);
  const tH = c(/Jadi h sama dengan/);
  const tThird = c(/ketebalannya/);
  const tThick = c(/yaitu dx/);
  const tShift = c(/Coba geser/);
  const tChange = c(/Jari-jari dan tingginya ikut berubah/);
  const tDep = c(/Keduanya bergantung pada x/);
  const tAt = c(/di x sama dengan 1,2/);
  const tH2 = c(/1,152/);

  // posisi irisan: x = 1,2 → 0,4 → 1,8 → 1,2
  let x = 1.2;
  if (frame >= tShift) x = ramp(frame, tShift, tChange, 1.2, 0.4, easeInOut);
  if (frame >= tChange) x = ramp(frame, tChange, tDep, 0.4, 1.8, easeInOut);
  if (frame >= tDep) x = ramp(frame, tDep, tAt, 1.8, 1.2, easeInOut);
  const h = f(x);

  const sliceOp = fadeIn(frame, tSlice, 14);
  const curveOp = fadeIn(frame, 6, 24);
  const rOp = fadeIn(frame, tFirst, 12);
  const hOp = fadeIn(frame, tSecond, 12);
  const dxOp = fadeIn(frame, tThird, 12);
  const readOp = fadeIn(frame, tShift, 14);
  const hl = (t: number): number => 0.6 + 0.4 * Math.sin((frame - t) / 5) * (1 - ramp(frame, t + 40, t + 60));

  let curve = '';
  let area = `M${gx(0)},${gy(0)}`;
  for (let i = 0; i <= 80; i++) {
    const xx = (i / 80) * 2.04;
    curve += `${i === 0 ? 'M' : 'L'}${gx(xx).toFixed(1)},${gy(f(xx)).toFixed(1)}`;
  }
  for (let i = 0; i <= 80; i++) {
    const xx = (i / 80) * 2;
    area += `L${gx(xx).toFixed(1)},${gy(f(xx)).toFixed(1)}`;
  }
  area += `L${gx(2)},${gy(0)}Z`;

  const yR = gy(0.14); // tinggi panah r (di atas sumbu x agar tidak menimpa sumbu)
  const T = (tx: number, ty: number, size: number, fill: string, op: number, text: string, italic = true): React.ReactNode =>
    op > 0 ? (
      <text x={tx} y={ty} fontSize={size} fill={fill} opacity={op} fontFamily="Georgia, serif" fontStyle={italic ? 'italic' : 'normal'} textAnchor="middle">
        {text}
      </text>
    ) : null;

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* sumbu */}
        <g opacity={fadeIn(frame, 2, 20)}>
          <line x1={gx(0)} y1={gy(0)} x2={gx(2.25)} y2={gy(0)} stroke="#cfd3e6" strokeWidth={3} />
          <line x1={gx(0)} y1={gy(0) + 0} x2={gx(0)} y2={gy(1.35)} stroke={WARNA.sumbuPutar} strokeWidth={5} />
          <text x={gx(0) - 16} y={gy(1.35) + 8} fontSize={34} fill={WARNA.sumbuPutar} textAnchor="end" fontFamily="Georgia, serif" fontStyle="italic">y</text>
          <text x={gx(2.25) + 8} y={gy(0) + 12} fontSize={34} fill="#cfd3e6" fontFamily="Georgia, serif" fontStyle="italic">x</text>
          {[1, 2].map((t) => (
            <g key={t}>
              <line x1={gx(t)} y1={gy(0) - 8} x2={gx(t)} y2={gy(0) + 8} stroke="#cfd3e6" strokeWidth={3} />
              <text x={gx(t)} y={gy(0) + 52} fontSize={34} fill={WARNA.teksRedup} textAnchor="middle" fontFamily="Georgia, serif">{t}</text>
            </g>
          ))}
        </g>

        {/* daerah dan kurva */}
        <path d={area} fill={WARNA.kurvaUtama} opacity={0.2 * curveOp} />
        <path d={curve} fill="none" stroke={WARNA.kurvaUtama} strokeWidth={5} opacity={curveOp} />
        <text x={gx(1.55)} y={gy(1.2)} fontSize={36} fill={WARNA.kurvaUtama} opacity={curveOp} fontFamily="Georgia, serif" fontStyle="italic">y = 2x² − x³</text>

        {/* irisan vertikal */}
        <rect x={gx(x - HALF_DX)} y={gy(h)} width={gx(x + HALF_DX) - gx(x - HALF_DX)} height={gy(0) - gy(h)} fill={WARNA.ketebalan} opacity={0.55 * sliceOp} />

        {/* r: dari sumbu y ke irisan */}
        <g opacity={rOp}>
          <line x1={gx(0)} y1={yR} x2={gx(x) - 6} y2={yR} stroke={WARNA.jariJari} strokeWidth={7} opacity={hl(tR)} />
          <polygon points={`${gx(x)},${yR} ${gx(x) - 22},${yR - 12} ${gx(x) - 22},${yR + 12}`} fill={WARNA.jariJari} />
        </g>
        {T((gx(0) + gx(x)) / 2, yR - 18, 42, WARNA.jariJari, ramp(frame, tRadius, tRadius + 12), 'r = x')}

        {/* h: dari sumbu x ke kurva */}
        <g opacity={hOp}>
          <line x1={gx(x)} y1={gy(0)} x2={gx(x)} y2={gy(h) + 6} stroke={WARNA.jariJariDalam} strokeWidth={7} opacity={hl(tH)} />
          <polygon points={`${gx(x)},${gy(h)} ${gx(x) - 12},${gy(h) + 22} ${gx(x) + 12},${gy(h) + 22}`} fill={WARNA.jariJariDalam} />
        </g>
        {T(gx(x) + 84, (gy(0) + gy(h)) / 2, 42, WARNA.jariJariDalam, ramp(frame, tStand, tStand + 12), 'h')}

        {/* dx: tebal irisan */}
        <g opacity={dxOp}>
          <line x1={gx(x - HALF_DX)} y1={gy(h) - 26} x2={gx(x + HALF_DX)} y2={gy(h) - 26} stroke={WARNA.ketebalan} strokeWidth={6} />
          <line x1={gx(x - HALF_DX)} y1={gy(h) - 38} x2={gx(x - HALF_DX)} y2={gy(h) - 14} stroke={WARNA.ketebalan} strokeWidth={4} />
          <line x1={gx(x + HALF_DX)} y1={gy(h) - 38} x2={gx(x + HALF_DX)} y2={gy(h) - 14} stroke={WARNA.ketebalan} strokeWidth={4} />
        </g>
        {T(gx(x), gy(h) - 48, 38, WARNA.ketebalan, ramp(frame, tDx, tDx + 12) * (frame < tThird ? 1 : 1), 'dx')}

        {/* ====== panel ====== */}
        <PanelLine frame={frame} at={tThree} x={PX} y={190} size={36} fill={WARNA.teksRedup}>
          tiga ukuran irisan
        </PanelLine>
        <PanelLine frame={frame} at={tFirst} x={PX} y={260} size={38} fill={WARNA.teksRedup}>
          ① jarak ke sumbu y
        </PanelLine>
        <PanelLine frame={frame} at={tR} x={PX} y={330} size={54} fill={WARNA.jariJari} italic>
          r = x
        </PanelLine>
        <PanelLine frame={frame} at={tSecond} x={PX} y={410} size={38} fill={WARNA.teksRedup}>
          ② tinggi irisan
        </PanelLine>
        <PanelLine frame={frame} at={tH} x={PX} y={480} size={54} fill={WARNA.jariJariDalam} italic>
          h = 2x² − x³
        </PanelLine>
        <PanelLine frame={frame} at={tThird} x={PX} y={560} size={38} fill={WARNA.teksRedup}>
          ③ ketebalan
        </PanelLine>
        <PanelLine frame={frame} at={tThick} x={PX} y={630} size={54} fill={WARNA.ketebalan} italic>
          tebal = dx
        </PanelLine>

        {/* pembacaan angka hidup */}
        <g opacity={readOp} fontFamily="Georgia, serif">
          <text x={PX} y={730} fontSize={42} fill={WARNA.teks} fontStyle="italic">x = {fmt3(x)}</text>
          <text x={PX} y={790} fontSize={42} fill={WARNA.jariJari} fontStyle="italic">r = {fmt3(x)}</text>
          <text x={PX} y={850} fontSize={42} fill={WARNA.jariJariDalam} fontStyle="italic">h = {fmt3(h)}</text>
        </g>
      </svg>
      <Sfx name="pop" at={tSlice} />
      <Sfx name="pop" at={tFirst} />
      <Sfx name="pop" at={tSecond} />
      <Sfx name="pop" at={tThird} />
      <Sfx name="sweep" at={tShift} />
      <Sfx name="chime" at={tH2} />
    </>
  );
};
