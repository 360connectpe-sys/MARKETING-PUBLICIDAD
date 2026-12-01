import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { inOut, outExpo, pop, prog } from "../components/anim";
import { Counter } from "../components/Stage";
import { Actor, usePose } from "../components/Actor";
import { HandPhone } from "../components/HandPhone";
import { NfcWaves } from "../components/NfcWaves";
import { Kinetic } from "../components/Kinetic";

/** Escena 6 — un celular se acerca y conecta; luego la cámara escanea su código QR. */
export const S6Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const SC = 1.12;
  const X = 470;
  const Y = 1188;
  const pose = usePose(X, Y, SC);
  // pecho (código QR) en el lienzo
  const qx = X + (200 - 200) * SC;
  const qy = Y - (540 - (310 + 44)) * SC;
  const phoneIn = prog(frame, 32.75, 33.5, outExpo) - prog(frame, 34.1, 34.6, inOut);
  // acercamiento de cámara al QR
  const zoom = prog(frame, 34.88, 35.45, inOut) - prog(frame, 36.3, 36.48, inOut);
  const cam = 1 + zoom * 0.75;
  const scan = prog(frame, 35.3, 36.1);
  const found = pop(frame, 36.23, { damping: 12 });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${cam})`, transformOrigin: `${qx}px ${qy}px` }}>
        <Counter drift={(t - 31.95) * 20} />
        <Actor pose={pose} id="s6" />
        <NfcWaves x={qx + 30} y={qy} at={33.5} until={34.2} size={320} />
        {/* celular con su notificación */}
        <div style={{ position: "absolute", left: 0, top: 0 }}>
          <HandPhone x={qx + 110 + (1 - phoneIn) * 700} y={qy - 160 + (1 - phoneIn) * 200} rotate={18 - (1 - phoneIn) * 10} scale={0.62} sleeve="#2f6bff" />
        </div>
        {/* visor de cámara sobre el QR */}
        {t > 34.85 && (
          <svg style={{ position: "absolute", left: qx - 70, top: qy - 70, width: 140, height: 140, overflow: "visible" }}>
            {["M0 30 V0 H30", "M110 0 H140 V30", "M140 110 V140 H110", "M30 140 H0 V110"].map((d) => (
              <path key={d} d={d} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" transform={`translate(${70 * (1 - pop(frame, 34.88))} ${70 * (1 - pop(frame, 34.88))}) scale(${pop(frame, 34.88)})`} />
            ))}
            {scan > 0 && scan < 1 && <rect x={6} y={6 + scan * 128} width={128} height={4} fill={C.cyan} style={{ filter: `drop-shadow(0 0 8px ${C.cyan})` }} />}
          </svg>
        )}
      </AbsoluteFill>
      {/* notificación de conexión */}
      {t > 33.6 && t < 34.7 && (
        <div style={{ position: "absolute", left: 160, right: 160, top: 470, padding: "22px 28px", borderRadius: 28, background: "rgba(255,255,255,.97)", display: "flex", alignItems: "center", gap: 20, boxShadow: "0 24px 60px rgba(0,0,0,.4)", transform: `translateY(${(1 - pop(frame, 33.6)) * -200}px)`, opacity: 1 - prog(frame, 34.45, 34.7), fontFamily: FONT }}>
          <div style={{ width: 70, height: 70, borderRadius: "50%", background: "#22c55e", display: "grid", placeItems: "center" }}>
            <svg width={40} height={40} viewBox="0 0 40 40"><path d="M9 21 L17 29 L32 12" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 36, color: "#111" }}>¡Conectado!</div>
            <div style={{ fontWeight: 500, fontSize: 26, color: "#5f6368" }}>Vía NFC · al instante</div>
          </div>
        </div>
      )}
      {/* resultado del escaneo */}
      {t > 36.2 && (
        <div style={{ position: "absolute", left: 210, right: 210, top: 470, padding: "20px 26px", borderRadius: 28, background: "rgba(255,255,255,.97)", display: "flex", alignItems: "center", gap: 18, transform: `scale(${found})`, boxShadow: "0 24px 60px rgba(0,0,0,.4)", fontFamily: FONT }}>
          <svg width={60} height={60} viewBox="0 0 54 54">
            {["M4 18 V4 H18", "M36 4 H50 V18", "M50 36 V50 H36", "M18 50 H4 V36"].map((d) => <path key={d} d={d} stroke={C.blue} strokeWidth={6} fill="none" strokeLinecap="round" />)}
            <rect x={16} y={16} width={22} height={22} rx={3} fill={C.blue} />
          </svg>
          <div style={{ fontWeight: 800, fontSize: 34, color: "#111" }}>Código QR leído</div>
        </div>
      )}
      <Kinetic top={235} size={74} exitAt={34.7} words={[{ text: "ACERCA", at: 32.9 }, { text: "EL CELULAR", at: 33.56, color: C.cyan }]} />
      <Kinetic top={235} size={74} words={[{ text: "O ESCANEA", at: 34.88 }, { text: "EL QR", at: 36.0, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
