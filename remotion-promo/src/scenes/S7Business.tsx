import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { PremiumBg } from "../components/PremiumBg";
import { Phone } from "../components/Phone";
import { LogoMark, SiteMobile, THEMES, SiteTheme } from "../ui/Site";
import { CAST, Toon, ToonLook } from "../characters/Toon";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { blinkAt, talkAt } from "../components/talk";
import { C, DISPLAY } from "../theme";
import { FPS } from "../timing";

const BIZ: { key: string; label: string; th: SiteTheme; owner: ToonLook; at: number; tint: string }[] = [
  { key: "resto", label: "RESTAURANTE", th: THEMES.burger, owner: CAST.chef, at: 37.89, tint: "#5a1a14" },
  { key: "barber", label: "BARBERÍA", th: THEMES.barberia, owner: CAST.barbero, at: 39.06, tint: "#2a2a2a" },
  { key: "tienda", label: "TIENDA", th: THEMES.tienda, owner: CAST.vendedora, at: 39.96, tint: "#3b1d78" },
  { key: "empr", label: "EMPRENDIMIENTO", th: THEMES.belleza, owner: CAST.cliente3, at: 41.27, tint: "#7a2a52" },
];

const MiniPhone: React.FC<{ th: SiteTheme; w: number; t: number; style?: React.CSSProperties }> = ({ th, w, t, style }) => (
  <Phone width={w} glow={0.7} style={style}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 1000, transform: `scale(${(w * 0.93) / 480})`, transformOrigin: "0 0" }}>
      <SiteMobile th={th} t={t} scroll={((t * 60) % 300)} />
    </div>
  </Phone>
);

/** Escena 7 — cada negocio con su propia identidad; luego todos juntos. */
export const S7Business: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const grid = t >= 42.25;
  const cur = [...BIZ].reverse().find((b) => t >= b.at);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PremiumBg seed="s7" drift={t * 20} tint={!grid && cur ? cur.tint : undefined} platform={grid ? 0 : 1170} />
      {!cur && (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 540, display: "flex", justifyContent: "center", gap: 26 }}>
            {BIZ.map((b, i) => (
              <div key={b.key} style={{ width: 200, height: 200, borderRadius: 40, background: b.th.dark, border: `4px solid ${b.th.primary}`, display: "grid", placeItems: "center", transform: `scale(${pop(frame, 36.8 + i * 0.12)}) translateY(${Math.sin(t * 2 + i) * 10}px)` }}>
                <LogoMark kind={b.th.logo} size={110} color={b.th.primary} />
              </div>
            ))}
          </div>
          <Kinetic top={210} size={72} words={[{ text: "PARA TODO", at: 36.65 }, { text: "", at: 0, br: true }, { text: "TIPO DE NEGOCIO", at: 37.04, color: C.cyan }]} />
        </>
      )}
      {cur && !grid && (
        <>
          {BIZ.map((b) => {
            if (b !== cur) return null;
            const k = pop(frame, b.at, { damping: 16, stiffness: 160 });
            return (
              <React.Fragment key={b.key}>
                <MiniPhone th={b.th} w={330} t={t} style={{ left: 120 - (1 - k) * 700, top: 420, transform: "rotate(-5deg)" }} />
                <div style={{ position: "absolute", left: 520, top: 430, transform: `translateX(${(1 - k) * 600}px)`, display: "flex", alignItems: "center", gap: 14, padding: "14px 24px", borderRadius: 24, background: b.th.dark, border: `3px solid ${b.th.primary}` }}>
                  <LogoMark kind={b.th.logo} size={60} color={b.th.primary} />
                  <div style={{ fontFamily: b.th.font, fontWeight: 800, fontSize: 36, color: "#fff" }}>{b.th.name}</div>
                </div>
                <Toon look={b.owner} id={`s7-${b.key}`} p={{ x: 790 + (1 - k) * 400, y: 1170, scale: 0.85, armL: [130, -20], handL: "open", face: "grin", lookX: -0.5, blink: blinkAt(t, 2) }} />
              </React.Fragment>
            );
          })}
          <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", fontFamily: DISPLAY, fontWeight: 900, fontSize: 84, color: cur.th.primary, textShadow: "0 6px 24px rgba(0,0,0,.5)", transform: `scale(${pop(frame, cur.at, { damping: 10 })})` }}>{cur.label}</div>
        </>
      )}
      {grid && (
        <>
          {BIZ.map((b, i) => {
            const k = pop(frame, 42.25 + i * 0.08, { damping: 15 });
            const x = 70 + (i % 2) * 520 + (i % 2 ? 150 : 0);
            const y = 380 + Math.floor(i / 2) * 440;
            return <MiniPhone key={b.key} th={b.th} w={200} t={t} style={{ left: x, top: y, transform: `scale(${k}) rotate(${i % 2 ? 6 : -6}deg)` }} />;
          })}
          <Toon look={CAST.jimmy} id="s7-jimmy" p={{ x: 540, y: 1190, scale: 0.85, armR: [110, -110], handR: "thumb", armL: [120, 20], handL: "open", face: "grin", talk: talkAt(t), blink: blinkAt(t, 5) }} />
          <Kinetic top={210} size={72} words={[{ text: "UNA SOLUCIÓN", at: 42.91, color: C.yellow }, { text: "", at: 0, br: true }, { text: "PARA TI", at: 43.43 }]} />
        </>
      )}
    </AbsoluteFill>
  );
};
