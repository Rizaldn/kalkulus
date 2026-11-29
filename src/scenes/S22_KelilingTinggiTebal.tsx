import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';
import { Cam, project } from './S07/proj';
import { UnrollShell, edgePath, unrollPoint } from './S21/Unroll';

/**
 * S22 · Mengapa keliling × tinggi × tebal
 * Lembaran (r = 1,2; h = 1,152; tebal diperbesar) → dV = 2πr · h · dx,
 * lalu bukti eksak: ΔV = π (r_luar² − r_dalam²) h = 2πr · h · Δx.
 */
const ID = 'S22';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const f = (x: number): number => 2 * x * x - x * x * x;
const R = 1.2;
const H = f(R);
const T = 0.07;
const TAU = Math.PI * 2;

// cincin tampak atas (bukti eksak)
const RC = { x: 470, y: 560 };
const RO = 300; // r luar (digambar)
const RI = 232; // r dalam
const RM = (RO + RI) / 2;

export const S22_KelilingTinggiTebal: React.FC = () => {
  const frame = useCurrentFrame();

  const tAsk = c(/Dari mana panjang lembaran/);
  const tRoll = c(/Kita gulung lagi/);
  const tEdge = c(/Tepi lembaran tadi/);
  const tPerim = c(/disebut keliling/);
  const tStraight = c(/Saat diluruskan/);
  const tLen = c(/Jadi panjang lembaran/);
  const tHigh = c(/Tingginya tidak berubah/);
  const tH = c(/tetap h/);
  const tThick = c(/Dan tebalnya adalah/);
  const tBox = c(/Volume balok adalah/);
  const tDV = c(/Maka volume 1 kulit tabung/);
  const tFormula = c(/dV sama dengan 2πr/);
  const tQ = c(/Mungkin kamu bertanya/);
  const tLonger = c(/bukankah lingkaran luar/);
  const tYes = c(/Betul/);
  const tExact = c(/Mari cek secara tepat/);
  const tVol = c(/Volume kulit sama dengan Pi/);
  const tFactor = c(/Faktorkan selisih/);
  const tMean = c(/misalkan r adalah rata-rata/);
  const tSum = c(/Maka jumlahnya 2r/);
  const tRes = c(/Hasilnya tepat/);
  const tNot = c(/bukan sekadar kira/);
  const tMid = c(/Asalkan r diukur/);

  // ---------- lembaran ----------
  const rolled = ramp(frame, tRoll, tRoll + 40, 0, 0.9, easeInOut) * (1 - ramp(frame, tStraight, tStraight + 40, 0, 1, easeInOut));
  const s = Math.min(1, 1 - rolled);
  const sheetOp = (1 - ramp(frame, tQ - 6, tQ + 10));
  const cam: Cam = {
    yaw: -0.2,
    pitch: 0.42,
    s: 300 - 105 * s,
    cx: 960,
    cy: 500 + 60 * s,
    oy: 0.55,
    oz: -0.6 * s,
  };

  const flat = ramp(s, 0.95, 1);
  const edgeOp = fadeIn(frame, tEdge, 14);
  const rim = edgePath(cam, R, s, H, 0, 0);

  // garis ukur panjang (di bawah tepi bawah)
  const L0 = unrollPoint(R, 1, -Math.PI, 0, 0);
  const L1 = unrollPoint(R, 1, Math.PI, 0, 0);
  const pL0 = project(cam, L0[0], L0[1], L0[2]);
  const pL1 = project(cam, L1[0], L1[1], L1[2]);
  const lenOp = fadeIn(frame, tLen, 14) * flat;
  const lenY = 44;

  // panah tinggi (di ujung kiri)
  const pb = project(cam, L0[0], 0, L0[2]);
  const pt = project(cam, L0[0], H, L0[2]);
  const hOp = fadeIn(frame, tHigh, 14) * flat;

  // inset tampak ujung (tebal dx)
  const insetOp = fadeIn(frame, tThick, 14) * sheetOp;

  // ---------- rumus dV ----------
  const part = (t: number): number => fadeIn(frame, t, 12);

  // ---------- bukti eksak ----------
  const proof = fadeIn(frame, tQ, 16);
  const hiOut = fadeIn(frame, tVol, 10) * (1 - ramp(frame, tMean, tMean + 10));
  const hiMid = fadeIn(frame, tMean, 12);
  const boxGlow = 0.6 + 0.4 * Math.sin((frame - tRes) / 6);

  const label = (x: number, y: number, size: number, fill: string, op: number, text: string, anchor: 'start' | 'middle' | 'end' = 'start', italic = false): React.ReactNode =>
    op > 0 ? (
      <text x={x} y={y} fontSize={size} fill={fill} opacity={op} textAnchor={anchor} fontFamily="Georgia, serif" fontStyle={italic ? 'italic' : 'normal'}>
        {text}
      </text>
    ) : null;

  const ring = (r: number): string => {
    let d = '';
    for (let k = 0; k < 90; k++) {
      const t = (k / 90) * TAU;
      d += `${k === 0 ? 'M' : 'L'}${(RC.x + r * Math.cos(t)).toFixed(1)},${(RC.y + r * Math.sin(t)).toFixed(1)}`;
    }
    return `${d}Z`;
  };

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* ====== lembaran dan garis ukur ====== */}
        <g opacity={sheetOp}>
          <UnrollShell cam={cam} spec={{ r: R, t: T, h: H, s, color: WARNA.kurvaUtama }} />
          <path d={rim} fill="none" stroke={WARNA.jariJari} strokeWidth={8} strokeLinecap="round" opacity={edgeOp} />

          <g opacity={lenOp}>
            <line x1={pL0.x} y1={pL0.y + lenY} x2={pL1.x} y2={pL1.y + lenY} stroke={WARNA.jariJari} strokeWidth={6} />
            <line x1={pL0.x} y1={pL0.y + lenY - 14} x2={pL0.x} y2={pL0.y + lenY + 14} stroke={WARNA.jariJari} strokeWidth={6} />
            <line x1={pL1.x} y1={pL1.y + lenY - 14} x2={pL1.x} y2={pL1.y + lenY + 14} stroke={WARNA.jariJari} strokeWidth={6} />
          </g>
          {label((pL0.x + pL1.x) / 2, (pL0.y + pL1.y) / 2 + lenY + 56, 46, WARNA.jariJari, lenOp, 'panjang = 2πr', 'middle', true)}

          <g opacity={hOp}>
            <line x1={pb.x - 30} y1={pb.y} x2={pt.x - 30} y2={pt.y} stroke={WARNA.jariJariDalam} strokeWidth={6} />
            <polygon points={`${pt.x - 30},${pt.y} ${pt.x - 42},${pt.y + 22} ${pt.x - 18},${pt.y + 22}`} fill={WARNA.jariJariDalam} />
          </g>
          {label(pb.x - 52, (pb.y + pt.y) / 2 + 14, 46, WARNA.jariJariDalam, ramp(frame, tH, tH + 12) * flat, 'h', 'end', true)}
        </g>

        {/* inset: tampak ujung lembaran */}
        <g opacity={insetOp}>
          <rect x={1500} y={150} width={330} height={340} rx={16} fill="none" stroke={WARNA.teksRedup} strokeWidth={2} />
          {label(1665, 190, 34, WARNA.teksRedup, 1, 'tampak ujung', 'middle')}
          <rect x={1630} y={215} width={36} height={170} fill={WARNA.kurvaUtama} opacity={0.9} />
          <line x1={1630} y1={406} x2={1666} y2={406} stroke={WARNA.ketebalan} strokeWidth={6} />
          {label(1648, 462, 38, WARNA.ketebalan, 1, 'dx', 'middle', true)}
          <line x1={1700} y1={215} x2={1700} y2={385} stroke={WARNA.jariJariDalam} strokeWidth={6} />
          {label(1720, 312, 40, WARNA.jariJariDalam, 1, 'h', 'start', true)}
        </g>

        {/* ====== rumus dV = 2πr · h · dx ====== */}
        <g opacity={sheetOp}>
          <text x={960} y={880} fontSize={34} fill={WARNA.teksRedup} textAnchor="middle" fontFamily="Georgia, serif" opacity={fadeIn(frame, tBox, 14)}>
            volume balok = panjang × tinggi × tebal
          </text>
        </g>
        <g opacity={sheetOp}>
          <text x={960} y={800} fontSize={60} textAnchor="middle" fontFamily="Georgia, serif" fill={WARNA.teks}>
            <tspan fillOpacity={part(tDV)}>dV = </tspan>
            <tspan fill={WARNA.jariJari} fillOpacity={part(tFormula)} fontStyle="italic">2πr</tspan>
            <tspan fillOpacity={part(tFormula + 20)}> · </tspan>
            <tspan fill={WARNA.jariJariDalam} fillOpacity={part(tFormula + 30)} fontStyle="italic">h</tspan>
            <tspan fillOpacity={part(tFormula + 50)}> · </tspan>
            <tspan fill={WARNA.ketebalan} fillOpacity={part(c(/dikali dx\./))} fontStyle="italic">dx</tspan>
          </text>
        </g>

        {/* ====== bukti eksak ====== */}
        <g opacity={proof}>
          {/* cincin tampak atas */}
          <path d={`${ring(RO)} ${ring(RI)}`} fill={WARNA.kurvaUtama} fillRule="evenodd" opacity={0.45} />
          <path d={ring(RO)} fill="none" stroke={WARNA.jariJari} strokeWidth={5 + 4 * hiOut} opacity={0.7 + 0.3 * hiOut} />
          <path d={ring(RI)} fill="none" stroke={WARNA.jariJariDalam} strokeWidth={5 + 4 * hiOut} opacity={0.7 + 0.3 * hiOut} />
          <path d={ring(RM)} fill="none" stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="10 8" opacity={hiMid} />
          <circle cx={RC.x} cy={RC.y} r={7} fill={WARNA.sumbuPutar} />
          {/* jari-jari */}
          <line x1={RC.x} y1={RC.y} x2={RC.x + RO * 0.7071} y2={RC.y - RO * 0.7071} stroke={WARNA.jariJari} strokeWidth={4} opacity={fadeIn(frame, tVol, 10)} />
          <line x1={RC.x} y1={RC.y} x2={RC.x - RI * 0.7071} y2={RC.y - RI * 0.7071} stroke={WARNA.jariJariDalam} strokeWidth={4} opacity={fadeIn(frame, tVol + 10, 10)} />
          {label(RC.x + 135, RC.y - 60, 36, WARNA.jariJari, fadeIn(frame, tVol, 10), 'r luar', 'middle', true)}
          {label(RC.x - 130, RC.y - 20, 36, WARNA.jariJariDalam, fadeIn(frame, tVol + 10, 10), 'r dalam', 'middle', true)}
          {label(RC.x, RC.y + 160, 38, WARNA.sumbuPutar, hiMid, 'r = rata-rata', 'middle', true)}
          {label(RC.x, 910, 34, WARNA.teksRedup, 1, 'tampak atas', 'middle')}
        </g>
        {label(120, 190, 38, WARNA.teks, fadeIn(frame, tLonger, 12) * (1 - ramp(frame, tExact, tExact + 10)), 'lingkaran luar lebih panjang dari yang dalam?', 'start')}
        {label(120, 250, 44, WARNA.jariJariDalam, fadeIn(frame, tYes, 12) * (1 - ramp(frame, tExact, tExact + 10)), 'Betul.', 'start')}
        {label(120, 190, 40, WARNA.teks, fadeIn(frame, tExact, 12) * (1 - ramp(frame, tNot, tNot + 10)), 'cek secara tepat, seperti metode cincin', 'start')}

        {/* langkah-langkah bukti */}
        <PanelLine frame={frame} at={tVol} x={900} y={300} size={40}>
          ΔV = π ( r_luar² − r_dalam² ) h
        </PanelLine>
        <PanelLine frame={frame} at={tFactor} x={900} y={380} size={40}>
          = π ( r_luar + r_dalam )
        </PanelLine>
        <PanelLine frame={frame} at={tFactor + 40} x={900} y={440} size={40}>
          {'    '}( r_luar − r_dalam ) h
        </PanelLine>
        <PanelLine frame={frame} at={tMean} x={900} y={530} size={38} fill={WARNA.sumbuPutar}>
          r = ( r_luar + r_dalam ) / 2
        </PanelLine>
        <PanelLine frame={frame} at={tSum} x={900} y={590} size={38} fill={WARNA.sumbuPutar}>
          jumlahnya: r_luar + r_dalam = 2r
        </PanelLine>
        <PanelLine frame={frame} at={tSum + 40} x={900} y={650} size={38} fill={WARNA.ketebalan}>
          selisihnya: r_luar − r_dalam = Δx
        </PanelLine>
        {frame >= tRes && (
          <rect x={880} y={700} width={880} height={96} rx={14} fill="none" stroke={WARNA.sumbuPutar} strokeWidth={4} opacity={boxGlow * fadeIn(frame, tRes, 10)} />
        )}
        <PanelLine frame={frame} at={tRes} x={910} y={766} size={54} fill={WARNA.sumbuPutar} weight={700}>
          ΔV = 2πr · h · Δx
        </PanelLine>
        <PanelLine frame={frame} at={tMid} x={900} y={850} size={36} fill={WARNA.teksRedup}>
          tepat, asalkan r diukur ke tengah dinding
        </PanelLine>
      </svg>
      <Sfx name="pop" at={tAsk} />
      <Sfx name="sweep" at={tRoll} />
      <Sfx name="click" at={tPerim} />
      <Sfx name="pop" at={tHigh} />
      <Sfx name="pop" at={tThick} />
      <Sfx name="activation" at={tFormula} />
      <Sfx name="click" at={tVol} />
      <Sfx name="click" at={tFactor} />
      <Sfx name="chime" at={tRes} />
    </>
  );
};
