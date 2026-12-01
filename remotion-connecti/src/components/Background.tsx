import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { C } from "../theme";

/** Fondo tecnológico: degradado profundo, retícula en perspectiva, destellos y partículas
 *  en tres capas de parallax. `drift` desplaza las capas (cámara virtual). */
export const Background: React.FC<{ hue?: "navy" | "blue"; drift?: number; grid?: boolean; seed?: string }> = ({
  hue = "navy",
  drift = 0,
  grid = true,
  seed = "bg",
}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const top = hue === "navy" ? C.navy : "#08205a";
  const mid = hue === "navy" ? C.navy3 : "#0d3a9a";
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${top} 0%, ${mid} 55%, ${C.navy} 100%)` }} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 900px 700px at ${50 + Math.sin(t * 0.4) * 12}% ${32 + Math.cos(t * 0.3) * 6}%, rgba(34,195,255,.28), transparent 70%),
                       radial-gradient(ellipse 700px 600px at ${20 + Math.cos(t * 0.35) * 10}% 82%, rgba(21,112,255,.30), transparent 70%)`,
        }}
      />
      {grid && (
        <div
          style={{
            position: "absolute",
            left: -540,
            right: -540,
            bottom: -200,
            height: 900,
            transform: `perspective(700px) rotateX(64deg) translateY(${(t * 60 + drift * 0.6) % 90}px)`,
            transformOrigin: "50% 0%",
            backgroundImage:
              "linear-gradient(rgba(34,195,255,.22) 2px, transparent 2px), linear-gradient(90deg, rgba(34,195,255,.22) 2px, transparent 2px)",
            backgroundSize: "90px 90px",
            maskImage: "linear-gradient(180deg, transparent, black 40%, black)",
            WebkitMaskImage: "linear-gradient(180deg, transparent, black 40%, black)",
          }}
        />
      )}
      {[0, 1, 2].map((layer) => (
        <AbsoluteFill key={layer} style={{ transform: `translateX(${-drift * (0.2 + layer * 0.35)}px)` }}>
          {new Array(22).fill(0).map((_, i) => {
            const s = `${seed}-${layer}-${i}`;
            const x = random(s + "x") * 1300 - 110;
            const speed = 8 + layer * 14 + random(s + "v") * 10;
            const y = ((random(s + "y") * 2100 - t * speed) % 2100 + 2100) % 2100 - 90;
            const size = 2 + layer * 2.2 + random(s + "r") * 3;
            const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1 + random(s + "t") * 2) + i));
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  background: layer === 2 ? C.white : C.cyan,
                  opacity: (0.18 + layer * 0.22) * tw,
                  boxShadow: `0 0 ${6 + layer * 6}px ${C.cyan}`,
                }}
              />
            );
          })}
        </AbsoluteFill>
      ))}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(2,8,24,.65) 100%)" }} />
    </AbsoluteFill>
  );
};
