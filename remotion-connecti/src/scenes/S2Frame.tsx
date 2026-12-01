import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { inOut, outExpo, pop, prog } from "../components/anim";
import { Actor, usePose } from "../components/Actor";
import { Kinetic } from "../components/Kinetic";

/** Escena 2 — "¿una simple placa decorativa?": la enmarcan como un cuadro y ella lo rompe. */
export const S2Frame: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const pose = usePose(540, 1175, 1.28);
  const drop = pop(frame, 6.74, { damping: 11, stiffness: 160 });
  const brk = prog(frame, 8.72, 9.4, outExpo);
  const shake = t > 8.2 && t < 8.72 ? Math.sin(t * 70) * 4 : 0;
  const frameOn = t >= 6.7 && brk < 1;
  const FX = 540;
  const FY = 800; // centro del cuadro
  const W = 640;
  const H = 800;
  const bars = [
    { x: 0, y: -H / 2, w: W + 60, h: 60, dx: -120, dy: -900, r: -40 },
    { x: 0, y: H / 2, w: W + 60, h: 60, dx: 150, dy: 900, r: 35 },
    { x: -W / 2, y: 0, w: 60, h: H, dx: -900, dy: -80, r: -25 },
    { x: W / 2, y: 0, w: 60, h: H, dx: 900, dy: 60, r: 30 },
  ];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* pared de galería con foco cálido */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#14233f,#1b3a73 60%,#0e1c3a)" }} />
      <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, rgba(255,255,255,.025) 0 2px, transparent 2px 120px)" }} />
      <div style={{ position: "absolute", left: 140, top: -100, width: 800, height: 1500, background: "radial-gradient(ellipse at 50% 0%, rgba(255,236,190,.35), transparent 65%)", clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, height: 800, background: "linear-gradient(180deg,#0b162e,#060d1f)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, height: 4, background: "rgba(255,236,190,.25)" }} />
      <Actor pose={pose} id="s2" />
      {/* marco dorado */}
      {frameOn &&
        bars.map((b, i) => {
          const fall = (1 - drop) * -1200;
          const bx = FX + b.x + b.dx * brk;
          const by = FY + b.y + fall + b.dy * brk * brk;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: bx - b.w / 2 + shake,
                top: by - b.h / 2,
                width: b.w,
                height: b.h,
                borderRadius: 8,
                background: "linear-gradient(135deg,#f6d77a,#c8962e 45%,#f3d27a 60%,#a67619)",
                boxShadow: "inset 0 0 0 6px rgba(255,255,255,.25), inset 0 0 0 14px rgba(120,80,10,.35), 0 18px 40px rgba(0,0,0,.45)",
                transform: `rotate(${b.r * brk * 3}deg)`,
              }}
            />
          );
        })}
      {/* cartel de museo */}
      {frameOn && (
        <div style={{ position: "absolute", left: FX - 190, top: FY + H / 2 + 50 + (1 - pop(frame, 7.27)) * 60, width: 380, padding: "14px 20px", background: "#f4efe4", borderRadius: 8, boxShadow: "0 10px 24px rgba(0,0,0,.4)", fontFamily: FONT, color: "#2a2a2a", textAlign: "center", opacity: pop(frame, 7.27) * (1 - brk), transform: `rotate(${brk * 30}deg) translateY(${brk * 400}px)` }}>
          <div style={{ fontWeight: 700, fontSize: 30 }}>Placa decorativa</div>
          <div style={{ fontSize: 22, opacity: 0.7 }}>Acrílico · Solo adorna</div>
        </div>
      )}
      {/* chispas al romperlo */}
      {t > 8.72 &&
        new Array(30).fill(0).map((_, i) => {
          const a = random(`a${i}`) * Math.PI * 2;
          const k = prog(frame, 8.72, 9.6, outExpo);
          const d = 60 + k * (300 + random(`d${i}`) * 300);
          return <div key={i} style={{ position: "absolute", left: FX + Math.cos(a) * d, top: FY + Math.sin(a) * d, width: 10, height: 10, borderRadius: 2, background: i % 2 ? "#f6d77a" : C.cyan, transform: `rotate(${k * 400}deg)`, opacity: 1 - k }} />;
        })}
      {/* destello de "sorprenderte" */}
      {t > 9.55 &&
        new Array(14).fill(0).map((_, i) => {
          const a = (i / 14) * Math.PI * 2 + t;
          const k = prog(frame, 9.55, 10.5, outExpo);
          return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * (200 + k * 260) - 9, top: 830 + Math.sin(a) * (200 + k * 330) - 9, width: 18, height: 18, background: "#ffd23f", clipPath: "polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)", opacity: 1 - k * 0.8 }} />;
        })}
      <Kinetic top={235} size={82} exitAt={8.75} words={[{ text: "¿UNA SIMPLE", at: 6.74 }, { text: "", at: 0, br: true }, { text: "PLACA?", at: 7.27, color: "#f6d77a" }]} />
      <Kinetic top={235} size={88} exitAt={10.5} words={[{ text: "DÉJAME", at: 9.02 }, { text: "", at: 0, br: true }, { text: "SORPRENDERTE", at: 9.55, color: C.cyan }]} />
      <Kinetic top={240} size={62} weight={800} exitAt={6.6} words={[{ text: "SEGURAMENTE", at: 4.3, color: C.sky }, { text: "", at: 0, br: true }, { text: "PIENSAS…", at: 5.28, color: C.sky }]} />
    </AbsoluteFill>
  );
};
