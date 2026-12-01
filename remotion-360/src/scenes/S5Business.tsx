import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { T } from "../timing";
import { inOut, lerp, outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";
import { Plate, PlateName } from "../components/Plate";
import { Person } from "../components/Person";
import { NfcWaves } from "../components/NfcWaves";
import { Kinetic } from "../components/Kinetic";
import { BizGlyph } from "../components/Glyphs";

type Kind = "restaurante" | "cafeteria" | "barberia" | "tienda";
const SHOPS: {
  kind: Kind;
  name: string;
  at: number;
  wall: [string, string];
  plate: PlateName;
  person: { skin: string; shirt: string; hair: string; hairStyle: "short" | "long" | "bun" | "cap" };
}[] = [
  { kind: "restaurante", name: "RESTAURANTES", at: T.restaurantes, wall: ["#3a1f5c", "#1b1240"], plate: "google-negra", person: { skin: "#d9a07a", shirt: "#ff7a45", hair: "#1b120c", hairStyle: "short" } },
  { kind: "cafeteria", name: "CAFETERÍAS", at: T.cafeterias, wall: ["#4a2c1c", "#22140d"], plate: "instagram-b", person: { skin: "#f1c19c", shirt: "#22c3ff", hair: "#6b3a1e", hairStyle: "bun" } },
  { kind: "barberia", name: "BARBERÍAS", at: T.barberias, wall: ["#10304d", "#081a2c"], plate: "tiktok", person: { skin: "#8d5a3b", shirt: "#ffffff", hair: "#111111", hairStyle: "cap" } },
  { kind: "tienda", name: "TIENDAS", at: T.tiendas, wall: ["#0f3b3a", "#082222"], plate: "whatsapp", person: { skin: "#e9b48f", shirt: "#f43f5e", hair: "#3b2416", hairStyle: "long" } },
];

/** Escenario de un negocio (1080×860) con un cliente que acerca su celular a la placa. */
const ShopPanel: React.FC<{ i: number; t: number; tapAt: number }> = ({ i, t, tapAt }) => {
  const s = SHOPS[i];
  const cyc = (t - tapAt + 10) % 2.6; // repite el gesto cada 2,6 s
  const reach = cyc < 0.5 ? cyc / 0.5 : cyc < 1.4 ? 1 : cyc < 1.9 ? 1 - (cyc - 1.4) / 0.5 : 0;
  const ease = (x: number) => x * x * (3 - 2 * x);
  const arm = 0.15 + 0.85 * ease(reach);
  const plateX = 330;
  const plateY = 400;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 860, overflow: "hidden", borderRadius: 48, background: `linear-gradient(180deg, ${s.wall[0]}, ${s.wall[1]})` }}>
      {/* luz ambiental */}
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 700px 500px at 30% 20%, rgba(255,220,160,.20), transparent 70%)` }} />
      {/* decorado del fondo según el negocio */}
      {s.kind === "restaurante" && (
        <>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{ position: "absolute", left: 600 + k * 150, top: 120, width: 110, height: 150, borderRadius: 14, background: "rgba(255,255,255,.08)", border: "3px solid rgba(255,255,255,.12)" }} />
          ))}
          <div style={{ position: "absolute", left: 120, right: 120, top: 520, height: 26, borderRadius: 13, background: "#f5ede2" }} />
          <div style={{ position: "absolute", left: 160, right: 160, top: 546, height: 320, background: "linear-gradient(180deg,#7a3e2a,#4a2418)" }} />
          <div style={{ position: "absolute", left: 520, top: 470, width: 120, height: 50, borderRadius: "0 0 60px 60px", background: "#fff" }} />
          <div style={{ position: "absolute", left: 545, top: 440 + Math.sin(t * 3) * 3, width: 70, height: 30, borderRadius: 15, background: "#ffb347" }} />
        </>
      )}
      {s.kind === "cafeteria" && (
        <>
          <div style={{ position: "absolute", left: 560, top: 150, width: 380, height: 220, borderRadius: 20, background: "#1b0f09", border: "4px solid #6b4a32" }}>
            {["ESPRESSO", "LATTE", "CAPUCCINO"].map((m, k) => (
              <div key={m} style={{ fontFamily: FONT, color: "#f5d9b8", fontSize: 30, fontWeight: 600, margin: "18px 26px 0", opacity: 0.85 }}>{m}</div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 520, height: 26, background: "#d9b38c" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 546, height: 320, background: "linear-gradient(180deg,#6b4a32,#3a2618)" }} />
          <div style={{ position: "absolute", left: 600, top: 440, width: 80, height: 80, borderRadius: "0 0 26px 26px", background: "#fff" }} />
          {[0, 1, 2].map((k) => (
            <div key={k} style={{ position: "absolute", left: 615 + k * 18, top: 380 - ((t * 40 + k * 20) % 60), width: 10, height: 34, borderRadius: 8, background: "rgba(255,255,255,.5)", opacity: 1 - ((t * 40 + k * 20) % 60) / 60 }} />
          ))}
        </>
      )}
      {s.kind === "barberia" && (
        <>
          <div style={{ position: "absolute", left: 600, top: 90, width: 360, height: 330, borderRadius: 160, background: "linear-gradient(135deg,#bfe6ff,#5d8bb3)", border: "8px solid #c9d6e6", opacity: 0.85 }} />
          <div style={{ position: "absolute", left: 960, top: 150, width: 56, height: 300, borderRadius: 28, overflow: "hidden", border: "5px solid #dfe6ee" }}>
            <div style={{ position: "absolute", inset: -100, background: "repeating-linear-gradient(45deg,#e63946 0 22px,#fff 22px 44px,#1d4ed8 44px 66px,#fff 66px 88px)", transform: `translateY(${(t * 60) % 125}px)` }} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 540, height: 340, background: "repeating-linear-gradient(90deg,#1a2a3d 0 90px,#e8eef5 90px 180px)", opacity: 0.6 }} />
          <div style={{ position: "absolute", left: 120, right: 420, top: 520, height: 24, borderRadius: 12, background: "#c9d6e6" }} />
        </>
      )}
      {s.kind === "tienda" && (
        <>
          {[0, 1, 2].map((r) => (
            <div key={r} style={{ position: "absolute", left: 560, width: 440, top: 140 + r * 120, height: 12, borderRadius: 6, background: "#0a2b2a" }}>
              {[0, 1, 2, 3, 4].map((k) => (
                <div key={k} style={{ position: "absolute", bottom: 12, left: 14 + k * 86, width: 64, height: 70 + ((k + r) % 2) * 20, borderRadius: 10, background: ["#f43f5e", "#22c3ff", "#fbbf24", "#a78bfa", "#34d399"][(k + r) % 5] }} />
              ))}
            </div>
          ))}
          <div style={{ position: "absolute", left: 0, right: 0, top: 520, height: 26, background: "#cfe9e6" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 546, height: 320, background: "linear-gradient(180deg,#145552,#0a2b2a)" }} />
        </>
      )}
      {/* placa original del negocio */}
      <Plate name={s.plate} width={s.plate === "instagram-b" || s.plate === "google-negra" ? 300 : 320} x={plateX} y={s.plate === "instagram-b" ? 330 : plateY - 170} float={0} />
      {/* cliente */}
      <Person x={plateX + 400} y={880} scale={1.05} flip arm={arm} {...s.person} bob={Math.sin(t * 2.4 + i) * 4} blink={Math.floor(t * 30 + i * 13) % 90 < 4} smile={reach > 0.9 ? 1.6 : 1} />
      <NfcWaves x={plateX + 30} y={plateY - 30} at={tapAt + 0.45} until={tapAt + 1.4} size={260} />
      <NfcWaves x={plateX + 30} y={plateY - 30} at={tapAt + 3.05} until={tapAt + 4} size={260} />
      {/* letrero */}
      <div style={{ position: "absolute", left: 40, top: 40, display: "flex", alignItems: "center", gap: 18, padding: "14px 30px 14px 20px", borderRadius: 999, background: "rgba(4,12,32,.75)", border: `3px solid ${C.cyan}` }}>
        <BizGlyph kind={s.kind} size={58} color={C.cyan} />
        <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 48, color: "#fff", letterSpacing: 1 }}>{s.name}</span>
      </div>
    </div>
  );
};

/** Escena 5 — solución moderna y práctica para todo tipo de negocios. */
export const S5Business: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const street = t >= T.restaurantes - 0.25;
  const grid = t >= T.todoTipo;
  // cámara que recorre la calle
  let camX = 0;
  SHOPS.forEach((s, i) => {
    if (i > 0) camX = lerp(camX, i * 1120, prog(frame, s.at - 0.22, s.at + 0.2, inOut));
  });
  const streetIn = prog(frame, T.restaurantes - 0.25, T.restaurantes + 0.15, outExpo);
  const toGrid = prog(frame, T.todoTipo - 0.05, T.todoTipo + 0.45, inOut);
  return (
    <AbsoluteFill>
      <Background seed="s5" drift={camX * 0.4 + t * 20} />
      {/* introducción: moderna, práctica e ideal */}
      {!street && (
        <>
          <Kinetic
            top={240}
            size={86}
            words={[
              { text: "UNA", at: T.s5 },
              { text: "SOLUCIÓN", at: 24.2 },
              { text: "", at: 0, br: true },
              { text: "MODERNA", at: T.moderna, color: C.cyan },
              { text: "", at: 0, br: true },
              { text: "PRÁCTICA", at: T.practica, color: C.sky },
            ]}
          />
          <Plate name="google-negra-cuadrada" width={460} x={540} y={720} float={12} opacity={prog(frame, T.s5, T.s5 + 0.4)} scale={0.85 + 0.15 * pop(frame, T.s5)} />
          {(["restaurante", "cafeteria", "barberia", "tienda"] as Kind[]).map((k, i) => {
            const a = t * 0.9 + (i / 4) * Math.PI * 2;
            const appear = pop(frame, T.ideal + i * 0.1, { damping: 12 });
            return (
              <div key={k} style={{ position: "absolute", left: 540 + Math.cos(a) * 380 - 65, top: 860 + Math.sin(a) * 170 - 65, width: 130, height: 130, borderRadius: 34, background: "rgba(21,112,255,.85)", border: `3px solid ${C.cyan}`, display: "grid", placeItems: "center", transform: `scale(${appear})`, zIndex: Math.sin(a) > 0 ? 2 : 0 }}>
                <BizGlyph kind={k} size={70} />
              </div>
            );
          })}
        </>
      )}
      {/* la calle: cuatro negocios con parallax */}
      {street && (
        <AbsoluteFill style={{ opacity: streetIn }}>
          {SHOPS.map((s, i) => {
            // posición en la tira y en la cuadrícula final
            const sx = 0 + i * 1120 - camX;
            const sy = 330;
            const gx = 50 + (i % 2) * 505;
            const gy = 380 + Math.floor(i / 2) * 395;
            const sc = lerp(1, 0.44, toGrid);
            const x = lerp(sx, gx, toGrid);
            const y = lerp(sy, gy, toGrid);
            if (!grid && (sx < -1200 || sx > 1200)) return null;
            return (
              <div key={s.kind} style={{ position: "absolute", left: x, top: y, width: 1080, height: 860, transform: `scale(${sc})`, transformOrigin: "0 0", boxShadow: "0 30px 80px rgba(0,0,0,.45)", borderRadius: 48 }}>
                <ShopPanel i={i} t={t} tapAt={s.at} />
              </div>
            );
          })}
          {grid && (
            <Kinetic top={225} size={70} words={[{ text: "TODO TIPO", at: T.todoTipo }, { text: "DE NEGOCIOS", at: 30.85, color: C.cyan }]} />
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
