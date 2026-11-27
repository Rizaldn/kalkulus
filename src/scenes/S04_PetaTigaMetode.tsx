import * as React from 'react';
import { useCurrentFrame } from 'remotion';

const WARNA = {
  background: '#1a1a2e',
  cardActive: '#16213e',
  cardInactive: '#0f3460',
  teks: '#4cc9f0',
  teksPutih: '#fff',
  oranye: '#ffa53d',
};

export const S04_PetaTigaMetode = () => {
  const frame = useCurrentFrame();
  // Scene S04 mulai frame 5966, berakhir frame 6821
  const sceneFrame = frame - 5966;
  const sceneDuration = 6821 - 5966; // 856 frame

  const progress = sceneDuration > 0 ? sceneFrame / sceneDuration : 0;

  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      <rect width="1920" height="1080" fill={WARNA.background} />

      <g>
        {/* Judul */}
        <text
          x={960}
          y={80}
          fontSize={40}
          fontFamily="Georgia, serif"
          fill={WARNA.teksPutih}
          textAnchor="middle"
        >
          Tiga Metode Menghitung Volume
        </text>

        {/* Tiga kartu berdampingan */}
        {['Cakram', 'Cincin', 'Kulit Tabung'].map((method, index) => {
          const cardWidth = 600;
          const cardHeight = 400;
          const startX = 960 - cardWidth * 1.5 + index * cardWidth + 100;
          const isActive = progress > index * (1 / 3);

          // Animasi muncul per kartu
          const scale = isActive ? 1 : 0.8;
          const opacity = isActive ? 1 : 0.3;

          return (
            <g
              key={method}
              transform={`translate(${startX}, 200) scale(${scale})`}
              opacity={opacity}
            >
              {/* Kartu latar */}
              <rect
                width={cardWidth}
                height={cardHeight}
                fill={index === 0 ? WARNA.cardActive : WARNA.cardInactive}
                rx={20}
                ry={20}
              />

              {/* Nama metode */}
              <text
                x={cardWidth / 2}
                y={100}
                fontSize={36}
                fontFamily="Georgia, serif"
                fill={WARNA.teksPutih}
                textAnchor="middle"
              >
                {method}
              </text>

              {/* Rumus pendek */}
              <text
                x={cardWidth / 2}
                y={200}
                fontSize={24}
                fill={WARNA.oranye}
                textAnchor="middle"
              >
                {['∫ π r² dx', '∫ π (R² − r²) dx', '∫ 2π r h dx'][index]}
              </text>

              {/* Deskripsi singkat */}
              <text
                x={cardWidth / 2}
                y={300}
                fontSize={20}
                fill={isActive ? WARNA.teks : '#888'}
                textAnchor="middle"
              >
                {
                  [
                    'Irisan tegak lurus sumbu',
                    'Irisan tegak lurus tapi ada celah',
                    'Irisan sejajar sumbu',
                  ][index]
                }
              </text>

              {/* Objek kecil di dalam kartu */}
              <g
                transform={`translate(${cardWidth / 2}, ${cardHeight - 150}) rotate(${frame * 0.5})`}
              >
                <circle
                  cx={0}
                  cy={0}
                  r={50}
                  fill={index === 0 ? '#e94560' : index === 1 ? '#4f5bd5' : '#ffb400'}
                />
                <line x1={0} y1={0} x2={0} y2={80} stroke={WARNA.teks} strokeWidth={2} />
              </g>
            </g>
          );
        })}

        {/* Panel komponen dari storyboard */}
        <g transform="translate(100, 700)">
          <text x={0} y={0} fontSize={24} fill={WARNA.teks} textAnchor="start">
            Rencana Komponen (dari storyboard):
          </text>
          <text x={0} y={30} fontSize={20} fill="#888" textAnchor="start">
            • Intro: Judul dan peta metode (S01, S04)
          </text>
          <text x={0} y={50} fontSize={20} fill="#888" textAnchor="start">
            • Graph2D: Sumbu, kurva, arsiran (S02, S05, S11, S17)
          </text>
          <text x={0} y={70} fontSize={20} fill="#888" textAnchor="start">
            • RevolveAnimation: Sapuan dengan sudut θ (S02, S06, S13, S20)
          </text>
          <text x={0} y={90} fontSize={20} fill="#888" textAnchor="start">
            • Solid3D: Benda utuh Three.js (S03, S07, S10, S13)
          </text>
        </g>
      </g>
    </svg>
  );
};
