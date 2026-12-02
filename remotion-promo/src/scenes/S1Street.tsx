import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Street } from "../ui/Street";
import { CAST, Toon } from "../characters/Toon";
import { Kinetic } from "../components/Kinetic";
import { BrandLockup } from "../components/Brand";
import { pop } from "../components/anim";
import { blinkAt } from "../components/talk";
import { C, DISPLAY } from "../theme";
import { FPS } from "../timing";

/** Escena 1 — recorrido por una calle comercial y la pregunta inicial. */
export const S1Street: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  // cámara: recorre los locales, se abre y entra por la vidriera del restaurante
  const cx = kf(t, [[0, 420], [4.9, 2000], [5.9, 1210], [6.8, 1210], [7.46, 390]]);
  const cy = kf(t, [[0, 1050], [4.9, 1050], [5.9, 1000], [6.8, 1000], [7.46, 1120]]);
  const zoom = kf(t, [[0, 0.88], [4.9, 0.85], [5.9, 0.46], [6.8, 0.46], [7.46, 2.6]]);
  const jx = kf(t, [[0.2, 360], [4.9, 1880]]);
  const walking = t > 0.2 && t < 4.9;
  const present = t >= 4.9;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: C.navy }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 2420, height: 1920, transformOrigin: "0 0", transform: `translate(${540 - cx * zoom}px, ${960 - cy * zoom}px) scale(${zoom})` }}>
        <Street t={t} lit={interpolate(t, [0, 0.6], [0.4, 1], { extrapolateRight: "clamp" })} />
        <Toon
          look={CAST.jimmy}
          id="s1-jimmy"
          p={{ x: jx, y: 1440, scale: 0.72, walk: walking ? t * 8 : 0, walkAmt: walking ? 1 : 0, armR: present ? [kf(t, [[4.9, 20], [5.2, 120]]), -20] : undefined, handR: present ? "open" : "ball", face: present ? "grin" : "smile", lookX: walking ? 0.4 : 0, blink: blinkAt(t, 1) }}
        />
      </div>
      {/* viñeta y luz superior para el texto */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,18,42,.85) 0%, rgba(6,18,42,.25) 26%, transparent 40%)" }} />
      <Kinetic top={200} size={86} exitAt={1.75} words={[{ text: "¿TIENES UN", at: 0.12 }, { text: "", at: 0, br: true }, { text: "NEGOCIO?", at: 0.74, color: C.yellow }]} />
      <Kinetic top={200} size={74} exitAt={3.45} words={[{ text: "¿QUIERES LLEVARLO", at: 1.84 }, { text: "", at: 0, br: true }, { text: "AL", at: 2.43 }, { text: "MUNDO DIGITAL?", at: 2.58, color: C.cyan }]} />
      {t > 3.5 && t < 7.0 && <BrandLockup x={510} y={270} w={380} at={3.69} />}
      {t > 4.8 && t < 7.0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 400, textAlign: "center" }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: "#fff", transform: `scale(${pop(frame, 4.94, { damping: 12 })})`, textShadow: "0 6px 20px rgba(0,0,0,.5)" }}>
            <span style={{ color: C.yellow }}>2</span> GRANDES OPORTUNIDADES
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 22 }}>
            {[
              { n: "1", txt: "PÁGINA WEB", at: 5.75 },
              { n: "2", txt: "CATÁLOGO PDF", at: 6.15 },
            ].map((c) => {
              const k = pop(frame, c.at, { damping: 12, stiffness: 200 });
              return (
                <div key={c.n} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 26px", borderRadius: 22, background: "rgba(11,31,59,.85)", border: `3px solid ${C.cyan}`, transform: `translateY(${(1 - k) * 60}px) scale(${k})`, opacity: Math.min(1, k * 2) }}>
                  <div style={{ width: 50, height: 50, borderRadius: 25, background: C.yellow, color: C.navy, display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 900, fontSize: 32 }}>{c.n}</div>
                  <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 36, color: "#fff" }}>{c.txt}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 58%, rgba(255,230,180,.95), transparent 60%)", opacity: interpolate(t, [7.1, 7.46], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
    </AbsoluteFill>
  );
};
