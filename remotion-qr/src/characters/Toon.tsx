import React from "react";
import { staticFile } from "remotion";

/**
 * Personaje 2D estilo "cabezón": cabeza grande y redonda con contorno marcado, rostro simple,
 * cuerpo compacto y brazos/piernas tipo palito. Lienzo 300 × 600, pies en (150, 590).
 * Cada integrante de CAST conserva su ropa y peinado en todo el video.
 */

const INK = "#1b1b2f";

export type ToonLook = {
  skin: string;
  hair: string;
  hairStyle: "side" | "short" | "long" | "curly" | "bun" | "bald" | "messy";
  body: string; // saco, polo, chompa
  shirt?: string; // camisa visible en el cuello
  tie?: string;
  apron?: string;
  glasses?: boolean;
  pants: string;
  shoes?: string;
  eyes?: string; // color de iris
  brows?: number; // grosor de cejas
  logo?: boolean; // logo 360 Connect en el pecho
  collar?: boolean; // cuello de polo
  cap?: string; // gorra
};

export const CAST: Record<"jimmy" | "dueno" | "comerciante" | "emprendedor" | "cliente1" | "cliente2" | "cliente3" | "cliente4" | "barbero" | "chef" | "vendedora", ToonLook> = {
  // Jimmy Castillo: cabello negro corto y despeinado, cejas pobladas, piel trigueña clara,
  // ojos marrones, polo negro con el logo de 360 Connect, pantalón oscuro y zapatillas blancas.
  jimmy: { skin: "#e6b993", hair: "#101010", hairStyle: "messy", body: "#141414", pants: "#232838", shoes: "#ffffff", eyes: "#4a2c18", brows: 10, logo: true, collar: true },
  cliente4: { skin: "#d9a57c", hair: "#2a1d16", hairStyle: "short", body: "#3fae6e", pants: "#2b3445", shoes: "#f4f4f4", eyes: "#3b2416" },
  // emprendedor que comparte su catálogo
  emprendedor: { skin: "#f2c9a6", hair: "#141414", hairStyle: "short", body: "#d9dde4", apron: "#2a3550", pants: "#2a3550" },
  cliente1: { skin: "#f6d3b8", hair: "#3a2418", hairStyle: "long", body: "#f5b301", pants: "#33415c" },
  cliente2: { skin: "#e3b48d", hair: "#111111", hairStyle: "curly", body: "#2c4a7a", shirt: "#1b1b2f", pants: "#1f2937" },
  cliente3: { skin: "#f1c9a8", hair: "#1a1110", hairStyle: "long", body: "#8fb5e8", glasses: true, pants: "#2b3445" },
  barbero: { skin: "#e8bb94", hair: "#111111", hairStyle: "bald", body: "#111111", shirt: "#ffffff", pants: "#111111" },
  chef: { skin: "#fde7d6", hair: "#ffffff", hairStyle: "bun", body: "#ffffff", apron: "#1b1b2f", pants: "#1b1b2f" },
  // dueño de la hamburguesería (gorra roja, delantal) y clientes del video 02
  dueno: { skin: "#e8b48e", hair: "#1a1110", hairStyle: "short", body: "#ffffff", apron: "#d62828", cap: "#d62828", pants: "#2b2f3a", shoes: "#2b2f3a", collar: false },
  // comerciante del video del QR dinámico
  comerciante: { skin: "#e0ac84", hair: "#2b1a12", hairStyle: "side", body: "#5b6b82", shirt: "#ffffff", tie: "#1f4fa8", pants: "#2b3445", shoes: "#1b1b2f" },
  vendedora: { skin: "#f6d3b8", hair: "#5a2d82", hairStyle: "bun", body: "#7c3aed", shirt: "#ffffff", pants: "#2b2140" },
};

export type Hand = "ball" | "point" | "phone" | "thumb" | "open";
export type Face = "smile" | "grin" | "open" | "o" | "flat" | "happy" | "sad" | "joy";

export type ToonPose = {
  x: number;
  y: number;
  scale: number;
  flip?: boolean;
  walk?: number;
  walkAmt?: number;
  lean?: number;
  bob?: number;
  armL?: [number, number]; // [hombro, codo]; 0 = colgando, 90 = afuera, 180 = arriba
  armR?: [number, number];
  handL?: Hand;
  handR?: Hand;
  face?: Face;
  talk?: number; // 0..1 apertura de boca al hablar
  lookX?: number;
  lookY?: number;
  blink?: boolean;
  brow?: number; // -1..1
  headTilt?: number;
  squash?: number;
  phoneScreen?: string;
  worry?: number; // 0..1 cejas preocupadas
  sweat?: number; // 0..1 gota de sudor
};

const r = (d: number) => (d * Math.PI) / 180;

const Arm: React.FC<{ sh: [number, number]; a: number; b: number; side: 1 | -1; hand: Hand; skin: string; screen?: string }> = ({ sh, a, b, side, hand, skin, screen }) => {
  const e = [sh[0] + Math.sin(r(a)) * 72 * side, sh[1] + Math.cos(r(a)) * 72];
  const h = [e[0] + Math.sin(r(a + b)) * 66 * side, e[1] + Math.cos(r(a + b)) * 66];
  const dir = (Math.atan2(Math.cos(r(a + b)), Math.sin(r(a + b)) * side) * 180) / Math.PI;
  return (
    <g>
      <path d={`M ${sh[0]} ${sh[1]} Q ${e[0]} ${e[1]} ${h[0]} ${h[1]}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <g transform={`translate(${h[0]} ${h[1]}) rotate(${dir})`}>
        {hand === "phone" && (
          <g transform="rotate(-90)">
            <rect x={-20} y={-36} width={40} height={70} rx={8} fill="#111827" stroke={INK} strokeWidth={4} />
            <rect x={-15} y={-30} width={30} height={56} rx={4} fill={screen ?? "#0D8CFF"} />
          </g>
        )}
        {hand === "point" && <line x1={8} y1={0} x2={30} y2={0} stroke={INK} strokeWidth={8} strokeLinecap="round" />}
        {hand === "thumb" && <line x1={0} y1={-6} x2={0} y2={-28} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${side === 1 ? 0 : 0})`} />}
        {hand === "open" && [-30, 0, 30].map((k) => <line key={k} x1={8} y1={0} x2={24} y2={0} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${k})`} />)}
        <circle r={13} fill={skin} stroke={INK} strokeWidth={5} />
      </g>
    </g>
  );
};

export const Toon: React.FC<{ look: ToonLook; p: ToonPose; id: string }> = ({ look: L, p, id }) => {
  const walk = p.walk ?? 0;
  const wa = p.walkAmt ?? 0;
  const sw = Math.sin(walk) * 26 * wa;
  const bob = (p.bob ?? 0) - Math.abs(Math.cos(walk)) * 7 * wa;
  const sq = p.squash ?? 1;
  const lx = (p.lookX ?? 0) * 8;
  const ly = (p.lookY ?? 0) * 6;
  const face = p.face ?? "smile";
  const talk = p.talk ?? 0;
  const blink = p.blink ?? false;
  const brow = p.brow ?? 0;
  const worry = p.worry ?? 0;
  const armL = p.armL ?? [14 - sw * 0.7, 8];
  const armR = p.armR ?? [14 + sw * 0.7, 8];
  const leg = (hx: number, ph: number) => {
    const a = Math.sin(walk + ph) * 24 * wa;
    const fx = hx + Math.sin(r(a)) * 150;
    const fy = 425 + Math.cos(r(a)) * 150 - Math.max(0, -Math.cos(walk + ph)) * 16 * wa;
    return (
      <g key={hx}>
        <line x1={hx} y1={420} x2={fx} y2={fy} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <ellipse cx={fx + 10} cy={fy + 4} rx={24} ry={12} fill={L.shoes ?? INK} stroke={INK} strokeWidth={4} />
      </g>
    );
  };
  return (
    <svg viewBox="0 0 300 600" width={300 * p.scale} height={600 * p.scale} style={{ position: "absolute", left: p.x - 150 * p.scale, top: p.y - 590 * p.scale, overflow: "visible", transform: p.flip ? "scaleX(-1)" : undefined }}>
      <ellipse cx={150} cy={590} rx={80} ry={12} fill="rgba(0,0,0,.22)" />
      <g transform={`translate(150 590) rotate(${p.lean ?? 0}) scale(${1 + (1 - sq) * 0.5} ${sq}) translate(-150 -590) translate(0 ${bob})`}>
        {leg(128, 0)}
        {leg(172, Math.PI)}
        {/* cuerpo compacto */}
        <path d="M 82 300 Q 80 236 150 232 Q 220 236 218 300 L 214 400 Q 212 432 150 434 Q 88 432 86 400 Z" fill={L.body} stroke={INK} strokeWidth={7} />
        <defs>
          <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity={0.16} />
            <stop offset="0.45" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.22} />
          </linearGradient>
          <radialGradient id={`${id}-head`} cx="38%" cy="32%" r="75%">
            <stop offset="0" stopColor="#fff" stopOpacity={0.28} />
            <stop offset="0.55" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.16} />
          </radialGradient>
        </defs>
        <path d="M 82 300 Q 80 236 150 232 Q 220 236 218 300 L 214 400 Q 212 432 150 434 Q 88 432 86 400 Z" fill={`url(#${id}-shade)`} />
        {L.collar && <path d="M 118 238 L 150 262 L 182 238 L 172 232 L 150 248 L 128 232 Z" fill="#2a2a2a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
        {L.logo && (
          <g>
            <rect x={160} y={290} width={50} height={24} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
            <image href={staticFile("img/logo.png")} x={162} y={292} width={46} height={20} preserveAspectRatio="xMidYMid meet" />
          </g>
        )}
        {L.apron && <path d="M 104 300 L 196 300 L 200 420 Q 150 430 100 420 Z" fill={L.apron} stroke={INK} strokeWidth={4} />}
        {L.shirt && <path d="M 128 236 L 150 282 L 172 236 Z" fill={L.shirt} stroke={INK} strokeWidth={4} />}
        {L.tie && <path d="M 150 252 L 141 262 L 146 330 L 150 342 L 154 330 L 159 262 Z" fill={L.tie} stroke={INK} strokeWidth={3.5} />}
        {L.tie && <path d="M 146 272 l 8 6 M 146 290 l 8 6 M 146 308 l 8 6" stroke="rgba(0,0,0,.25)" strokeWidth={2} />}
        <Arm sh={[90, 262]} a={armL[0]} b={armL[1]} side={-1} hand={p.handL ?? "ball"} skin={L.skin} screen={p.phoneScreen} />
        <Arm sh={[210, 262]} a={armR[0]} b={armR[1]} side={1} hand={p.handR ?? "ball"} skin={L.skin} screen={p.phoneScreen} />
        {/* cabeza grande */}
        <g transform={`rotate(${p.headTilt ?? 0} 150 220)`}>
          {L.hairStyle === "long" && <path d="M 66 140 Q 60 260 92 270 L 208 270 Q 240 260 234 140 Z" fill={L.hair} stroke={INK} strokeWidth={6} />}
          <circle cx={150} cy={142} r={84} fill={L.skin} stroke={INK} strokeWidth={7} />
          <circle cx={150} cy={142} r={80} fill={`url(#${id}-head)`} />
          {L.hairStyle === "side" && <path d="M 70 124 Q 74 58 150 56 Q 226 58 232 128 Q 214 96 176 92 Q 160 70 150 92 Q 104 90 70 124 Z" fill={L.hair} stroke={INK} strokeWidth={5} />}
          {L.hairStyle === "messy" && (
            <path d="M 68 130 Q 62 76 96 62 L 92 40 L 118 56 L 122 30 L 146 50 L 160 24 L 172 52 L 196 34 L 198 62 L 224 58 Q 238 92 232 130 Q 214 96 186 92 Q 170 104 150 92 Q 130 104 112 94 Q 86 98 68 130 Z" fill={L.hair} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          )}
          {L.hairStyle === "short" && <path d="M 70 128 Q 70 56 150 54 Q 230 56 230 128 Q 206 90 150 88 Q 94 90 70 128 Z" fill={L.hair} stroke={INK} strokeWidth={5} />}
          {L.hairStyle === "long" && <path d="M 68 140 Q 66 56 150 54 Q 234 56 232 140 Q 214 86 168 84 Q 130 104 68 140 Z" fill={L.hair} stroke={INK} strokeWidth={5} />}
          {L.hairStyle === "curly" && <g fill={L.hair} stroke={INK} strokeWidth={4}>{[...Array(8)].map((_, i) => <circle key={i} cx={82 + i * 19.5} cy={78 + Math.abs(i - 3.5) * 6} r={22} />)}</g>}
          {L.hairStyle === "bun" && (
            <>
              <circle cx={150} cy={52} r={28} fill={L.hair} stroke={INK} strokeWidth={5} />
              <path d="M 70 128 Q 70 60 150 58 Q 230 60 230 128 Q 206 92 150 90 Q 94 92 70 128 Z" fill={L.hair} stroke={INK} strokeWidth={5} />
            </>
          )}
          {L.glasses && (
            <g stroke={INK} strokeWidth={5} fill="rgba(255,255,255,.15)">
              <circle cx={118 + lx} cy={142 + ly} r={22} />
              <circle cx={182 + lx} cy={142 + ly} r={22} />
              <line x1={140 + lx} y1={142 + ly} x2={160 + lx} y2={142 + ly} />
            </g>
          )}
          {L.cap && (
            <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
              <path d="M 70 118 Q 72 54 150 52 Q 228 54 230 118 Z" fill={L.cap} />
              <path d="M 150 118 L 248 118 Q 252 132 236 134 L 150 130 Z" fill={L.cap} />
              <circle cx={150} cy={54} r={7} fill={L.cap} />
              <rect x={124} y={78} width={52} height={22} rx={6} fill="#fff" strokeWidth={3} />
            </g>
          )}
          {(p.sweat ?? 0) > 0.02 && <path d="M 226 96 q 12 20 0 26 q -12 -6 0 -26 Z" fill="#8fd3ff" stroke={INK} strokeWidth={3} opacity={p.sweat} transform={`translate(0 ${(1 - (p.sweat ?? 0)) * -10})`} />}
          {/* cara */}
          <g transform={`translate(${lx} ${ly})`}>
            <path d={`M 98 ${108 - brow * 8 + worry * 4} q 20 ${-12 + worry * 4} 40 ${-worry * 16}`} stroke={INK} strokeWidth={L.brows ?? 6} fill="none" strokeLinecap="round" />
            <path d={`M 162 ${108 - brow * 8 - worry * 12} q 20 ${-12 + worry * 12} 40 ${worry * 16}`} stroke={INK} strokeWidth={L.brows ?? 6} fill="none" strokeLinecap="round" />
            {face === "happy" || face === "joy" || blink ? (
              <>
                <path d="M 104 146 q 14 -14 28 0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
                <path d="M 168 146 q 14 -14 28 0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <ellipse cx={118} cy={140} rx={L.eyes ? 10 : 8} ry={L.eyes ? 12 : 11} fill={L.eyes ?? INK} stroke={L.eyes ? INK : "none"} strokeWidth={2.5} />
                <ellipse cx={182} cy={140} rx={L.eyes ? 10 : 8} ry={L.eyes ? 12 : 11} fill={L.eyes ?? INK} stroke={L.eyes ? INK : "none"} strokeWidth={2.5} />
                {L.eyes && <><circle cx={118} cy={141} r={5} fill={INK} /><circle cx={182} cy={141} r={5} fill={INK} /></>}
                <circle cx={121} cy={135} r={3} fill="#fff" />
                <circle cx={185} cy={135} r={3} fill="#fff" />
              </>
            )}
            {face === "joy" ? (
              <path d="M 120 168 Q 150 172 180 168 Q 176 210 150 210 Q 124 210 120 168 Z" fill="#6b1f2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            ) : face === "sad" && talk <= 0.08 ? (
              <path d="M 128 188 Q 150 170 172 188" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
            ) : face === "grin" ? (
              <g>
                <rect x={122} y={168} width={56} height={30} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
                <path d="M 136 168 v 30 M 150 168 v 30 M 164 168 v 30 M 122 183 h 56" stroke={INK} strokeWidth={3} />
              </g>
            ) : talk > 0.08 || face === "open" || face === "o" ? (
              <path d={face === "o" ? "M 140 174 a 10 12 0 1 0 20 0 a 10 12 0 1 0 -20 0" : `M 128 172 Q 150 ${178 + 26 * Math.max(talk, face === "open" ? 0.8 : 0)} 172 172 Z`} fill="#6b1f2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            ) : (
              <path d={face === "flat" ? "M 132 178 L 168 178" : "M 126 172 Q 150 196 174 172"} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
            )}
            <ellipse cx={100} cy={170} rx={11} ry={6} fill="#ff8a8a" opacity={0.45} />
            <ellipse cx={200} cy={170} rx={11} ry={6} fill="#ff8a8a" opacity={0.45} />
          </g>
        </g>
      </g>
    </svg>
  );
};
