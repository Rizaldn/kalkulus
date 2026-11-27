import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { Canvas } from '@remotion/canvas';
import { S01_HookJudul } from './scenes/S01_HookJudul';
import { S02_DariDaerahBenda } from './scenes/S02_DariDaerahBenda';
import { S03_MengapaIntegral } from './scenes/S03_MengapaIntegral';
import { S04_PetaTigaMetode } from './scenes/S04_PetaTigaMetode';

/**
 * IntroComposition menyusun scene S01 hingga S04.
 * Setiap scene memiliki frame yang sudah ditentukan dari storyboard.
 */
export const IntroComposition = () => {
  const frame = useCurrentFrame();

  // Frame boundaries berdasarkan storyboard
  // S01: frame 0 - 939 (940 frame)
  // S02: frame 940 - 3372 (2433 frame)
  // S03: frame 3373 - 5965 (2593 frame)
  // S04: frame 5966 - 6821 (856 frame)

  if (frame >= 0 && frame <= 939) {
    return <S01_HookJudul />;
  } else if (frame >= 940 && frame <= 3372) {
    return <S02_DariDaerahBenda />;
  } else if (frame >= 3373 && frame <= 5965) {
    return <S03_MengapaIntegral />;
  } else if (frame >= 5966 && frame <= 6821) {
    return <S04_PetaTigaMetode />;
  }

  // Fallback
  return null;
};