import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { fadeIn, WARNA } from '../anim';
import { getScene } from '../timing';

// Penanda sementara untuk scene yang animasinya belum dibuat.
// Voice, subtitle, dan SFX transisi tetap berjalan dari Timeline.
const SHOW_NOTE = true;

export const ScenePlaceholder: React.FC<{ id: string }> = ({ id }) => {
  const frame = useCurrentFrame();
  const scene = getScene(id);

  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      <rect width="1920" height="1080" fill={WARNA.latar} />

      <text x={40} y={72} fontSize={34} fontFamily="Georgia, serif" fill={WARNA.sumbuPutar} opacity={fadeIn(frame, 6, 18)}>
        {scene.title}
      </text>

      <g opacity={fadeIn(frame, 10, 24)}>
        <text x={960} y={470} fontSize={120} fontFamily="Georgia, serif" fill={WARNA.kurvaUtama} textAnchor="middle">
          {scene.id}
        </text>
        <text x={960} y={560} fontSize={46} fontFamily="Georgia, serif" fill={WARNA.teks} textAnchor="middle">
          {scene.title}
        </text>
        <text x={960} y={620} fontSize={28} fill={WARNA.teksRedup} textAnchor="middle">
          {scene.part}
        </text>
        {SHOW_NOTE && (
          <text x={960} y={720} fontSize={26} fill={WARNA.teksRedup} textAnchor="middle">
            (animasi scene ini belum dibuat — voice dan subtitle sudah sinkron)
          </text>
        )}
      </g>
    </svg>
  );
};
