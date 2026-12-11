import React from "react";
import { useCurrentFrame } from "remotion";
import { CAST, Toon } from "../characters/Toon";
import { blinkAt } from "../components/talk";
import { FPS } from "../timing";

/**
 * Hamburguesería "Tu Hamburguesería" (1080 × 1920). Se dibuja en capas para poner
 * personajes entre ellas: back (pared, menú, ventana, puerta, piso) → counter (mostrador)
 * → front (mesas y comensales en primer plano).
 */
export const INK = "#1b1b2f";
const outline = { border: `5px solid ${INK}` } as const;
export const COUNTER_TOP = 1040;
export const FLOOR = 1340;

export type Sky = "day" | "morning";

const BurgerIcon: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s * 0.8} viewBox="0 0 100 80">
    <path d="M10 34 Q12 6 50 6 Q88 6 90 34 Z" fill="#e8a33d" stroke={INK} strokeWidth={4} />
    <circle cx={34} cy={20} r={2.5} fill="#fff6d6" /><circle cx={52} cy={14} r={2.5} fill="#fff6d6" /><circle cx={66} cy={22} r={2.5} fill="#fff6d6" />
    <path d="M6 40 Q20 34 30 42 Q40 34 50 42 Q60 34 70 42 Q80 34 94 40 L94 44 L6 44 Z" fill="#4caf50" stroke={INK} strokeWidth={3} />
    <rect x={8} y={44} width={84} height={12} rx={6} fill="#6d3b1f" stroke={INK} strokeWidth={4} />
    <path d="M12 56 L88 56 L82 64 L18 64 Z" fill="#ffc83d" stroke={INK} strokeWidth={3} />
    <path d="M10 64 L90 64 Q90 76 76 76 L24 76 Q10 76 10 64 Z" fill="#e8a33d" stroke={INK} strokeWidth={4} />
  </svg>
);
export { BurgerIcon };

const Lamp: React.FC<{ x: number; t: number; len: number; on?: number }> = ({ x, t, len, on = 1 }) => {
  const sw = Math.sin(t * 1.3 + x) * 1.5;
  return (
    <div style={{ position: "absolute", left: x, top: 0, transform: `rotate(${sw}deg)`, transformOrigin: "0 0" }}>
      <div style={{ position: "absolute", left: -2, top: 0, width: 4, height: len, background: "#111" }} />
      <div style={{ position: "absolute", left: -260, top: len + 40, width: 520, height: 900, background: `radial-gradient(ellipse at 50% 0%, rgba(255,214,140,${0.3 * on}), transparent 62%)`, clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)" }} />
      <div style={{ position: "absolute", left: -56, top: len, width: 112, height: 52, borderRadius: "56px 56px 8px 8px", background: "#c0392b", ...outline }} />
      <div style={{ position: "absolute", left: -22, top: len + 44, width: 44, height: 22, borderRadius: "0 0 22px 22px", background: "#ffe39a", boxShadow: `0 0 ${40 * on}px rgba(255,220,140,.95)` }} />
    </div>
  );
};

const Street: React.FC<{ t: number; sky: Sky }> = ({ t, sky }) => {
  const car = ((t * 240) % 900) - 300;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: sky === "morning" ? "linear-gradient(180deg,#ffb36b,#ffe2a8 60%,#fff2cf)" : "linear-gradient(180deg,#59b7ff,#bfe6ff)" }}>
      {sky === "morning" && <div style={{ position: "absolute", left: 230, top: 150 - Math.min(60, t * 30), width: 110, height: 110, borderRadius: "50%", background: "#fff1a8", boxShadow: "0 0 60px #ffd36b" }} />}
      {sky === "day" && [0, 1].map((k) => <div key={k} style={{ position: "absolute", left: ((t * 18 + k * 200) % 520) - 120, top: 40 + k * 60, width: 120, height: 36, borderRadius: 30, background: "rgba(255,255,255,.9)" }} />)}
      {[[0, 150, "#7d8db5"], [80, 200, "#5d6f9c"], [200, 120, "#8ea1c9"], [280, 230, "#56679a"]].map(([x, h, c], i) => (
        <div key={i} style={{ position: "absolute", left: x as number, bottom: 70, width: 110, height: h as number, background: c as string, border: `4px solid ${INK}` }}>
          {[...Array(4)].map((_, k) => <div key={k} style={{ position: "absolute", left: 16 + (k % 2) * 46, top: 16 + Math.floor(k / 2) * 44, width: 28, height: 26, background: "#ffe9a6", border: `3px solid ${INK}` }} />)}
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 74, background: "#4b4f5c" }} />
      <div style={{ position: "absolute", left: car, bottom: 22, width: 150, height: 52, borderRadius: "26px 30px 10px 10px", background: "#f2b705", border: `4px solid ${INK}` }}>
        <div style={{ position: "absolute", left: 18, bottom: -16, width: 32, height: 32, borderRadius: "50%", background: "#222", border: `4px solid ${INK}` }} />
        <div style={{ position: "absolute", right: 18, bottom: -16, width: 32, height: 32, borderRadius: "50%", background: "#222", border: `4px solid ${INK}` }} />
      </div>
    </div>
  );
};

/** Pared, techo, menú, ventana, puerta y piso. */
export const BurgerBack: React.FC<{ sky?: Sky; door?: number; drift?: number }> = ({ sky = "day", door = 0, drift = 0 }) => {
  const t = useCurrentFrame() / FPS;
  const neon = 0.85 + 0.15 * Math.sin(t * 13) * (Math.sin(t * 2.1) > 0.85 ? 1 : 0);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "hidden" }}>
      {/* pared cálida + zócalo de azulejos rojos */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#3a241c 0,#3a241c 380px,#f3dfbd 380px,#e8cda0 760px)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, height: 600, background: "repeating-linear-gradient(0deg,#b83227 0 40px,#f4e9dc 40px 44px), #b83227" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, height: 600, background: "repeating-linear-gradient(90deg,transparent 0 76px,#f4e9dc 76px 80px)", opacity: 0.8 }} />
      {/* vigas del techo */}
      {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: -20, right: -20, top: 60 + k * 110, height: 26, background: "#2a1813", borderBottom: "4px solid #1a0f0b" }} />)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 372, height: 16, background: "#6d3b1f", borderTop: `4px solid ${INK}`, borderBottom: `4px solid ${INK}` }} />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${drift * -0.3}px)` }}>
        {/* menú de pizarra */}
        <div style={{ position: "absolute", left: 50, top: 420, width: 560, height: 300, borderRadius: 18, background: "linear-gradient(160deg,#2c2f33,#1c1e21)", border: `8px solid #6d3b1f`, outline: `4px solid ${INK}`, boxShadow: "0 20px 40px rgba(0,0,0,.35)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 14, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 42, color: "#ffd166", letterSpacing: 4 }}>MENÚ</div>
          {["Clásica", "Doble queso", "BBQ bacon", "Papas fritas", "Malteadas"].map((n, i) => (
            <div key={n} style={{ position: "absolute", left: 40, top: 82 + i * 40, fontFamily: "Inter", fontWeight: 700, fontSize: 28, color: "#f5f5f5" }}>{n} <span style={{ color: "#888", letterSpacing: 2 }}>· · · · · ·</span></div>
          ))}
          <div style={{ position: "absolute", right: 30, top: 96 }}><BurgerIcon s={150} /></div>
          <div style={{ position: "absolute", right: 70, top: 214, width: 70, height: 60, background: "#e63946", border: `4px solid ${INK}`, clipPath: "polygon(10% 30%,90% 30%,80% 100%,20% 100%)" }} />
          {[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", right: 82 + k * 13, top: 196 - (k % 2) * 8, width: 9, height: 40, background: "#ffc83d", border: `2px solid ${INK}` }} />)}
        </div>
        {/* letrero neón */}
        <div style={{ position: "absolute", left: 50, top: 760, width: 560, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 70, color: "#fff4d6", letterSpacing: 6, textShadow: `0 0 ${18 * neon}px #ff4d4d, 0 0 ${40 * neon}px #ff4d4d`, opacity: neon }}>BURGERS</div>
        {/* ventana con la calle */}
        <div style={{ position: "absolute", left: 650, top: 420, width: 380, height: 330, borderRadius: 16, overflow: "hidden", border: `10px solid #6d3b1f`, outline: `4px solid ${INK}` }}>
          <Street t={t} sky={sky} />
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 10, background: "#6d3b1f" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg,rgba(255,255,255,.35) 0 18%,transparent 18% 30%,rgba(255,255,255,.18) 30% 36%,transparent 36%)" }} />
        </div>
        {/* puerta de vidrio */}
        <div style={{ position: "absolute", left: 820, top: 800, width: 230, height: FLOOR - 800, background: "#6d3b1f", border: `5px solid ${INK}` }}>
          <div style={{ position: "absolute", inset: 14, overflow: "hidden", background: "#bfe6ff" }}>
            <Street t={t} sky={sky} />
          </div>
          <div style={{ position: "absolute", left: 14, top: 14, width: 192, height: FLOOR - 800 - 38, background: "linear-gradient(120deg,rgba(255,255,255,.5),rgba(190,230,255,.25))", border: `5px solid ${INK}`, transformOrigin: "0 50%", transform: `perspective(700px) rotateY(${-door * 70}deg)` }}>
            <div style={{ position: "absolute", left: 30, top: 120, padding: "6px 14px", borderRadius: 8, background: "#e63946", color: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 24, border: `3px solid ${INK}` }}>ABIERTO</div>
            <div style={{ position: "absolute", right: 16, top: 240, width: 14, height: 80, borderRadius: 7, background: "#ddd", border: `3px solid ${INK}` }} />
          </div>
        </div>
      </div>
      {/* piso a cuadros en perspectiva */}
      <svg style={{ position: "absolute", left: 0, top: FLOOR, width: 1080, height: 1920 - FLOOR }} viewBox={`0 0 1080 ${1920 - FLOOR}`}>
        <rect width={1080} height={1920 - FLOOR} fill="#f1ece4" />
        {[...Array(9)].map((_, row) => {
          const y0 = Math.pow(row / 9, 1.6) * (1920 - FLOOR);
          const y1 = Math.pow((row + 1) / 9, 1.6) * (1920 - FLOOR);
          return [...Array(16)].map((__, col) => {
            if ((row + col) % 2) return null;
            const x = (c: number, y: number) => 540 + (c - 8) * 70 * (1 + (y / (1920 - FLOOR)) * 1.6);
            return <polygon key={`${row}-${col}`} points={`${x(col, y0)},${y0} ${x(col + 1, y0)},${y0} ${x(col + 1, y1)},${y1} ${x(col, y1)},${y1}`} fill="#2b2b33" />;
          });
        })}
        <rect width={1080} height={20} fill="rgba(0,0,0,.25)" />
      </svg>
      {/* lámparas */}
      <Lamp x={180} t={t} len={150} />
      <Lamp x={520} t={t + 1} len={120} />
      <Lamp x={880} t={t + 2} len={150} />
    </div>
  );
};

/** Mostrador (tapa + frente a rayas) con caja registradora y servilletero. */
export const BurgerCounter: React.FC<{ ka?: number; tray?: boolean }> = ({ ka = 0, tray = true }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, pointerEvents: "none" }}>
    {/* caja registradora */}
    <div style={{ position: "absolute", left: 70, top: COUNTER_TOP - 130, width: 170, height: 130 }}>
      <div style={{ position: "absolute", left: 20, top: -ka * 60 - 40, width: 130, height: 56, borderRadius: 10, background: "#1f2937", color: "#7CFC9A", fontFamily: "monospace", fontWeight: 900, fontSize: 30, display: "grid", placeItems: "center", border: `4px solid ${INK}`, opacity: ka > 0.02 ? 1 : 0 }}>¡VENTA!</div>
      <div style={{ position: "absolute", left: 10, top: 20, width: 150, height: 110, borderRadius: "14px 14px 0 0", background: "#9aa5b8", border: `5px solid ${INK}` }}>
        <div style={{ position: "absolute", left: 14, top: 12, width: 112, height: 34, background: "#1f2937", border: `3px solid ${INK}` }} />
        {[...Array(6)].map((_, k) => <div key={k} style={{ position: "absolute", left: 16 + (k % 3) * 38, top: 56 + Math.floor(k / 3) * 22, width: 28, height: 14, borderRadius: 4, background: "#fff", border: `2px solid ${INK}` }} />)}
      </div>
    </div>
    {/* bandeja con hamburguesa */}
    {tray && (
      <div style={{ position: "absolute", left: 300, top: COUNTER_TOP - 70 }}>
        <div style={{ position: "absolute", left: 0, top: 54, width: 170, height: 20, borderRadius: 6, background: "#e63946", border: `4px solid ${INK}` }} />
        <div style={{ position: "absolute", left: 30, top: 0 }}><BurgerIcon s={80} /></div>
      </div>
    )}
    {/* tapa y frente del mostrador */}
    <div style={{ position: "absolute", left: -20, width: 800, top: COUNTER_TOP, height: 34, background: "linear-gradient(180deg,#a8683d,#7a4524)", border: `5px solid ${INK}`, borderRadius: 8 }} />
    <div style={{ position: "absolute", left: 0, width: 760, top: COUNTER_TOP + 34, height: FLOOR - COUNTER_TOP - 34, background: "repeating-linear-gradient(90deg,#d62828 0 60px,#fff4e6 60px 120px)", borderLeft: `5px solid ${INK}`, borderRight: `5px solid ${INK}`, borderBottom: `5px solid ${INK}` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(0,0,0,.28),rgba(0,0,0,.05) 30%,rgba(0,0,0,.18))" }} />
      <div style={{ position: "absolute", left: 210, top: 22, width: 340, height: 74, borderRadius: 40, background: "#1b1b2f", border: "5px solid #ffd166", display: "grid", placeItems: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 28, color: "#ffd166", letterSpacing: 1 }}>TU HAMBURGUESERÍA</div>
    </div>
  </div>
);

/** Mesas en primer plano con comensales que comen. */
export const BurgerFront: React.FC<{ diners?: boolean }> = ({ diners = true }) => {
  const t = useCurrentFrame() / FPS;
  const bite = (ph: number) => Math.max(0, Math.sin(t * 2.2 + ph));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, pointerEvents: "none" }}>
      {diners && (
        <>
          <Toon look={CAST.cliente3} id="din-a" p={{ x: 160, y: 1790, scale: 0.72, armR: [40 + bite(0) * 80, -90 - bite(0) * 40], handR: "ball", face: bite(0) > 0.6 ? "o" : "happy", lookX: 0.4, blink: blinkAt(t, 11) }} />
          <Toon look={CAST.vendedora} id="din-b" p={{ x: 920, y: 1790, scale: 0.72, flip: true, armR: [40 + bite(2) * 80, -90 - bite(2) * 40], handR: "ball", face: bite(2) > 0.6 ? "o" : "happy", lookX: 0.4, blink: blinkAt(t, 12) }} />
        </>
      )}
      {[160, 920].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: x - 190, top: 1640 }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 380, height: 40, borderRadius: 14, background: "linear-gradient(180deg,#f4f4f4,#d9d9d9)", border: `5px solid ${INK}` }} />
          <div style={{ position: "absolute", left: 170, top: 40, width: 40, height: 260, background: "#9aa5b8", border: `5px solid ${INK}` }} />
          <div style={{ position: "absolute", left: 60 + i * 120, top: -56 }}><BurgerIcon s={70} /></div>
          <div style={{ position: "absolute", left: 220 - i * 120, top: -70, width: 44, height: 70, borderRadius: "4px 4px 10px 10px", background: "#ffb3c7", border: `4px solid ${INK}` }} />
        </div>
      ))}
      {/* luz ambiental y viñeta */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 55%, transparent 55%, rgba(30,10,0,.35))" }} />
    </div>
  );
};
