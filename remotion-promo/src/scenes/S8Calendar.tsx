import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PremiumBg } from "../components/PremiumBg";
import { CAST, Toon } from "../characters/Toon";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { blinkAt, talkAt } from "../components/talk";
import { C, BODY, DISPLAY } from "../theme";
import { FPS } from "../timing";

/** Escena 8 — calendario de diciembre 2026; el 20 se ilumina en amarillo. */
export const S8Calendar: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const OFFSET = 1; // diciembre 2026 empieza en martes (semana de lunes a domingo)
  const cell = 108;
  const gx = 540 - (cell * 7) / 2;
  const gy = 690;
  const hit = 47.12;
  // marcador que avanza día a día hasta el 20
  const sweep = interpolate(t, [45.8, 47.0], [2, 20], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shake = t > hit && t < hit + 0.3 ? Math.sin(t * 90) * 10 * (1 - (t - hit) / 0.3) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PremiumBg seed="s8" drift={t * 10} />
      <div style={{ position: "absolute", left: gx - 40, top: 520, width: cell * 7 + 80, height: 700, borderRadius: 36, background: "rgba(255,255,255,.97)", boxShadow: "0 30px 80px rgba(0,0,0,.5)", transform: `translateX(${shake}px) scale(${pop(frame, 43.95, { damping: 15 })})`, overflow: "hidden" }}>
        <div style={{ height: 130, background: `linear-gradient(135deg, ${C.navy}, ${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <span style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 58, color: "#fff", letterSpacing: 2 }}>DICIEMBRE</span>
          <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 40, color: C.yellow }}>2026</span>
        </div>
        {/* anillas */}
        {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 90 + i * 210, top: -18, width: 22, height: 48, borderRadius: 11, background: "#cfd6e2", border: "3px solid #8b94a6" }} />)}
        <div style={{ display: "grid", gridTemplateColumns: `repeat(7, ${cell}px)`, padding: "14px 40px 0" }}>
          {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => <div key={i} style={{ textAlign: "center", fontFamily: BODY, fontWeight: 800, fontSize: 30, color: i > 4 ? "#e63946" : C.navy, height: 50 }}>{d}</div>)}
          {[...Array(OFFSET)].map((_, i) => <div key={`e${i}`} />)}
          {[...Array(31)].map((_, i) => {
            const d = i + 1;
            const k = pop(frame, 44.05 + i * 0.025, { damping: 14, stiffness: 220 });
            const passed = d < sweep && d !== 20;
            const is20 = d === 20;
            const lit = is20 && t >= hit;
            const cur = Math.round(sweep) === d && !lit;
            return (
              <div key={d} style={{ height: 78, display: "grid", placeItems: "center", transform: `scale(${k * (lit ? 1 + 0.25 * pop(frame, hit, { damping: 7 }) : 1)})`, position: "relative", zIndex: lit ? 2 : 1 }}>
                <div style={{ width: 70, height: 70, borderRadius: 18, display: "grid", placeItems: "center", fontFamily: BODY, fontWeight: lit ? 900 : 700, fontSize: lit ? 40 : 32, background: lit ? C.yellow : cur ? C.cyan : "transparent", color: lit ? C.navy : passed ? "#b5bfcf" : C.navy, boxShadow: lit ? `0 0 0 6px rgba(255,193,7,.35), 0 0 60px ${C.yellow}` : "none", textDecoration: passed ? "line-through" : "none" }}>{d}</div>
              </div>
            );
          })}
        </div>
      </div>
      {/* onda de impacto del día 20 */}
      {t > hit &&
        [0, 1].map((i) => {
          const k = Math.min(1, (t - hit - i * 0.12) / 0.7);
          if (k < 0) return null;
          const col = (19 + OFFSET) % 7;
          const row = Math.floor((19 + OFFSET) / 7);
          const cxp = gx + col * cell + cell / 2;
          const cyp = 520 + 130 + 14 + 50 + row * 78 + 39;
          return <div key={i} style={{ position: "absolute", left: cxp - 60, top: cyp - 60, width: 120, height: 120, borderRadius: 60, border: `6px solid ${C.yellow}`, transform: `scale(${1 + k * 5})`, opacity: 1 - k }} />;
        })}
      <Toon look={CAST.jimmy} id="s8-jimmy" p={{ x: 930, y: 1300, scale: 0.42, armL: [140, -20], handL: "point", face: t > hit ? "grin" : "smile", talk: talkAt(t), blink: blinkAt(t, 6), lookX: -0.6, lookY: -0.5, flip: false }} />
      <Kinetic top={205} size={64} exitAt={45.6} words={[{ text: "¡NO DEJES PASAR", at: 43.89 }, { text: "", at: 0, br: true }, { text: "ESTA OPORTUNIDAD!", at: 44.68, color: C.yellow }]} />
      <Kinetic top={200} size={62} words={[{ text: "PROMOCIÓN HASTA EL", at: 45.71 }, { text: "", at: 0, br: true }, { text: "20 DE DICIEMBRE", at: 47.12, color: C.yellow, size: 78 }]} />
    </AbsoluteFill>
  );
};
