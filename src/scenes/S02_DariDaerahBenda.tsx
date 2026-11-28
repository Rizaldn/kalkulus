import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { WARNA, easeInOut, easeOut, fadeIn, ramp } from '../anim';
import { Body } from '../components/Body';
import { PanelLine } from '../components/PanelLine';
import { SceneTitle } from '../components/SceneTitle';
import { Sfx } from '../components/Sfx';
import {
  AX_Y,
  SY,
  X_A,
  X_B,
  bodyPath,
  curvePath,
  f,
  regionPath,
  toPx,
  toPyDown,
  toPyUp,
} from '../geometry';
import { cueFrame } from '../timing';

const ID = 'S02';
const c = (p: RegExp, frac = 0): number => cueFrame(ID, p, frac);

const PANEL_X = 1230;
const X_FOCUS = 2.2; // titik yang diamati di bagian akhir
const X_CUT = 2.9; // posisi bidang potong

export const S02_DariDaerahBenda: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Waktu kunci (frame lokal) ----
  const tAxisX = c(/Garis mendatar/);
  const tLabelX = c(/^sumbu x/);
  const tAxisY = c(/garis tegak/);
  const tLabelY = c(/^sumbu y/);
  const tCurve0 = c(/sebuah kurva/);
  const tCurve1 = c(/sama dengan f\(x\)/, 1);
  const tPoint0 = c(/^Artinya/);
  const tPoint1 = c(/^tempat itu/, 1);
  const tFxLabel = c(/nilai f\(x\)/);
  const tRegion0 = c(/Daerah yang diarsir/);
  const tRegion1 = c(/garis x sama dengan b/, 1);
  const tLineA = c(/garis x sama dengan a/);
  const tLineB = c(/garis x sama dengan b/);
  const tFlat = c(/^datar/);
  const tNoVolume = c(/belum punya volume/);
  const tAxisRot = c(/jadikan sumbu x/);
  const tSpin0 = c(/lalu putar daerah/);
  const tSpin1 = c(/360 derajat/, 1);
  const tSolid = c(/ruang yang disapu/);
  const t3D = c(/benda tiga dimensi/);
  const tNamed = c(/Inilah yang disebut benda putar/);
  const tAxisName = c(/Garis tempat daerah/);
  const tPoint = c(/Amati satu titik/);
  const tOrbit = c(/membentuk lingkaran/);
  const tRadius = c(/Jaraknya/);
  const tSo = c(/^Jadi,/);
  const tCut0 = c(/dipotong/);
  const tCut1 = c(/dipotong/, 1); // bidang berhenti saat kalimat "dipotong tegak lurus" selesai
  const tSection = c(/penampang/);

  // ---- Nilai animasi ----
  const axisXP = ramp(frame, tAxisX, tAxisX + 24, 0, 1, easeOut);
  const axisYP = ramp(frame, tAxisY, tAxisY + 24, 0, 1, easeOut);
  const curveP = ramp(frame, tCurve0, tCurve1, 0, 1, easeInOut);

  // titik bergerak menyusuri kurva (pengukuran tinggi f(x))
  const pointP = ramp(frame, tPoint0, tPoint1, 0, 1, easeInOut);
  const px0 = X_A + (X_B - X_A) * pointP;
  const pointShow = fadeIn(frame, tPoint0, 10) * (1 - ramp(frame, tRegion0 + 10, tRegion0 + 30));

  // arsiran tumbuh dari x = a ke x = b
  const regionP = ramp(frame, tRegion0, tRegion1, 0, 1, easeInOut);

  // putaran
  const theta = ramp(frame, tSpin0, tSpin1, 0, 2 * Math.PI);
  const spinning = frame >= tSpin0 && frame < tSpin1;
  const thetaDeg = Math.round((theta * 180) / Math.PI);
  const regionFlip = Math.cos(theta);
  const trailOpacity = ramp(frame, tSpin0, tSpin1 - 20, 0, 0.2);

  // benda utuh
  const solidP = ramp(frame, tSolid, tSolid + 30);
  const ringsP = ramp(frame, t3D, t3D + 24);
  const capsP = ramp(frame, t3D + 6, t3D + 30);
  const regionVisible = 1 - 0.85 * ramp(frame, tSolid, tSolid + 20); // daerah datar memudar jadi benda

  // sumbu putar: kuning putus-putus, berdenyut saat disebut namanya
  const axisRotP = ramp(frame, tAxisRot, tAxisRot + 18);
  const axisGlow = Math.sin(Math.PI * ramp(frame, tAxisName, tAxisName + 40));

  // titik pada kurva yang berputar membentuk lingkaran
  const orbitP = ramp(frame, tOrbit, tOrbit + 18);
  const phi = ramp(frame, tOrbit, tOrbit + 60, 0, 2 * Math.PI) + (frame - tOrbit - 60) * 0.045 * (frame > tOrbit + 60 ? 1 : 0);
  const ryF = f(X_FOCUS) * SY;
  const ex = toPx(X_FOCUS);
  const dotX = ex + 28 * Math.sin(phi);
  const dotY = AX_Y - ryF * Math.cos(phi);
  const focusShow = fadeIn(frame, tPoint, 12) * (1 - 0.55 * ramp(frame, tSo, tSo + 20));

  // bidang potong menggeser dari x = a ke x = X_CUT, lalu menjadi lingkaran penampang
  const cutX = X_A + (X_CUT - X_A) * ramp(frame, tCut0, tCut1, 0, 1, easeInOut);
  const cutShow = fadeIn(frame, tCut0, 12);
  const cutRy = f(cutX) * SY;

  return (
    <>
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      <rect width="1920" height="1080" fill={WARNA.latar} />
      <SceneTitle id={ID} frame={frame} />

      {/* ====== Benda putar (muncul setelah daerah diputar) ====== */}
      {theta > 0 && (
        <path d={bodyPath()} fill={WARNA.kurvaUtama} opacity={spinning || frame < tSolid ? trailOpacity : 0} />
      )}
      <Body fill={solidP} outline={solidP} rings={ringsP} caps={capsP} />

      {/* ====== Daerah datar (arsiran), ikut berputar saat theta berubah ====== */}
      <g
        opacity={regionVisible}
        transform={`translate(0 ${AX_Y}) scale(1 ${spinning ? regionFlip : 1}) translate(0 ${-AX_Y})`}
      >
        {regionP > 0 && (
          <path
            d={regionPath(X_A + (X_B - X_A) * regionP)}
            fill={WARNA.kurvaUtama}
            opacity={0.38}
          />
        )}
      </g>

      {/* ====== Sumbu ====== */}
      <line
        x1={toPx(0) - 40}
        y1={AX_Y}
        x2={toPx(0) - 40 + (toPx(4.2) - toPx(0) + 40) * axisXP}
        y2={AX_Y}
        stroke={axisRotP > 0 ? WARNA.sumbuPutar : '#cfd3e6'}
        strokeWidth={axisRotP > 0 ? 4 + 5 * axisGlow : 3}
        strokeDasharray={axisRotP > 0 ? '16 9' : undefined}
      />
      <line
        x1={toPx(0)}
        y1={AX_Y + 60}
        x2={toPx(0)}
        y2={AX_Y + 60 - (AX_Y + 60 - 150) * axisYP}
        stroke="#cfd3e6"
        strokeWidth={3}
      />
      <text x={toPx(4.2) + 12} y={AX_Y + 34} fontSize={34} fontStyle="italic" fontFamily="Georgia, serif" fill="#cfd3e6" opacity={fadeIn(frame, tLabelX, 10)}>
        x
      </text>
      <text x={toPx(0) + 16} y={170} fontSize={34} fontStyle="italic" fontFamily="Georgia, serif" fill="#cfd3e6" opacity={fadeIn(frame, tLabelY, 10)}>
        y
      </text>

      {/* ====== Kurva y = f(x) ====== */}
      <path
        d={curvePath(toPx, toPyUp)}
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - curveP}
        stroke={WARNA.kurvaUtama}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />

      {/* Titik pengukur tinggi kurva */}
      {pointShow > 0 && (
        <g opacity={pointShow}>
          <line
            x1={toPx(px0)}
            y1={AX_Y}
            x2={toPx(px0)}
            y2={toPyUp(f(px0))}
            stroke={WARNA.jariJari}
            strokeWidth={3}
            strokeDasharray="7 6"
          />
          <circle cx={toPx(px0)} cy={toPyUp(f(px0))} r={11} fill={WARNA.jariJari} />
          <text
            x={toPx(px0) + 16}
            y={(AX_Y + toPyUp(f(px0))) / 2}
            fontSize={34}
            fontStyle="italic"
            fontFamily="Georgia, serif"
            fill={WARNA.jariJari}
            opacity={fadeIn(frame, tFxLabel, 10)}
          >
            f(x)
          </text>
        </g>
      )}

      {/* Batas a dan b */}
      {[
        { x: X_A, t: tLineA, label: 'a' },
        { x: X_B, t: tLineB, label: 'b' },
      ].map(({ x, t, label }) => {
        const p = ramp(frame, t, t + 16, 0, 1, easeOut);
        if (p <= 0) return null;
        return (
          <g key={label} opacity={regionVisible > 0.5 ? 1 : 0.6}>
            <line
              x1={toPx(x)}
              y1={AX_Y}
              x2={toPx(x)}
              y2={AX_Y - (AX_Y - toPyUp(f(x))) * p}
              stroke={WARNA.kurvaKedua}
              strokeWidth={3}
              strokeDasharray="8 6"
            />
            <text
              x={toPx(x)}
              y={AX_Y + 38}
              fontSize={34}
              fontStyle="italic"
              fontFamily="Georgia, serif"
              fill={WARNA.kurvaKedua}
              textAnchor="middle"
              opacity={p}
            >
              {label}
            </text>
          </g>
        );
      })}

      {/* Label daerah datar */}
      <PanelLine frame={frame} at={tFlat} x={toPx(2.1)} y={AX_Y - 44} size={32} fill="#ffffff" anchor="middle" out={tSpin0}>
        daerah datar (2D)
      </PanelLine>
      <PanelLine frame={frame} at={tNoVolume} x={toPx(2.1)} y={AX_Y - 4} size={28} fill={WARNA.teksRedup} anchor="middle" italic out={tSpin0}>
        punya luas, belum punya volume
      </PanelLine>

      {/* Label sumbu putar */}
      <PanelLine frame={frame} at={tAxisRot} x={toPx(3.88)} y={AX_Y - 16} size={26} fill={WARNA.sumbuPutar}>
        sumbu putar
      </PanelLine>

      {/* ====== Orbit titik pada kurva ====== */}
      {orbitP > 0 || focusShow > 0 ? (
        <g opacity={focusShow}>
          <circle cx={ex} cy={toPyUp(f(X_FOCUS))} r={11} fill={WARNA.jariJari} opacity={frame < tOrbit ? 1 : 0.5} />
          <ellipse
            cx={ex}
            cy={AX_Y}
            rx={28}
            ry={ryF}
            fill="none"
            stroke={WARNA.jariJari}
            strokeWidth={3}
            strokeDasharray="9 7"
            opacity={orbitP}
          />
          {orbitP > 0 && (
            <>
              <line
                x1={ex}
                y1={AX_Y}
                x2={dotX}
                y2={dotY}
                stroke={WARNA.jariJari}
                strokeWidth={frame >= tRadius ? 6 : 3}
                opacity={frame >= tRadius ? 1 : 0.6}
              />
              <circle cx={dotX} cy={dotY} r={11} fill={WARNA.jariJari} />
            </>
          )}
          <text
            x={ex - 24}
            y={AX_Y - ryF * 0.5}
            fontSize={34}
            fontStyle="italic"
            fontFamily="Georgia, serif"
            fill={WARNA.jariJari}
            textAnchor="end"
            opacity={fadeIn(frame, tRadius, 12)}
          >
            r = f(x)
          </text>
        </g>
      ) : null}

      {/* ====== Bidang potong dan penampang berbentuk lingkaran ====== */}
      {cutShow > 0 && (
        <g opacity={cutShow}>
          <ellipse
            cx={toPx(cutX)}
            cy={AX_Y}
            rx={28}
            ry={cutRy}
            fill={WARNA.jariJari}
            fillOpacity={0.32}
            stroke={WARNA.jariJari}
            strokeWidth={4}
          />
          <PanelLine frame={frame} at={tSection} x={toPx(X_CUT)} y={toPyDown(f(X_CUT)) + 70} size={32} fill={WARNA.jariJari} anchor="middle">
            penampang = lingkaran
          </PanelLine>
        </g>
      )}

      {/* Nama benda */}
      <PanelLine frame={frame} at={tNamed} x={toPx(2.1)} y={toPyDown(1.4) + 70} size={44} fill="#ffffff" anchor="middle" weight={700} out={tPoint}>
        benda putar
      </PanelLine>

      {/* ====== Panel rumus kanan ====== */}
      <PanelLine frame={frame} at={tCurve0} x={PANEL_X} y={250} size={64} fill={WARNA.kurvaUtama} italic>
        y = f(x)
      </PanelLine>
      <PanelLine frame={frame} at={tLineA} x={PANEL_X} y={330} size={46} fill={WARNA.kurvaKedua} italic>
        a ≤ x ≤ b
      </PanelLine>
      <PanelLine frame={frame} at={tSpin0} x={PANEL_X} y={470} size={52} fill={WARNA.sumbuPutar}>
        θ : 0° → 360°
      </PanelLine>
      {frame >= tSpin0 && (
        <text
          x={PANEL_X}
          y={540}
          fontSize={46}
          fill="#ffffff"
          fontFamily="Georgia, serif"
          opacity={fadeIn(frame, tSpin0, 10)}
        >
          {`θ = ${thetaDeg}°`}
        </text>
      )}
      <PanelLine frame={frame} at={tNamed} x={PANEL_X} y={660} size={50} fill="#ffffff" weight={700}>
        Benda putar
      </PanelLine>
      <PanelLine frame={frame} at={tNamed + 8} x={PANEL_X} y={710} size={30} fill={WARNA.teksRedup} italic>
        (solid of revolution)
      </PanelLine>
      <PanelLine frame={frame} at={tRadius} x={PANEL_X} y={830} size={48} fill={WARNA.jariJari} italic>
        jari-jari = f(x)
      </PanelLine>

    </svg>

    {/* SFX di luar <svg>: elemen <audio> harus ada di namespace HTML */}
      <Sfx name="click" at={tAxisX} />
      <Sfx name="pop" at={tLabelX} />
      <Sfx name="click" at={tAxisY} />
      <Sfx name="pop" at={tLabelY} />
      <Sfx name="sweep" at={tCurve0} volume={0.18} />
      <Sfx name="pop" at={tPoint0} />
      <Sfx name="click" at={tRegion0} />
      <Sfx name="pop" at={tLineA} />
      <Sfx name="pop" at={tLineB} />
      <Sfx name="activation" at={tSpin0} />
      <Sfx name="click" at={tSolid} />
      <Sfx name="chime" at={tNamed} />
      <Sfx name="pop" at={tPoint} />
      <Sfx name="click" at={tRadius} />
      <Sfx name="pop" at={tSection} />
    </>
  );
};
