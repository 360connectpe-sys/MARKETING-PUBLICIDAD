import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PremiumBg } from "../components/PremiumBg";
import { BrandLockup } from "../components/Brand";
import { CAST, Toon } from "../characters/Toon";
import { Glyph } from "../components/BrandIcon";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { blinkAt, talkAt } from "../components/talk";
import { C, BODY, DISPLAY } from "../theme";
import { FPS } from "../timing";

const Card: React.FC<{ at: number; top: number; h: number; children: React.ReactNode; accent?: string }> = ({ at, top, h, children, accent = C.cyan }) => {
  const frame = useCurrentFrame();
  const k = pop(frame, at, { damping: 15, stiffness: 150 });
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top, height: h, borderRadius: 34, background: "linear-gradient(135deg, rgba(13,140,255,.22), rgba(11,31,59,.9))", border: `3px solid ${accent}`, boxShadow: `0 24px 60px rgba(0,0,0,.45), 0 0 40px rgba(0,212,255,.2)`, transform: `translateX(${(1 - k) * 900}px)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 14, background: accent }} />
      {children}
    </div>
  );
};

/** Escena 9 — cierre comercial con ofertas y contacto (visible ~9 s). */
export const S9Close: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const name = t >= 50.41 ? pop(frame, 50.41, { damping: 9 }) : 0;
  const num = t >= 51.52 ? 1 + 0.06 * Math.max(0, Math.sin((t - 51.52) * 7)) * (t < 53.3 ? 1 : 0.3) : 1;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PremiumBg seed="s9" drift={t * 6} />
      <BrandLockup x={510} y={250} w={360} at={48.02} />
      <Card at={48.15} top={345} h={210}>
        <div style={{ position: "absolute", left: 50, top: 26, fontFamily: DISPLAY, fontWeight: 900, fontSize: 46, color: "#fff" }}>PÁGINA WEB</div>
        <div style={{ position: "absolute", left: 50, top: 90, fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.cyan }}>+ Dominio .com + Hosting</div>
        <div style={{ position: "absolute", left: 50, top: 140, display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ position: "relative", fontFamily: DISPLAY, fontWeight: 800, fontSize: 34, color: "#c9d4e6" }}>
            S/300
            <span style={{ position: "absolute", left: -4, right: -4, top: "50%", height: 5, background: "#ff3b4d", transform: "rotate(-8deg)" }} />
          </span>
          <span style={{ padding: "4px 14px", borderRadius: 999, background: "#ff3b4d", color: "#fff", fontFamily: DISPLAY, fontWeight: 900, fontSize: 22 }}>PROMOCIÓN</span>
        </div>
        <div style={{ position: "absolute", right: 40, top: 40, fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, lineHeight: 1, color: C.yellow, letterSpacing: -3 }}>S/250</div>
      </Card>
      <Card at={48.4} top={575} h={268} accent={C.yellow}>
        <div style={{ position: "absolute", left: 50, top: 26, fontFamily: DISPLAY, fontWeight: 900, fontSize: 40, color: "#fff" }}>CATÁLOGO DIGITAL PDF</div>
        <div style={{ position: "absolute", left: 50, top: 112, fontFamily: DISPLAY, fontWeight: 800, fontSize: 34, color: "#fff" }}>DESDE</div>
        <div style={{ position: "absolute", left: 200, top: 90, fontFamily: DISPLAY, fontWeight: 900, fontSize: 96, lineHeight: 1, color: C.yellow }}>S/35</div>
        <div style={{ position: "absolute", left: 470, top: 124, fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.yellow }}>Precio base</div>
        <div style={{ position: "absolute", left: 50, right: 30, top: 205, fontFamily: BODY, fontWeight: 600, fontSize: 24, color: "#dbe6f7" }}>Precio final según cantidad de páginas, productos y diseño</div>
      </Card>
      {/* contacto */}
      <div style={{ position: "absolute", left: 70, right: 70, top: 862, height: 290, borderRadius: 34, background: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.45)", transform: `scale(${pop(frame, 48.66, { damping: 14 })})`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 22, top: 22, width: 230, height: 256, borderRadius: 26, background: `linear-gradient(160deg, ${C.blue}, ${C.navy})`, overflow: "hidden" }}>
          <Toon look={CAST.jimmy} id="s9-jimmy" p={{ x: 115, y: 420, scale: 0.6, armR: [100, -110], handR: "thumb", face: t > 53.6 ? "grin" : "smile", talk: talkAt(t), blink: blinkAt(t, 7) }} />
        </div>
        <div style={{ position: "absolute", left: 280, top: 34, fontFamily: DISPLAY, fontWeight: 900, fontSize: 50, color: C.navy, transform: `scale(${1 + 0.08 * name * Math.max(0, 1 - (t - 50.41) / 1.2)})`, transformOrigin: "0 50%" }}>Jimmy Castillo</div>
        <div style={{ position: "absolute", left: 282, top: 100, fontFamily: BODY, fontWeight: 600, fontSize: 30, color: "#5b6785" }}>Asesor comercial</div>
        <div style={{ position: "absolute", left: 280, top: 160, display: "flex", alignItems: "center", gap: 14, padding: "14px 24px", borderRadius: 999, background: "#25D366", color: "#fff", transform: `scale(${num})`, transformOrigin: "0 50%", boxShadow: t > 51.52 ? `0 0 0 ${6 + Math.sin(t * 6) * 4}px rgba(37,211,102,.3)` : "none" }}>
          <Glyph brand="whatsapp" size={44} />
          <span style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 46, letterSpacing: 1 }}>977 808 320</span>
        </div>
      </div>
      <Kinetic top={1170} size={40} weight={800} words={[{ text: "CONECTAMOS TU NEGOCIO", at: 54.17 }, { text: "", at: 0, br: true }, { text: "CON EL MUNDO DIGITAL", at: 55.41, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
