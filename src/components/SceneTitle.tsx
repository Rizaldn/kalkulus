import * as React from 'react';
import { fadeIn, WARNA } from '../anim';
import { getScene } from '../timing';

// Area "judul bagian" menurut storyboard: x 40-700, y 30-90.
export const SceneTitle: React.FC<{ id: string; frame: number }> = ({ id, frame }) => {
  const scene = getScene(id);
  return (
    <text
      x={40}
      y={72}
      fontSize={34}
      fontFamily="Georgia, serif"
      fill={WARNA.sumbuPutar}
      opacity={fadeIn(frame, 6, 18)}
    >
      {scene.title}
    </text>
  );
};
