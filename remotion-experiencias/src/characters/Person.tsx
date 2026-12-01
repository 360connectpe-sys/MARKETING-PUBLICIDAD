import React from "react";

/**
 * Personaje vectorial de cuerpo entero (vista frontal 3/4). Las apariencias están fijas en
 * CAST para que cada persona conserve ropa, peinado y proporciones en todas las escenas.
 * Lienzo 300 × 700; los pies tocan el suelo en (150, 690).
 */

export type Look = {
  skin: string;
  hair: string;
  hairStyle: "quiff" | "bun" | "long" | "curls" | "chef";
  top: string; // camisa / polo
  jacket?: string; // chaqueta abierta
  apron?: string;
  pants: string;
  shoes: string;
  accent?: string;
};

export const CAST: Record<"diego" | "lucia" | "ana" | "mateo" | "chef", Look> = {
  // cliente protagonista
  diego: { skin: "#e0ac85", hair: "#2a1a12", hairStyle: "quiff", top: "#f4f7fb", jacket: "#0f9d8f", pants: "#2b3f6b", shoes: "#f4f7fb" },
  // propietaria del restaurante
  lucia: { skin: "#c98e66", hair: "#1b1212", hairStyle: "bun", top: "#ffffff", apron: "#0a1a3d", pants: "#1d2333", shoes: "#2a2f3d", accent: "#22c3ff" },
  // otros clientes
  ana: { skin: "#f1c19c", hair: "#6b3a1e", hairStyle: "long", top: "#ff7a59", pants: "#3a3550", shoes: "#ffffff" },
  mateo: { skin: "#8d5a3b", hair: "#141414", hairStyle: "curls", top: "#f5a524", pants: "#1f2937", shoes: "#e5e7eb" },
  chef: { skin: "#e9b48f", hair: "#ffffff", hairStyle: "chef", top: "#ffffff", pants: "#2a2f3d", shoes: "#2a2f3d" },
};

export type Hold = "none" | "phone" | "tray" | "phoneUp";

export type Body = {
  x: number;
  y: number; // suelo (de pie) o asiento (sentado), ver `sit`
  scale: number;
  flip?: boolean;
  walk?: number; // fase de caminata en radianes (0 = quieto)
  walkAmt?: number; // 0..1 amplitud
  sit?: number; // 0 de pie … 1 sentado (piernas ocultas por la mesa o dobladas)
  armL?: [number, number]; // [hombro, codo] 0 = colgando, 90 = afuera, 180 = arriba
  armR?: [number, number];
  hold?: Hold;
  headTilt?: number;
  lookX?: number;
  lookY?: number;
  blink?: boolean;
  smile?: number; // 0 neutro … 1 sonrisa
  laugh?: number; // 0..1 boca abierta riendo
  brow?: number; // -1..1
  bob?: number;
  screen?: string; // color de la pantalla del celular
};

const rad = (d: number) => (d * Math.PI) / 180;

const Limb: React.FC<{ from: [number, number]; a: number; b: number; side: 1 | -1; l1: number; l2: number; w: number; color: string; end: React.ReactNode; endColor?: string }> = ({
  from,
  a,
  b,
  side,
  l1,
  l2,
  w,
  color,
  end,
}) => {
  const e = [from[0] + Math.sin(rad(a)) * l1 * side, from[1] + Math.cos(rad(a)) * l1];
  const h = [e[0] + Math.sin(rad(a + b)) * l2 * side, e[1] + Math.cos(rad(a + b)) * l2];
  const dir = (Math.atan2(Math.cos(rad(a + b)), Math.sin(rad(a + b)) * side) * 180) / Math.PI;
  return (
    <g>
      <path d={`M ${from[0]} ${from[1]} L ${e[0]} ${e[1]} L ${h[0]} ${h[1]}`} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <g transform={`translate(${h[0]} ${h[1]}) rotate(${dir})`}>{end}</g>
    </g>
  );
};

export const Person: React.FC<{ look: Look; b: Body; id: string }> = ({ look: L, b, id }) => {
  const walk = b.walk ?? 0;
  const wa = b.walkAmt ?? 0;
  const sit = b.sit ?? 0;
  const swing = Math.sin(walk) * 24 * wa;
  const bob = (b.bob ?? 0) + Math.abs(Math.cos(walk)) * -8 * wa;
  // al sentarse el cuerpo baja 150 px y las piernas se doblan hacia el espectador
  const drop = sit * 150;
  const armL = b.armL ?? [10 + -swing * 0.8, 10];
  const armR = b.armR ?? [10 + swing * 0.8, 10];
  const sleeve = L.jacket ?? L.top;
  const hand = <circle r={15} fill={L.skin} />;
  const phone = (up: boolean) => (
    <g transform={`rotate(${up ? -90 : -70})`}>
      <rect x={-20} y={-14} width={40} height={72} rx={8} fill="#0d1220" stroke="#3a4560" strokeWidth={3} />
      <rect x={-15} y={-8} width={30} height={58} rx={4} fill={b.screen ?? "#22c3ff"} />
      <circle r={13} fill={L.skin} />
    </g>
  );
  const tray = (
    <g transform="rotate(-90)">
      <circle r={15} fill={L.skin} />
    </g>
  );
  const handR = b.hold === "phone" ? phone(false) : b.hold === "phoneUp" ? phone(true) : b.hold === "tray" ? tray : hand;
  const blink = b.blink ?? false;
  const smile = b.smile ?? 0.4;
  const laugh = b.laugh ?? 0;
  const lx = (b.lookX ?? 0) * 6;
  const ly = (b.lookY ?? 0) * 4;
  const legs = (side: 1 | -1, phase: number) => {
    const hip: [number, number] = [150 + side * 26, 420];
    if (sit > 0.5) {
      // sentado de frente: muslo acortado hacia el espectador y pantorrilla vertical
      return (
        <g key={side}>
          <rect x={hip[0] - 22} y={hip[1] - 10} width={44} height={60} rx={20} fill={L.pants} />
          <rect x={hip[0] - 19} y={hip[1] + 40} width={38} height={110} rx={18} fill={L.pants} />
          <ellipse cx={hip[0] + side * 6} cy={hip[1] + 158} rx={30} ry={14} fill={L.shoes} />
        </g>
      );
    }
    const a = Math.sin(walk + phase) * 22 * wa;
    const k = Math.max(0, -Math.cos(walk + phase)) * 30 * wa;
    return (
      <Limb
        key={side}
        from={hip}
        a={a * side}
        b={-k * side}
        side={side}
        l1={132}
        l2={128}
        w={42}
        color={L.pants}
        end={<ellipse cx={0} cy={0} rx={22} ry={13} fill={L.shoes} transform="rotate(-90) translate(4 10)" />}
      />
    );
  };
  return (
    <svg
      viewBox="0 0 300 700"
      width={300 * b.scale}
      height={700 * b.scale}
      style={{ position: "absolute", left: b.x - 150 * b.scale, top: b.y - 690 * b.scale, overflow: "visible", transform: b.flip ? "scaleX(-1)" : undefined }}
    >
      <ellipse cx={150} cy={690} rx={95} ry={14} fill="rgba(0,0,0,.25)" opacity={1 - sit} />
      <g transform={`translate(0 ${drop + bob})`}>
        {sit <= 0.5 && legs(-1, 0)}
        {sit <= 0.5 && legs(1, Math.PI)}
        {sit > 0.5 && legs(-1, 0)}
        {sit > 0.5 && legs(1, 0)}
        {/* torso */}
        <path d="M 92 200 Q 150 176 208 200 L 218 410 Q 150 428 82 410 Z" fill={L.top} />
        {L.apron && (
          <>
            <path d="M 104 250 L 196 250 L 206 430 Q 150 444 94 430 Z" fill={L.apron} />
            <path d="M 112 250 L 150 206 L 188 250" stroke={L.apron} strokeWidth={8} fill="none" />
            <rect x={128} y={300} width={44} height={8} rx={4} fill={L.accent ?? "#22c3ff"} />
          </>
        )}
        {L.jacket && (
          <>
            <path d="M 88 204 Q 118 186 132 196 L 128 414 Q 100 414 80 408 Z" fill={L.jacket} />
            <path d="M 212 204 Q 182 186 168 196 L 172 414 Q 200 414 220 408 Z" fill={L.jacket} />
            <path d="M 132 196 L 140 240 L 128 250" stroke="rgba(0,0,0,.18)" strokeWidth={4} fill="none" />
            <path d="M 168 196 L 160 240 L 172 250" stroke="rgba(0,0,0,.18)" strokeWidth={4} fill="none" />
          </>
        )}
        {L.hairStyle === "chef" && <path d="M 104 410 L 196 410" stroke="#d9dee8" strokeWidth={6} />}
        <rect x={86} y={400} width={128} height={30} rx={12} fill={L.pants} />
        {/* brazos */}
        <Limb from={[96, 214]} a={armL[0]} b={armL[1]} side={-1} l1={98} l2={92} w={34} color={sleeve} end={hand} />
        <Limb from={[204, 214]} a={armR[0]} b={armR[1]} side={1} l1={98} l2={92} w={34} color={sleeve} end={handR} />
        {/* cuello y cabeza */}
        <g transform={`rotate(${b.headTilt ?? 0} 150 170)`}>
          <rect x={134} y={150} width={32} height={46} rx={12} fill={L.skin} />
          {L.hairStyle === "long" && <path d="M 96 100 C 88 200 104 230 116 222 L 184 222 C 196 230 212 200 204 100 Z" fill={L.hair} />}
          <ellipse cx={150} cy={110} rx={52} ry={60} fill={L.skin} />
          <ellipse cx={99} cy={118} rx={9} ry={13} fill={L.skin} />
          <ellipse cx={201} cy={118} rx={9} ry={13} fill={L.skin} />
          {L.hairStyle === "quiff" && <path d="M 98 104 C 92 54 132 38 160 44 C 196 44 214 70 204 104 C 194 82 172 76 150 78 C 128 78 108 86 98 104 Z M 120 50 C 140 26 178 30 190 50 Z" fill={L.hair} />}
          {L.hairStyle === "bun" && (
            <>
              <circle cx={150} cy={44} r={24} fill={L.hair} />
              <path d="M 98 112 C 92 62 128 50 150 52 C 182 50 212 66 204 112 C 196 86 170 78 150 80 C 128 80 106 90 98 112 Z" fill={L.hair} />
            </>
          )}
          {L.hairStyle === "long" && <path d="M 98 116 C 90 56 130 44 150 46 C 186 44 214 70 204 120 C 186 84 140 70 118 84 C 106 92 100 104 98 116 Z" fill={L.hair} />}
          {L.hairStyle === "curls" && (
            <g fill={L.hair}>
              {[...Array(9)].map((_, i) => (
                <circle key={i} cx={104 + i * 11.5} cy={66 + Math.abs(i - 4) * 5} r={16} />
              ))}
            </g>
          )}
          {L.hairStyle === "chef" && (
            <g>
              <rect x={108} y={46} width={84} height={30} rx={6} fill="#fff" stroke="#d9dee8" strokeWidth={3} />
              <circle cx={122} cy={34} r={22} fill="#fff" />
              <circle cx={150} cy={24} r={26} fill="#fff" />
              <circle cx={178} cy={34} r={22} fill="#fff" />
            </g>
          )}
          {/* cara */}
          <g transform={`translate(${lx} ${ly})`}>
            <path d={`M 118 ${92 - (b.brow ?? 0) * 6} q 12 -6 22 0`} stroke={L.hair === "#ffffff" ? "#5a4636" : L.hair} strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d={`M 160 ${92 - (b.brow ?? 0) * 6} q 12 -6 22 0`} stroke={L.hair === "#ffffff" ? "#5a4636" : L.hair} strokeWidth={5} fill="none" strokeLinecap="round" />
            {blink || laugh > 0.6 ? (
              <>
                <path d="M 120 112 q 9 -8 18 0" stroke="#1b1d2a" strokeWidth={5} fill="none" strokeLinecap="round" />
                <path d="M 162 112 q 9 -8 18 0" stroke="#1b1d2a" strokeWidth={5} fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <ellipse cx={129} cy={112} rx={7} ry={9} fill="#1b1d2a" />
                <ellipse cx={171} cy={112} rx={7} ry={9} fill="#1b1d2a" />
                <circle cx={131} cy={108} r={2.4} fill="#fff" />
                <circle cx={173} cy={108} r={2.4} fill="#fff" />
              </>
            )}
            <path d="M 150 118 q -4 12 2 16" stroke="rgba(0,0,0,.25)" strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <ellipse cx={118} cy={136} rx={10} ry={6} fill="#ff8f8f" opacity={0.35} />
            <ellipse cx={182} cy={136} rx={10} ry={6} fill="#ff8f8f" opacity={0.35} />
            {laugh > 0.05 ? (
              <path d={`M 132 140 Q 150 ${150 + 18 * laugh} 168 140 Z`} fill="#6b2a22" />
            ) : (
              <path d={`M 134 142 Q 150 ${142 + 12 * smile} 166 142`} stroke="#6b2a22" strokeWidth={4.5} fill="none" strokeLinecap="round" />
            )}
          </g>
        </g>
      </g>
      <defs>
        <clipPath id={`${id}-none`}>
          <rect width={1} height={1} />
        </clipPath>
      </defs>
    </svg>
  );
};
