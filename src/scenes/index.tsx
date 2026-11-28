import * as React from 'react';
import { S01_HookJudul } from './S01_HookJudul';
import { S02_DariDaerahBenda } from './S02_DariDaerahBenda';
import { S03_MengapaIntegral } from './S03_MengapaIntegral';
import { S04_PetaTigaMetode } from './S04_PetaTigaMetode';
import { S05_DaerahDiputar } from './S05_DaerahDiputar';
import { S06_IrisanJadiCakram } from './S06_IrisanJadiCakram';
import { S07_BanyakCakram } from './S07_BanyakCakram';
import { S08_JariJariLuasPenampang } from './S08_JariJariLuasPenampang';
import { S09_RumusIntegralCakram } from './S09_RumusIntegralCakram';
import { S10_ContohCakram } from './S10_ContohCakram';
import { S11_DaerahDuaKurva } from './S11_DaerahDuaKurva';
import { S12_JariJariLuarDalam } from './S12_JariJariLuarDalam';
import { S13_RotasiCincinRongga } from './S13_RotasiCincinRongga';
import { S14_LuasPenampangCincin } from './S14_LuasPenampangCincin';
import { S15_RumusIntegralCincin } from './S15_RumusIntegralCincin';
import { S16_ContohCincin } from './S16_ContohCincin';
import { S17_DaerahBatasIntegral } from './S17_DaerahBatasIntegral';
import { S18_CincinMenyulitkan } from './S18_CincinMenyulitkan';
import { S19_JariJariTinggiTebal } from './S19_JariJariTinggiTebal';
import { S20_RotasiKulitTabung } from './S20_RotasiKulitTabung';
import { S21_MembelahMembentang } from './S21_MembelahMembentang';
import { S22_KelilingTinggiTebal } from './S22_KelilingTinggiTebal';
import { S23_RumusIntegralKulit } from './S23_RumusIntegralKulit';
import { S24_ContohKulitTabung } from './S24_ContohKulitTabung';
import { S25_TigaMetodeBerdampingan } from './S25_TigaMetodeBerdampingan';
import { S26_KapanPakaiMetode } from './S26_KapanPakaiMetode';
import { S27_Rangkuman } from './S27_Rangkuman';
import { S28_UjiPemahaman } from './S28_UjiPemahaman';
import { ScenePlaceholder } from './ScenePlaceholder';

// Semua scene terdaftar di sini. Pemilik scene cukup mengganti isi file scene-nya;
// file ini tidak perlu diubah (agar tidak terjadi konflik antar pekerja).
const REGISTRY: Record<string, React.FC> = {
  S01: S01_HookJudul,
  S02: S02_DariDaerahBenda,
  S03: S03_MengapaIntegral,
  S04: S04_PetaTigaMetode,
  S05: S05_DaerahDiputar,
  S06: S06_IrisanJadiCakram,
  S07: S07_BanyakCakram,
  S08: S08_JariJariLuasPenampang,
  S09: S09_RumusIntegralCakram,
  S10: S10_ContohCakram,
  S11: S11_DaerahDuaKurva,
  S12: S12_JariJariLuarDalam,
  S13: S13_RotasiCincinRongga,
  S14: S14_LuasPenampangCincin,
  S15: S15_RumusIntegralCincin,
  S16: S16_ContohCincin,
  S17: S17_DaerahBatasIntegral,
  S18: S18_CincinMenyulitkan,
  S19: S19_JariJariTinggiTebal,
  S20: S20_RotasiKulitTabung,
  S21: S21_MembelahMembentang,
  S22: S22_KelilingTinggiTebal,
  S23: S23_RumusIntegralKulit,
  S24: S24_ContohKulitTabung,
  S25: S25_TigaMetodeBerdampingan,
  S26: S26_KapanPakaiMetode,
  S27: S27_Rangkuman,
  S28: S28_UjiPemahaman,
};

export const renderScene = (id: string): React.ReactElement => {
  const Scene = REGISTRY[id];
  return Scene ? <Scene /> : <ScenePlaceholder id={id} />;
};
