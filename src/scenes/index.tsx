import * as React from 'react';
import { S01_HookJudul } from './S01_HookJudul';
import { S02_DariDaerahBenda } from './S02_DariDaerahBenda';
import { S03_MengapaIntegral } from './S03_MengapaIntegral';
import { S04_PetaTigaMetode } from './S04_PetaTigaMetode';
import { ScenePlaceholder } from './ScenePlaceholder';

// Scene yang animasinya sudah dibuat. Scene lain memakai ScenePlaceholder
// (voice, subtitle, dan SFX transisi tetap berjalan).
const REGISTRY: Record<string, React.FC> = {
  S01: S01_HookJudul,
  S02: S02_DariDaerahBenda,
  S03: S03_MengapaIntegral,
  S04: S04_PetaTigaMetode,
};

export const renderScene = (id: string): React.ReactElement => {
  const Scene = REGISTRY[id];
  return Scene ? <Scene /> : <ScenePlaceholder id={id} />;
};
