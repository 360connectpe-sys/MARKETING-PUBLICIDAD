import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { kf, step } from "../components/kf";
import { OfficeBack, Desk, TrashBin, Sheet, Coin, Foreground, FLOOR } from "../ui/Office";
import { CAST, Face, Toon } from "../characters/Toon";
import { Connecti } from "../characters/Connecti";
import { cPose, gait } from "../components/Extras";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { blinkAt } from "../components/talk";
import { C } from "../theme";
import { FPS } from "../timing";

const STOP = 6.95; // Connecty detiene la impresora
const WAVE = 7.07; // onda azul: "eso se acabó"
const SLOT = { x: 320, y: 670 }; // salida de papel

/** Trayectoria determinista de la hoja i: sale de la impresora, vuela y cae al montón. */
const sheet = (i: number, t: number) => {
  const t0 = 0.05 + i * 0.3;
  const tp = Math.min(t, STOP);
  const u = tp - t0;
  if (u < 0) return null;
  const r1 = Math.sin(i * 12.9898) * 43758.5453, fr = r1 - Math.floor(r1);
  const r2 = Math.sin(i * 78.233) * 9631.1, fr2 = r2 - Math.floor(r2);
  const land = 0.55 + fr * 0.35;
  const pileX = i % 3 === 0 ? 380 + fr2 * 260 : 150 + fr2 * 520;
  const pileY = FLOOR - 70 - (i % 5) * 9;
  if (u < 0.22) return { x: SLOT.x, y: SLOT.y - u * 260, r: 0, s: 0.55 + u, air: true };
  const k = Math.min(1, (u - 0.22) / land);
  const x = SLOT.x + (pileX - SLOT.x) * k;
  const y = SLOT.y - 57 - Math.sin(k * Math.PI) * 220 + (pileY - SLOT.y + 57) * k * k;
  return { x, y, r: k * (fr > 0.5 ? 300 : -260) + (k >= 1 ? (fr - 0.5) * 50 : 0), s: 0.77 + 0.23 * k, air: k < 1 };
};

/** Escenas 1 y 2 — imprimir QR una y otra vez… hasta que llega Connecty. */
export const S1Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  // cámara: plano detalle de la impresora → plano general → primer plano del rostro → plano general
  const camS = kf(t, [[0, 2.5], [2.3, 1.1], [3.6, 1.1], [4.0, 1.9], [4.75, 1.9], [5.2, 1.1]]);
  const ox = kf(t, [[0, SLOT.x], [2.3, 540], [3.6, 540], [4.0, 760], [4.75, 760], [5.2, 540]]);
  const oy = kf(t, [[0, 710], [2.3, 900], [3.6, 900], [4.0, 680], [4.75, 680], [5.2, 900]]);
  // Connecty: corre desde la izquierda, anticipa, salta y aterriza
  const cx = kf(t, [[5.15, -160], [6.15, 560], [6.3, 560], [6.75, 640]]);
  const running = t < 6.15;
  const jump = t > 6.3 && t < 6.75 ? Math.sin(((t - 6.3) / 0.45) * Math.PI) * 150 : 0;
  const squash = t < 6.15 ? 1 : t < 6.3 ? kf(t, [[6.15, 1], [6.3, 0.84]]) : t < 6.75 ? 1.08 : kf(t, [[6.75, 0.8], [6.9, 1.04], [7.05, 1]]);
  const travel = kf(t, [[5.15, -60], [6.75, 0]]);
  const camX = (1 - Math.min(1, Math.max(0, (t - 5.15) / 1.6))) * 0;
  const freeze = kf(t, [[4.55, 0], [4.7, 1], [5.05, 1], [5.25, 0]]);
  // iluminación: apagada con acentos rojos → onda azul tecnológica
  const R = interpolate(t, [WAVE, WAVE + 0.9], [0, 2300], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dissolve = kf(t, [[7.3, 0], [7.95, 1]]);
  const face = step<Face>(t, [[0, "flat"], [1.5, "o"], [3.3, "sad"], [STOP - 0.05, "o"], [7.45, "joy"]]);
  const worry = t < STOP ? kf(t, [[0, 0.5], [3.3, 1]]) : kf(t, [[STOP, 1], [7.4, 0]]);
  const phoneUp = t > 3.1 && t < 6.9;
  const notif = pop(frame, 3.62, { damping: 13 }) * kf(t, [[5.0, 1], [5.2, 0]]);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      <AbsoluteFill style={{ transform: `translateX(${travel}px) scale(${camS})`, transformOrigin: `${ox}px ${oy}px`, filter: freeze > 0 ? `saturate(${1 - 0.7 * freeze})` : undefined }}>
        <OfficeBack t={t} cam={camX - travel} />
        <TrashBin x={990} />
        <Desk t={t} printing={t < STOP} led={t < STOP ? "#ff3b3b" : "#22c55e"} />
        {/* hojas: en el aire y en el montón */}
        {[...Array(24)].map((_, i) => {
          const s = sheet(i, t);
          if (!s) return null;
          const o = 1 - dissolve;
          return (
            <div key={i} style={{ position: "absolute", left: s.x - 55, top: s.y - 70, transform: `rotate(${s.r}deg) scale(${s.s * (1 - dissolve * 0.6)})`, opacity: o, zIndex: s.air ? 3 : 1 }}>
              <Sheet />
            </div>
          );
        })}
        {/* partículas de las hojas que desaparecen */}
        {dissolve > 0 && dissolve < 1 && [...Array(40)].map((_, i) => {
          const r = Math.sin(i * 33.1) * 999, fr = r - Math.floor(r);
          return <div key={i} style={{ position: "absolute", left: 150 + fr * 700, top: 850 + ((i * 53) % 300) - dissolve * 500, width: 10, height: 10, borderRadius: "50%", background: i % 2 ? "#00D4FF" : "#fff", opacity: 1 - dissolve }} />;
        })}
        {/* comerciante */}
        <Toon look={CAST.comerciante} id="s1-com" p={{ x: 770, y: FLOOR, scale: 1.0, armR: phoneUp ? [60, -110] : [kf(t, [[0, 30], [1.0, 70]]), -40], handR: phoneUp ? "phone" : "open", phoneScreen: "#ff6b6b", armL: t > 7.45 ? [150, -20] : t > STOP ? [100, -60] : [kf(t, [[0, 20], [1.4, 150], [2.4, 150], [2.8, 40]]), -60], handL: t > 7.45 ? "thumb" : "open", face, worry, sweat: t < STOP ? kf(t, [[0.8, 0], [1.2, 1]]) : 0, lookX: phoneUp ? 0.3 : -0.7, lookY: phoneUp ? 0.6 : 0, headTilt: t < STOP ? Math.sin(t * 3) * 4 : 0, blink: blinkAt(t, 2) }} />
        {/* monedas que se escapan del bolsillo */}
        {[...Array(7)].map((_, i) => {
          const t0 = 0.96 + i * 0.32;
          const u = Math.min(t, STOP) - t0;
          if (u < 0) return null;
          const fall = Math.min(1, u / 0.5);
          const x = 830 + i * 14 + u * 30;
          const y = 980 + fall * fall * (FLOOR - 1000 - (i % 3) * 6) - (u > 0.5 ? Math.max(0, Math.sin((u - 0.5) * 12) * 18 * Math.exp(-(u - 0.5) * 6)) : 0);
          return <div key={i} style={{ position: "absolute", left: x, top: y, width: 40, opacity: 1 - dissolve }}><Coin spin={u * 14} /></div>;
        })}
        {/* Connecty */}
        {t > 5.1 && (
          <Connecti idPrefix="s1c" pose={cPose(t, {
            x: cx, y: FLOOR + 4, scale: 0.62,
            ...(running ? gait(t, 3.2, true) : {}),
            hop: running ? gait(t, 3.2, true).hop : jump,
            squash, lean: running ? 10 : t < 6.3 ? -6 : 0,
            flip: t > 6.75 && t < 7.5,
            eyes: t > 7.4 ? "happy" : t > 6.3 ? "wide" : "normal", smile: 1, browL: 0.6, browR: 0.6,
            armL: running ? gait(t, 3.2, true).armL : t < 6.75 ? [150, 20] : [20, 10],
            armR: running ? gait(t, 3.2, true).armR : t < 6.75 ? [150, 20] : t < 7.5 ? [kf(t, [[6.75, 40], [6.9, 175]]), 0] : [kf(t, [[7.5, 40], [7.7, 70]]), -40],
            handR: t > 6.8 && t < 7.5 ? "open" : t > 7.5 ? "point" : "mitten",
            waves: t > WAVE ? 1 : 0.3, glow: t > WAVE ? 0.5 : 0,
          })} />
        )}
        <Foreground />
      </AbsoluteFill>
      {/* iluminación: penumbra roja que la onda azul transforma */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, rgba(40,10,20,.15), rgba(30,5,15,.55))`, maskImage: R > 0 ? `radial-gradient(circle at 640px 850px, transparent ${R}px, black ${R + 120}px)` : undefined, WebkitMaskImage: R > 0 ? `radial-gradient(circle at 640px 850px, transparent ${R}px, black ${R + 120}px)` : undefined }} />
      {t < STOP && <AbsoluteFill style={{ boxShadow: `inset 0 0 160px rgba(255,40,40,${0.25 + 0.1 * Math.sin(t * 6)})`, maskImage: R > 0 ? `radial-gradient(circle at 640px 850px, transparent ${R}px, black ${R + 120}px)` : undefined, WebkitMaskImage: R > 0 ? `radial-gradient(circle at 640px 850px, transparent ${R}px, black ${R + 120}px)` : undefined }} />}
      {R > 0 && R < 2300 && <div style={{ position: "absolute", left: 640 - R, top: 850 - R, width: R * 2, height: R * 2, borderRadius: "50%", border: "14px solid rgba(0,212,255,.75)", boxShadow: "0 0 60px rgba(0,212,255,.9), inset 0 0 60px rgba(0,212,255,.6)" }} />}
      {t > WAVE && <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(13,140,255,${0.18 * Math.min(1, R / 1500)}), rgba(0,212,255,${0.08 * Math.min(1, R / 1500)}))`, mixBlendMode: "screen" }} />}
      {/* notificación en el celular del comerciante */}
      {notif > 0.01 && (
        <div style={{ position: "absolute", left: 400, top: 525, width: 420, padding: "16px 20px", borderRadius: 24, background: "#fff", border: "5px solid #1b1b2f", boxShadow: "0 20px 40px rgba(0,0,0,.4)", transform: `scale(${notif})`, transformOrigin: "80% 100%", fontFamily: "Inter" }}>
          <div style={{ fontWeight: 800, fontSize: 28, color: "#e11d48" }}>¡Cambió tu enlace!</div>
          <div style={{ fontSize: 23, color: "#333" }}>Tus QR impresos ya no sirven.<br />Hay que imprimir otra vez…</div>
        </div>
      )}
      {/* fotograma congelado */}
      {freeze > 0 && <AbsoluteFill style={{ boxShadow: `inset 0 0 ${200 * freeze}px rgba(0,0,0,.8)` }} />}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,10,25,.7) 0%, rgba(5,10,25,.35) 15%, transparent 24%)" }} />
      <Kinetic top={200} size={76} exitAt={5.0} words={[{ text: "¿OTRA VEZ", at: 0.01 }, { text: "", at: 0, br: true }, { text: "IMPRIMIENDO", at: 1.48, color: "#ff6b6b" }, { text: "", at: 0, br: true }, { text: "TU QR?", at: 2.38, color: C.yellow }]} />
      <Kinetic top={200} size={70} words={[{ text: "¡CON 360 CONNECT,", at: 5.24 }, { text: "", at: 0, br: true }, { text: "ESO SE ACABÓ!", at: 6.55, color: C.cyan }]} />
      {t > 5.45 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 385, display: "flex", justifyContent: "center", opacity: pop(frame, 5.51), transform: `scale(${0.7 + 0.3 * pop(frame, 5.51, { damping: 12 })})` }}>
          <div style={{ padding: "10px 24px", borderRadius: 22, background: "#fff", border: "4px solid #1b1b2f", boxShadow: "0 0 40px rgba(0,212,255,.55)" }}>
            <Img src={staticFile("img/logo.png")} style={{ width: 230, display: "block" }} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
