import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, easeOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S14';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const PANEL_X = 1230;
const CX = 520; // pusat tampak depan
const CY = 470;
const R_OUT = 300; // jari-jari luar (layar)
const R_IN = 180; // jari-jari dalam (0,6 R)

const D35X = Math.cos(35 * (Math.PI / 180));
const D35Y = Math.sin(35 * (Math.PI / 180));

/** Kepala panah dari (x0,y0) ke (x1,y1). */
const arrowHead = (x0: number, y0: number, x1: number, y1: number, size = 20, w = 12): string => {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const bx = x1 - ux * size;
  const by = y1 - uy * size;
  return `${x1},${y1} ${bx + px * w},${by + py * w} ${bx - px * w},${by - py * w}`;
};

export const S14_LuasPenampangCincin: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Waktu kunci (frame lokal, dari cue narasi) ----
  const tLihat = c(/Kita lihat penampang satu cincin/);
  const tMulai = c(/Mulai dari lingkaran penuh berjari-jari/);
  const tRBesar = c(/^R besar\.$/);
  const tLuasnya = c(/^Luasnya/);
  const tKeluarkan = c(/keluarkan lingkaran berjari-jari r kecil/);
  const tTengah = c(/dari tengahnya\.$/);
  const tBuang = c(/Luas yang dibuang/);
  const tTersisa = c(/Yang tersisa adalah luas cincin/);
  const tPiR2 = c(/dikurangi/);
  const tFaktorkan = c(/Pi bisa difaktorkan/);
  const tSehingga = c(/Sehingga A sama dengan/);
  const tAkhirRumus = c(/dikurangi r/);
  const tAwas = c(/^Awas,$/);
  const tJebakan = c(/jebakan yang sering muncul/);
  const tSalahRumus = c(/Pi dikali R kurang r/);
  const tDikuadratkan = c(/lalu dikuadratkan/);
  const tItuSalah = c(/^Itu salah\.$/);
  const tRumusItu = c(/Rumus itu hanya menghitung luas lingkaran/);
  const tSelebar = c(/jari-jarinya selebar cincin/);
  const tBuktikan = c(/Buktikan dengan angka di x sama/);
  const t06 = c(/^dengan 0,6\.$/);
  const tRx06 = c(/R sama dengan 0,6/);
  const trx036 = c(/r kecil sama dengan 0,36/);
  const tBenar = c(/Luas yang benar sekitar 0,724/);
  const tSalahNilai = c(/Rumus yang salah hanya memberi/);
  const tNilai181 = c(/^,181/);
  const tJauh = c(/Jauh sekali bedanya/);

  // ---- Dasar: lingkaran penuh tumbuh ----
  const growP = ramp(frame, tMulai, tRBesar + 24, 0, 1, easeOut);
  const holeOp = fadeIn(frame, tKeluarkan, 14);
  const glowP = 0.85 * ramp(frame, tTersisa, tTersisa + 50);

  // ---- B: cincin yang keluar dari tengah ----
  const pMove = ramp(frame, tTengah, tTengah + 82, 0, 1, easeInOut);
  const discOp = fadeIn(frame, tKeluarkan, 14) * (1 - fadeIn(frame, tBuktikan, 16));
  const piR2Op = ramp(frame, tBuang, tTengah + 82) * (1 - fadeIn(frame, tAwas, 14));

  // ---- C: cincin menyala ----
  const glowRing = glowP * (1 - 0.4 * fadeIn(frame, tAwas, 20));

  // ---- D: kartu jebakan ----
  const dOut = 1 - fadeIn(frame, tBuktikan, 16);
  const measureIn = fadeIn(frame, tRumusItu, 16) * dOut;
  const smallIn = ramp(frame, tRumusItu, tRumusItu + 26, 0, 1, easeOut) * dOut;
  const pulse = Math.sin(Math.PI * 2 * ((frame - tSelebar) / 44));
  const smallStroke = frame >= tSelebar ? 5 + 4 * (0.5 + 0.5 * pulse) : 5;
  const crossIn = fadeIn(frame, tItuSalah, 14) * dOut;

  // ---- E: lingkaran acuan menyusut + dua batang ----
  const pE = ramp(frame, tBuktikan, tBuktikan + 40, 0, 1, easeInOut);
  const CXf = CX + (340 - CX) * pE;
  const CYf = CY + (330 - CY) * pE;
  const Rf = R_OUT + (170 - R_OUT) * pE;
  const s = Rf / R_OUT;

  const barBenar = 700 * ramp(frame, tBenar, tBenar + 56, 0, 1, easeOut);
  const barSalah = 175 * ramp(frame, tNilai181, tNilai181 + 42, 0, 1, easeOut);
  const barTrack = fadeIn(frame, tBenar, 16);

  // ---- Panah jari-jari (koordinat layar, ikut menyusut) ----
  const pR = ramp(frame, tRBesar, tRBesar + 30, 0, 1, easeOut);
  const pr = ramp(frame, tBuang, tBuang + 30, 0, 1, easeOut);
  const rEndX = CXf + Rf * pR * D35X;
  const rEndY = CYf - Rf * pR * D35Y;
  const rInX = CXf + Rf * 0.6 * pr * D35X;
  const rInY = CYf + Rf * 0.6 * pr * D35Y;

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* ====== Tampak depan: lingkaran penuh -> cincin ====== */}
        <g transform={`translate(${CXf} ${CYf}) scale(${s})`}>
          <circle cx={0} cy={0} r={R_OUT * growP} fill={WARNA.jariJari} fillOpacity={0.32} />
          <circle cx={0} cy={0} r={R_OUT * growP} fill="none" stroke={WARNA.jariJari} strokeWidth={6} />
          {/* lubang di tengah */}
          <g opacity={holeOp}>
            <circle cx={0} cy={0} r={R_IN} fill={WARNA.latar} stroke={WARNA.jariJari} strokeWidth={5} />
          </g>
          {/* cincin menyala (shot C) */}
          <g opacity={glowRing}>
            <circle cx={0} cy={0} r={R_OUT} fill="none" stroke="#ffffff" strokeWidth={5} />
            <circle cx={0} cy={0} r={R_IN} fill="none" stroke="#ffffff" strokeWidth={4} />
          </g>
        </g>

        {/* ====== B: lingkaran dalam yang dikeluarkan ====== */}
        <circle
          cx={CX + 460 * pMove}
          cy={CY}
          r={R_IN + (90 - R_IN) * pMove}
          fill={WARNA.jariJariDalam}
          fillOpacity={0.5}
          stroke={WARNA.jariJariDalam}
          strokeWidth={5}
          opacity={discOp}
        />
        <text x={980} y={650} fontSize={54} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} textAnchor="middle" opacity={piR2Op}>
          πr²
        </text>

        {/* ====== Panah jari-jari R dan r ====== */}
        <g opacity={pR}>
          <line x1={CXf} y1={CYf} x2={rEndX} y2={rEndY} stroke={WARNA.jariJari} strokeWidth={8} strokeLinecap="round" />
          <polygon points={arrowHead(CXf, CYf, rEndX, rEndY)} fill={WARNA.jariJari} />
          <text x={rEndX + 26} y={rEndY - 12} fontSize={46} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJari}>
            R
          </text>
        </g>
        <g opacity={pr}>
          <line x1={CXf} y1={CYf} x2={rInX} y2={rInY} stroke={WARNA.jariJariDalam} strokeWidth={8} strokeLinecap="round" />
          <polygon points={arrowHead(CXf, CYf, rInX, rInY)} fill={WARNA.jariJariDalam} />
          <text x={rInX + 24} y={rInY + 42} fontSize={46} fontStyle="italic" fontFamily="Georgia, serif" fill={WARNA.jariJariDalam}>
            r
          </text>
        </g>

        {/* ====== D: lebar cincin + lingkaran kecil yang salah ====== */}
        <g opacity={measureIn}>
          <line x1={CX + R_IN} y1={CY} x2={CX + R_OUT} y2={CY} stroke={WARNA.ketebalan} strokeWidth={5} strokeDasharray="10 8" />
          <line x1={CX + R_IN} y1={CY - 14} x2={CX + R_IN} y2={CY + 14} stroke={WARNA.ketebalan} strokeWidth={5} />
          <line x1={CX + R_OUT} y1={CY - 14} x2={CX + R_OUT} y2={CY + 14} stroke={WARNA.ketebalan} strokeWidth={5} />
          <text x={720} y={700} fontSize={42} fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle">
            R − r = lebar cincin
          </text>
        </g>
        <g opacity={smallIn}>
          <circle cx={960} cy={470} r={120} fill={WARNA.ketebalan} fillOpacity={0.22} stroke={WARNA.ketebalan} strokeWidth={smallStroke} strokeDasharray="14 10" />
          <text x={960} y={640} fontSize={42} fontFamily="Georgia, serif" fill={WARNA.ketebalan} textAnchor="middle">
            lingkaran kecil
          </text>
        </g>

        {/* ====== E: dua batang perbandingan luas ====== */}
        <g>
          <text x={260} y={552} fontSize={38} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} opacity={fadeIn(frame, tBenar, 14)}>
            luas benar
          </text>
          <rect x={260} y={580} width={700} height={64} fill="#ffffff" fillOpacity={0.06} opacity={barTrack} />
          <rect x={260} y={580} width={barBenar} height={64} fill={WARNA.jariJariDalam} fillOpacity={0.75} />
          <text x={260 + barBenar + 18} y={634} fontSize={52} fontFamily="Georgia, serif" fill={WARNA.jariJariDalam} fontWeight={700} opacity={ramp(frame, tBenar + 28, tBenar + 56)}>
            0,724
          </text>

          <text x={260} y={712} fontSize={38} fontFamily="Georgia, serif" fill={WARNA.ketebalan} opacity={fadeIn(frame, tSalahNilai, 14)}>
            rumus salah
          </text>
          <rect x={260} y={740} width={700} height={64} fill="#ffffff" fillOpacity={0.06} opacity={barTrack} />
          <rect x={260} y={740} width={barSalah} height={64} fill={WARNA.ketebalan} fillOpacity={0.75} />
          <text x={260 + barSalah + 18} y={794} fontSize={52} fontFamily="Georgia, serif" fill={WARNA.ketebalan} fontWeight={700} opacity={ramp(frame, tNilai181 + 24, tNilai181 + 42)}>
            0,181
          </text>
        </g>

        {/* ====== Panel rumus kanan ====== */}
        {/* Shot A-C */}
        <PanelLine frame={frame} at={tLihat} x={PANEL_X} y={250} size={44} fill={WARNA.teks} out={tAwas}>
          penampang cincin
        </PanelLine>
        <PanelLine frame={frame} at={tMulai} x={PANEL_X} y={345} size={38} fill={WARNA.jariJari} out={tAwas}>
          lingkaran penuh, jari-jari R
        </PanelLine>
        <PanelLine frame={frame} at={tLuasnya} x={PANEL_X} y={445} size={54} fill={WARNA.jariJari} weight={700} out={tAwas}>
          luas = πR²
        </PanelLine>
        <PanelLine frame={frame} at={tKeluarkan} x={PANEL_X} y={545} size={38} fill={WARNA.jariJariDalam} out={tAwas}>
          keluarkan jari-jari r
        </PanelLine>
        <PanelLine frame={frame} at={tBuang} x={PANEL_X} y={635} size={44} fill={WARNA.jariJariDalam} out={tAwas}>
          luas buang = πr²
        </PanelLine>
        <PanelLine frame={frame} at={tTersisa} x={PANEL_X} y={725} size={42} fill={WARNA.teks} out={tPiR2}>
          sisa = luas cincin
        </PanelLine>
        <PanelLine frame={frame} at={tPiR2} x={PANEL_X} y={725} size={48} fill={WARNA.teks} out={tSehingga}>
          A = πR² − πr²
        </PanelLine>
        <PanelLine frame={frame} at={tFaktorkan} x={PANEL_X} y={820} size={36} fill={WARNA.teksRedup} out={tSehingga}>
          pi bisa difaktorkan
        </PanelLine>
        <PanelLine frame={frame} at={tSehingga} x={PANEL_X} y={725} size={52} fill={WARNA.jariJariDalam} weight={700} out={tAwas}>
          A = π(R² − r²)
        </PanelLine>

        {/* Shot D: jebakan */}
        <PanelLine frame={frame} at={tJebakan} x={PANEL_X} y={280} size={46} fill={WARNA.ketebalan} weight={700} out={tBuktikan}>
          awas jebakan!
        </PanelLine>
        <PanelLine frame={frame} at={tSalahRumus} x={PANEL_X} y={400} size={50} fill={WARNA.ketebalan} out={tBuktikan}>
          A = π(R − r)²
        </PanelLine>
        <g opacity={crossIn}>
          <line x1={1222} y1={348} x2={1590} y2={432} stroke="#FF4D6D" strokeWidth={10} strokeLinecap="round" />
          <line x1={1222} y1={432} x2={1590} y2={348} stroke="#FF4D6D" strokeWidth={10} strokeLinecap="round" />
        </g>
        <PanelLine frame={frame} at={tRumusItu} x={PANEL_X} y={520} size={38} fill={WARNA.teks} out={tBuktikan}>
          hanya luas lingkaran kecil
        </PanelLine>
        <PanelLine frame={frame} at={tSelebar} x={PANEL_X} y={610} size={36} fill={WARNA.teksRedup} out={tBuktikan}>
          jari-jari = selebar cincin
        </PanelLine>

        {/* Shot E: angka */}
        <PanelLine frame={frame} at={t06} x={PANEL_X} y={260} size={44} fill={WARNA.teks}>
          x = 0,6
        </PanelLine>
        <PanelLine frame={frame} at={tRx06} x={PANEL_X} y={350} size={46} fill={WARNA.jariJari}>
          R = 0,6
        </PanelLine>
        <PanelLine frame={frame} at={trx036} x={PANEL_X} y={440} size={46} fill={WARNA.jariJariDalam}>
          r = 0,36
        </PanelLine>
        <PanelLine frame={frame} at={tBenar} x={PANEL_X} y={560} size={48} fill={WARNA.jariJariDalam} weight={700}>
          benar ≈ 0,724
        </PanelLine>
        <PanelLine frame={frame} at={tSalahNilai} x={PANEL_X} y={655} size={38} fill={WARNA.teksRedup}>
          rumus salah memberi
        </PanelLine>
        <PanelLine frame={frame} at={tNilai181} x={PANEL_X} y={745} size={54} fill={WARNA.ketebalan} weight={700}>
          0,181
        </PanelLine>
        <PanelLine frame={frame} at={tJauh} x={PANEL_X} y={835} size={40} fill={WARNA.sumbuPutar}>
          jauh sekali bedanya
        </PanelLine>
      </svg>

      {/* SFX di luar <svg> agar elemen audio berada di namespace HTML */}
      <Sfx name="pop" at={tLihat} />
      <Sfx name="pop" at={tMulai} />
      <Sfx name="click" at={tLuasnya} />
      <Sfx name="activation" at={tKeluarkan} />
      <Sfx name="chime" at={tBuang} />
      <Sfx name="click" at={tTersisa} />
      <Sfx name="click" at={tPiR2} />
      <Sfx name="click" at={tAkhirRumus} />
      <Sfx name="chime" at={tSehingga} />
      <Sfx name="pop" at={tAwas} />
      <Sfx name="click" at={tSalahRumus} />
      <Sfx name="click" at={tDikuadratkan} />
      <Sfx name="activation" at={tItuSalah} />
      <Sfx name="click" at={tRumusItu} />
      <Sfx name="sweep" at={tBuktikan} volume={0.18} />
      <Sfx name="click" at={t06} />
      <Sfx name="chime" at={tBenar} />
      <Sfx name="click" at={tSalahNilai} />
      <Sfx name="chime" at={tJauh} />
    </>
  );
};
