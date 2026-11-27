import * as React from 'react';
import { Composition } from 'remotion';
import { Timeline } from './Timeline';
import { FPS, SCENES, TOTAL_FRAMES } from './timing';

// "Intro" hanya S01-S04: praktis untuk pratinjau cepat.
const INTRO_SCENES = 4;

export const Root = () => {
  return (
    <>
      <Composition
        id="Video"
        component={Timeline}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="Intro"
        component={Timeline}
        durationInFrames={SCENES[INTRO_SCENES].startFrame}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ count: INTRO_SCENES }}
      />
    </>
  );
};
