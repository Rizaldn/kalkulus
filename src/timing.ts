import { CUES, FPS, SCENES, TOTAL_FRAMES } from './data/timing.generated';
import type { Cue, SceneTiming } from './data/timing.generated';

export { CUES, FPS, SCENES, TOTAL_FRAMES };
export type { Cue, SceneTiming };

export const getScene = (id: string): SceneTiming => {
  const scene = SCENES.find((s) => s.id === id);
  if (!scene) throw new Error(`Scene ${id} tidak ada di timing.generated.ts`);
  return scene;
};

const cuesByScene = new Map<string, Cue[]>();
export const sceneCues = (id: string): Cue[] => {
  let list = cuesByScene.get(id);
  if (!list) {
    list = CUES.filter((c) => c.scene === id);
    cuesByScene.set(id, list);
  }
  return list;
};

/**
 * Frame LOKAL (dihitung dari awal scene) saat narasi mengucapkan potongan teks
 * yang cocok dengan `pattern`. `frac` memilih titik di dalam cue:
 * 0 = awal cue, 1 = akhir cue.
 *
 * Contoh: cueFrame('S01', /gelas/i)       -> saat kata "Gelas" mulai diucapkan
 *         cueFrame('S02', /sumbu x/i, 1)  -> saat cue itu selesai
 *
 * Jangan pakai flag /g pada pattern.
 */
export const cueFrame = (sceneId: string, pattern: RegExp, frac = 0): number => {
  const scene = getScene(sceneId);
  const cue = sceneCues(sceneId).find((c) => pattern.test(c.text));
  if (!cue) {
    throw new Error(
      `Tidak ada cue di ${sceneId} yang cocok dengan ${pattern}. ` +
        `Cek narasi_final.srt atau perbarui pola di scene ${sceneId}.`,
    );
  }
  const sec = cue.start + (cue.end - cue.start) * frac;
  return Math.round(sec * FPS) - scene.startFrame;
};

/** Frame lokal saat cue yang cocok SELESAI diucapkan. */
export const cueEndFrame = (sceneId: string, pattern: RegExp): number =>
  cueFrame(sceneId, pattern, 1);
