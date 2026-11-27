import * as React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CUES, FPS } from '../timing';
import { ramp } from '../anim';

// Area subtitle menurut storyboard: x 200-1720, y 940-1050 (dikosongkan dari objek).
const HOLD_FRAMES = 4; // tahan sebentar agar tidak berkedip di antara dua cue berdekatan

export const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();

  let active: (typeof CUES)[number] | undefined;
  for (const cue of CUES) {
    if (frame >= Math.round(cue.start * FPS) && frame < Math.round(cue.end * FPS) + HOLD_FRAMES) {
      active = cue; // cue yang lebih akhir menang bila bertumpuk
    }
  }
  if (!active) return null;

  const opacity = ramp(frame, Math.round(active.start * FPS), Math.round(active.start * FPS) + 4);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: 200,
          top: 940,
          width: 1520,
          height: 110,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            opacity,
            background: 'rgba(10, 10, 25, 0.72)',
            color: '#fff',
            padding: '8px 28px',
            borderRadius: 16,
            fontSize: 42,
            lineHeight: 1.25,
            textAlign: 'center',
            fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
            textShadow: '0 2px 6px rgba(0, 0, 0, 0.6)',
          }}
        >
          {active.text}
        </span>
      </div>
    </AbsoluteFill>
  );
};
