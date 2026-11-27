import * as React from 'react';
import { useCurrentFrame, useValue } from 'remotion';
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
};

export const S01_HookJudul = () => {
  const frame = useCurrentFrame();
  const progress = useValue(0);

  // Animasasi progress dari 0 ke 1 selama 939 frame
  progress.current = frame / 939;

  // Rotasi untuk 4 benda
  const rotation = useValue(0);
  rotation.current = (frame % 360) * Math.PI / 180;

  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      {/* Background */}
      <rect width="1920" height="1080" fill="#1a1a2e" />

      {/* 4 benda putar di setiap sudut */}
      <Group>
        <Circle
          cx={400}
          cy={400}
          r={80}
          fill="#e94560"
          transform={rotation.current}
        />
        <Circle
          cx={1520}
          cy={400}
          r={80}
          fill="#4f5bd5"
          transform={rotation.current}
        />
        <Circle
          cx={400}
          cy={900}
          r={80}
          fill="#21c35c"
          transform={rotation.current}
        />
        <Circle
          cx={1520}
          cy={900}
          r={80}
          fill="#ffb400"
          transform={rotation.current}
        />
      </Group>

      {/* Sumbu putar di tengah */}
      <Line
        x1={960}
        y1={0}
        x2={960}
        y2={1080}
        stroke={WARNA.sumbuPutar}
        strokeWidth={2}
        strokeDasharray="10, 10"
      />
      <Line
        x1={0}
        y1={540}
        x2={1920}
        y2={540}
        stroke={WARNA.sumbuPutar}
        strokeWidth={2}
        strokeDasharray="10, 10"
      />

      {/* Judul */}
      <Text
        x={400}
        y={200}
        fontSize={80}
        fontFamily="Georgia, serif"
        fill="#fff"
        opacity={progress.current > 0.3 ? 1 : 0}
        animate={false}
      >
        Aplikasi Integral
      </Text>

      <Text
        x={400}
        y={280}
        fontSize={60}
        fontFamily="Georgia, serif"
        fill="#fff"
        opacity={progress.current > 0.4 ? 1 : 0}
        animate={false}
      >
       untuk Volume Benda Putar
      </Text>

      {/* V = ? */}
      <Text
        x={960}
        y={540}
        fontSize={100}
        fontFamily="Georgia, serif"
        fill="#fff"
        textAnchor="middle"
        opacity={progress.current > 0.5 ? 1 : 0}
        animate={false}
      >
       V = ?
      </Text>

      {/* Label benda */}
      <Text
        cx={400}
        cy={400}
        fontSize={30}
        fontFamily="Georgia, serif"
        fill="#fff"
        textAnchor="middle"
      >
       Gelas
      </Text>
      <Text
        cx={1520}
        cy={400}
        fontSize={30}
        fontFamily="Georgia, serif"
        fill="#fff"
        textAnchor="middle"
      >
       Vas
      </Text>
      <Text
        cx={400}
        cy={900}
        fontSize={30}
        fontFamily="Georgia, serif"
        fill="#fff"
        textAnchor="middle"
      >
       Mangkuk
      </Text>
      <Text
        cx={1520}
        cy={900}
        fontSize={30}
        fontFamily="Georgia, serif"
        fill="#fff"
        textAnchor="middle"
      >
       Kubah
      </Text>
    </svg>
  );
};