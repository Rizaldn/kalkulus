import * as React from 'react';
import { Audio, Sequence, interpolate, staticFile } from 'remotion';
import { FPS } from '../timing';

const FILES = {
  sweep: 'sfx/sweep.wav', // transisi scene, gerak menyapu
  pop: 'sfx/pop.mp3', // objek / label muncul
  click: 'sfx/click.wav', // langkah rumus, angka berganti
  chime: 'sfx/chime.mp3', // hasil / kesimpulan
  activation: 'sfx/activation.wav', // irisan menyala berurutan
} as const;

export type SfxName = keyof typeof FILES;

// Voice berada di sekitar -15,5 dBFS (RMS) dengan puncak ~ -1 dBFS.
// Volume di bawah menaruh puncak tiap SFX sekitar 11-12 dB di bawah suara
// supaya tidak menutupi narasi.
const VOLUME: Record<SfxName, number> = {
  sweep: 0.25,
  pop: 0.28,
  click: 0.4,
  chime: 0.25,
  activation: 0.4,
};

// chime.mp3 berdurasi ~8 dtk; dipotong dengan fade-out agar tidak menimpa shot berikutnya.
const MAX_SECONDS: Partial<Record<SfxName, number>> = { chime: 3 };
const FADE_FRAMES = 15;

type SfxProps = {
  name: SfxName;
  /** frame LOKAL di dalam scene tempat SFX dimulai */
  at: number;
  volume?: number;
};

export const Sfx: React.FC<SfxProps> = ({ name, at, volume }) => {
  const base = volume ?? VOLUME[name];
  const maxSec = MAX_SECONDS[name];
  const maxFrames = maxSec ? Math.round(maxSec * FPS) : undefined;

  return (
    <Sequence
      from={Math.max(0, Math.round(at))}
      durationInFrames={maxFrames}
      layout="none"
      name={`sfx-${name}`}
    >
      <Audio
        src={staticFile(FILES[name])}
        volume={
          maxFrames
            ? (f: number) =>
                base *
                interpolate(f, [maxFrames - FADE_FRAMES, maxFrames], [1, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
            : base
        }
      />
    </Sequence>
  );
};
