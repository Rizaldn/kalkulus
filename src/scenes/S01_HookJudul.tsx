import * as React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

// Warna tetap dari naskah
const WARNA = {
  kurvaUtama: '#4CC9F0',
  kurvaKedua: '#B794FF',
  sumbuPutar: '#FFD166',
  jariJari: '#FFA53D',
  jariJariDalam: '#3DDC97',
  ketebala: '#FF6B9D',
};

// 4 benda putar di setiap sudut
const BENDA = [
  { cx: 400, cy: 400, fill: '#e94560', label: 'Gelas' },
  { cx: 1520, cy: 400, fill: '#4f5bd5', label: 'Vas' },
  { cx: 400, cy: 900, fill: '#21c35c', label: 'Mangkuk' },
  { cx: 1520, cy: 900, fill: '#ffb400', label: 'Kubah' },
];

export const S01_HookJudul = () => {
  const frame = useCurrentFrame();

  // Rotasi benda: 1 derajat per frame
  const rotationDeg = frame % 360;

  // Fade-in teks (muncul pada 30%, 40%, 50% dari 939 frame, durasi fade 30 frame)
  const fadeIn = (startFrame: number) =>
    interpolate(frame, [startFrame, startFrame + 30], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      {/* Background */}
      <rect width="1920" height="1080" fill="#1a1a2e" />

      {/* 4 benda putar di setiap sudut */}
      <g>
        {BENDA.map((b) => (
          <g key={b.label} transform={`rotate(${rotationDeg} ${b.cx} ${b.cy})`}>
            <circle cx={b.cx} cy={b.cy} r={80} fill={b.fill} />
            {/* Garis jari-jari agar putaran terlihat */}
            <line
              x1={b.cx}
              y1={b.cy}
              x2={b.cx}
              y2={b.cy - 80}
              stroke="#fff"
              strokeWidth={3}
              opacity={0.6}
            />
          </g>
        ))}
      </g>

      {/* Sumbu putar di tengah */}
      <line
        x1={960}
        y1={0}
        x2={960}
        y2={1080}
        stroke={WARNA.sumbuPutar}
        strokeWidth={2}
        strokeDasharray="10, 10"
      />
      <line
        x1={0}
        y1={540}
        x2={1920}
        y2={540}
        stroke={WARNA.sumbuPutar}
        strokeWidth={2}
        strokeDasharray="10, 10"
      />

      {/* Judul */}
      <text
        x={400}
        y={200}
        fontSize={80}
        fontFamily="Georgia, serif"
        fill="#fff"
        opacity={fadeIn(282)}
      >
        Aplikasi Integral
      </text>

      <text
        x={400}
        y={280}
        fontSize={60}
        fontFamily="Georgia, serif"
        fill="#fff"
        opacity={fadeIn(376)}
      >
        untuk Volume Benda Putar
      </text>

      {/* V = ? */}
      <text
        x={960}
        y={540}
        fontSize={100}
        fontFamily="Georgia, serif"
        fill="#fff"
        textAnchor="middle"
        opacity={fadeIn(470)}
      >
        V = ?
      </text>

      {/* Label benda */}
      {BENDA.map((b) => (
        <text
          key={`label-${b.label}`}
          x={b.cx}
          y={b.cy + 10}
          fontSize={30}
          fontFamily="Georgia, serif"
          fill="#fff"
          textAnchor="middle"
        >
          {b.label}
        </text>
      ))}
    </svg>
  );
};
