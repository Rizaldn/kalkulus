import * as React from 'react';
import { WARNA } from '../anim';
import { AX_Y, SY, X_A, X_B, bodyPath, f, toPx } from '../geometry';

type Props = {
  /** isi benda (0-1) */
  fill?: number;
  /** garis tepi siluet (0-1) */
  outline?: number;
  /** cincin penampang yang memberi kesan 3D (0-1) */
  rings?: number;
  /** tutup kiri dan kanan benda (0-1) */
  caps?: number;
};

const RING_X = [0.9, 1.5, 2.1, 2.7, 3.3];

/** Benda putar dari kurva f(x) diputar terhadap sumbu x, tampak dari samping. */
export const Body: React.FC<Props> = ({ fill = 0, outline = 0, rings = 0, caps = 0 }) => (
  <g>
    <path d={bodyPath()} fill={WARNA.kurvaUtama} opacity={0.42 * fill} />
    <path
      d={bodyPath()}
      fill="none"
      stroke={WARNA.kurvaUtama}
      strokeWidth={3}
      opacity={outline}
    />
    {RING_X.map((x) => (
      <ellipse
        key={x}
        cx={toPx(x)}
        cy={AX_Y}
        rx={14}
        ry={f(x) * SY}
        fill="none"
        stroke="#ffffff"
        strokeWidth={1.5}
        opacity={0.28 * rings}
      />
    ))}
    {[X_A, X_B].map((x, i) => (
      <ellipse
        key={`cap-${x}`}
        cx={toPx(x)}
        cy={AX_Y}
        rx={20}
        ry={f(x) * SY}
        fill={i === 1 ? WARNA.kurvaUtama : 'none'}
        fillOpacity={0.35}
        stroke={WARNA.kurvaUtama}
        strokeWidth={2.5}
        opacity={caps}
      />
    ))}
  </g>
);
