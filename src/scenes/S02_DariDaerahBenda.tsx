import * as React from 'react';
import { useCurrentFrame } from 'remotion';

// Warna tetap dari naskah
const WARNA = {
  kurvaUtama: '#4CC9F0',
  kurvaKedua: '#B794FF',
  sumbuPutar: '#FFD166',
  jariJari: '#FFA53D',
  jariJariDalam: '#3DDC97',
  ketebala: '#FF6B9D',
  latar: '#1a1a2e',
};

export const S02_DariDaerahBenda = () => {
  const frame = useCurrentFrame();

  // Normalisasi frame relatif ke scene ini (mulai dari 940)
  const sceneFrame = frame - 940;
  const sceneDuration = 3372 - 940; // 2433 frame
  const t = sceneDuration > 0 ? sceneFrame / sceneDuration : 0;

  // Progress per shot
  // Shot A: frame 940-1497 (557 frame), durasi 18.6 dtk
  // Shot B: frame 1497-1972 (475 frame), durasi 15.8 dtk
  // Shot C: frame 1972-2797 (825 frame), durasi 15.3 dtk
  // Shot D: frame 2797-3372 (575 frame), durasi 12.2 dtk
  // Shot E: frame 3343-3373 (transisi)

  // Progress animasi kurva (0-1) pada rentang frame absolut 940-2431 (shot D dimulai)
  const curveFrameStart = 940;
  const curveFrameEnd = 2431;

  const inCurveRange = frame >= curveFrameStart && frame <= curveFrameEnd;
  const progress = inCurveRange
    ? (frame - curveFrameStart) / (curveFrameEnd - curveFrameStart)
    : 0;

  // Posisi titik bergerak (default di tengah bila di luar rentang)
  let xPos = 960;
  let yPos = 500;
  if (inCurveRange && progress > 0 && progress < 1) {
    // x dari 100 ke 1400
    xPos = 100 + progress * 1300;
    // y = sqrt(x), di-scale
    const xNormalized = (xPos - 100) / 1300;
    yPos = 100 + Math.sqrt(xNormalized) * 500;
  }

  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      <rect width="1920" height="1080" fill={WARNA.latar} />

      <g>
        {/* Sumbu x dan y */}
        <line
          x1={100}
          y1={700}
          x2={1700}
          y2={700}
          stroke={WARNA.sumbuPutar}
          strokeWidth={3}
        />
        <line
          x1={400}
          y1={100}
          x2={400}
          y2={700}
          stroke={WARNA.sumbuPutar}
          strokeWidth={3}
        />

        {/* Kurva y = sqrt(x) - digambar dari kiri ke kanan */}
        <g>
          {/* Axis labels */}
          <text x={1720} y={720} fontSize={24} fill="#888" textAnchor="end">
            x
          </text>
          <text x={380} y={50} fontSize={24} fill="#888" textAnchor="middle">
            y
          </text>

          {/* Path kurva tetap */}
          <path
            d={`M400 100 Q${900} 100 ${900} 300 C${1100} 400 ${1400} 600 ${1600} 700`}
            stroke={WARNA.kurvaUtama}
            strokeWidth={4}
            fill="none"
          />
          {/* Titik bergerak pada kurva */}
          <circle cx={xPos} cy={yPos} r={10} fill={WARNA.jariJari} />
          {/* Garis tinggi ke sumbu x */}
          <line
            x1={xPos}
            y1={yPos}
            x2={xPos}
            y2={700}
            stroke={WARNA.jariJari}
            strokeWidth={2}
            strokeDasharray="5, 5"
          />
        </g>

        {/* Daerah diarsir */}
        <g fill={WARNA.kurvaUtama} opacity={0.3}>
          <path d="M400 700 L400 100 L1700 700 L1700 100 Z" />
        </g>

        {/* Label daerah */}
        <text x={960} y={350} fontSize={36} fill="#fff" textAnchor="middle">
          Daerah diarsir
        </text>

        {/* Panah melingkar dan sudut theta (Shot C onwards) */}
        {frame >= 1972 && frame <= 3372 && (
          <g>
            {/* Lingkaran lintasan di sumbu x */}
            <circle
              cx={960}
              cy={700}
              r={150}
              fill="none"
              stroke={WARNA.sumbuPutar}
              strokeWidth={2}
              opacity={t > 0.5 ? 1 : 0}
            />

            {/* Panah theta */}
            <line
              x1={960}
              y1={700}
              x2={960 + 120 * Math.cos(t * 2 * Math.PI)}
              y2={700 - 120 * Math.sin(t * 2 * Math.PI)}
              stroke={WARNA.jariJari}
              strokeWidth={4}
              strokeLinecap="round"
            />

            {/* Tanda sudut */}
            <line
              x1={960}
              y1={700}
              x2={960 + 80 * Math.cos(t * 2 * Math.PI)}
              y2={700 - 80 * Math.sin(t * 2 * Math.PI)}
              stroke={WARNA.sumbuPutar}
              strokeWidth={2}
              strokeDasharray="5, 5"
            />
          </g>
        )}

        {/* Label theta */}
        {frame >= 1972 && frame <= 3372 && (
          <text
            x={1100}
            y={680}
            fontSize={24}
            fill="#888"
            transform={`rotate(${t * 360} 1100 680)`}
            textAnchor="middle"
          >
            θ
          </text>
        )}

        {/* Benda putar transparan (Shot D) */}
        {frame >= 2797 && frame <= 3372 && (
          <g opacity={0.5}>
            {/* Setengah benda putar sisi kanan */}
            <path
              d="M960 700 Q960 300 1520 700 Q1520 500 1160 700 Z"
              fill="#e94560"
              opacity={0.3}
            />
            <text x={1200} y={720} fontSize={24} fill="#fff" textAnchor="middle">
              Benda Putar
            </text>
          </g>
        )}

        {/* Label shot descriptions */}
        <text x={50} y={980} fontSize={20} fill="#888">
          Shot A: Sumbu & kurva digambar
        </text>
        <text x={50} y={1010} fontSize={20} fill="#888">
          Shot B: Arsiran daerah
        </text>
        <text x={50} y={1030} fontSize={20} fill="#888">
          Shot C: Panah melingkar & theta 0°→360°
        </text>
        <text x={50} y={1050} fontSize={20} fill="#888">
          Shot D: Benda utuh transparan
        </text>
      </g>
    </svg>
  );
};
