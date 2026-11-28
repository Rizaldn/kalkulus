import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, easeOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S05';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const PANEL_X = 1230;
const AX_Y = 820; // posisi sumbu x di layar
const X0 = 260; // px posisi x = 0
const SXU = 700; // px tiap satuan x (0 -> 1)
const SYU = 520; // px tiap satuan y (0 -> 1)

const px = (x: number): number => X0 + x * SXU;
const py = (y: number): number => AX_Y - y * SYU;
const fy = (x: number): number => Math.sqrt(x);

/** Garis kurva y = √x dari 0 sampai xEnd. */
const curveD = (xEnd = 1, steps = 90): string => {
  const end = Math.max(0, Math.min(1, xEnd));
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const x = (end * i) / steps;
    d += `${i === 0 ? 'M' : 'L'}${px(x).toFixed(1)} ${py(fy(x)).toFixed(1)} `;
  }
  return d.trim();
};

/** Daerah di bawah kurva dari 0 sampai xEnd (tumbuh dari kiri). */
const regionD = (xEnd: number, steps = 70): string => {
  const end = Math.max(0.0002, Math.min(1, xEnd));
  let d = `M${px(0).toFixed(1)} ${AX_Y} `;
  for (let i = 0; i <= steps; i++) {
    const x = (end * i) / steps;
    d += `L${px(x).toFixed(1)} ${py(fy(x)).toFixed(1)} `;
  }
  return `${d}L${px(end).toFixed(1)} ${AX_Y} Z`;
};

export const S05_DaerahDiputar: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Waktu kunci (frame lokal) ----
  const tA0 = c(/Metode cakram dipakai/);
  const tA1 = c(/menempel penuh pada sumbu/);
  const tGap = c(/tidak ada celah/);
  const tHole = c(/lubang di tengah/);
  const tEx = c(/Contoh soalnya/);
  const tCurve = c(/kurva y sama/);
  const tCurveEnd = c(/dengan akar x/, 1);
  const tRange = c(/Dari x sama dengan 0 sampai/);
  const tRangeEnd = c(/x sama dengan 1/, 1);
  const tRot = c(/Diputar mengelilingi sumbu x/);
  const tAsk = c(/Berapa volumenya/);
  const tKnow = c(/Kita kenali dulu kurvanya/);

  const tP0 = c(/^Di x sama dengan 0,$/);
  const tP0v = c(/tingginya 0/);
  const tP1 = c(/0,25/);
  const tP1v = c(/akar dari 0,25/);
  const tP1h = c(/Yaitu 0,5/);
  const tP2 = c(/Dan di x sama dengan 1,/);
  const tP2v = c(/tingginya 1/);

  const tFill0 = c(/Daerah di bawah kurva inilah/);
  const tFill1 = c(/akan kita putar/, 1);
  const tBottom = c(/Perhatikan sisi bawahnya/);
  const tStick = c(/Menempel tepat pada sumbu x/);
  const tEdge = c(/Dari ujung ke ujung/);
  const tOk = c(/metode cakram cocok/);

  // ---- Nilai animasi ----
  const axisIn = fadeIn(frame, tA0, 18);
  const phaseA = fadeIn(frame, tA0, 16) * (1 - ramp(frame, tEx - 6, tEx + 14));
  const phaseB = ramp(frame, tEx, tEx + 16);

  const curveP = ramp(frame, tCurve, tCurveEnd, 0, 1, easeOut);
  const rangeP = ramp(frame, tRange, tRangeEnd, 0, 1, easeOut);
  const rotP = fadeIn(frame, tRot, 18);
  const axisGlow = Math.sin(Math.PI * ramp(frame, tRot, tRot + 40));

  const points: {
    x: number;
    y: number;
    t: number;
    tLab: number;
    lab: string;
    labX: number;
    labY: number;
    anchor: 'start' | 'middle' | 'end';
    tickX?: string;
    tickY?: string;
  }[] = [
    { x: 0, y: 0, t: tP0, tLab: tP0v, lab: '(0, 0)', labX: px(0) + 26, labY: AX_Y - 24, anchor: 'start' },
    { x: 0.25, y: 0.5, t: tP1, tLab: tP1h, lab: '(0,25 ; 0,5)', labX: px(0.25) + 34, labY: py(0.5) + 96, anchor: 'start', tickX: '0,25', tickY: '0,5' },
    { x: 1, y: 1, t: tP2, tLab: tP2v, lab: '(1, 1)', labX: px(1) + 30, labY: py(1) + 58, anchor: 'start', tickY: '1' },
  ];

  const regionP = ramp(frame, tFill0, tFill1, 0, 1, easeInOut);
  const glowP = fadeIn(frame, tStick, 14);
  const glowPulse = 0.55 + 0.45 * Math.sin(Math.PI * ramp(frame, tStick, tStick + 60));

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* ====== Sumbu x (dipakai semua fase) ====== */}
        <line
          x1={X0 - 100}
          y1={AX_Y}
          x2={X0 - 100 + (1080 - (X0 - 100)) * axisIn}
          y2={AX_Y}
          stroke={WARNA.sumbuPutar}
          strokeWidth={4 + 4 * axisGlow}
          strokeDasharray="16 9"
          opacity={0.95}
        />
        <text x={px(1.16)} y={AX_Y + 40} fontSize={34} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} opacity={axisIn}>
          x
        </text>

        {/* ====== Fase A: ilustrasi "tanpa celah" ====== */}
        {phaseA > 0 && (
          <g opacity={phaseA}>
            <text x={615} y={300} fontSize={44} fontFamily="Georgia, serif" fill="#ffffff" textAnchor="middle" opacity={fadeIn(frame, tA0, 16)}>
              daerah harus menempel penuh pada sumbu
            </text>

            {/* kiri: menempel pada sumbu */}
            <path d="M300 820 L300 690 C 360 570, 500 570, 560 690 L560 820 Z" fill={WARNA.kurvaUtama} fillOpacity={0.45} stroke={WARNA.kurvaUtama} strokeWidth={4} />
            <text x={430} y={884} fontSize={42} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle" opacity={fadeIn(frame, tA1, 14)}>
              menempel, tanpa celah
            </text>

            {/* kanan: ada celah */}
            <g opacity={fadeIn(frame, tGap, 14) * 0.95}>
              <path d="M700 700 L700 570 C 760 450, 900 450, 960 570 L960 700 Z" fill={WARNA.ketebalan} fillOpacity={0.28} stroke={WARNA.ketebalan} strokeWidth={4} strokeDasharray="12 8" />
              <line x1={830} y1={706} x2={830} y2={814} stroke={WARNA.ketebalan} strokeWidth={4} strokeDasharray="7 6" />
              <text x={846} y={772} fontSize={32} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.ketebalan}>
                celah
              </text>
              <text x={830} y={884} fontSize={42} fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle">
                ada lubang
              </text>
            </g>

            <PanelLine frame={frame} at={tHole} x={615} y={400} size={36} fill={WARNA.teksRedup} anchor="middle" italic>
              benda yang terbentuk harus padat
            </PanelLine>
          </g>
        )}

        {/* ====== Arsiran daerah (di bawah grafik) ====== */}
        {regionP > 0 && <path d={regionD(regionP)} fill={WARNA.kurvaUtama} fillOpacity={0.34} stroke={WARNA.kurvaUtama} strokeWidth={4} strokeOpacity={0.9} />}

        {/* ====== Fase B/C: grafik y = √x ====== */}
        {phaseB > 0 && (
          <g opacity={phaseB}>
            {/* soal di bagian atas */}
            <text x={615} y={176} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" opacity={fadeIn(frame, tCurve, 16)}>
              daerah di bawah y = √x , 0 ≤ x ≤ 1
            </text>

            {/* sumbu y */}
            <line x1={X0} y1={AX_Y} x2={X0} y2={AX_Y - 650 * ramp(frame, tCurve, tCurve + 18, 0, 1, easeOut)} stroke="#cfd3e6" strokeWidth={3} />
            <text x={X0 - 22} y={186} fontSize={34} fontStyle="italic" fontFamily="Georgia, serif" fill="#cfd3e6" opacity={fadeIn(frame, tCurve + 6, 10)}>
              y
            </text>

            {/* kurva ditarik dari x = 0 ke x = 1 */}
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

            {/* batas x = 1 */}
            <g opacity={fadeIn(frame, tRange, 16)}>
              <line x1={px(1)} y1={AX_Y} x2={px(1)} y2={py(1)} stroke={WARNA.kurvaKedua} strokeWidth={3} strokeDasharray="9 7" />
              <text x={px(1)} y={AX_Y + 40} fontSize={36} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="middle">
                1
              </text>
            </g>
            <text x={X0 - 16} y={AX_Y + 40} fontSize={36} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="end" opacity={fadeIn(frame, tRange, 16)}>
              0
            </text>
            <text x={px(0.25)} y={AX_Y + 40} fontSize={36} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="middle" opacity={fadeIn(frame, tP1, 16)}>
              0,25
            </text>

            {/* label kurva */}
            <text x={px(0.78)} y={py(fy(0.78)) - 46} fontSize={44} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaUtama} textAnchor="middle" opacity={fadeIn(frame, tCurveEnd, 14)}>
              y = √x
            </text>

            {/* indikator putar terhadap sumbu x */}
            <g opacity={rotP}>
              <ellipse cx={px(1.1)} cy={AX_Y} rx={28} ry={76} fill="none" stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="12 8" />
              <polygon
                points={`${px(1.1) - 13},${AX_Y - 76 - 15} ${px(1.1) - 13},${AX_Y - 76 + 15} ${px(1.1) + 16},${AX_Y - 76}`}
                fill={WARNA.sumbuPutar}
              />
            </g>

            {/* ---- Fase C: tiga titik uji ---- */}
            {points.map((p, i) => {
              const on = fadeIn(frame, p.t, 14);
              if (on <= 0) return null;
              const grow = ramp(frame, p.t, p.t + 18, 0, 1, easeOut);
              const lab = fadeIn(frame, p.tLab, 14);
              return (
                <g key={i} opacity={on}>
                  {p.x > 0 && (
                    <line x1={px(p.x)} y1={AX_Y} x2={px(p.x)} y2={AX_Y + (py(p.y) - AX_Y) * grow} stroke={WARNA.jariJari} strokeWidth={3} strokeDasharray="8 7" />
                  )}
                  {p.y > 0 && (
                    <line x1={X0} y1={py(p.y)} x2={X0 + (px(p.x) - X0) * grow} y2={py(p.y)} stroke={WARNA.jariJari} strokeWidth={3} strokeDasharray="8 7" />
                  )}
                  <circle cx={px(p.x)} cy={py(p.y)} r={12} fill={WARNA.jariJari} stroke="#ffffff" strokeWidth={2.5} />
                  <text x={p.labX} y={p.labY} fontSize={38} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJari} textAnchor={p.anchor} opacity={lab}>
                    {p.lab}
                  </text>
                  {p.tickY && (
                    <text x={X0 - 16} y={py(p.y) + 12} fontSize={36} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="end" opacity={lab}>
                      {p.tickY}
                    </text>
                  )}
                </g>
              );
            })}

            {/* catatan "kita kenali dulu kurvanya" */}
            <PanelLine frame={frame} at={tKnow} x={px(0.02)} y={266} size={36} fill={WARNA.teksRedup} italic>
              kenali dulu kurvanya
            </PanelLine>
          </g>
        )}

        {/* ====== Fase D: daerah diarsir + sisi bawah menyala ====== */}
        {regionP > 0 && (
          <g>
            <g opacity={glowP}>
              <line x1={px(0)} y1={AX_Y} x2={px(1)} y2={AX_Y} stroke={WARNA.sumbuPutar} strokeWidth={14} strokeLinecap="round" opacity={0.35 * glowPulse} />
              <line x1={px(0)} y1={AX_Y} x2={px(1)} y2={AX_Y} stroke="#FFF3C4" strokeWidth={6} strokeLinecap="round" opacity={0.95 * glowPulse} />
            </g>
            <PanelLine frame={frame} at={tStick} x={px(0.5)} y={AX_Y + 90} size={34} fill={WARNA.sumbuPutar} anchor="middle">
              sisi bawah = sumbu x
            </PanelLine>
            <PanelLine frame={frame} at={tEdge} x={px(0.5)} y={AX_Y - 16} size={32} fill={WARNA.teksRedup} anchor="middle" italic>
              dari ujung ke ujung
            </PanelLine>
            <PanelLine frame={frame} at={tOk} x={px(0.5)} y={AX_Y - 96} size={44} fill={WARNA.jariJariDalam} anchor="middle" weight={700}>
              metode cakram cocok
            </PanelLine>
          </g>
        )}

        {/* ====== Panel rumus kanan ====== */}
        <PanelLine frame={frame} at={tA0} x={PANEL_X} y={250} size={52} fill="#ffffff" weight={700} out={tEx}>
          Metode cakram
        </PanelLine>
        <PanelLine frame={frame} at={tA1} x={PANEL_X} y={330} size={44} fill={WARNA.kurvaUtama} italic out={tEx}>
          menempel penuh
        </PanelLine>
        <PanelLine frame={frame} at={tHole} x={PANEL_X} y={396} size={34} fill={WARNA.teksRedup} out={tEx}>
          tanpa lubang di tengah
        </PanelLine>

        <PanelLine frame={frame} at={tEx} x={PANEL_X} y={250} size={44} fill={WARNA.sumbuPutar} weight={700} out={tKnow}>
          Contoh soal
        </PanelLine>
        <PanelLine frame={frame} at={tCurve} x={PANEL_X} y={340} size={76} fill={WARNA.kurvaUtama} italic>
          y = √x
        </PanelLine>
        <PanelLine frame={frame} at={tRange} x={PANEL_X} y={420} size={52} fill={WARNA.kurvaKedua} out={tKnow}>
          0 ≤ x ≤ 1
        </PanelLine>
        <PanelLine frame={frame} at={tRot} x={PANEL_X} y={486} size={40} fill={WARNA.jariJari}>
          putar terhadap sumbu-x
        </PanelLine>
        <PanelLine frame={frame} at={tAsk} x={PANEL_X} y={590} size={76} fill={WARNA.sumbuPutar} weight={700}>
          V = ?
        </PanelLine>

        <PanelLine frame={frame} at={tP0v} x={PANEL_X} y={700} size={44} fill={WARNA.jariJari} italic out={tFill0}>
          (0, 0)
        </PanelLine>
        <PanelLine frame={frame} at={tP1h} x={PANEL_X} y={764} size={44} fill={WARNA.jariJari} italic out={tFill0}>
          (0,25 ; 0,5)
        </PanelLine>
        <PanelLine frame={frame} at={tP2v} x={PANEL_X} y={828} size={44} fill={WARNA.jariJari} italic out={tFill0}>
          (1, 1)
        </PanelLine>

        <PanelLine frame={frame} at={tStick} x={PANEL_X} y={700} size={44} fill={WARNA.jariJariDalam}>
          sisi bawah = sumbu x
        </PanelLine>
        <PanelLine frame={frame} at={tOk} x={PANEL_X} y={770} size={48} fill={WARNA.jariJariDalam} weight={700}>
          metode cakram cocok
        </PanelLine>
      </svg>

      {/* SFX di luar <svg>: elemen <audio> harus ada di namespace HTML */}
      <Sfx name="pop" at={tA0} />
      <Sfx name="click" at={tGap} />
      <Sfx name="sweep" at={tEx} volume={0.18} />
      <Sfx name="click" at={tCurve} />
      <Sfx name="activation" at={tRot} />
      <Sfx name="pop" at={tAsk} />
      <Sfx name="pop" at={tP0} />
      <Sfx name="pop" at={tP1} />
      <Sfx name="pop" at={tP2} />
      <Sfx name="activation" at={tFill0} />
      <Sfx name="click" at={tStick} />
      <Sfx name="chime" at={tOk} />
    </>
  );
};
