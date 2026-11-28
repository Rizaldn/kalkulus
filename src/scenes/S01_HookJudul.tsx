import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S01';
const CY = 470; // pusat vertikal benda

// Empat benda putar (siluet setengah penampang, simetris terhadap sumbu tegak).
const BENDA = [
  {
    key: 'gelas',
    cx: 300,
    pat: /^Gelas/,
    fill: '#e94560',
    path: 'M-70,-130 L70,-130 L52,130 L-52,130 Z',
  },
  {
    key: 'vas',
    cx: 720,
    pat: /vas bunga/,
    fill: '#7c83ff',
    path: 'M-34,-130 C-34,-90 -92,-40 -92,34 C-92,100 -52,130 -52,130 L52,130 C52,130 92,100 92,34 C92,-40 34,-90 34,-130 Z',
  },
  {
    key: 'mangkuk',
    cx: 1140,
    pat: /mangkuk/,
    fill: '#21c35c',
    path: 'M-115,-60 L115,-60 C115,60 55,130 0,130 C-55,130 -115,60 -115,-60 Z',
  },
  {
    key: 'kubah',
    cx: 1560,
    pat: /kubah/,
    fill: '#ffb400',
    path: 'M-120,130 L-120,30 C-120,-85 -62,-130 0,-130 C62,-130 120,-85 120,30 L120,130 Z',
  },
];

export const S01_HookJudul: React.FC = () => {
  const frame = useCurrentFrame();

  const tQuestion = cueFrame(ID, /ertanyaan/); // "Pertanyaannya,"
  const tVolume = cueFrame(ID, /bagaimana cara menghitung/);
  const tNotEnough = cueFrame(ID, /jelas tidak cukup/);
  const tTitle = cueFrame(ID, /Di video ini/);
  const tIntegral = cueFrame(ID, /memakai integral/);
  const tNotMemorize = cueFrame(ID, /bukan menghafal/);
  const tUnderstand = cueFrame(ID, /tetapi paham/);

  // Setelah pertanyaan, benda mengecil dan meredup jadi latar.
  const shrink = ramp(frame, tQuestion, tQuestion + 30, 0, 1, easeOut);
  const bgScale = 1 - 0.45 * shrink;
  const bgOpacity = 1 - 0.78 * shrink;

  // "V = ?" berdenyut sekali saat pertanyaan diucapkan, lalu meredup saat judul naik.
  const vIn = fadeIn(frame, tVolume, 14);
  const pulse = 1 + 0.1 * Math.sin(Math.PI * ramp(frame, tVolume, tVolume + 22));
  const vDim = 1 - 0.65 * ramp(frame, tTitle, tTitle + 20);

  const strike = ramp(frame, tNotEnough + 10, tNotEnough + 30);
  const strikeOpacity = 1 - 0.7 * ramp(frame, tTitle, tTitle + 20);

  const titleP = ramp(frame, tTitle, tTitle + 24, 0, 1, easeOut);
  const struckWords = ramp(frame, tNotMemorize + 6, tNotMemorize + 26);

  return (
    <>
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      <rect width="1920" height="1080" fill={WARNA.latar} />

      <defs>
        {BENDA.map((b) => (
          <clipPath key={b.key} id={`clip-${b.key}`}>
            <path d={b.path} />
          </clipPath>
        ))}
      </defs>

      {/* Empat benda putar, muncul sesuai urutan narasi */}
      {BENDA.map((b, i) => {
        const appear = cueFrame(ID, b.pat);
        const p = ramp(frame, appear, appear + 14, 0, 1, easeOut);
        if (p <= 0) return null;
        const phase = (frame - appear) * 0.07 + i * 1.3;
        const stripeX = Math.sin(phase) * 90;
        const stripeW = 14 + 22 * Math.abs(Math.cos(phase));
        const axisP = ramp(frame, appear + 8, appear + 24);
        return (
          <g
            key={b.key}
            transform={`translate(${b.cx} ${CY}) scale(${(0.7 + 0.3 * p) * bgScale})`}
            opacity={p * bgOpacity}
          >
            <path d={b.path} fill={b.fill} opacity={0.85} />
            <g clipPath={`url(#clip-${b.key})`}>
              <rect x={stripeX - stripeW / 2} y={-140} width={stripeW} height={280} fill="#fff" opacity={0.28} />
            </g>
            <path d={b.path} fill="none" stroke="#fff" strokeWidth={2} opacity={0.5} />
            {/* sumbu putar */}
            <line
              x1={0}
              y1={-150 * axisP}
              x2={0}
              y2={150 * axisP}
              stroke={WARNA.sumbuPutar}
              strokeWidth={3}
              strokeDasharray="10 8"
            />
          </g>
        );
      })}

      {/* V = ? */}
      <g
        opacity={vIn * vDim}
        transform={`translate(960 ${CY + 100}) scale(${pulse}) translate(-960 ${-(CY + 100)})`}
      >
        <text
          x={960}
          y={CY + 100}
          fontSize={230}
          fontFamily="Georgia, serif"
          fontStyle="italic"
          fill="#ffffff"
          textAnchor="middle"
        >
          V = ?
        </text>
      </g>

      {/* Rumus biasa dicoret: tidak cukup */}
      {strike > 0 && (
        <g opacity={fadeIn(frame, tNotEnough - 18, 14) * strikeOpacity}>
          {[
            { x: 560, t: 'V = p × l × t' },
            { x: 1360, t: 'V = π r² t' },
          ].map(({ x, t }) => (
            <g key={t}>
              <text
                x={x}
                y={760}
                fontSize={52}
                fontFamily="Georgia, serif"
                fill={WARNA.teksRedup}
                textAnchor="middle"
              >
                {t}
              </text>
              <line
                x1={x - 150}
                y1={748}
                x2={x - 150 + 300 * strike}
                y2={748}
                stroke="#ff5d73"
                strokeWidth={6}
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      )}

      {/* Judul */}
      <g opacity={titleP} transform={`translate(0 ${(1 - titleP) * 30})`}>
        <text
          x={960}
          y={235}
          fontSize={92}
          fontFamily="Georgia, serif"
          fontWeight={700}
          fill="#ffffff"
          textAnchor="middle"
        >
          Aplikasi Integral
        </text>
        <text
          x={960}
          y={330}
          fontSize={66}
          fontFamily="Georgia, serif"
          fill={WARNA.kurvaUtama}
          textAnchor="middle"
        >
          untuk Volume Benda Putar
        </text>
      </g>
      <PanelLine frame={frame} at={tIntegral} x={960} y={420} size={40} fill={WARNA.sumbuPutar} anchor="middle">
        Cakram · Cincin · Kulit Tabung
      </PanelLine>

      {/* Tujuan: paham, bukan menghafal */}
      <PanelLine frame={frame} at={tNotMemorize} x={960} y={790} size={46} fill={WARNA.teksRedup} anchor="middle">
        bukan sekadar menghafal rumus
      </PanelLine>
      {struckWords > 0 && (
        <line
          x1={960 - 310}
          y1={776}
          x2={960 - 310 + 620 * struckWords}
          y2={776}
          stroke="#ff5d73"
          strokeWidth={5}
          strokeLinecap="round"
        />
      )}
      <PanelLine frame={frame} at={tUnderstand} x={960} y={860} size={50} fill={WARNA.jariJariDalam} anchor="middle" weight={700}>
        tetapi paham asal-usulnya
      </PanelLine>

    </svg>

    {/* SFX di luar <svg>: elemen <audio> harus ada di namespace HTML */}
      {BENDA.map((b) => (
        <Sfx key={`sfx-${b.key}`} name="pop" at={cueFrame(ID, b.pat)} />
      ))}
      <Sfx name="pop" at={tVolume} />
      <Sfx name="click" at={tNotEnough + 10} />
      <Sfx name="chime" at={tTitle} />
      <Sfx name="click" at={tIntegral} />
      <Sfx name="click" at={tNotMemorize + 6} />
      <Sfx name="pop" at={tUnderstand} />
    </>
  );
};
