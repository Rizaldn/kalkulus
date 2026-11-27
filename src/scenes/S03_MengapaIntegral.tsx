import * as React from 'react';
import { random, useCurrentFrame } from 'remotion';

const WARNA = {
  latar: '#1a1a2e',
  kurva: '#4CC9F0',
  irisan: '#FFA53D',
  judul: '#FFD166',
  nBaris: '#3DDC97',
  dx: '#FF6B9D',
};

export const S03_MengapaIntegral = () => {
  const frame = useCurrentFrame();
  // Scene S03 mulai frame 3373, berakhir frame 5965
  const sceneFrame = frame - 3373;
  const sceneDuration = 5965 - 3373; // 2593 frame

  const progress = sceneDuration > 0 ? sceneFrame / sceneDuration : 0;

  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      <rect width="1920" height="1080" fill={WARNA.latar} />

      <g>
        {/* Judul scene */}
        <text
          x={960}
          y={100}
          fontSize={48}
          fontFamily="Georgia, serif"
          fill={WARNA.judul}
          textAnchor="middle"
        >
          Mengapa Integral Bisa Menghitung Volume?
        </text>

        {/* Benda putar dari S02, dengan bidang iris */}
        <g opacity={0.5}>
          <line
            x1={960}
            y1={100}
            x2={960}
            y2={500}
            stroke={WARNA.judul}
            strokeWidth={2}
            strokeDasharray="5, 5"
          />
          <line
            x1={400}
            y1={500}
            x2={1480}
            y2={500}
            stroke={WARNA.judul}
            strokeWidth={2}
            strokeDasharray="5, 5"
          />
        </g>

        {/* Irisan pertama (Shot A) - benda potong dari kiri */}
        {frame >= 3373 && frame <= 3725 && (
          <g>
            {/* Benda putar sampingan */}
            <g>
              <circle cx={960} cy={500} r={300} fill="#e94560" opacity={0.2} />
              <circle cx={960} cy={500} r={200} fill="#21c35c" opacity={0.2} />
            </g>

            {/* Satu irisan yang ditarik keluar */}
            <rect
              x={900}
              y={500 - 20}
              width={20}
              height={40}
              fill={WARNA.irisan}
            />
            <line
              x1={960}
              y1={500}
              x2={900}
              y2={500 - 20}
              stroke={WARNA.dx}
              strokeWidth={2}
            />
            <text x={880} y={480} fontSize={20} fill="#000" textAnchor="end">
              Δx
            </text>
            <text x={960} y={520} fontSize={20} fill="#000" textAnchor="middle">
              V = πr²Δx
            </text>
          </g>
        )}

        {/* Banyak irisan (Shot B-D) */}
        {frame >= 3726 && frame <= 5457 && (
          <g>
            {/* Label Σ */}
            <text x={100} y={200} fontSize={36} fill={WARNA.nBaris} textAnchor="middle">
              Σ ΔV ≈ ...
            </text>

            {/* Irisan yang menyala berurutan */}
            {Array.from({ length: 48 }, (_, i) => {
              const nProgress = progress * 48;
              const nValue = Math.min(Math.floor(nProgress), 48);
              const isActive = i < nValue;

              // random() dari Remotion bersifat deterministik (seed tetap),
              // jadi posisi irisan tidak berubah-ubah di setiap frame.
              const offsetX = (random(`irisan-x-${i}`) - 0.5) * 200;
              const offsetY = (random(`irisan-y-${i}`) - 0.5) * 200;

              return (
                <g
                  key={i}
                  transform={`translate(${960 + offsetX}, ${500 + offsetY})`}
                  opacity={isActive ? 1 : 0.3}
                >
                  <rect width={20} height={40} fill={WARNA.irisan} />
                  <line
                    x1={1020}
                    y1={500}
                    x2={1020}
                    y2={500 - 20}
                    stroke={WARNA.dx}
                    strokeWidth={1}
                    opacity={0.5}
                  />
                </g>
              );
            })}

            {/* Panel rumus */}
            <text x={1800} y={200} fontSize={36} fill={WARNA.nBaris} textAnchor="middle">
              V ≈ Σ ΔVᵢ
            </text>
          </g>
        )}

        {/* Rumus limit (Shot E) */}
        {frame >= 5458 && frame <= 5965 && (
          <g>
            {/* Σ berubah menjadi ∫ */}
            <text x={600} y={300} fontSize={48} fill={WARNA.nBaris}>
              ∫
            </text>

            {/* Rumus lengkap */}
            <text x={960} y={400} fontSize={36} fill="#fff" textAnchor="middle">
              V = ∫ₐᵇ dV
            </text>

            {/* Panel per simbol */}
            <g>
              <text x={800} y={480} fontSize={24} fill="#888">
                ∫ → jumlah
              </text>
              <text x={1000} y={480} fontSize={24} fill="#888">
                Δx → dx
              </text>
              <text x={1200} y={480} fontSize={24} fill="#888">
                a, b → batas
              </text>
            </g>

            {/* Tanda-tanda spesifik yang disorot */}
            {progress > 0.8 && (
              <g>
                <text x={960} y={550} fontSize={24} fill="#ffd166" textAnchor="middle">
                  ∫
                </text>
                <text x={960} y={600} fontSize={24} fill="#ffd166" textAnchor="middle">
                  dV
                </text>
                <text x={960} y={650} fontSize={24} fill="#ffd166" textAnchor="middle">
                  a
                </text>
                <text x={960} y={700} fontSize={24} fill="#ffd166" textAnchor="middle">
                  b
                </text>
              </g>
            )}
          </g>
        )}

        {/* Label shot descriptions */}
        <text x={50} y={980} fontSize={20} fill="#888">
          Shot A: Satu irisan ditarik keluar
        </text>
        <text x={50} y={1010} fontSize={20} fill="#888">
          Shot B: Semua irisan + penghitung Σ
        </text>
        <text x={50} y={1030} fontSize={20} fill="#888">
          Shot C: n = 6, 12, 24, 48
        </text>
        <text x={50} y={1050} fontSize={20} fill="#888">
          Shot D: Σ menjelma ∫, Δx → dx
        </text>
      </g>
    </svg>
  );
};
