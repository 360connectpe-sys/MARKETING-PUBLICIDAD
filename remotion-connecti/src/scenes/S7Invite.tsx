import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { inOut, outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";
import { Actor, usePose } from "../components/Actor";
import { Lightbulb } from "../components/Props";
import { Kinetic } from "../components/Kinetic";
import { S } from "../timing";

/** Escena 7 — pequeña e inteligente; se suma a un negocio y luego invita al espectador. */
export const S7Invite: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  // tamaño cómico: se encoge en "pequeña" y vuelve en "inteligente"
  const small = prog(frame, 36.7, 36.95, outExpo) - prog(frame, 37.2, 37.45, outExpo);
  // salta dentro de la tienda
  const shopIn = prog(frame, 38.35, 38.9, inOut);
  // primer plano final
  const close = prog(frame, S.s7c - 0.05, S.s7c + 0.45, inOut);
  const scale = (1.05 - small * 0.55) * (1 + close * 0.7);
  const y = 1190 + close * 400;
  const x = 540 - shopIn * (1 - close) * 120;
  const pose = usePose(x, y, scale);
  const bulb = pop(frame, 37.45, { damping: 9 });
  const antX = x + (292 - 200) * scale;
  const antY = y - (540 - 100) * scale;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Background seed="s7" drift={t * 10} />
      {/* tienda */}
      <AbsoluteFill style={{ opacity: shopIn * (1 - close), transform: `translateX(${(1 - shopIn) * 300}px)` }}>
        <div style={{ position: "absolute", left: 60, right: 60, top: 470, height: 720, borderRadius: "36px 36px 0 0", background: "linear-gradient(180deg,#f1f6ff,#d6e4fb)" }} />
        <div style={{ position: "absolute", left: 40, right: 40, top: 430, height: 120, borderRadius: 26, background: `repeating-linear-gradient(90deg, ${C.blue} 0 90px, #fff 90px 180px)`, boxShadow: "0 14px 30px rgba(0,0,0,.3)" }} />
        <div style={{ position: "absolute", left: 300, right: 300, top: 360, height: 90, borderRadius: 20, background: C.navy, color: "#fff", display: "grid", placeItems: "center", fontFamily: FONT, fontWeight: 900, fontSize: 46, letterSpacing: 2 }}>TU NEGOCIO</div>
        {[0, 1].map((r) => (
          <div key={r} style={{ position: "absolute", left: 640, width: 330, top: 640 + r * 170, height: 12, borderRadius: 6, background: "#9fb3d9" }}>
            {[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", bottom: 12, left: 14 + k * 80, width: 56, height: 70 + (k % 2) * 24, borderRadius: 10, background: ["#22c3ff", "#1570ff", "#8fdcff", "#2f6bff"][(k + r) % 4] }} />)}
          </div>
        ))}
        <div style={{ position: "absolute", left: 600, top: 1050, width: 230, height: 140, borderRadius: 18, background: C.navy3 }}>
          <div style={{ position: "absolute", left: 26, top: 22, width: 130, height: 36, borderRadius: 8, background: C.cyan, opacity: 0.7 }} />
        </div>
        <div style={{ position: "absolute", left: 60, right: 60, top: 1190, height: 26, background: "#eef5ff" }} />
      </AbsoluteFill>
      {/* regla para "pequeña" */}
      {small > 0.01 && (
        <div style={{ position: "absolute", left: 760, top: 1190 - 600, width: 46, height: 600, background: "#ffd23f", borderRadius: 8, opacity: small, transform: `scaleY(${small})`, transformOrigin: "50% 100%" }}>
          {new Array(12).fill(0).map((_, i) => <div key={i} style={{ position: "absolute", left: 0, top: i * 50, width: i % 2 ? 18 : 30, height: 4, background: "#5a4300" }} />)}
        </div>
      )}
      <Actor pose={pose} id="s7" />
      {t > 37.4 && t < 38.4 && (
        <div style={{ position: "absolute", left: antX - 40, top: antY - 150, transform: `scale(${bulb})` }}>
          <Lightbulb size={80} on={prog(frame, 37.55, 37.8)} />
        </div>
      )}
      <Kinetic top={235} size={88} exitAt={38.3} words={[{ text: "PEQUEÑA", at: 36.73, color: C.sky }, { text: "", at: 0, br: true }, { text: "INTELIGENTE", at: 37.4, color: C.cyan }]} />
      <Kinetic top={235} size={76} exitAt={S.s7c - 0.1} words={[{ text: "LISTA PARA", at: 38.83 }, { text: "", at: 0, br: true }, { text: "TU NEGOCIO", at: 40.68, color: C.cyan }]} />
      <Kinetic top={235} size={92} words={[{ text: "¿ESTÁS", at: 41.9 }, { text: "LISTO?", at: 42.28, color: C.cyan }]} />
      <Kinetic top={360} size={56} weight={800} words={[{ text: "MODERNIZA TU NEGOCIO", at: 42.97, color: C.sky }]} />
    </AbsoluteFill>
  );
};
