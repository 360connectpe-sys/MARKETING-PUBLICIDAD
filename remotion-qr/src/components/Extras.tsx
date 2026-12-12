import React from "react";
import { useCurrentFrame } from "remotion";
import { BASE_POSE, Pose } from "../characters/Connecti";
import { pop } from "./anim";
import { talkAt } from "./talk";
import { FPS } from "../timing";

/** Pose de Connecti con parpadeo y boca sincronizada con la narración. */
export const cPose = (t: number, o: Partial<Pose>): Pose => {
  const b = (t * 1000) % 3400 < 120 ? 1 : 0;
  const talk = 0; // Connecty no habla: la voz es narración en off
  return { ...BASE_POSE, blinkL: b, blinkR: b, mouthOpen: talk * 0.9, mouthWide: talk * 0.4, ...o };
};

/** Sirena roja de alarma (se coloca sobre la cabeza de Connecti). */
export const Siren: React.FC<{ x: number; y: number; size: number; on: number }> = ({ x, y, size, on }) => {
  const t = useCurrentFrame() / FPS;
  const a = (t * 540) % 360;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size, width: size, height: size, opacity: on }}>
      <div style={{ position: "absolute", left: size / 2 - size * 2, top: size * 0.4 - size * 2, width: size * 4, height: size * 4, background: `conic-gradient(from ${a}deg, rgba(255,40,40,.55) 0 30deg, transparent 30deg 180deg, rgba(255,40,40,.55) 180deg 210deg, transparent 210deg)`, borderRadius: "50%", maskImage: "radial-gradient(circle, black 20%, transparent 70%)", WebkitMaskImage: "radial-gradient(circle, black 20%, transparent 70%)" }} />
      <div style={{ position: "absolute", left: size * 0.18, top: size * 0.1, width: size * 0.64, height: size * 0.7, borderRadius: `${size * 0.32}px ${size * 0.32}px 6px 6px`, background: "radial-gradient(circle at 40% 35%, #ffb0b0, #ff2b2b 55%, #b00000)", border: "5px solid #1b1b2f", boxShadow: `0 0 ${30 + 20 * Math.sin(t * 20)}px #ff2b2b` }} />
      <div style={{ position: "absolute", left: size * 0.06, top: size * 0.78, width: size * 0.88, height: size * 0.2, borderRadius: 6, background: "#3b3f4a", border: "5px solid #1b1b2f" }} />
    </div>
  );
};

/** Sello de texto que cae con golpe y vibra. */
export const Stamp: React.FC<{ text: string; at: number; top: number; size?: number; color?: string; until?: number; rotate?: number }> = ({ text, at, top, size = 96, color = "#ff2b2b", until, rotate = -6 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  if (t < at || (until !== undefined && t > until + 0.3)) return null;
  const k = pop(frame, at, { damping: 9, stiffness: 220 });
  const shake = t - at < 0.35 ? Math.sin((t - at) * 90) * 10 * (1 - (t - at) / 0.35) : 0;
  const out = until !== undefined && t > until ? (t - until) / 0.3 : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", opacity: 1 - out }}>
      <div style={{ transform: `translateX(${shake}px) rotate(${rotate}deg) scale(${(2.2 - 1.2 * k) * (1 - out * 0.3)})`, opacity: Math.min(1, k * 2), padding: "10px 34px", borderRadius: 22, background: color, border: "7px solid #fff", outline: "5px solid #1b1b2f", boxShadow: "0 18px 40px rgba(0,0,0,.4)", fontFamily: "Poppins", fontWeight: 900, fontSize: size, color: "#fff", letterSpacing: 1, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

/** Lluvia de confeti determinista. */
export const Confetti: React.FC<{ at: number; n?: number }> = ({ at, n = 60 }) => {
  const t = useCurrentFrame() / FPS - at;
  if (t < 0) return null;
  const cols = ["#ffd166", "#ef476f", "#06d6a0", "#118ab2", "#ffffff", "#00D4FF"];
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {[...Array(n)].map((_, i) => {
        const r1 = Math.sin(i * 12.9898) * 43758.5453; const fx = r1 - Math.floor(r1);
        const r2 = Math.sin(i * 78.233) * 12345.678; const fy = r2 - Math.floor(r2);
        const x = 540 + (fx - 0.5) * 1400 * Math.min(1, t * 2) + Math.sin(t * 3 + i) * 30;
        const y = 300 + (fy - 0.8) * 500 * Math.min(1, t * 3) + t * t * 500;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 18, height: 10, background: cols[i % cols.length], transform: `rotate(${t * 400 + i * 40}deg)`, opacity: Math.max(0, 1 - t / 3) }} />;
      })}
    </div>
  );
};

/** Ciclo de caminata/carrera de Connecty: piernas alternas, rebote, brazos que balancean e inclinación. */
export const gait = (t: number, speed: number, run = false): Partial<Pose> => {
  const ph = t * speed * Math.PI * 2;
  const amp = run ? 1 : 0.6;
  const s = Math.sin(ph);
  return {
    stepL: s * 34 * amp,
    stepR: -s * 34 * amp,
    legL: Math.max(0, Math.sin(ph)) * 30 * amp,
    legR: Math.max(0, -Math.sin(ph)) * 30 * amp,
    hop: Math.abs(Math.cos(ph)) * (run ? 22 : 8),
    lean: run ? 9 : 3,
    squash: 1 + Math.cos(ph * 2) * 0.025,
    armL: [30 - s * 40 * amp, 20],
    armR: [30 + s * 40 * amp, 20],
    antenna: Math.sin(ph + 1) * 10,
  };
};
/** Respiración y balanceo cuando está quieto (acciones secundarias). */
export const idle = (t: number): Partial<Pose> => ({ squash: 1 + Math.sin(t * 2.6) * 0.018, antenna: Math.sin(t * 2.1) * 6, lookX: Math.sin(t * 0.7) * 0.15 });
