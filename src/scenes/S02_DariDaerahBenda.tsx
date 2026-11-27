import * as React from 'react';
import { useCurrentFrame, useValue } from 'remotion';
import { Canvas } from '@remotion/canvas';
import { Group, Circle, Path, Line, Use, Text, Rect } from '@remotion/svg';
import { motion } from 'framer-motion';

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
  const t = useValue(0);

  // Normalisasi frame relatif ke scene ini (mulai dari 940)
  const sceneFrame = frame - 940;
  const sceneDuration = 3372 - 940; // 2433 frame

  if (sceneDuration > 0) {
    t.current = sceneFrame / sceneDuration;
  }

  // Progress per shot
  // Shot A: frame 940-1497 (557 frame), durasi 18.6 dtk
  // Shot B: frame 1497-1972 (475 frame), durasi 15.8 dtk
  // Shot C: frame 1972-2797 (825 frame), durasi 15.3 dtk
  // Shot D: frame 2797-3372 (575 frame), durasi 12.2 dtk
  // Shot E: frame 3343-3373 (transisi)

  // Hitung progress relatif untuk animasi kurva (0-1 di range 940-2431)
  const relativeFrame = frame - 940;
  const curveFrameStart = 940;
  const curveFrameEnd = 2431; // shot D starts

  // Gunakan ternary agar valid di JSX, lalu ekstrak nilai ke variable
  const inCurveRange = relativeFrame >= curveFrameStart && relativeFrame <= curveFrameEnd;
  const progress = inCurveRange
    ? (relativeFrame - curveFrameStart) / (curveFrameEnd - curveFrameStart)
    : 0;
  const xPos = useValue(960);
  const yPos = useValue(500);

  // Update posisi hanya jika dalam range
  if (inCurveRange && progress > 0 && progress < 1) {
    // x dari 0 ke 1
    xPos.current = 100 + progress * 1300; // dari 100 ke 1400
    // y = sqrt(x), di-scale
    const xNormalized = (xPos.current - 100) / 1300;
    yPos.current = 100 + Math.sqrt(xNormalized) * 500;
  }

  return (
    <Canvas width={1920} height={1080} style={{ backgroundColor: WARNA.latar }}>
      <Group>
        {/* Sumbu x dan y */}
        <Line
          x1={100}
          y1={700}
          x2={1700}
          y2={700}
          stroke={WARNA.sumbuPutar}
          strokeWidth={3}
        />
        <Line
          x1={400}
          y1={100}
          x2={400}
          y2={700}
          stroke={WARNA.sumbuPutar}
          strokeWidth={3}
        />

        {/* Kurva y = sqrt(x) - digambar dari kiri ke kanan */}
        <Group>
          {/* Axis labels */}
          <Text x={1720} y={720} fontSize={24} fill="#888" textAnchor="end">
            x
          </Text>
          <Text x={380} y={50} fontSize={24} fill="#888" textAnchor="middle">
            y
          </Text>

          {/* Koordinat titik bergerak */}
          {/* Path kurva tetap */}
          <Path
            d={`M400 100 Q${900} 100 ${900} 300 C${1100} 400 ${1400} 600 ${1600} 700`}
            stroke={WARNA.kurvaUtama}
            strokeWidth={4}
            fill="none"
          />
          {/* Titik bergerak pada kurva */}
          <Circle
            cx={xPos.current}
            cy={yPos.current}
            r={10}
            fill={WARNA.jariJari}
          />
          {/* Garis tinggi ke sumbu x */}
          <Line
            x1={xPos.current}
            y1={yPos.current}
            x2={xPos.current}
            y2={700}
            stroke={WARNA.jariJari}
            strokeWidth={2}
            strokeDasharray="5, 5"
          />
        </Group>

        {/* Daerah diarsir */}
        <Group fill={WARNA.kurvaUtama} opacity={0.3}>
          <Path
            d="M400 700 L400 100 L1700 700 L1700 100 Z"
          />
        </Group>

        {/* Label daerah */}
        <Text x={960} y={350} fontSize={36} fill="#fff" textAnchor="middle">
          Daerah diarsir
        </Text>

        {/* Panah melingkar dan sudut theta (Shot C onwards) */}
        {frame >= 1972 && frame <= 3372 && (
          <g>
            {/* Lingkaran lintasan di sumbu x */}
            <Circle
              cx={960}
              cy={700}
              r={150}
              fill="none"
              stroke={WARNA.sumbuPutar}
              strokeWidth={2}
              opacity={t.current > 0.5 ? 1 : 0}
            />

            {/* Panah theta */}
            <Line
              x1={960}
              y1={700}
              x2={960 + 120 * Math.cos(t.current * 2 * Math.PI)}
              y2={700 - 120 * Math.sin(t.current * 2 * Math.PI)}
              stroke={WARNA.jariJari}
              strokeWidth={4}
              strokeLinecap="round"
            />

            {/* Tanda sudut */}
            <Line
              x1={960}
              y1={700}
              x2={960 + 80 * Math.cos(t.current * 2 * Math.PI)}
              y2={700 - 80 * Math.sin(t.current * 2 * Math.PI)}
              stroke={WARNA.sumbuPutar}
              strokeWidth={2}
              strokeDasharray="5, 5"
            />
          </g>
        )}

        {/* Label theta */}
        {frame >= 1972 && frame <= 3372 && (
          <Text
            x={1100}
            y={680}
            fontSize={24}
            fill="#888"
            rotation={t.current * 180 / Math.PI}
            textAnchor="middle"
          >
            θ
          </Text>
        )}

        {/* Benda putar transparan (Shot D) */}
        {frame >= 2797 && frame <= 3372 && (
          <g opacity={0.5}>
            {/* Setengah benda putar sisi kanan */}
            <Path
              d="M960 700 Q960 300 1520 700 Q1520 500 1160 700 Z"
              fill="#e94560"
              opacity={0.3}
            />
            <Text
              x={1200}
              y={720}
              fontSize={24}
              fill="#fff"
              textAnchor="middle"
            >
              Benda Putar
            </Text>
          </g>
        )}

        {/* Label shot descriptions */}
        <Text
          x={50}
          y={980}
          fontSize={20}
          fill="#888"
        >
          Shot A: Sumbu & kurva digambar
        </Text>
        <Text
          x={50}
          y={1010}
          fontSize={20}
          fill="#888"
        >
          Shot B: Arsiran daerah
        </Text>
        <Text
          x={50}
          y={1030}
          fontSize={20}
          fill="#888"
        >
          Shot C: Panah melingkar & theta 0°→360°
        </Text>
        <Text
          x={50}
          y={1050}
          fontSize={20}
          fill="#888"
        >
          Shot D: Benda utuh transparan
        </Text>
      </Group>
    </Canvas>
  );
};