import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeOut, fadeIn, ramp } from '../anim';
import { PanelLine } from '../components/PanelLine';
import { Sfx } from '../components/Sfx';
import { cueFrame } from '../timing';

const ID = 'S04';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const CARD_W = 540;
const CARD_H = 600;
const CARD_Y = 190;
const CARD_X = [80, 690, 1300];
const CARD_CY = CARD_Y + 300; // pusat gambar di dalam kartu

type Kind = 'cakram' | 'cincin' | 'kulit';

const METODE: { kind: Kind; nama: string; rumus: string; ket: string; warna: string }[] = [
  { kind: 'cakram', nama: '1 · Metode Cakram', rumus: 'V = ∫ π [f(x)]² dx', ket: 'irisan seperti koin pipih penuh', warna: WARNA.kurvaUtama },
  { kind: 'cincin', nama: '2 · Metode Cincin', rumus: 'V = ∫ π ( R² − r² ) dx', ket: 'irisan seperti cakram berlubang', warna: WARNA.jariJariDalam },
  { kind: 'kulit', nama: '3 · Metode Kulit Tabung', rumus: 'V = ∫ 2π r h dx', ket: 'irisan seperti pipa berdinding tipis', warna: WARNA.jariJari },
];

/** Gambar irisan: elips (tampak miring) dengan titik yang berputar sebagai penanda putaran. */
const Irisan: React.FC<{ kind: Kind; cx: number; cy: number; warna: string; frame: number }> = ({
  kind,
  cx,
  cy,
  warna,
  frame,
}) => {
  const phi = frame * 0.06;
  const spin = (rx: number, ry: number): { x: number; y: number } => ({
    x: cx + rx * Math.cos(phi),
    y: cy + ry * Math.sin(phi),
  });

  if (kind === 'cakram') {
    const t = 26; // tebal
    const dot = spin(120, 44);
    return (
      <g>
        <ellipse cx={cx} cy={cy + t} rx={120} ry={44} fill={warna} fillOpacity={0.45} />
        <rect x={cx - 120} y={cy} width={240} height={t} fill={warna} fillOpacity={0.45} />
        <ellipse cx={cx} cy={cy} rx={120} ry={44} fill={warna} fillOpacity={0.85} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
        <circle cx={dot.x} cy={dot.y} r={8} fill="#fff" />
      </g>
    );
  }
  if (kind === 'cincin') {
    const t = 26;
    const dot = spin(120, 44);
    return (
      <g>
        <ellipse cx={cx} cy={cy + t} rx={120} ry={44} fill={warna} fillOpacity={0.4} />
        <rect x={cx - 120} y={cy} width={240} height={t} fill={warna} fillOpacity={0.4} />
        <ellipse cx={cx} cy={cy} rx={120} ry={44} fill={warna} fillOpacity={0.85} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
        <ellipse cx={cx} cy={cy} rx={52} ry={19} fill={WARNA.latar} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
        <circle cx={dot.x} cy={dot.y} r={8} fill="#fff" />
      </g>
    );
  }
  // kulit tabung: pipa tegak berdinding tipis
  const top = cy - 100;
  const bot = cy + 100;
  const dot = { x: cx + 86 * Math.cos(phi), y: top + 32 * Math.sin(phi) };
  return (
    <g>
      <rect x={cx - 90} y={top} width={180} height={bot - top} fill={warna} fillOpacity={0.55} />
      <ellipse cx={cx} cy={bot} rx={90} ry={32} fill={warna} fillOpacity={0.55} />
      <ellipse cx={cx} cy={top} rx={90} ry={32} fill={warna} fillOpacity={0.9} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
      <ellipse cx={cx} cy={top} rx={74} ry={26} fill={WARNA.latar} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
      <circle cx={dot.x} cy={dot.y} r={8} fill="#fff" />
    </g>
  );
};

export const S04_PetaTigaMetode: React.FC = () => {
  const frame = useCurrentFrame();

  const tShapes = c(/Bentuk irisannya/);
  const tThree = c(/3 metode/);
  const tAct = [c(/Yang pertama/), c(/Yang kedua/), c(/Yang ketiga/)];
  const tName = [c(/metode cakram/), c(/metode cincin/), c(/metode kulit tabung/)];
  const tDesc = [c(/koin pipih/), c(/berlubang/), c(/pipa berdinding/)];
  const tOneByOne = c(/satu per satu/);

  // kartu aktif: yang terakhir diperkenalkan
  let active = -1;
  tAct.forEach((t, i) => {
    if (frame >= t) active = i;
  });
  const allEqual = frame >= tOneByOne;

  return (
    <>
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      <rect width="1920" height="1080" fill={WARNA.latar} />

      <PanelLine frame={frame} at={tShapes} x={960} y={110} size={60} fill="#ffffff" anchor="middle" weight={700}>
        Tiga Metode Menghitung Volume
      </PanelLine>
      <PanelLine frame={frame} at={tThree} x={960} y={160} size={30} fill={WARNA.teksRedup} anchor="middle" italic>
        bentuk irisan menentukan metodenya
      </PanelLine>

      {METODE.map((m, i) => {
        const x = CARD_X[i];
        const enter = ramp(frame, tThree + i * 8, tThree + i * 8 + 18, 0, 1, easeOut);
        const isActive = allEqual || i === active;
        const focus = ramp(frame, tAct[i], tAct[i] + 14, 0, 1, easeOut);
        const dim = allEqual ? 1 : active === -1 ? 0.55 : i === active ? 1 : 0.5;
        const scale = allEqual ? 1 : 1 + 0.04 * focus * (i === active ? 1 : 0);
        const nameIn = fadeIn(frame, tName[i], 12);
        const descIn = fadeIn(frame, tDesc[i], 12);

        return (
          <g
            key={m.kind}
            opacity={enter * dim}
            transform={`translate(${x + CARD_W / 2} ${CARD_Y + CARD_H / 2}) scale(${scale}) translate(${-(x + CARD_W / 2)} ${-(CARD_Y + CARD_H / 2)}) translate(0 ${(1 - enter) * 40})`}
          >
            <rect
              x={x}
              y={CARD_Y}
              width={CARD_W}
              height={CARD_H}
              rx={26}
              fill={isActive ? '#16213e' : '#10182f'}
              stroke={isActive ? m.warna : '#2b3558'}
              strokeWidth={isActive ? 5 : 2}
            />
            <text x={x + CARD_W / 2} y={CARD_Y + 80} fontSize={40} fontFamily="Georgia, serif" fontWeight={700} fill="#ffffff" textAnchor="middle" opacity={nameIn}>
              {m.nama}
            </text>
            <Irisan kind={m.kind} cx={x + CARD_W / 2} cy={CARD_CY - 10} warna={m.warna} frame={frame} />
            <text x={x + CARD_W / 2} y={CARD_Y + 440} fontSize={30} fontFamily="Georgia, serif" fontStyle="italic" fill={m.warna} textAnchor="middle" opacity={descIn}>
              {m.ket}
            </text>
            <text x={x + CARD_W / 2} y={CARD_Y + 520} fontSize={36} fontFamily="Georgia, serif" fill="#ffffff" textAnchor="middle" opacity={descIn}>
              {m.rumus}
            </text>
          </g>
        );
      })}

      <PanelLine frame={frame} at={tOneByOne} x={960} y={880} size={38} fill={WARNA.sumbuPutar} anchor="middle">
        kita bahas satu per satu
      </PanelLine>

    </svg>

    {/* SFX di luar <svg>: elemen <audio> harus ada di namespace HTML */}
      <Sfx name="pop" at={tShapes} />
      <Sfx name="click" at={tThree} />
      {tAct.map((t, i) => (
        <Sfx key={`act-${i}`} name="pop" at={t} />
      ))}
      {tDesc.map((t, i) => (
        <Sfx key={`desc-${i}`} name="click" at={t} />
      ))}
      <Sfx name="chime" at={tOneByOne} />
    </>
  );
};
