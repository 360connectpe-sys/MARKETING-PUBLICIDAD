import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kf, step } from "../components/kf";
import { PremiumBg } from "../components/PremiumBg";
import { Laptop, Cursor } from "../ui/Devices";
import { Phone } from "../components/Phone";
import { LogoMark, SiteDesktop, SiteMobile, SiteTheme, THEMES } from "../ui/Site";
import { PhotoCard } from "../ui/Items";
import { Kinetic } from "../components/Kinetic";
import { Glyph } from "../components/BrandIcon";
import { pop } from "../components/anim";
import { C, DISPLAY } from "../theme";
import { FPS } from "../timing";

const Glass: React.FC<{ x: number; y: number; w: number; h: number; at: number; children: React.ReactNode; title?: string }> = ({ x, y, w, h, at, children, title }) => {
  const frame = useCurrentFrame();
  const k = pop(frame, at, { damping: 14, stiffness: 160 });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, background: "rgba(13,140,255,.16)", border: "2px solid rgba(0,212,255,.55)", boxShadow: "0 20px 50px rgba(0,0,0,.35), inset 0 0 30px rgba(0,212,255,.12)", backdropFilter: "blur(2px)", transform: `translateY(${(1 - k) * 80}px) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 1.6), padding: 16, boxSizing: "border-box" }}>
      {title && <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 24, color: "#cfe6ff", marginBottom: 10, letterSpacing: 2 }}>{title}</div>}
      {children}
    </div>
  );
};

/** Escena 4 — el cursor personaliza la web: logo, colores, tipografía, productos y WhatsApp. */
export const S4Editor: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  // cada selección modifica la web al instante
  const th: SiteTheme = { ...THEMES.restaurante };
  if (t >= 16.7) th.logo = "leaf";
  if (t >= 17.31) Object.assign(th, { primary: "#2fb36b", dark: "#0f2f22", light: "#f1faf4", ink: "#0f2f22" });
  if (t >= 17.9) th.font = "Inter, sans-serif";
  if (t >= 18.14) Object.assign(th, { hero: "pizza", products: ["pizza", "cake", "coffee"] });
  const wa = t >= 20.0 ? pop(frame, 20.0, { damping: 9 }) : 0;
  // trayectoria del cursor (pantalla)
  const cx = kf(t, [[15.4, 560], [16.45, 195], [16.75, 195], [17.1, 869], [17.35, 869], [17.65, 240], [17.92, 240], [18.0, 684], [18.18, 684], [19.4, 960], [20.1, 960]]);
  const cy = kf(t, [[15.4, 760], [16.45, 379], [16.75, 379], [17.1, 374], [17.35, 374], [17.65, 1097], [17.92, 1097], [18.0, 1107], [18.18, 1107], [19.4, 940], [20.1, 940]]);
  const press = Math.max(...[16.7, 17.31, 17.9, 18.14, 20.05].map((a) => Math.max(0, 1 - Math.abs(t - a) / 0.1)));
  const ripple = [16.7, 17.31, 17.9, 18.14].find((a) => t >= a && t < a + 0.5);
  const sel = (at: number) => (t >= at ? `0 0 0 4px ${C.yellow}, 0 0 24px rgba(255,193,7,.7)` : "none");
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PremiumBg seed="s4" drift={t * 15} platform={985} />
      <Laptop x={540} y={470} w={800}>
        <SiteDesktop th={th} t={t} wa={wa} scroll={kf(t, [[13.4, 0], [14.6, 200], [15.6, 0]])} />
        {ripple !== undefined && <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,.6)", opacity: 1 - (t - ripple) / 0.5 }} />}
      </Laptop>
      {/* panel de logotipos */}
      <Glass x={60} y={290} w={440} h={150} at={15.3} title="LOGO">
        <div style={{ display: "flex", gap: 14 }}>
          {(["chef", "leaf", "cart"] as const).map((k) => (
            <div key={k} style={{ width: 70, height: 70, borderRadius: 16, background: "rgba(11,31,59,.85)", display: "grid", placeItems: "center", boxShadow: k === "leaf" ? sel(16.7) : "none" }}>
              <LogoMark kind={k} size={46} color="#fff" />
            </div>
          ))}
        </div>
      </Glass>
      {/* panel de colores */}
      <Glass x={580} y={290} w={440} h={150} at={15.45} title="COLORES">
        <div style={{ display: "flex", gap: 14 }}>
          {[C.blue, C.yellow, "#e63946", "#2fb36b"].map((c, i) => (
            <div key={c} style={{ width: 66, height: 60, borderRadius: 14, background: c, boxShadow: i === 3 ? sel(17.31) : "none", transform: `translateY(${i === 3 && t > 17.31 && t < 17.6 ? -8 : 0}px)` }} />
          ))}
        </div>
      </Glass>
      {/* panel de tipografías */}
      <Glass x={60} y={1010} w={420} h={160} at={15.6} title="FUENTE">
        <div style={{ display: "flex", gap: 14 }}>
          {["Georgia, serif", "Inter", "Poppins"].map((f, i) => (
            <div key={f} style={{ width: 114, height: 80, borderRadius: 14, background: "rgba(11,31,59,.85)", display: "grid", placeItems: "center", fontFamily: f, fontWeight: 700, fontSize: 40, color: "#fff", boxShadow: i === 1 ? sel(17.9) : "none" }}>Aa</div>
          ))}
        </div>
      </Glass>
      {/* panel de fotos de productos */}
      <Glass x={500} y={1010} w={520} h={160} at={15.75} title="PRODUCTOS">
        <div style={{ display: "flex", gap: 12 }}>
          {(["burger", "pizza", "cake", "coffee"] as const).map((k) => (
            <div key={k} style={{ borderRadius: 12, overflow: "hidden", boxShadow: k === "pizza" ? sel(18.14) : "none" }}>
              <PhotoCard kind={k} w={106} h={86} radius={12} />
            </div>
          ))}
        </div>
      </Glass>
      {/* celular con WhatsApp */}
      <Phone width={200} glow={wa} style={{ left: 840, top: 560, transform: `translateX(${(1 - pop(frame, 18.9, { damping: 14 })) * 500}px) rotate(6deg)` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 1000, transform: `scale(${(200 * 0.93) / 480})`, transformOrigin: "0 0" }}>
          <SiteMobile th={th} t={t} wa={wa} />
        </div>
      </Phone>
      {t > 20.15 && (
        <div style={{ position: "absolute", left: 420, top: 500, padding: "14px 20px", borderRadius: "22px 22px 4px 22px", background: "#d9fdd3", fontFamily: "Inter", fontWeight: 600, fontSize: 26, color: "#111", boxShadow: "0 12px 30px rgba(0,0,0,.35)", transform: `scale(${pop(frame, 20.15)})`, transformOrigin: "100% 100%", display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph brand="whatsapp" size={30} color="#25D366" /> Hola, quiero hacer un pedido
        </div>
      )}
      {t > 15.2 && t < 20.4 && <Cursor x={cx} y={cy} press={press} />}
      <Kinetic top={185} size={50} exitAt={16.4} words={[{ text: "DISEÑO", at: 13.22 }, { text: "100%", at: 13.67, color: C.yellow }, { text: "PERSONALIZADO", at: 14.66, color: C.cyan }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 195, textAlign: "center", fontFamily: DISPLAY, fontWeight: 900, fontSize: 62, color: "#fff", opacity: interpolate(t, [16.5, 16.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), textShadow: "0 6px 20px rgba(0,0,0,.5)" }}>
        {step(t, [[0, "TU LOGO"], [17.31, "TUS COLORES"], [17.9, "TU ESTILO"], [18.14, "TUS PRODUCTOS"], [19.4, "+ WHATSAPP"]])}
      </div>
    </AbsoluteFill>
  );
};
