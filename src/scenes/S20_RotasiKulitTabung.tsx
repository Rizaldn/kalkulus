import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';
import { Cam, mix, project } from './S07/proj';
import { Shell, ShellStack } from './S20/ShellStack';

/**
 * S20 · Rotasi menjadi kulit tabung
 * Benda kulit tabung: (ρ cos θ, y, ρ sin θ), 0 ≤ ρ ≤ 2, 0 ≤ y ≤ 2ρ² − ρ³ (spesifikasi geometri).
 * Satu kulit: r = 1,2; h = 1,152; tebal diperbesar (±T).
 */
const ID = 'S20';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const TAU = Math.PI * 2;
const f = (x: number): number => 2 * x * x - x * x * x;
const XS = 1.2; // irisan contoh
const T = 0.07; // setengah tebal yang diperbesar
const colorAt = (r: number): string => mix(WARNA.kurvaUtama, WARNA.kurvaKedua, Math.min(1, r / 2));

const tile = (n: number, th0: number, th1: number): Shell[] => {
  const out: Shell[] = [];
  for (let i = 0; i < n; i++) {
    const w = 2 / n;
    const r = w * (i + 0.5);
    out.push({ r, t: w / 2, h: f(r), color: colorAt(r), th0, th1 });
  }
  return out;
};

export const S20_RotasiKulitTabung: React.FC = () => {
  const frame = useCurrentFrame();

  const tTurn = c(/putar irisan ini mengelilingi sumbu y/);
  const tDist = c(/Jaraknya ke sumbu tidak berubah/);
  const tTall = c(/Tingginya juga tidak berubah/);
  const tResult = c(/Hasilnya,/);
  const tThin = c(/tabung berdinding sangat tipis/);
  const tEmpty = c(/Kosong di tengah/);
  const tOpen = c(/terbuka di atas dan di bawah/);
  const tShell = c(/Inilah kulit tabung/);
  const tTop = c(/Lihat dari atas/);
  const tR = c(/Jarak dari sumbu ke dinding adalah/);
  const tDx = c(/Dan tebal dindingnya dx/);
  const tSide = c(/Dari samping,/);
  const tHh = c(/tinggi dindingnya h/);
  const tOther = c(/Irisan di posisi lain/);
  const tNear = c(/Yang dekat sumbu/);
  const tFar = c(/yang jauh lebih lebar/);
  const tCurve = c(/dengan tinggi mengikuti kurva/);
  const tLayers = c(/Semua kulit tersusun berlapis/);
  const tOnion = c(/seperti lapisan bawang bombai/);
  const tFiner = c(/Makin tipis kulitnya/);
  const tLike = c(/makin mirip susunan itu/);
  const tDome = c(/Sebuah kubah dengan cekungan/);

  // ---------- kamera ----------
  const top = ramp(frame, tTop, tTop + 40, 0, 1, easeInOut) - ramp(frame, tSide, tSide + 40, 0, 1, easeInOut);
  const orbit = ramp(frame, tResult, tOther, 0, 1.6);
  const cam: Cam = {
    yaw: -0.5 + orbit + 0.04 * Math.sin(frame / 80),
    pitch: 0.5 + (1.38 - 0.5) * top - 0.3 * ramp(frame, tSide + 40, tSide + 80) * (1 - ramp(frame, tOther, tOther + 40)),
    s: 225 - 45 * top,
    cx: 610,
    cy: 590,
    oy: 0.45,
  };

  // ---------- irisan yang menyapu ----------
  const theta = ramp(frame, tTurn, tResult, 0, TAU);
  const sliceShell: Shell = {
    r: XS,
    t: T,
    h: f(XS),
    color: WARNA.jariJari,
    th0: 0,
    th1: Math.max(0.0001, frame >= tResult ? TAU : theta),
  };

  // ---------- kulit lain dan susunan berlapis ----------
  const extras: Shell[] = [];
  if (frame >= tOther && frame < tLayers) {
    extras.push({ r: 0.5, t: T, h: f(0.5), color: colorAt(0.5), opacity: fadeIn(frame, tNear, 14) });
    if (frame >= tFar) extras.push({ r: 1.7, t: T, h: f(1.7), color: colorAt(1.7), opacity: fadeIn(frame, tFar, 14) });
  }
  const nLayers = frame < tFiner ? 6 : frame < tLike ? 14 : 28;
  const cut = ramp(frame, tOnion, tOnion + 40, 0, Math.PI / 2, easeInOut);
  const layersOn = frame >= tLayers;
  const layerOp = fadeIn(frame, tLayers, 16);

  const shells: Shell[] = layersOn ? tile(nLayers, cut, TAU).map((s) => ({ ...s, opacity: layerOp })) : [sliceShell, ...extras];
  const sliceFade = layersOn ? 0 : 1;

  // ---------- profil kurva di bidang θ = 0 ----------
  let prof = '';
  for (let i = 0; i <= 60; i++) {
    const x = (i / 60) * 2;
    const q = project(cam, x, f(x), 0);
    prof += `${i === 0 ? 'M' : 'L'}${q.x.toFixed(1)},${q.y.toFixed(1)}`;
  }
  const profOp = fadeIn(frame, 6, 24) * (1 - ramp(frame, tLayers, tLayers + 14)) * (1 - 0.7 * ramp(frame, tTop, tTop + 20));

  // ---------- sumbu y ----------
  const a0 = project(cam, 0, -0.1, 0);
  const a1 = project(cam, 0, 1.55, 0);

  // ---------- penunjuk r, dx, h menempel pada kulit ----------
  const hh = f(XS);
  const pc = project(cam, 0, hh, 0);
  const pr = project(cam, XS, hh, 0);
  const pri = project(cam, XS - T, hh, 0);
  const pro = project(cam, XS + T, hh, 0);
  const pb = project(cam, XS, 0, 0);
  const rOp = fadeIn(frame, tR, 12) * (1 - ramp(frame, tOther, tOther + 14));
  const dxOp = fadeIn(frame, tDx, 12) * (1 - ramp(frame, tOther, tOther + 14));
  const hOp = fadeIn(frame, tHh, 12) * (1 - ramp(frame, tOther, tOther + 14));

  const label = (x: number, y: number, size: number, fill: string, op: number, text: string, italic = false): React.ReactNode =>
    op > 0 ? (
      <text x={x} y={y} fontSize={size} fill={fill} opacity={op} fontFamily="Georgia, serif" fontStyle={italic ? 'italic' : 'normal'}>
        {text}
      </text>
    ) : null;
  const fOut = (t: number, d = 10): number => 1 - ramp(frame, t, t + d);

  return (
    <>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill={WARNA.latar} />
        <SceneTitle id={ID} frame={frame} />

        {/* sumbu putar y */}
        <line x1={a0.x} y1={a0.y} x2={a1.x} y2={a1.y} stroke={WARNA.sumbuPutar} strokeWidth={4} strokeDasharray="10 8" opacity={fadeIn(frame, 4, 20)} />
        <text x={a1.x + 14} y={a1.y + 6} fontSize={36} fill={WARNA.sumbuPutar} fontFamily="Georgia, serif" fontStyle="italic" opacity={fadeIn(frame, 4, 20) * (1 - top)}>
          sumbu y
        </text>

        {/* kurva profil */}
        <path d={prof} fill="none" stroke={WARNA.kurvaUtama} strokeWidth={4} opacity={profOp} />

        <ShellStack cam={cam} shells={shells} seg={layersOn ? 40 : 56} edge={layersOn && nLayers <= 14} />

        {/* penunjuk r, dx, h */}
        <g opacity={sliceFade}>
          <g opacity={rOp}>
            <line x1={pc.x} y1={pc.y} x2={pr.x} y2={pr.y} stroke={WARNA.jariJari} strokeWidth={6} />
            <circle cx={pr.x} cy={pr.y} r={8} fill={WARNA.jariJari} />
          </g>
          <g opacity={dxOp}>
            <line x1={pri.x} y1={pri.y} x2={pro.x} y2={pro.y} stroke={WARNA.ketebalan} strokeWidth={8} />
          </g>
          <g opacity={hOp}>
            <line x1={pb.x} y1={pb.y} x2={pr.x} y2={pr.y} stroke={WARNA.jariJariDalam} strokeWidth={6} />
            <circle cx={pb.x} cy={pb.y} r={8} fill={WARNA.jariJariDalam} />
          </g>
        </g>
        {label((pc.x + pr.x) / 2 - 20, (pc.y + pr.y) / 2 - 22, 40, WARNA.jariJari, rOp * sliceFade, 'r', true)}
        {label(pro.x + 14, pro.y - 22, 36, WARNA.ketebalan, dxOp * sliceFade, 'dx (diperbesar)', true)}
        {label(pb.x + 30, (pb.y + pr.y) / 2, 40, WARNA.jariJariDalam, hOp * sliceFade, 'h', true)}

        {/* keterangan kiri atas */}
        {label(90, 170, 42, WARNA.teks, fadeIn(frame, tDist, 12) * fOut(tResult), 'jarak ke sumbu: tetap', false)}
        {label(90, 232, 42, WARNA.teks, fadeIn(frame, tTall, 12) * fOut(tResult), 'tinggi: tetap', false)}
        {label(90, 170, 44, WARNA.teks, fadeIn(frame, tThin, 12) * fOut(tTop), 'dinding sangat tipis', false)}
        {label(90, 232, 40, WARNA.teksRedup, fadeIn(frame, tEmpty, 12) * fOut(tTop), 'kosong di tengah', false)}
        {label(90, 288, 40, WARNA.teksRedup, fadeIn(frame, tOpen, 12) * fOut(tTop), 'terbuka di atas dan di bawah', false)}
        {label(90, 360, 54, WARNA.jariJari, fadeIn(frame, tShell, 14) * fOut(tTop), 'kulit tabung', false)}
        {label(90, 170, 42, WARNA.teks, fadeIn(frame, tNear, 12) * fOut(tLayers) * (frame >= tOther ? 1 : 0), 'dekat sumbu: ramping', false)}
        {label(90, 232, 42, WARNA.teks, fadeIn(frame, tFar, 12) * fOut(tLayers), 'jauh dari sumbu: lebih lebar', false)}
        {label(90, 294, 40, WARNA.kurvaUtama, fadeIn(frame, tCurve, 12) * fOut(tLayers), 'tinggi mengikuti kurva', false)}
        {label(90, 170, 44, WARNA.teks, fadeIn(frame, tOnion, 12), `${nLayers} kulit berlapis`, false)}
        {label(90, 232, 40, WARNA.teksRedup, fadeIn(frame, tOnion, 12), 'seperti lapisan bawang bombai', false)}
        {label(1330, 700, 44, WARNA.kurvaUtama, fadeIn(frame, tDome, 16), 'kubah dengan', false)}
        {label(1330, 760, 44, WARNA.kurvaUtama, fadeIn(frame, tDome, 16), 'cekungan di tengah', false)}

        {/* panel rumus */}
        <PanelLine frame={frame} at={tR} x={1330} y={300} size={56} fill={WARNA.jariJari} italic>
          r = x
        </PanelLine>
        <PanelLine frame={frame} at={tHh} x={1330} y={390} size={50} fill={WARNA.jariJariDalam} italic>
          h = 2x² − x³
        </PanelLine>
        <PanelLine frame={frame} at={tDx} x={1330} y={480} size={50} fill={WARNA.ketebalan} italic>
          tebal = dx
        </PanelLine>
        <PanelLine frame={frame} at={tDx} x={1330} y={540} size={34} fill={WARNA.teksRedup}>
          (tebal diperbesar agar terlihat)
        </PanelLine>
      </svg>
      <Sfx name="pop" at={tTurn} />
      <Sfx name="activation" at={tTurn + 20} />
      <Sfx name="chime" at={tShell} />
      <Sfx name="sweep" at={tTop} />
      <Sfx name="pop" at={tOther} />
      <Sfx name="activation" at={tLayers} />
      <Sfx name="click" at={tFiner} />
      <Sfx name="chime" at={tDome} />
    </>
  );
};
