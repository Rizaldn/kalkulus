import { Canvas } from '@remotion/canvas';
import { IntroComposition } from './IntroComposition';

export const Root = () => {
  // For now, render the Intro composition (scenes S01-S04)
  // Additional scenes will be composed as we progress through phases
  return (
    <Canvas
      title="Aplikasi Integral: Volume Benda Putar"
      subtitle="Kalkulus - Metode Cakram, Cincin, dan Kulit Tabung"
      productId="volume-benda-putar"
      showNavBar
      allowStop
      overwrite
    >
      <IntroComposition />
    </Canvas>
  );
};