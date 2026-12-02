import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { PremiumBg } from "../components/PremiumBg";
import { Laptop, Cursor } from "../ui/Devices";
import { Phone } from "../components/Phone";
import { SiteDesktop, SiteMobile, THEMES } from "../ui/Site";
import { CAST, Toon } from "../characters/Toon";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { blinkAt, talkAt } from "../components/talk";
import { C, DISPLAY } from "../theme";
import { FPS } from "../timing";

/** Gran precio con rayos y destello. */
export const PriceSlam: React.FC<{ at: number; top: number; pre: string; price: string; size?: number; preAt?: number }> = ({ at, top, pre, price, size = 220, preAt }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = pop(frame, at, { damping: 9, stiffness: 260, mass: 0.7 });
  const shake = t > at && t < at + 0.25 ? Math.sin(t * 90) * 8 * (1 - (t - at) / 0.25) : 0;
  const flash = interpolate(t, [at, at + 0.06, at + 0.4], [0, 0.8, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", transform: `translateX(${shake}px)` }}>
      {t > at && (
        <div style={{ position: "absolute", left: 540 - 520, top: size * 0.15 - 360, width: 1040, height: 1040, background: `repeating-conic-gradient(from ${t * 20}deg, rgba(255,193,7,.22) 0 6deg, transparent 6deg 18deg)`, borderRadius: "50%", maskImage: "radial-gradient(circle, black 10%, transparent 60%)", WebkitMaskImage: "radial-gradient(circle, black 10%, transparent 60%)", opacity: Math.min(1, k) }} />
      )}
      <div style={{ position: "relative", fontFamily: DISPLAY, fontWeight: 800, fontSize: 48, color: "#fff", letterSpacing: 3, opacity: pop(frame, preAt ?? at - 0.3), clipPath: `inset(0 ${(1 - Math.min(1, pop(frame, preAt ?? at - 0.3))) * 100}% 0 0)` }}>{pre}</div>
      <div style={{ position: "relative", fontFamily: DISPLAY, fontWeight: 900, fontSize: size, lineHeight: 1, color: C.yellow, transform: `scale(${0.4 + 0.6 * k}) rotate(${(1 - k) * -8}deg)`, opacity: Math.min(1, k * 2), textShadow: `0 12px 40px rgba(255,193,7,.55), 0 0 4px #000`, letterSpacing: -4 }}>{price}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: size * 1.4, background: "radial-gradient(circle, rgba(255,255,255,.9), transparent 60%)", opacity: flash, pointerEvents: "none" }} />
      {t > at &&
        [...Array(18)].map((_, i) => {
          const a = (i / 18) * Math.PI * 2;
          const d = Math.min(1, (t - at) / 0.7);
          return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * (120 + d * 380) - 6, top: size * 0.7 + Math.sin(a) * (60 + d * 200), width: 12, height: 12, borderRadius: 3, background: i % 2 ? C.yellow : C.cyan, opacity: 1 - d, transform: `rotate(${d * 300}deg)` }} />;
        })}
    </div>
  );
};

/** S/300 → se tacha → S/250 precio de promoción. */
const PromoPrice: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const strike = Math.max(0, Math.min(1, (t - 10.62) / 0.2));
  const up = Math.max(0, Math.min(1, (t - 10.62) / 0.35));
  const promoAt = 10.78;
  const k = pop(frame, promoAt, { damping: 9, stiffness: 260, mass: 0.7 });
  const shake = t > promoAt && t < promoAt + 0.25 ? Math.sin(t * 90) * 8 * (1 - (t - promoAt) / 0.25) : 0;
  return (
    <>
      {/* precio regular: entra en "300 soles" y luego se tacha */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 185 - up * 5, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 42, color: "#fff", letterSpacing: 3, opacity: pop(frame, 9.96) }}>{t < 10.62 ? "POR SOLO" : "PRECIO REGULAR"}</div>
        <div style={{ position: "relative", display: "inline-block", fontFamily: DISPLAY, fontWeight: 900, fontSize: 190 - up * 95, lineHeight: 1, color: t < 10.62 ? C.yellow : "#c9d4e6", transform: `scale(${pop(frame, 10.32, { damping: 9, stiffness: 260 })})`, textShadow: t < 10.62 ? "0 12px 40px rgba(255,193,7,.5)" : "none" }}>
          S/300
          <div style={{ position: "absolute", left: -10, top: "52%", height: 12, width: `${strike * 110}%`, background: "#ff3b4d", borderRadius: 6, transform: "rotate(-8deg)", boxShadow: "0 4px 12px rgba(0,0,0,.4)" }} />
        </div>
      </div>
      {t > promoAt && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 350, textAlign: "center", transform: `translateX(${shake}px)` }}>
          <div style={{ position: "absolute", left: 540 - 480, top: -300, width: 960, height: 960, background: `repeating-conic-gradient(from ${t * 20}deg, rgba(255,193,7,.22) 0 6deg, transparent 6deg 18deg)`, borderRadius: "50%", maskImage: "radial-gradient(circle, black 10%, transparent 60%)", WebkitMaskImage: "radial-gradient(circle, black 10%, transparent 60%)" }} />
          <div style={{ position: "relative", fontFamily: DISPLAY, fontWeight: 900, fontSize: 200, lineHeight: 1, color: C.yellow, transform: `scale(${0.4 + 0.6 * k}) rotate(${(1 - k) * -8}deg)`, textShadow: "0 12px 40px rgba(255,193,7,.55)", letterSpacing: -4 }}>S/250</div>
          <div style={{ position: "relative", display: "inline-block", marginTop: 10, padding: "8px 26px", borderRadius: 999, background: "#ff3b4d", color: "#fff", fontFamily: DISPLAY, fontWeight: 900, fontSize: 34, transform: `scale(${pop(frame, promoAt + 0.15, { damping: 10 })})` }}>PRECIO DE PROMOCIÓN</div>
        </div>
      )}
    </>
  );
};

/** Escena 2 — la tienda se convierte en su web: laptop + celular, y precio S/300. */
export const S2Web: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  // match cut: arranca con la pantalla llenando el encuadre y se aleja
  const pull = kf(t, [[7.46, 3.0], [8.4, 1]]);
  const scroll = kf(t, [[8.6, 0], [9.3, 260], [9.9, 260], [10.3, 0]]);
  const mScroll = kf(t, [[8.8, 0], [10.0, 420]]);
  const cur = { x: kf(t, [[8.7, 700], [9.1, 380], [9.35, 380], [9.8, 620]]), y: kf(t, [[8.7, 1000], [9.1, 900], [9.35, 900], [9.8, 960]]) };
  const press = Math.max(0, 1 - Math.abs(t - 9.3) / 0.1);
  const priceMode = t >= 9.9;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PremiumBg seed="s2" drift={t * 20} platform={1210} />
      <AbsoluteFill style={{ transform: `scale(${pull})`, transformOrigin: "540px 880px" }}>
        <Laptop x={540} y={720} w={820}>
          <SiteDesktop th={THEMES.restaurante} scroll={scroll} t={t} highlight={t > 9.3 && t < 10.2 ? 0 : -1} />
        </Laptop>
        <Phone width={220} glow={0.6} style={{ left: 790, top: 800, transform: `translateY(${(1 - pop(frame, 8.2, { damping: 14 })) * 600}px) rotate(4deg)` }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 1000, transform: `scale(${(220 * 0.93) / 480})`, transformOrigin: "0 0" }}>
            <SiteMobile th={THEMES.restaurante} scroll={mScroll} t={t} />
          </div>
        </Phone>
        {t > 8.6 && t < 10.1 && <Cursor x={cur.x} y={cur.y} press={press} />}
      </AbsoluteFill>
      {/* Jimmy señala el precio */}
      {t > 9.7 && (
        <Toon look={CAST.jimmy} id="s2-jimmy" p={{ x: 140 - (1 - pop(frame, 9.7, { damping: 14 })) * 300, y: 1290, scale: 0.5, armR: [150, -10], handR: "point", face: t > 10.32 ? "grin" : "smile", talk: talkAt(t), blink: blinkAt(t, 2), lookY: -0.8, lookX: 0.5 }} />
      )}
      <Kinetic top={210} size={78} exitAt={9.85} words={[{ text: "TU PROPIA", at: 8.09 }, { text: "", at: 0, br: true }, { text: "PÁGINA WEB", at: 8.62, color: C.cyan }]} />
      {priceMode && <PromoPrice />}
    </AbsoluteFill>
  );
};
