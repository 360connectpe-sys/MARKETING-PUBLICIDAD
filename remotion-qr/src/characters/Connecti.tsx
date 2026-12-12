import React from "react";

/**
 * Connecti — la mascota de 360 Connect, redibujada en vector 2D a partir de la imagen oficial
 * (cuerpo azul redondeado, pantalla-cara blanca, QR en el pecho, antena con ondas,
 * piernas negras y manos/pies blancos). Todas las partes se controlan con `Pose`.
 *
 * Sistema de coordenadas del dibujo: 400 × 560, los pies tocan el suelo en (200, 540).
 */

export type Hand = "mitten" | "point" | "open" | "fist" | "thumb";
export type EyeShape = "normal" | "happy" | "wide" | "squint" | "closed";

export type Pose = {
  x: number; // posición de los pies en el lienzo
  y: number;
  scale: number;
  flip?: boolean;
  squash: number; // 1 normal, <1 aplastado, >1 estirado
  lean: number; // grados
  hop: number; // px por encima del suelo
  lookX: number; // -1..1
  lookY: number;
  blinkL: number; // 0 abierto … 1 cerrado
  blinkR: number;
  eyes: EyeShape;
  browL: number; // -1 bajo … 1 alto
  browR: number;
  browTilt: number; // -1 enojado … 1 preocupado
  mouthOpen: number; // 0..1
  mouthWide: number; // 0..1
  smile: number; // -1..1
  armL: [number, number]; // [hombro, codo] en grados; 0 = colgando, 90 = hacia afuera, 180 = arriba
  armR: [number, number];
  handL: Hand;
  handR: Hand;
  handScaleL: number;
  handScaleR: number;
  legL: number; // px que se levanta el pie
  legR: number;
  stepL?: number; // px que avanza/retrocede el pie (caminata)
  stepR?: number;
  antenna: number; // grados de rebote
  waves: number; // 0..1 ondas de la antena
  screenOn: number; // 0 apagada … 1 encendida
  glow: number; // brillo azul alrededor
  blush: number;
};

export const BASE_POSE: Pose = {
  x: 540,
  y: 1200,
  scale: 1,
  squash: 1,
  lean: 0,
  hop: 0,
  lookX: 0,
  lookY: 0,
  blinkL: 0,
  blinkR: 0,
  eyes: "normal",
  browL: 0,
  browR: 0,
  browTilt: 0,
  mouthOpen: 0,
  mouthWide: 0.5,
  smile: 0.6,
  armL: [18, 10],
  armR: [18, 10],
  handL: "mitten",
  handR: "mitten",
  handScaleL: 1,
  handScaleR: 1,
  legL: 0,
  legR: 0,
  antenna: 0,
  waves: 0.35,
  screenOn: 1,
  glow: 0,
  blush: 0.6,
};

export const PALETTE = {
  body: "#1e88f0",
  bodyLight: "#4aa8ff",
  bodyDark: "#0f62c9",
  outline: "#0b4fa8",
  screen: "#ffffff",
  ink: "#0d1226",
  white: "#ffffff",
  glove: "#f4f8ff",
  gloveShade: "#c9d8f0",
  leg: "#141a2e",
  blush: "#ff9fb3",
  wave: "#22c3ff",
};

const rad = (d: number) => (d * Math.PI) / 180;

/** Brazo de dos segmentos con mano. side -1 = izquierda del espectador, +1 = derecha. */
const Arm: React.FC<{ side: 1 | -1; shoulder: [number, number]; ang: [number, number]; hand: Hand; handScale: number }> = ({
  side,
  shoulder,
  ang,
  hand,
  handScale,
}) => {
  const [a, b] = ang;
  const U = 62;
  const F = 58;
  const e = [shoulder[0] + Math.sin(rad(a)) * U * side, shoulder[1] + Math.cos(rad(a)) * U];
  const fa = a + b;
  const h = [e[0] + Math.sin(rad(fa)) * F * side, e[1] + Math.cos(rad(fa)) * F];
  const d = `M ${shoulder[0]} ${shoulder[1]} L ${e[0]} ${e[1]} L ${h[0]} ${h[1]}`;
  // dirección del antebrazo, para orientar dedos
  const dirDeg = (Math.atan2(Math.cos(rad(fa)), Math.sin(rad(fa)) * side) * 180) / Math.PI;
  return (
    <g>
      <path d={d} stroke={PALETTE.outline} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={PALETTE.body} strokeWidth={21} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={PALETTE.bodyLight} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} transform="translate(-3,-3)" />
      <g transform={`translate(${h[0]} ${h[1]}) rotate(${dirDeg}) scale(${handScale})`}>
        <HandShape kind={hand} />
      </g>
    </g>
  );
};

/** Mano blanca tipo guante; el eje +x apunta hacia donde sigue el antebrazo. */
const HandShape: React.FC<{ kind: Hand }> = ({ kind }) => {
  const st = { fill: PALETTE.glove, stroke: PALETTE.gloveShade, strokeWidth: 3 };
  if (kind === "point")
    return (
      <g>
        <rect x={8} y={-7} width={34} height={14} rx={7} {...st} />
        <circle cx={0} cy={0} r={19} {...st} />
        <circle cx={-6} cy={-5} r={6} fill="#fff" opacity={0.9} />
      </g>
    );
  if (kind === "thumb")
    return (
      <g>
        <circle cx={0} cy={0} r={19} {...st} />
        <rect x={-7} y={-40} width={14} height={30} rx={7} {...st} />
      </g>
    );
  if (kind === "open")
    return (
      <g>
        {[-34, 0, 34].map((r) => (
          <rect key={r} x={10} y={-6} width={26} height={12} rx={6} transform={`rotate(${r})`} {...st} />
        ))}
        <circle cx={0} cy={0} r={20} {...st} />
        <circle cx={-6} cy={-6} r={6} fill="#fff" opacity={0.9} />
      </g>
    );
  if (kind === "fist") return <circle cx={0} cy={0} r={16} {...st} />;
  return (
    <g>
      <circle cx={0} cy={0} r={19} {...st} />
      <circle cx={-6} cy={-6} r={6} fill="#fff" opacity={0.9} />
    </g>
  );
};

const Eye: React.FC<{ cx: number; cy: number; shape: EyeShape; blink: number; lx: number; ly: number; side: 1 | -1 }> = ({ cx, cy, shape, blink, lx, ly, side }) => {
  const x = cx + lx * 7;
  const y = cy + ly * 6;
  if (shape === "happy" || (shape !== "closed" && blink > 0.92))
    return <path d={`M ${x - 17} ${y + 4} Q ${x} ${y - 16} ${x + 17} ${y + 4}`} stroke={PALETTE.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
  if (shape === "closed") return <path d={`M ${x - 16} ${y} Q ${x} ${y + 10} ${x + 16} ${y}`} stroke={PALETTE.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const rx = shape === "wide" ? 19 : 16.5;
  let ry = shape === "wide" ? 24 : shape === "squint" ? 9 : 20.5;
  ry = Math.max(2.5, ry * (1 - blink));
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={PALETTE.ink} />
      {ry > 8 && (
        <>
          <circle cx={x + 5 + lx * 2} cy={y - ry * 0.38} r={shape === "wide" ? 6.5 : 5.5} fill="#fff" />
          <circle cx={x - 5} cy={y + ry * 0.35} r={2.6} fill="#fff" opacity={0.8} />
        </>
      )}
    </g>
  );
};

const Mouth: React.FC<{ open: number; wide: number; smile: number; id: string }> = ({ open, wide, smile, id }) => {
  const cx = 200;
  const cy = 222;
  if (open < 0.06) {
    const w = 25 + smile * 5;
    return <path d={`M ${cx - w} ${cy} Q ${cx} ${cy + 16 * smile} ${cx + w} ${cy}`} stroke={PALETTE.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  }
  const w = 17 + 13 * wide + 4 * smile;
  const h = 7 + 26 * open * (1 - 0.25 * wide);
  const top = cy - 3 - smile * 3;
  const d = `M ${cx - w} ${top} Q ${cx} ${top - 4 + smile * 5} ${cx + w} ${top} Q ${cx + w * 0.95} ${top + h * 1.25} ${cx} ${top + h * 1.4} Q ${cx - w * 0.95} ${top + h * 1.25} ${cx - w} ${top} Z`;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-mouth-clip`}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill={PALETTE.ink} />
      <g clipPath={`url(#${id}-mouth-clip)`}>
        {open > 0.3 && wide > 0.35 && <rect x={cx - w} y={top - 2} width={w * 2} height={7} fill="#fff" />}
        <ellipse cx={cx} cy={top + h * 1.4} rx={w * 0.62} ry={h * 0.55} fill="#ff6b81" />
      </g>
    </g>
  );
};

export const Connecti: React.FC<{ pose: Pose; idPrefix?: string }> = ({ pose: p, idPrefix = "cx" }) => {
  const sx = 1 + (1 - p.squash) * 0.65;
  const sy = p.squash;
  const lx = Math.max(-1, Math.min(1, p.lookX));
  const ly = Math.max(-1, Math.min(1, p.lookY));
  const shadowK = Math.max(0.35, 1 - p.hop / 260);
  const on = p.screenOn;
  return (
    <svg
      viewBox="0 0 400 560"
      width={400 * p.scale}
      height={560 * p.scale}
      style={{ position: "absolute", left: p.x - 200 * p.scale, top: p.y - 540 * p.scale, overflow: "visible", transform: p.flip ? "scaleX(-1)" : undefined }}
    >
      <defs>
        <linearGradient id={`${idPrefix}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PALETTE.bodyLight} />
          <stop offset="0.55" stopColor={PALETTE.body} />
          <stop offset="1" stopColor={PALETTE.bodyDark} />
        </linearGradient>
        <radialGradient id={`${idPrefix}-glow`}>
          <stop offset="0" stopColor="#22c3ff" stopOpacity={0.7} />
          <stop offset="1" stopColor="#22c3ff" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${idPrefix}-screen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e8f1ff" />
        </linearGradient>
      </defs>
      {/* sombra de contacto */}
      <ellipse cx={200} cy={540} rx={120 * shadowK} ry={14 * shadowK} fill="rgba(5,15,40,.35)" />
      {p.glow > 0 && <ellipse cx={200} cy={290} rx={260} ry={300} fill={`url(#${idPrefix}-glow)`} opacity={p.glow} />}
      <g transform={`translate(200 540) rotate(${p.lean}) scale(${sx} ${sy}) translate(-200 -540) translate(0 ${-p.hop})`}>
        {/* piernas y pies */}
        {[
          [158, p.legL, p.stepL ?? 0],
          [242, p.legR, p.stepR ?? 0],
        ].map(([hx, lift, st], i) => (
          <g key={i}>
            <line x1={hx} y1={413} x2={hx + st} y2={Math.max(430, 505 - lift)} stroke={PALETTE.leg} strokeWidth={26} strokeLinecap="round" />
            <ellipse cx={hx + st + (i ? 6 : -6)} cy={522 - lift} rx={34} ry={19} fill={PALETTE.glove} stroke={PALETTE.gloveShade} strokeWidth={3} />
            <ellipse cx={hx + st + (i ? 0 : -12)} cy={515 - lift} rx={12} ry={5} fill="#fff" />
          </g>
        ))}
        <g transform="translate(0 44)">
        {/* antena */}
        <g transform={`rotate(${p.antenna} 270 96)`}>
          <path d="M 262 100 L 290 60" stroke={PALETTE.outline} strokeWidth={11} strokeLinecap="round" />
          <path d="M 262 100 L 290 60" stroke={PALETTE.body} strokeWidth={6} strokeLinecap="round" />
          <circle cx={292} cy={56} r={11} fill={PALETTE.body} stroke={PALETTE.outline} strokeWidth={3} />
          <circle cx={289} cy={53} r={3.5} fill="#fff" opacity={0.8} />
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M ${306 + i * 13} ${40 - i * 9} a ${18 + i * 13} ${18 + i * 13} 0 0 1 0 ${32 + i * 20}`}
              stroke={PALETTE.wave}
              strokeWidth={6}
              fill="none"
              strokeLinecap="round"
              opacity={Math.max(0, Math.min(1, p.waves * 3 - i)) * (0.55 + 0.45 * p.waves)}
            />
          ))}
        </g>
        {/* cuerpo */}
        <rect x={88} y={90} width={224} height={278} rx={48} fill={`url(#${idPrefix}-body)`} stroke={PALETTE.outline} strokeWidth={5} />
        <rect x={100} y={102} width={30} height={240} rx={15} fill="#fff" opacity={0.12} />
        <rect x={88} y={330} width={224} height={38} rx={20} fill={PALETTE.bodyDark} opacity={0.35} />
        {/* pantalla (cara) */}
        <rect x={110} y={110} width={180} height={146} rx={28} fill={PALETTE.bodyDark} />
        <rect x={113} y={113} width={174} height={140} rx={26} fill={`url(#${idPrefix}-screen)`} opacity={on} />
        <rect x={113} y={113} width={174} height={140} rx={26} fill="#1a2440" opacity={1 - on} />
        {on > 0.02 && (
          <g opacity={on}>
            {/* cejas */}
            <g stroke={PALETTE.ink} strokeWidth={6.5} strokeLinecap="round">
              <line x1={150} y1={146 - p.browL * 9 + p.browTilt * 4} x2={180} y2={146 - p.browL * 9 - p.browTilt * 4} />
              <line x1={220} y1={146 - p.browR * 9 - p.browTilt * 4} x2={250} y2={146 - p.browR * 9 + p.browTilt * 4} />
            </g>
            <Eye cx={165} cy={180} shape={p.eyes} blink={p.blinkL} lx={lx} ly={ly} side={-1} />
            <Eye cx={235} cy={180} shape={p.eyes} blink={p.blinkR} lx={lx} ly={ly} side={1} />
            <ellipse cx={138} cy={212} rx={13} ry={7} fill={PALETTE.blush} opacity={0.6 * p.blush} />
            <ellipse cx={262} cy={212} rx={13} ry={7} fill={PALETTE.blush} opacity={0.6 * p.blush} />
            <g transform={`translate(${lx * 4} ${ly * 3})`}>
              <Mouth open={p.mouthOpen} wide={p.mouthWide} smile={p.smile} id={idPrefix} />
            </g>
          </g>
        )}
        <path d="M 124 120 Q 160 114 196 116" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
        {/* QR del pecho (patrón de la mascota, no es un código real) */}
        <rect x={166} y={276} width={68} height={68} rx={9} fill="#fff" stroke={PALETTE.bodyDark} strokeWidth={3} />
        <g fill={PALETTE.ink}>
          <rect x={173} y={283} width={18} height={18} rx={2} />
          <rect x={209} y={283} width={18} height={18} rx={2} />
          <rect x={173} y={319} width={18} height={18} rx={2} />
          <rect x={177} y={287} width={10} height={10} fill="#fff" />
          <rect x={213} y={287} width={10} height={10} fill="#fff" />
          <rect x={177} y={323} width={10} height={10} fill="#fff" />
          <rect x={196} y={290} width={7} height={7} />
          <rect x={196} y={305} width={10} height={6} />
          <rect x={211} y={310} width={7} height={13} />
          <rect x={198} y={326} width={9} height={9} />
          <rect x={213} y={330} width={13} height={6} />
          <rect x={222} y={316} width={6} height={6} />
        </g>
        {/* brazos */}
        <Arm side={-1} shoulder={[96, 248]} ang={p.armL} hand={p.handL} handScale={p.handScaleL} />
        <Arm side={1} shoulder={[304, 248]} ang={p.armR} hand={p.handR} handScale={p.handScaleR} />
        </g>
      </g>
    </svg>
  );
};
