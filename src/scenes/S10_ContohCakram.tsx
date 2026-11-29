import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, easeOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S10';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

// ===== Pemetaan grafik y = sqrt(x), 0 <= x <= 1 (area visual kiri) =====
const AX_Y = 470;
const BX0 = 200;
const BSX = 440;
const BSY = 260;
const bx = (xu: number): number => BX0 + xu * BSX;
const by = (yu: number): number => AX_Y - yu * BSY;

const topArc = (p: number, steps = 50): string => {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const xu = (p * i) / steps;
    d += `${i === 0 ? 'M' : 'L'}${bx(xu).toFixed(1)} ${by(Math.sqrt(xu)).toFixed(1)} `;
  }
  return d.trim();
};

const bodyPath = (p = 1, steps = 44): string => {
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

/** Batang tangga: jari-jari diambil di ujung kanan tiap irisan. */
const bars = (n: number): { x: number; w: number; h: number }[] =>
  Array.from({ length: n }, (_, k) => {
    const x0 = (k + 1) / n;
    return { x: bx(k / n), w: BSX / n - 3, h: Math.sqrt(x0) * BSY };
  });

type Step = { t: number; text: string; size: number; fill: string; bold?: boolean };

const STEPS: Step[] = [
  { t: 91, text: 'V = ∫₀¹ π (√x)² dx', size: 46, fill: WARNA.teks },
  { t: 393, text: 'V = π ∫₀¹ (√x)² dx', size: 46, fill: WARNA.jariJari },
  { t: 618, text: 'V = π ∫₀¹ x dx', size: 46, fill: WARNA.teks, bold: true },
  { t: 886, text: '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C', size: 40, fill: WARNA.kurvaKedua },
  { t: 1239, text: '= π [x²/2]₀¹', size: 46, fill: WARNA.sumbuPutar },
  { t: 1998, text: '= π (1/2 − 0)', size: 44, fill: WARNA.teks },
  { t: 2058, text: '= π × 1/2 = π/2', size: 46, fill: WARNA.jariJariDalam },
  { t: 2421, text: 'V tabung = π(1)²(1) = π', size: 42, fill: WARNA.sumbuPutar },
  { t: 2526, text: 'V benda = ½ × π', size: 42, fill: WARNA.teks },
  { t: 2736, text: 'n = 4 → 1,963', size: 42, fill: WARNA.teks },
  { t: 2850, text: 'n = 10 → 1,728', size: 42, fill: WARNA.teks },
  { t: 2938, text: 'n = 100 → 1,587', size: 42, fill: WARNA.teks },
  { t: 3028, text: '→ π/2 ≈ 1,571', size: 44, fill: WARNA.jariJariDalam, bold: true },
  { t: 3258, text: 'Sumbu-y: V = ∫ [g(y)]² dy', size: 42, fill: WARNA.kurvaKedua },
];
const stepY = (i: number): number => 205 + i * 47;

export const S10_ContohCakram: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Waktu kunci ----
  const tMulai = c(/Sekarang kita hitung pelan/);
  const tV1 = c(/Mulai dari V sama dengan/);
  const tKonst = c(/bilang tetap atau konstanta/);
  const tKeluark = c(/diletakkan di luar integral/);
  const tSeder = c(/Sederhanakan dulu/);
  const tAx2 = c(/Akar x kuadrat sama dengan x/);
  const tTinggal = c(/tinggal x/);
  const tAnti = c(/Mengintegralkan berarti/);
  const tPangkat = c(/Pakai aturan pangkat/);
  const tTambah = c(/pangkatnya ditambah satu/);
  const tBagi = c(/dibagi dengan pangkat yang baru/);
  const tBerlaku = c(/berlaku selama pangkatnya/);
  const tX1 = c(/x sama dengan x pangkat satu/);
  const tDua = c(/Pangkatnya menjadi dua/);
  const tBagi2 = c(/lalu dibagi dua/);
  const tHasilDua = c(/Hasilnya x kuadrat per dua/);
  const tTurunan = c(/Turunan x kuadrat per dua/);
  const tSiku = c(/kurung siku dengan/);
  const tAtas = c(/nilai di batas atas/);
  const tBawah = c(/nilai di batas bawah/);
  const tMasuk1 = c(/x sama dengan satu/);
  const tSatu2 = c(/Hasilnya satu per dua/);
  const tMasuk0 = c(/x sama dengan nol/);
  const tNol = c(/Hasilnya nol/);
  const tKurang = c(/dikurangi nol/);
  const tKaliPi = c(/dikali pi/);
  const tPi2 = c(/volumennya pi per dua/);
  const tTigaSatu = c(/1,571 satuan volume/);
  const tMasukAkal = c(/Masuk akal tidak/);
  const tTabung = c(/jari-jari satu dan/);
  const tVolPi = c(/volumenya pi\./);
  const tBenda = c(/Benda kita ada di dalam tabung/);
  const tSetengah = c(/tepat setengahnya/);
  const tCakramBh = c(/Dengan cakram berhingga/);
  const tUjung = c(/diambil di ujung kanan/);
  const t4 = c(/4 cakram memberi/);
  const t10 = c(/10 cakram 1,728/);
  const t100 = c(/100 cakram 1,587/);
  const tDekat = c(/mendekati pi per dua/);
  const tCatatan = c(/Satu catatan/);
  const tSumbuY = c(/sumbu putarnya sumbu y/);
  const tMendatar = c(/irisannya mendatar/);
  const tGy = c(/Jari-jarinya g\(y\)/);
  const tIdenya = c(/Idenya persis sama/);

  // ---- A-B: benda padat + anotasi ----
  const bodyIn = fadeIn(frame, 16, 22);
  // Benda tetap ada sebagai latar redup saat aturan pangkat (shot C), lalu lenyap
  // sebelum rantai x^1 -> x^2 (shot D) muncul di tempat yang sama.
  const bodyAB = bodyIn * (1 - 0.68 * fadeIn(frame, tAnti, 18)) * (1 - fadeIn(frame, tX1 - 30, 24));
  const bodyH = fadeIn(frame, tTabung - 30, 22) * (1 - fadeIn(frame, tCakramBh, 22));
  const bodyOp = Math.max(bodyAB, bodyH);
  const axisOp = bodyOp;
  const badgeKonst = fadeIn(frame, tKonst, 16) * (1 - fadeIn(frame, tSeder, 16));
  const badgeAx = fadeIn(frame, tAx2, 16) * (1 - fadeIn(frame, tAnti, 16));

  // ---- C: aturan pangkat (kolom anotasi kanan visual) ----
  const outAnn = 1 - fadeIn(frame, tX1, 18);
  const annAnti = fadeIn(frame, tAnti, 16) * outAnn;
  const annTambah = fadeIn(frame, tTambah, 16) * outAnn;
  const annBagi = fadeIn(frame, tBagi, 16) * outAnn;
  const annBerlaku = fadeIn(frame, tBerlaku, 16) * outAnn;

  // ---- D: rantai x^1 -> x^2 -> x^2/2 ----
  const outChain = 1 - fadeIn(frame, tSiku - 14, 18);
  const chainIn = fadeIn(frame, tX1, 16) * outChain;
  const arr1In = fadeIn(frame, tDua, 14) * outChain;
  const card2In = fadeIn(frame, tDua, 16) * outChain;
  const div2In = fadeIn(frame, tBagi2, 14) * outChain;
  const card3In = fadeIn(frame, tHasilDua, 16) * outChain;
  const checkIn = fadeIn(frame, tTurunan, 18) * outChain;

  // ---- E-F: kurung siku lalu substitusi angka terbang ----
  const outEF = 1 - fadeIn(frame, tPi2, 16);
  const sikuIn = fadeIn(frame, tSiku, 16) * (1 - fadeIn(frame, tMasuk1, 14));
  const atasIn = fadeIn(frame, tAtas, 14) * (1 - fadeIn(frame, tMasuk1, 14));
  const bawahIn = fadeIn(frame, tBawah, 14) * (1 - fadeIn(frame, tMasuk1, 14));
  const p1 = ramp(frame, tMasuk1, tMasuk1 + 34, 0, 1, easeOut);
  const d1x = 170 + (330 - 170) * p1;
  const d1y = 250 + (460 - 250) * p1;
  const d1op = fadeIn(frame, tMasuk1, 8) * (1 - fadeIn(frame, tMasuk0, 12)) * outEF;
  const rest1 = fadeIn(frame, tSatu2, 14) * (1 - fadeIn(frame, tMasuk0, 12)) * outEF;
  const p2 = ramp(frame, tMasuk0, tMasuk0 + 34, 0, 1, easeOut);
  const d2x = 170 + (330 - 170) * p2;
  const d2y = 250 + (460 - 250) * p2;
  const d2op = fadeIn(frame, tMasuk0, 8) * (1 - fadeIn(frame, tKurang, 12)) * outEF;
  const rest2 = fadeIn(frame, tNol, 14) * (1 - fadeIn(frame, tKurang, 12)) * outEF;
  const kurangIn = fadeIn(frame, tKurang, 16) * outEF;
  const kaliIn = fadeIn(frame, tKaliPi, 16) * outEF;

  // ---- G: kotak hasil menyala ----
  const boxIn = fadeIn(frame, tPi2, 16) * (1 - fadeIn(frame, tTabung, 18));
  const flash = fadeIn(frame, tPi2, 8) * (1 - fadeIn(frame, tPi2 + 12, 20));
  const box2In = fadeIn(frame, tTigaSatu, 16) * (1 - fadeIn(frame, tTabung, 18));

  // ---- H: tabung pembungkus ----
  const cylOp = fadeIn(frame, tTabung - 30, 24) * (1 - fadeIn(frame, tCakramBh, 20));
  const volPiIn = fadeIn(frame, tVolPi, 16) * cylOp;
  const setengahIn = fadeIn(frame, tSetengah, 16) * cylOp;

  // ---- I: tangga cakram berhingga ----
  const outI = 1 - fadeIn(frame, tCatatan, 20);
  const barsIn = fadeIn(frame, tCakramBh + 30, 24) * outI;
  const n4op = fadeIn(frame, t4, 16) * (1 - fadeIn(frame, t10, 16)) * outI;
  const n10op = fadeIn(frame, t10, 16) * (1 - fadeIn(frame, t100, 16)) * outI;
  const n100op = fadeIn(frame, t100, 16) * outI;
  const dekatIn = fadeIn(frame, tDekat, 18) * outI;
  const ujungIn = fadeIn(frame, tUjung, 16) * outI;

  // ---- J: versi sumbu-y ----
  const vertIn = fadeIn(frame, tCatatan, 24);
  const axisYIn = fadeIn(frame, tSumbuY, 18) * vertIn;
  const stripIn = fadeIn(frame, tMendatar, 18) * vertIn;
  const gyIn = fadeIn(frame, tGy, 16) * vertIn;
  const idenIn = fadeIn(frame, tIdenya, 16) * vertIn;

  const P = (x: number, y: number): { px: number; py: number } => ({
    px: 420 + x * x * 440,
    py: 730 - x * 260,
  });
  const vertPath = ((): string => {
    let d = `M420 730 L420 470 `;
    for (let i = 0; i <= 30; i++) {
      const y = 1 - i / 30;
      const q = P(y, 0);
      d += `L${q.px.toFixed(1)} ${q.py.toFixed(1)} `;
    }
    return `${d}Z`;
  })();

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* ===== A-B / H: benda padat ===== */}
        <g opacity={bodyOp}>
          <line x1={120} y1={AX_Y} x2={bx(1) + 60} y2={AX_Y} stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="16 9" opacity={0.9} />
          <path d={topArc(1)} fill="none" stroke={WARNA.kurvaUtama} strokeWidth={6} strokeLinecap="round" />
          <path d={topArc(1)} fill="none" stroke={WARNA.kurvaUtama} strokeWidth={6} strokeLinecap="round" opacity={0.5} transform={`translate(0 ${2 * AX_Y}) scale(1 -1)`} />
          <path d={bodyPath()} fill={WARNA.jariJari} fillOpacity={setengahIn > 0.5 ? 0.85 : 0.55} />
          <text x={bx(1) + 74} y={by(1) + 40} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.kurvaUtama} opacity={bodyAB}>
            y = √x
          </text>
        </g>

        {/* ===== A: badge konstanta pi; B: penyederhanaan ===== */}
        <g opacity={badgeKonst}>
          <text x={890} y={340} fontSize={110} fontFamily="Georgia, serif" fill={WARNA.jariJari} textAnchor="middle" fontStyle="italic">
            π
          </text>
          <text x={890} y={410} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.teksRedup} textAnchor="middle">
            bilangan tetap
          </text>
        </g>
        <g opacity={badgeAx}>
          <text x={890} y={330} fontSize={72} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle">
            (√x)² = x
          </text>
          <text x={890} y={410} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.teksRedup} textAnchor="middle">
            tinggal x
          </text>
        </g>

        {/* ===== C: aturan pangkat ===== */}
        <g opacity={annAnti}>
          <text x={890} y={300} fontSize={54} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle">
            F′ = x → cari F
          </text>
        </g>
        <g opacity={annTambah}>
          <text x={890} y={390} fontSize={46} fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="middle">
            pangkat ditambah 1
          </text>
        </g>
        <g opacity={annBagi}>
          <text x={890} y={470} fontSize={46} fontFamily="Georgia, serif" fill={WARNA.kurvaKedua} textAnchor="middle">
            lalu dibagi pangkat baru
          </text>
        </g>
        <g opacity={annBerlaku}>
          <text x={890} y={550} fontSize={44} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle">
            syarat: n ≠ −1
          </text>
        </g>

        {/* ===== D: rantai x^1 -> x^2 -> x^2/2 ===== */}
        <g opacity={chainIn}>
          <text x={250} y={510} fontSize={100} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle" fontStyle="italic">
            x¹
          </text>
        </g>
        <g opacity={arr1In}>
          <line x1={345} y1={470} x2={455} y2={470} stroke={WARNA.sumbuPutar} strokeWidth={6} />
          <polygon points={`475,470 447,456 447,484`} fill={WARNA.sumbuPutar} />
          <text x={410} y={410} fontSize={46} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle">
            +1
          </text>
        </g>
        <g opacity={card2In}>
          <text x={620} y={510} fontSize={100} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle" fontStyle="italic">
            x²
          </text>
        </g>
        <g opacity={div2In}>
          <text x={745} y={410} fontSize={46} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle">
            ÷2
          </text>
        </g>
        <g opacity={card3In}>
          <line x1={705} y1={470} x2={815} y2={470} stroke={WARNA.sumbuPutar} strokeWidth={6} />
          <text x={760} y={440} fontSize={82} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" fontStyle="italic">
            x²
          </text>
          <text x={760} y={555} fontSize={82} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle">
            2
          </text>
        </g>
        <g opacity={checkIn}>
          <text x={520} y={700} fontSize={52} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle">
            cek: turunan x²/2 = x
          </text>
          <text x={930} y={700} fontSize={64} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam}>
            ✓
          </text>
        </g>

        {/* ===== E: kurung siku dengan batas ===== */}
        <g opacity={sikuIn}>
          <text x={430} y={510} fontSize={120} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle">
            [ x²/2 ]
          </text>
          <text x={660} y={410} fontSize={64} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle">
            1
          </text>
          <text x={660} y={600} fontSize={64} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle">
            0
          </text>
        </g>
        <text x={760} y={410} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.teksRedup} opacity={atasIn}>
          nilai batas atas
        </text>
        <text x={760} y={600} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.teksRedup} opacity={bawahIn}>
          nilai batas bawah
        </text>

        {/* ===== F: angka terbang masuk ===== */}
        <text x={d1x} y={d1y} fontSize={110} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} fontStyle="italic" opacity={d1op}>
          1
        </text>
        <text x={380} y={510} fontSize={110} fontFamily="Georgia, serif" fill={WARNA.teks} opacity={rest1}>
          ²/2 = 1/2
        </text>
        <text x={d2x} y={d2y} fontSize={110} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} fontStyle="italic" opacity={d2op}>
          0
        </text>
        <text x={380} y={510} fontSize={110} fontFamily="Georgia, serif" fill={WARNA.teks} opacity={rest2}>
          ²/2 = 0
        </text>
        <text x={500} y={690} fontSize={90} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle" opacity={kurangIn}>
          1/2 − 0
        </text>
        <text x={760} y={690} fontSize={90} fontFamily="Georgia, serif" fill={WARNA.jariJari} opacity={kaliIn}>
          × π
        </text>

        {/* ===== G: kotak hasil ===== */}
        <g opacity={boxIn}>
          <rect x={240} y={320} width={640} height={300} fill={WARNA.jariJariDalam} fillOpacity={0.06 + 0.12 * flash} stroke={WARNA.jariJariDalam} strokeWidth={6 + 4 * flash} />
          <text x={560} y={480} fontSize={120} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle" fontWeight={700}>
            V = π/2
          </text>
          <text x={560} y={580} fontSize={64} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle" opacity={box2In}>
            ≈ 1,571
          </text>
        </g>

        {/* ===== H: tabung pembungkus ===== */}
        <g opacity={cylOp}>
          <rect x={bx(1)} y={by(1)} width={BSX} height={2 * BSY} fill="#ffffff" fillOpacity={0.07} stroke={WARNA.sumbuPutar} strokeWidth={6} strokeDasharray="18 10" />
          <ellipse cx={bx(0)} cy={AX_Y} rx={60} ry={BSY} fill="#ffffff" fillOpacity={0.07} stroke={WARNA.sumbuPutar} strokeWidth={6} />
          <ellipse cx={bx(1)} cy={AX_Y} rx={60} ry={BSY} fill="none" stroke={WARNA.sumbuPutar} strokeWidth={6} />
          <line x1={bx(1)} y1={AX_Y} x2={bx(1)} y2={by(1)} stroke={WARNA.jariJari} strokeWidth={5} />
          <polygon points={`${bx(1)},${by(1)} ${bx(1) - 12},${by(1) + 26} ${bx(1) + 12},${by(1) + 26}`} fill={WARNA.jariJari} />
          <text x={bx(1) + 40} y={AX_Y - 100} fontSize={44} fontFamily="Georgia, serif" fill={WARNA.jariJari}>
            r = 1
          </text>
          <text x={bx(0) + BSX / 2} y={800} fontSize={44} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle">
            panjang = 1
          </text>
          <text x={950} y={380} fontSize={62} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle" opacity={volPiIn}>
            tabung = π
          </text>
          <text x={950} y={480} fontSize={62} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle" opacity={setengahIn}>
            benda = ½ π
          </text>
        </g>

        {/* ===== I: cakram berhingga ===== */}
        <g opacity={barsIn}>
          <line x1={120} y1={AX_Y} x2={bx(1) + 60} y2={AX_Y} stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="16 9" opacity={0.9} />
          <path d={topArc(1)} fill="none" stroke={WARNA.kurvaUtama} strokeWidth={6} strokeLinecap="round" />
          {[4, 10, 100].map((n, si) => {
            const op = [n4op, n10op, n100op][si];
            if (op <= 0) return null;
            return (
              <g key={n} opacity={op}>
                {bars(n).map((b, k) => (
                  <rect key={k} x={b.x} y={AX_Y - b.h} width={b.w} height={b.h} fill={WARNA.jariJari} fillOpacity={0.55} stroke={WARNA.jariJari} strokeWidth={1.5} />
                ))}
              </g>
            );
          })}
          <g opacity={n4op}>
            <text x={940} y={310} fontSize={76} fontFamily="Georgia, serif" fill={WARNA.jariJari} textAnchor="middle" fontWeight={700}>
              n = 4
            </text>
            <text x={940} y={410} fontSize={56} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle">
              V ≈ 1,963
            </text>
          </g>
          <g opacity={n10op}>
            <text x={940} y={310} fontSize={76} fontFamily="Georgia, serif" fill={WARNA.jariJari} textAnchor="middle" fontWeight={700}>
              n = 10
            </text>
            <text x={940} y={410} fontSize={56} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle">
              V ≈ 1,728
            </text>
          </g>
          <g opacity={n100op}>
            <text x={940} y={310} fontSize={76} fontFamily="Georgia, serif" fill={WARNA.jariJari} textAnchor="middle" fontWeight={700}>
              n = 100
            </text>
            <text x={940} y={410} fontSize={56} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle">
              V ≈ 1,587
            </text>
          </g>
          <text x={430} y={840} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.teksRedup} textAnchor="middle" opacity={ujungIn}>
            jari-jari = ujung kanan tiap irisan
          </text>
          <text x={940} y={530} fontSize={52} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle" opacity={dekatIn}>
            → π/2 = 1,571
          </text>
        </g>

        {/* ===== J: versi sumbu-y ===== */}
        <g opacity={vertIn}>
          <path d={vertPath} fill={WARNA.kurvaUtama} fillOpacity={0.3} stroke={WARNA.kurvaUtama} strokeWidth={6} />
          <line x1={420} y1={200} x2={420} y2={790} stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="16 9" opacity={axisYIn * 0.95} />
          <polygon points={`420,190 408,216 432,216`} fill={WARNA.sumbuPutar} opacity={axisYIn} />
          {[0.2, 0.45, 0.7, 0.95].map((v) => (
            <line
              key={v}
              x1={420}
              y1={730 - v * 260}
              x2={420 + v * v * 440}
              y2={730 - v * 260}
              stroke={WARNA.ketebalan}
              strokeWidth={7}
              opacity={stripIn}
            />
          ))}
          <text x={430} y={860} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle" opacity={stripIn}>
            irisannya mendatar
          </text>
          <text x={300} y={230} fontSize={42} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} textAnchor="middle" opacity={axisYIn}>
            sumbu y
          </text>
          <text x={960} y={350} fontSize={64} fontFamily="Georgia, serif" fill={WARNA.kurvaUtama} textAnchor="middle" opacity={gyIn}>
            g(y) = y²
          </text>
          <text x={960} y={460} fontSize={44} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle" opacity={gyIn}>
            V = ∫ [g(y)]² dy
          </text>
          <text x={960} y={570} fontSize={40} fontFamily="Georgia, serif" fill={WARNA.teksRedup} textAnchor="middle" opacity={idenIn}>
            idenya persis sama
          </text>
        </g>

        {/* ===== Panel langkah hitung ===== */}
        {STEPS.map((s, i) => (
          <React.Fragment key={s.text}>
            <PanelLine frame={frame} at={s.t} out={STEPS[i + 1]?.t} x={1240} y={stepY(i)} size={s.size} fill={s.fill} weight={s.bold ? 700 : 400}>
              {s.text}
            </PanelLine>
            {STEPS[i + 1] ? (
              <PanelLine frame={frame} at={STEPS[i + 1].t} x={1240} y={stepY(i)} size={s.size} fill={WARNA.teksRedup} maxOpacity={0.55} weight={s.bold ? 700 : 400}>
                {s.text}
              </PanelLine>
            ) : null}
          </React.Fragment>
        ))}
      </svg>

      {/* SFX di luar <svg> */}
      <Sfx name="pop" at={tMulai} />
      <Sfx name="click" at={tKonst} />
      <Sfx name="click" at={tKeluark} />
      <Sfx name="click" at={tAx2} />
      <Sfx name="activation" at={tAnti} />
      <Sfx name="click" at={tTambah} />
      <Sfx name="click" at={tBagi} />
      <Sfx name="click" at={tX1} />
      <Sfx name="click" at={tDua} />
      <Sfx name="chime" at={tHasilDua} />
      <Sfx name="click" at={tTurunan} />
      <Sfx name="activation" at={tSiku} />
      <Sfx name="click" at={tSatu2} />
      <Sfx name="click" at={tNol} />
      <Sfx name="chime" at={tPi2} />
      <Sfx name="activation" at={tTabung} />
      <Sfx name="click" at={tSetengah} />
      <Sfx name="click" at={t4} />
      <Sfx name="click" at={t10} />
      <Sfx name="click" at={t100} />
      <Sfx name="chime" at={tDekat} />
      <Sfx name="activation" at={tCatatan} />
      <Sfx name="click" at={tGy} />
    </>
  );
};
