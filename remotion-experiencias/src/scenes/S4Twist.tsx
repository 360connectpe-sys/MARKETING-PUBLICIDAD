import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Phone } from "../components/Phone";
import { WebDemo } from "../ui/WebDemo";
import { Kinetic } from "../components/Kinetic";
import { Background } from "../components/Background";
import { C } from "../theme";
import { FPS } from "../timing";

/** Escena 4 — "¿por qué detenernos ahí?": la web se pixela y se convierte en una consola de juego. */
export const S4Twist: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const pix = kf(t, [[28.6, 0], [29.2, 1]]);
  const dive = kf(t, [[29.35, 0], [29.85, 1]]);
  const shake = t > 28.5 && t < 29.3 ? Math.sin(t * 80) * 6 : 0;
  const glitch = t > 28.4 && t < 29.3 && Math.floor(t * 20) % 3 === 0;
  const w = 420;
  const cells = 12;
  const cell = 484 / cells;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Background seed="s4" hue="blue" drift={t * 40} />
      <AbsoluteFill style={{ transform: `scale(${1 + dive * 4.5}) translate(${shake}px, 0)`, transformOrigin: "540px 900px" }}>
        <Phone width={w} glow={0.5 + pix} style={{ left: 540 - w / 2, top: 470 }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 484, height: 1040, transform: `scale(${(w * 0.93) / 484})`, transformOrigin: "0 0" }}>
            <WebDemo theme="norteno" s={{ scroll: 0, cat: 0, cart: 0, pricePulse: 0, added: -1, socialPulse: 0, promoPulse: 0, sheet: 0 }} t={t} />
            {glitch && <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(255,0,80,.35), transparent 30%, rgba(0,200,255,.35))", mixBlendMode: "screen", transform: `translateX(${(Math.floor(t * 30) % 5) * 6 - 12}px)` }} />}
            {/* los bloques se convierten en píxeles */}
            {[...Array(cells * 22)].map((_, i) => {
              const cx = i % cells;
              const cy = Math.floor(i / cells);
              const d = random(`px${i}`);
              const on = pix > d * 0.9;
              if (!on) return null;
              const col = ["#1b1b2f", "#2f6bff", "#22c3ff", "#5c94fc", "#ffd23f", "#e63946", "#3fae6e"][Math.floor(random(`c${i}`) * 7)];
              return <div key={i} style={{ position: "absolute", left: cx * cell, top: cy * cell, width: cell + 1, height: cell + 1, background: pix > 0.98 ? "#1b1b2f" : col }} />;
            })}
            {pix > 0.98 && (
              <div style={{ position: "absolute", inset: 0, background: "#1b1b2f", display: "grid", placeItems: "center", fontFamily: "'Courier New', monospace", fontWeight: 900, color: "#ffd23f", fontSize: 54, textAlign: "center", textShadow: "4px 4px 0 #e63946" }}>
                <div>
                  ¡A JUGAR!
                  <div style={{ fontSize: 30, color: "#fff", marginTop: 24, opacity: Math.floor(t * 4) % 2 ? 1 : 0.2 }}>▶ PRESIONA START</div>
                </div>
              </div>
            )}
          </div>
        </Phone>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#fff", opacity: interpolate(t, [29.6, 29.8, 29.95], [0, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
      <Kinetic top={220} size={84} exitAt={29.4} words={[{ text: "¿POR QUÉ", at: 28.19 }, { text: "", at: 0, br: true }, { text: "DETENERNOS", at: 28.73, color: C.cyan }, { text: "AHÍ?", at: 29.0, color: "#ffd23f" }]} />
    </AbsoluteFill>
  );
};
