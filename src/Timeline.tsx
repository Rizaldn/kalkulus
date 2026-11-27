import * as React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { WARNA } from './anim';
import { Sfx } from './components/Sfx';
import { Subtitles } from './components/Subtitles';
import { renderScene } from './scenes';
import { SCENES } from './timing';

export type TimelineProps = { count?: number };

/**
 * Menyusun scene berurutan menurut timing.generated.ts:
 * visual scene -> voice scene -> SFX transisi, dengan subtitle di lapisan atas.
 * `count` membatasi jumlah scene (dipakai komposisi "Intro" untuk S01-S04).
 */
export const Timeline: React.FC<TimelineProps> = ({ count = SCENES.length }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: WARNA.latar }}>
      {SCENES.slice(0, count).map((scene, i) => (
        <Sequence
          key={scene.id}
          name={`${scene.id} ${scene.title}`}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
        >
          {renderScene(scene.id)}

          <Sequence
            from={scene.audioOffsetFrames}
            durationInFrames={scene.audioDurationFrames}
            layout="none"
            name={`voice ${scene.id}`}
          >
            <Audio src={staticFile(scene.audioFile)} />
          </Sequence>

          {i > 0 && <Sfx name="sweep" at={0} />}
        </Sequence>
      ))}

      <Subtitles />
    </AbsoluteFill>
  );
};
