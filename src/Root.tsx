import * as React from 'react';
import { Composition } from 'remotion';
import { IntroComposition } from './IntroComposition';

export const FPS = 30;
// Scene S01-S04: frame 0 - 6821 (6822 frame)
export const INTRO_DURATION = 6822;

export const Root = () => {
  // Untuk sekarang hanya Intro (scene S01-S04).
  // Composition lain ditambahkan seiring progres fase berikutnya.
  return (
    <Composition
      id="Intro"
      component={IntroComposition}
      durationInFrames={INTRO_DURATION}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
