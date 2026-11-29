import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, easeOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S08';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

// ===== Bagian A: grafik y = sqrt(x) dengan satu cakram tampak serong =====
const AX_Y = 560;
const X0 = 300;
const SXU = 650;
const SYU = 400;
const X_SLICE = 0.64;
const pxA = (x: number): number => X0 + x * SXU;
const pyA = (y: number): number => AX_Y - y * SYU;
const CX_A = pxA(X_SLICE);
const R_A = Math.sqrt(X_SLICE) * SYU; // 320
const K_OBL = 0.34;

const curveD = (steps = 90): string => {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const x = i / steps;
    d += `${i === 0 ? 'M' : 'L'}${pxA(x).toFixed(1)} ${pyA(Math.sqrt(x)).toFixed(1)} `;
  }
  return d.trim();
};

// ===== Bagian B-E: lingkaran tampak muka =====
const R = 175;
const CCX = 620;
const CCY = 400;

/** Juring lokal: puncak di (0,0), busur ke atas, setengah sudut beta (rad). */
const wedgeLocal = (beta: number, steps = 18): string => {
  let d = 'M0 0 ';
  for (let i = 0; i <= steps; i++) {
    const a = -beta + (2 * beta * i) / steps;
    d += `L${(R * Math.sin(a)).toFixed(1)} ${(-R * Math.cos(a)).toFixed(1)} `;
  }
  return `${d}Z`;
};

/** Posisi juring tersusun selang-seling (baris mendatar). */
const rowGeom = (n: number): { beta: number; ox: number; oy: number } => {
  const beta = Math.PI / n;
  const w = (n + 1) * R * Math.sin(beta);
  return {
    beta,
    ox: CCX - w / 2 + R * Math.sin(beta),
    oy: CCY + (R * Math.cos(beta)) / 2,
  };
};

type Stage = { n: number; t: number };

export const S08_JariJariLuasPenampang: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Waktu kunci (frame lokal) ----
  // A
  const tZoom = c(/Kita perbesar satu cakram/);
  const tRad = c(/Jari-jari adalah jarak dari pusat/);
  const tPusat = c(/Pusat cakram ini ada tepat di/);
  const tTepi = c(/tepinya ada di/);
  const tRx = c(/Maka jari-jarinya sama dengan akar/);
  // B
  const tLing = c(/Untuk volume/);
  const tPi2 = c(/yaitu πr²/);
  const tNoPi2 = c(/Tapi dari mana rumus itu/);
  const tCut = c(/Potong lingkaran menjadi juring/);
  // C
  const tSusun = c(/Lalu susun berselang seling/);
  const tUp = c(/Satu menghadap ke atas/);
  const tDown = c(/satu menghadap ke bawah/);
  const tMany = c(/Kalau juringnya diperbanyak/);
  // D
  const tPi = c(/Sekarang ingat arti pi/);
  const tDef = c(/Pi adalah keliling lingkaran dibagi/);
  const t314 = c(/Kira-kira 3,14/);
  const tK = c(/Jadi keliling lingkaran sama dengan/);
  // E
  const tTinggi = c(/Tinggi persegi panjang tadi mendekati/);
  const tAlas = c(/Alasnya hanya setengah keliling/);
  const tAtas = c(/Karena setengah lengkungan ada di atas/);
  const tBawah = c(/dan setengahnya di bawah/);
  const tPiR = c(/Jadi alasnya πr/);
  const tKali = c(/Alas dikali tinggi/);
  const tTimes = c(/πr dikali r/);
  const tSelesai = c(/Sama dengan πr²/);

  // ---- A: cakram tampak serong ----
  const zoom = ramp(frame, tZoom, tRad, 0.12, 1, easeOut);
  const outA = 1 - ramp(frame, tLing - 14, tLing + 26);
  const axisIn = fadeIn(frame, tZoom, 16);
  const curveP = ramp(frame, tZoom, tRad, 0, 1, easeOut);
  const phi = ramp(frame, tRad, tRx + 40, 0, 2 * Math.PI, easeInOut);
  const arrowIn = fadeIn(frame, tRad, 14) * outA;
  const tipX = CX_A + K_OBL * R_A * Math.sin(phi);
  const tipY = AX_Y - R_A * Math.cos(phi);
  const dirX = Math.sin(phi);
  const dirY = -Math.cos(phi);
  const backX = tipX - dirX * 30;
  const backY = tipY - dirY * 30;
  const head1 = { x: backX - dirY * 15, y: backY + dirX * 15 };
  const head2 = { x: backX + dirY * 15, y: backY - dirX * 15 };
  const pusatIn = fadeIn(frame, tPusat, 14) * outA;
  const tepiIn = fadeIn(frame, tTepi, 14) * outA;

  // ---- B/C: lingkaran terpotong lalu tersusun ----
  const inB = fadeIn(frame, tLing, 26);
  const outB = 1 - ramp(frame, tPi - 14, tPi + 26);
  const bc = inB * outB;
  const cutIn = fadeIn(frame, tCut, 40);
  const p = ramp(frame, tSusun, tSusun + 48, 0, 1, easeInOut);
  const gap = 13 * cutIn * (1 - p);
  const pi2In = fadeIn(frame, tPi2, 14) * (1 - fadeIn(frame, tNoPi2, 14)) * outB;
  const upIn = fadeIn(frame, tUp, 16);
  const downIn = fadeIn(frame, tDown, 16);

  const stages: Stage[] = [
    { n: 8, t: 0 },
    { n: 16, t: tMany + 20 },
    { n: 48, t: tMany + 65 },
  ];
  const stageOp = (i: number): number => {
    const inO = i === 0 ? 1 : fadeIn(frame, stages[i].t, 16);
    const outO = i === stages.length - 1 ? 1 : 1 - fadeIn(frame, stages[i + 1].t, 16);
    return inO * outO;
  };

  // ---- D/E: lingkaran + keliling diluruskan + persegi panjang ----
  const inD = fadeIn(frame, tPi, 26);
  const circLen = 2 * Math.PI * R;
  const lineP = ramp(frame, tK, tK + 76, 0, 1, easeInOut);
  const lineEnd = 60 + circLen * lineP;
  const splitX = 60 + Math.PI * R; // alas = setengah keliling
  const segOut = 1 - ramp(frame, tTinggi, tTinggi + 34);
  const diameterIn = fadeIn(frame, tDef, 18);
  const topGrow = ramp(frame, tDef, tDef + 52, 0, 1, easeInOut);
  const botGrow = ramp(frame, tDef + 44, tDef + 96, 0, 1, easeInOut);
  const atasIn = fadeIn(frame, tAtas, 18);
  const bawahIn = fadeIn(frame, tBawah, 18);
  const rectGrow = ramp(frame, tTinggi, tTinggi + 66, 0, 1, easeOut);
  const baseHi = fadeIn(frame, tAlas, 16);
  const kaliIn = fadeIn(frame, tKali, 14);
  const sweepOut = 1 - fadeIn(frame, tAtas, 18);

  const rectX = 60;
  const rectW = splitX - 60;
  const rectY = 835 - R;

  const dim = (op: number): React.ReactNode => (
    <g opacity={op}>
      <line x1={rectX} y1={835} x2={rectX + rectW * rectGrow} y2={835} stroke={WARNA.sumbuPutar} strokeWidth={4} />
      <line x1={rectX} y1={835} x2={rectX} y2={835 - R * rectGrow} stroke={WARNA.sumbuPutar} strokeWidth={4} />
      <line x1={rectX + rectW} y1={835} x2={rectX + rectW} y2={835 - R * rectGrow} stroke={WARNA.sumbuPutar} strokeWidth={4} />
      <line x1={rectX} y1={rectY} x2={rectX + rectW * rectGrow} y2={rectY} stroke={WARNA.sumbuPutar} strokeWidth={4} />
      <polygon points={`${rectX + rectW / 2},825 ${rectX + rectW / 2 - 12},811 ${rectX + rectW / 2 - 12},839`} fill={WARNA.sumbuPutar} />
      <polygon points={`${rectX + rectW / 2},845 ${rectX + rectW / 2 + 12},831 ${rectX + rectW / 2 + 12},859`} fill={WARNA.sumbuPutar} />
      <text x={rectX + rectW + 36} y={690} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar}>
        r
      </text>
    </g>
  );

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* ============ Bagian A: grafik + cakram serong ============ */}
        <g opacity={outA}>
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
          <text x={200} y={AX_Y + 52} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} opacity={axisIn}>
            sumbu putar
          </text>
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
          <text x={975} y={150} fontSize={40} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.kurvaUtama} opacity={curveP}>
            y = √x
          </text>

          <g transform={`translate(${CX_A} ${AX_Y}) scale(${zoom}) translate(${-CX_A} ${-AX_Y})`}>
            <ellipse
              cx={CX_A}
              cy={AX_Y}
              rx={K_OBL * R_A}
              ry={R_A}
              fill={WARNA.jariJari}
              fillOpacity={0.55}
              stroke="#ffffff"
              strokeOpacity={0.7}
              strokeWidth={4}
            />
          </g>

          {/* titik pusat di sumbu putar */}
          <g opacity={pusatIn}>
            <circle cx={CX_A} cy={AX_Y} r={10} fill="#ffffff" />
            <line x1={CX_A + 122} y1={AX_Y - 6} x2={CX_A + 140} y2={AX_Y - 26} stroke={WARNA.teksRedup} strokeWidth={2} strokeDasharray="7 6" />
            <text x={CX_A + 148} y={AX_Y - 34} fontSize={36} fontFamily="Georgia, serif" fill={WARNA.teks}>
              pusat
            </text>
            <text x={CX_A + 148} y={AX_Y + 22} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.teksRedup}>
              di sumbu putar
            </text>
          </g>

          {/* tepi menyentuh kurva */}
          <g opacity={tepiIn}>
            <circle cx={CX_A} cy={AX_Y - R_A} r={9} fill={WARNA.kurvaUtama} />
            <text x={CX_A - 26} y={AX_Y - R_A - 18} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="end">
              tepi menyentuh kurva
            </text>
          </g>

          {/* panah jari-jari yang berputar */}
          <g opacity={arrowIn}>
            <line x1={CX_A} y1={AX_Y} x2={tipX} y2={tipY} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" />
            <polygon points={`${tipX},${tipY} ${head1.x},${head1.y} ${head2.x},${head2.y}`} fill="#ffffff" />
            <text
              x={(CX_A + tipX) / 2 + 26}
              y={(AX_Y + tipY) / 2}
              fontSize={46}
              fontStyle="italic"
              fontFamily="Georgia, serif"
              fill="#ffffff"
            >
              r
            </text>
          </g>
        </g>

        {/* ============ Bagian B/C: juring ============ */}
        <g opacity={bc}>
          <circle
            cx={CCX}
            cy={CCY}
            r={R}
            fill={WARNA.jariJari}
            fillOpacity={0.4 * (1 - cutIn)}
            stroke={WARNA.jariJari}
            strokeWidth={4}
          />
          {stages.map((st, si) => {
            const op = stageOp(si);
            if (op <= 0) return null;
            const { beta, ox, oy } = rowGeom(st.n);
            const d = wedgeLocal(beta);
            const rad = (2 * Math.PI) / st.n;
            return (
              <g key={st.n} opacity={op}>
                {Array.from({ length: st.n }, (_, k) => {
                  const rowTx = ox + k * R * Math.sin(beta);
                  const rowTy = oy + (k % 2 === 1 ? -R * Math.cos(beta) : 0);
                  const rowRot = k % 2 === 1 ? 180 : 0;
                  const circRot = (k * 360) / st.n;
                  const tx = CCX + (rowTx - CCX) * p;
                  const ty = CCY + (rowTy - CCY) * p;
                  const rot = circRot + (rowRot - circRot) * p;
                  const gx = gap * Math.sin(rad * k);
                  const gy = -gap * Math.cos(rad * k);
                  const up = k % 2 === 0;
                  const col = up ? WARNA.sumbuPutar : WARNA.kurvaKedua;
                  const emph = up ? upIn : downIn;
                  return (
                    <path
                      key={k}
                      d={d}
                      transform={`translate(${(tx + gx).toFixed(2)} ${(ty + gy).toFixed(2)}) rotate(${rot.toFixed(2)})`}
                      fill={WARNA.jariJari}
                      fillOpacity={up ? 0.7 : 0.42}
                      stroke={col}
                      strokeWidth={4}
                      strokeOpacity={(0.3 + 0.7 * emph) * cutIn}
                    />
                  );
                })}
              </g>
            );
          })}
          <PanelLine frame={frame} at={tPi2} out={tNoPi2} x={CCX} y={CCY + R + 90} size={54} fill={WARNA.jariJariDalam} anchor="middle" weight={700}>
            A = πr²
          </PanelLine>
        </g>

        {/* ============ Bagian D/E: lingkaran, keliling, persegi panjang ============ */}
        <g opacity={inD}>
          <circle cx={CCX} cy={CCY} r={R} fill={WARNA.jariJari} fillOpacity={0.3} stroke={WARNA.jariJari} strokeWidth={4} />

          {/* keliling: dua busur yang tumbuh */}
          <path
            d={`M${CCX - R} ${CCY} A${R} ${R} 0 0 1 ${CCX + R} ${CCY}`}
            fill="none"
            stroke={WARNA.sumbuPutar}
            strokeWidth={7}
            strokeDasharray={Math.PI * R}
            strokeDashoffset={Math.PI * R * (1 - topGrow)}
            opacity={sweepOut}
          />
          <path
            d={`M${CCX + R} ${CCY} A${R} ${R} 0 0 1 ${CCX - R} ${CCY}`}
            fill="none"
            stroke={WARNA.sumbuPutar}
            strokeWidth={7}
            strokeDasharray={Math.PI * R}
            strokeDashoffset={Math.PI * R * (1 - botGrow)}
            opacity={sweepOut}
          />

          {/* penyorotan busur atas / bawah */}
          <path
            d={`M${CCX - R} ${CCY} A${R} ${R} 0 0 1 ${CCX + R} ${CCY}`}
            fill="none"
            stroke={WARNA.sumbuPutar}
            strokeWidth={8 + 4 * bawahIn}
            opacity={atasIn * (1 - 0.6 * bawahIn)}
          />
          <path
            d={`M${CCX + R} ${CCY} A${R} ${R} 0 0 1 ${CCX - R} ${CCY}`}
            fill="none"
            stroke={WARNA.kurvaKedua}
            strokeWidth={8 + 4 * bawahIn}
            opacity={bawahIn}
          />

          {/* diameter */}
          <g opacity={diameterIn}>
            <line x1={CCX - R} y1={CCY} x2={CCX + R} y2={CCY} stroke={WARNA.jariJariDalam} strokeWidth={6} />
            <polygon points={`${CCX + R},${CCY} ${CCX + R - 24},${CCY - 13} ${CCX + R - 24},${CCY + 13}`} fill={WARNA.jariJariDalam} />
            <polygon points={`${CCX - R},${CCY} ${CCX - R + 24},${CCY - 13} ${CCX - R + 24},${CCY + 13}`} fill={WARNA.jariJariDalam} />
            <text x={CCX} y={CCY - 24} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle">
              diameter = 2r
            </text>
          </g>

          <text x={CCX} y={CCY - R - 30} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" opacity={atasIn}>
            setengah di atas
          </text>
          <text x={CCX} y={CCY + R + 46} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="middle" opacity={bawahIn}>
            setengah di bawah
          </text>

          {/* keliling diluruskan */}
          <g opacity={diameterIn}>
            <line x1={60} y1={835} x2={Math.max(60, Math.min(lineEnd, splitX))} y2={835} stroke={WARNA.sumbuPutar} strokeWidth={8} strokeLinecap="round" />
            <line
              x1={splitX}
              y1={835}
              x2={Math.max(splitX, lineEnd)}
              y2={835}
              stroke={WARNA.sumbuPutar}
              strokeWidth={8}
              strokeLinecap="round"
              opacity={segOut}
            />
            <text x={60} y={795} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} opacity={segOut}>
              keliling = 3,14 × diameter
            </text>
          </g>

          {dim(kaliIn)}

          {/* alas = setengah keliling */}
          <g opacity={baseHi}>
            <line x1={60} y1={862} x2={splitX} y2={862} stroke={WARNA.teksRedup} strokeWidth={3} />
            <line x1={60} y1={854} x2={60} y2={870} stroke={WARNA.teksRedup} strokeWidth={3} />
            <line x1={splitX} y1={854} x2={splitX} y2={870} stroke={WARNA.teksRedup} strokeWidth={3} />
            <text x={(60 + splitX) / 2} y={915} fontSize={40} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle">
              alas = πr
            </text>
          </g>

          <PanelLine frame={frame} at={tTimes} x={(60 + splitX) / 2} y={rectY + 96} size={44} fill={WARNA.teks} anchor="middle">
            πr × r
          </PanelLine>
          <PanelLine frame={frame} at={tSelesai} x={splitX + 150} y={rectY + 96} size={64} fill={WARNA.jariJariDalam} anchor="middle" weight={700}>
            A = πr²
          </PanelLine>
        </g>

        {/* ============ Kolom rumus (memakai lebar penuh) ============ */}
        <PanelLine frame={frame} at={tDef} x={1260} y={275} size={40} fill={WARNA.sumbuPutar}>
          π = keliling / diameter
        </PanelLine>
        <PanelLine frame={frame} at={t314} x={1260} y={345} size={48} fill={WARNA.sumbuPutar}>
          ≈ 3,14
        </PanelLine>
        <PanelLine frame={frame} at={tRx} x={1260} y={460} size={64} fill={WARNA.jariJari} italic weight={700}>
          r = √x
        </PanelLine>
        <PanelLine frame={frame} at={tK} x={1260} y={560} size={52} fill={WARNA.sumbuPutar}>
          K = 2πr
        </PanelLine>
        <PanelLine frame={frame} at={tPiR} x={1260} y={670} size={44} fill={WARNA.kurvaKedua}>
          alas ≈ ½ (2πr) = πr
        </PanelLine>
        <PanelLine frame={frame} at={tSelesai} x={1260} y={760} size={56} fill={WARNA.jariJariDalam} weight={700}>
          A = (πr) × r = πr²
        </PanelLine>
      </svg>

      {/* SFX di luar <svg>: elemen <audio> harus ada di namespace HTML */}
      <Sfx name="pop" at={tZoom} />
      <Sfx name="click" at={tRad} />
      <Sfx name="pop" at={tPusat} />
      <Sfx name="click" at={tRx} />
      <Sfx name="pop" at={tLing} />
      <Sfx name="activation" at={tCut} />
      <Sfx name="activation" at={tSusun} />
      <Sfx name="click" at={tMany} />
      <Sfx name="click" at={tDef} />
      <Sfx name="chime" at={tK} />
      <Sfx name="click" at={tAlas} />
      <Sfx name="click" at={tPiR} />
      <Sfx name="chime" at={tSelesai} />
    </>
  );
};
