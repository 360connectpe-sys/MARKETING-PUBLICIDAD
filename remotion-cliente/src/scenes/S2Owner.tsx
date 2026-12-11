import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf, step } from "../components/kf";
import { BurgerBack, BurgerCounter, COUNTER_TOP } from "../ui/Burger";
import { CAST, Face, Toon } from "../characters/Toon";
import { Connecti } from "../characters/Connecti";
import { cPose } from "../components/Extras";
import { Kinetic } from "../components/Kinetic";
import { NotFollowed } from "../ui/Social";
import { pop } from "../components/anim";
import { blinkAt } from "../components/talk";
import { C } from "../theme";
import { FPS } from "../timing";

/** Escena 2 — el dueño celebra la venta; Connecti le explica que el cliente no lo siguió. */
export const S2Owner: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const ka = pop(frame, 4.35, { damping: 10 }) * kf(t, [[5.8, 1], [6.1, 0]]);
  const celebrate = t < 5.9;
  // expresiones progresivas: alegría → sonrisa → duda → preocupación
  const face = step<Face>(t, [[0, "joy"], [5.9, "smile"], [6.5, "o"], [7.05, "flat"], [7.6, "sad"]]);
  const worry = kf(t, [[6.5, 0], [7.2, 0.5], [7.9, 1]]);
  const arm = celebrate ? 150 + Math.sin(t * 12) * 14 : kf(t, [[5.9, 150], [6.2, 20], [7.6, 20], [7.9, 70]]);
  const cIn = pop(frame, 5.95, { damping: 11, stiffness: 170 });
  const card = pop(frame, 6.75, { damping: 14 });
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${kf(t, [[3.95, 1.5], [8.6, 1.62]])})`, transformOrigin: "380px 980px" }}>
        <BurgerBack drift={t * 10} />
        <Toon look={CAST.dueno} id="s2-owner" p={{ x: 380, y: 1290, scale: 0.92, armR: [arm, celebrate ? -30 : -10], handR: celebrate ? "open" : "ball", armL: [celebrate ? 150 - Math.sin(t * 12) * 14 : kf(t, [[5.9, 150], [6.2, 20], [7.6, 20], [7.9, 70]]), celebrate ? 30 : -100], handL: celebrate ? "open" : "ball", face, worry, sweat: kf(t, [[7.7, 0], [8.0, 1]]), lookX: t > 6.2 ? 0.8 : 0, lookY: t > 6.2 ? 0.3 : -0.2, headTilt: t > 7.6 ? -6 : 0, bob: celebrate ? Math.abs(Math.sin(t * 9)) * -16 : 0, blink: blinkAt(t, 4) }} />
        <BurgerCounter ka={ka} />
        {/* monedas de la venta */}
        {t > 4.35 && t < 5.9 && [...Array(6)].map((_, i) => {
          const u = t - 4.35 - i * 0.08;
          if (u < 0) return null;
          return <div key={i} style={{ position: "absolute", left: 150 + i * 18 + u * (i - 2.5) * 60, top: 880 - u * 300 + u * u * 500, width: 34, height: 34, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%,#fff3b0,#f5b301)", border: "4px solid #1b1b2f" }} />;
        })}
        {/* Connecti salta al mostrador */}
        {t > 5.9 && (
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${(1 - cIn) * 400}px, ${(1 - cIn) * -300}px)` }}>
            <Connecti idPrefix="s2c" pose={cPose(t, { x: 640, y: COUNTER_TOP + 6, scale: 0.42, flip: true, eyes: t > 7.2 ? "normal" : "wide", browTilt: 0.8, browL: 0.6, browR: 0.6, smile: -0.3, armR: [kf(t, [[6.2, 20], [6.45, 100]]), -20], handR: "point", armL: [kf(t, [[6.9, 20], [7.1, 120]]), 40], handL: "open", lookX: -0.7, waves: 0.6, squash: 1 + (1 - cIn) * 0.15 })} />
          </div>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,4,.75) 0%, rgba(20,8,4,.45) 16%, transparent 26%)" }} />
      {/* tarjeta: se fue sin seguirte */}
      {t > 6.7 && (
        <div style={{ position: "absolute", left: 280, top: 430, transform: `scale(${card}) rotate(${(1 - card) * 8}deg)`, transformOrigin: "50% 100%" }}>
          <NotFollowed t={t - 6.75} />
        </div>
      )}
      <Kinetic top={200} size={70} exitAt={5.75} words={[{ text: "¡COMPRÓ Y", at: 4.0 }, { text: "", at: 0, br: true }, { text: "QUEDÓ FELIZ!", at: 5.02, color: C.yellow }]} />
      <Kinetic top={200} size={70} words={[{ text: "PERO SE FUE", at: 6.11 }, { text: "", at: 0, br: true }, { text: "SIN SEGUIRTE", at: 6.73, color: "#ff5a5a" }]} />
    </AbsoluteFill>
  );
};
