import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { BurgerBack, BurgerCounter } from "../ui/Burger";
import { CAST, Toon } from "../characters/Toon";
import { Kinetic } from "../components/Kinetic";
import { BigPhone } from "../ui/Apps";
import { CompetitorFeed, PostComposer } from "../ui/Social";
import { pop } from "../components/anim";
import { blinkAt } from "../components/talk";
import { C } from "../theme";
import { FPS } from "../timing";

const NEXT = 9.35; // termina la tarjeta "al día siguiente"
const CLIENT = 11.55; // corte al cliente

/** Paradero con tiendas al fondo (escena exterior). */
const BusStop: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#ffb36b 0%,#ffe2a8 30%,#cfe9ff 52%)" }} />
    <div style={{ position: "absolute", left: 640, top: 380, width: 140, height: 140, borderRadius: "50%", background: "#fff1a8", boxShadow: "0 0 80px #ffd36b" }} />
    {/* tiendas de la competencia al fondo */}
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-t * 14}px)` }}>
      {[["PIZZA", "#e63946", 0], ["POLLO", "#f4a261", 1], ["CAFÉ", "#6d4c41", 2], ["TACOS", "#2a9d8f", 3]].map(([n, c, i]) => (
        <div key={n as string} style={{ position: "absolute", left: -40 + (i as number) * 300, top: 600, width: 280, height: 560, background: "#f3e3c3", border: "5px solid #1b1b2f" }}>
          <div style={{ position: "absolute", left: -6, right: -6, top: 0, height: 80, background: c as string, border: "5px solid #1b1b2f", color: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 42, display: "grid", placeItems: "center" }}>{n}</div>
          <div style={{ position: "absolute", left: 30, right: 30, top: 130, height: 220, background: "#bfe6ff", border: "5px solid #1b1b2f" }} />
          <div style={{ position: "absolute", left: 90, width: 100, top: 380, bottom: 0, background: "#6d3b1f", border: "5px solid #1b1b2f" }} />
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1160, height: 200, background: "#9aa0ab", borderTop: "6px solid #1b1b2f" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1360, bottom: 0, background: "#4b4f5c" }} />
    {[...Array(6)].map((_, k) => <div key={k} style={{ position: "absolute", left: ((k * 220 - t * 140) % 1320) - 60, top: 1620, width: 120, height: 16, background: "#f5f5f5" }} />)}
    {/* paradero */}
    <div style={{ position: "absolute", left: 560, top: 820, width: 460, height: 30, borderRadius: 10, background: "#0D8CFF", border: "5px solid #1b1b2f" }} />
    <div style={{ position: "absolute", left: 990, top: 840, width: 18, height: 520, background: "#555", border: "4px solid #1b1b2f" }} />
    <div style={{ position: "absolute", left: 580, top: 850, width: 410, height: 300, background: "rgba(190,230,255,.45)", border: "5px solid #1b1b2f" }} />
    <div style={{ position: "absolute", left: 800, top: 760, padding: "8px 18px", borderRadius: 10, background: "#fff", border: "4px solid #1b1b2f", fontFamily: "Poppins", fontWeight: 900, fontSize: 30 }}>PARADERO</div>
  </AbsoluteFill>
);

/** Escena 3 — al día siguiente: el dueño publica una promo, pero el cliente solo ve las de otros. */
export const S3Promo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const card = kf(t, [[8.6, 0], [8.8, 1], [9.15, 1], [NEXT, 0]]);
  const phone = pop(frame, 9.45, { damping: 15 });
  const fly = kf(t, [[10.55, 0], [11.35, 1]]);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      {t < CLIENT ? (
        <>
          <AbsoluteFill style={{ transform: `scale(${kf(t, [[8.6, 1.25], [11.5, 1.35]])})`, transformOrigin: "380px 1000px" }}>
            <BurgerBack sky="morning" drift={t * 10} />
            <Toon look={CAST.dueno} id="s3-owner" p={{ x: 380, y: 1290, scale: 0.92, armR: [60, -110], handR: "phone", phoneScreen: "#ffffff", armL: t > 10.2 ? [150, -30] : [20, 10], handL: t > 10.2 ? "thumb" : "ball", face: t > 10.2 ? "grin" : "smile", lookX: 0.5, lookY: 0.5, blink: blinkAt(t, 5) }} />
            <BurgerCounter />
          </AbsoluteFill>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,4,.75) 0%, rgba(20,8,4,.45) 16%, transparent 26%)" }} />
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${(1 - phone) * 1300}px)` }}>
            <BigPhone x={560} y={420} w={380} glow={0.6}>
              <PostComposer t={t - 9.45} />
            </BigPhone>
          </div>
          {/* la publicación sale volando… y no llega al cliente que no la sigue */}
          {t > 10.55 && (
            <div style={{ position: "absolute", left: 600 - fly * 380, top: 640 - Math.sin(fly * Math.PI) * 200 + fly * 360, width: 150, height: 150, borderRadius: 22, background: "linear-gradient(160deg,#ffcf5c,#ff7b3a)", border: "5px solid #1b1b2f", transform: `rotate(${fly * -30}deg) scale(${1 - fly * 0.3})`, opacity: 1 - Math.max(0, (t - 11.25) / 0.25) }} />
          )}
          {t > 11.0 && (
            <div style={{ position: "absolute", left: 90, top: 880, display: "flex", alignItems: "center", gap: 14, padding: "14px 22px", borderRadius: 26, background: "#fff", border: "5px solid #1b1b2f", transform: `scale(${pop(frame, 11.0, { damping: 11 })})`, fontFamily: "Inter", fontWeight: 800, fontSize: 28, color: "#e11d48" }}>
              <svg width={54} height={54} viewBox="0 0 24 24"><circle cx={12} cy={12} r={10} fill="none" stroke="#e11d48" strokeWidth={2.6} /><path d="M5 19 L19 5" stroke="#e11d48" strokeWidth={2.6} /></svg>
              No le llega:<br />no te sigue
            </div>
          )}
          <Kinetic top={200} size={64} words={[{ text: "¿CÓMO SE ENTERARÁ", at: 9.2 }, { text: "", at: 0, br: true }, { text: "DE TUS PROMOCIONES?", at: 10.49, color: C.yellow }]} />
        </>
      ) : (
        <>
          <BusStop t={t - CLIENT} />
          <Toon look={CAST.cliente4} id="s3-cli" p={{ x: 800, y: 1340, scale: 0.95, flip: true, armR: [60, -110], handR: "phone", phoneScreen: "#ffffff", face: t > 12.5 ? "happy" : "smile", lookX: 0.4, lookY: 0.6, bob: Math.sin(t * 2) * 3, blink: blinkAt(t, 6) }} />
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${(1 - pop(frame, CLIENT + 0.1, { damping: 15 })) * -700}px)` }}>
            <BigPhone x={80} y={420} w={390} rot={-3} glow={0.5}>
              <CompetitorFeed t={t - CLIENT - 0.3} />
            </BigPhone>
          </div>
          <Kinetic top={200} size={64} words={[{ text: "…Y VE LAS PROMOS", at: CLIENT }, { text: "", at: 0, br: true }, { text: "DE TU COMPETENCIA", at: 12.24, color: "#ff5a5a" }]} />
        </>
      )}
      {/* tarjeta "al día siguiente" */}
      {card > 0 && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg,#ff9f5a,#ffd98a)", clipPath: `circle(${card * 140}% at 50% 50%)`, display: "grid", placeItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 220, height: 220, margin: "0 auto", borderRadius: "50%", background: "#fff1a8", boxShadow: "0 0 90px #fff1a8", transform: `translateY(${(1 - card) * 120}px)` }} />
            <div style={{ marginTop: 40, fontFamily: "Poppins", fontWeight: 900, fontSize: 84, color: "#1b1b2f" }}>AL DÍA</div>
            <div style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 84, color: "#fff", textShadow: "0 6px 0 #1b1b2f" }}>SIGUIENTE…</div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
