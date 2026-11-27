import * as React from 'react';
import { fadeIn, ramp, easeOut } from '../anim';

type Props = {
  frame: number;
  /** frame lokal saat baris mulai muncul */
  at: number;
  x: number;
  y: number;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  italic?: boolean;
  weight?: number | string;
  /** frame lokal saat baris mulai memudar (opsional) */
  out?: number;
  maxOpacity?: number;
  children: React.ReactNode;
};

/** Baris teks panel rumus: muncul dengan geser naik 14 px + fade. */
export const PanelLine: React.FC<Props> = ({
  frame,
  at,
  x,
  y,
  size = 44,
  fill = '#ffffff',
  anchor = 'start',
  italic = false,
  weight = 400,
  out,
  maxOpacity = 1,
  children,
}) => {
  const inP = fadeIn(frame, at, 14);
  const outP = out === undefined ? 1 : 1 - ramp(frame, out, out + 12);
  const dy = (1 - ramp(frame, at, at + 14, 0, 1, easeOut)) * 14;
  if (inP <= 0 || outP <= 0) return null;
  return (
    <text
      x={x}
      y={y + dy}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      fontFamily="Georgia, 'Times New Roman', serif"
      fontStyle={italic ? 'italic' : 'normal'}
      fontWeight={weight}
      opacity={inP * outP * maxOpacity}
    >
      {children}
    </text>
  );
};
