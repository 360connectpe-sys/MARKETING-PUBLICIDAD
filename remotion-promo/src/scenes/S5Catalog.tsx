import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf, step } from "../components/kf";
import { PremiumBg } from "../components/PremiumBg";
import { CatalogBook, CATALOGS } from "../ui/Catalog";
import { Phone } from "../components/Phone";
import { Item } from "../ui/Items";
import { CAST, Toon } from "../characters/Toon";
import { Kinetic } from "../components/Kinetic";
import { PriceSlam } from "./S2Web";
import { pop } from "../components/anim";
import { blinkAt, talkAt } from "../components/talk";
import { C, BODY, DISPLAY } from "../theme";
import { FPS } from "../timing";

/** Visor PDF en el celular, con páginas que pasan. */
const PdfViewer: React.FC<{ t: number; accent: string }> = ({ t, accent }) => {
  const page = Math.floor(Math.max(0, t - 26.0) / 0.9) % 3;
  const flip = (Math.max(0, t - 26.0) % 0.9) / 0.9;
  const th = [CATALOGS.restaurante, CATALOGS.moda, CATALOGS.belleza][page];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#2b2f3a", fontFamily: BODY }}>
      <div style={{ height: 110, background: "#1b1f29", display: "flex", alignItems: "flex-end", padding: "0 22px 16px", gap: 12, color: "#fff" }}>
        <div style={{ padding: "4px 10px", borderRadius: 6, background: "#e63946", fontWeight: 800, fontSize: 20 }}>PDF</div>
        <div style={{ fontWeight: 600, fontSize: 24 }}>catalogo.pdf</div>
        <div style={{ marginLeft: "auto", fontSize: 20, opacity: 0.7 }}>{page + 1}/3</div>
      </div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 150, bottom: 40, background: th.page, borderRadius: 10, overflow: "hidden", transform: `scaleX(${flip > 0.85 ? 1 - (flip - 0.85) * 5 : 1})`, transformOrigin: "0 50%" }}>
        <div style={{ height: 70, background: th.cover, display: "flex", alignItems: "center", padding: "0 20px", fontFamily: DISPLAY, fontWeight: 900, fontSize: 30, color: th.person === "spa" ? th.ink : "#fff" }}>{th.title}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, padding: 18 }}>
          {th.items.slice(0, 4).map((k, i) => (
            <div key={i} style={{ height: 230, borderRadius: 12, background: th.photoBg, display: "grid", placeItems: "center", position: "relative" }}>
              <Item kind={k} size={170} />
              <div style={{ position: "absolute", left: 10, bottom: 10, width: "60%", height: 10, borderRadius: 5, background: accent }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/** Escena 5 — catálogos digitales PDF desde S/35 (precio base). */
export const S5Catalog: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const intro = t < 22.6;
  const priceMode = t >= 26.9;
  const open = kf(t, [[24.0, 0], [24.8, 1]]);
  // personalización del catálogo: colores, productos, precios y estilo
  const accent = step(t, [[0, CATALOGS.restaurante.accent], [29.17, "#7c3aed"], [29.45, "#e0679b"], [29.74, CATALOGS.restaurante.accent]]);
  const swap = t >= 29.74 ? 1 : 0;
  const tags = t >= 30.45 ? pop(frame, 30.45, { damping: 10 }) : 0;
  const styleTh = t >= 31.02 ? CATALOGS.moda : CATALOGS.restaurante;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PremiumBg seed="s5" drift={t * 15} platform={intro ? 0 : 1180} />
      {intro && (
        <>
          {[...Array(7)].map((_, i) => {
            const a = t * 0.9 + i;
            return (
              <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * 360 - 40, top: 880 + Math.sin(a * 1.2) * 200 - 40, width: 80, height: 80, borderRadius: 40, background: "radial-gradient(circle at 35% 30%, #ffe08a, #c48a12)", border: "4px solid #a37008", display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 900, fontSize: 28, color: "#7a5205", transform: `scale(${pop(frame, 20.9 + i * 0.08)}) rotateY(${t * 200 + i * 40}deg)` }}>S/</div>
            );
          })}
          <Toon look={CAST.jimmy} id="s5-jimmy" p={{ x: 540, y: 1300, scale: 1.25, armL: t > 21.4 ? [125, -150] : [20, 10], armR: t > 21.9 ? [110, -10] : [20, 10], handR: t > 21.9 ? "point" : "ball", lookX: t < 21.9 ? -0.4 : 0.3, lookY: t < 21.9 ? -0.6 : 0, brow: t > 21.4 ? 0.8 : 0, talk: talkAt(t), blink: blinkAt(t, 3), headTilt: t < 21.9 ? -8 : 0 }} />
          <Kinetic top={210} size={74} words={[{ text: "¿PREFIERES ALGO", at: 20.75 }, { text: "", at: 0, br: true }, { text: "MÁS ECONÓMICO?", at: 21.73, color: C.yellow }]} />
        </>
      )}
      {!intro && !priceMode && (
        <>
          {/* catálogo principal + dos secundarios, todos dentro del encuadre */}
          {([["restaurante", 150, 380, 780, 0, 22.45], ["moda", 50, 935, 440, -3, 22.9], ["belleza", 590, 935, 440, 3, 23.2]] as const).map(([k, x, y, w, r, at], i) => {
            const kk = pop(frame, at, { damping: 15, stiffness: 120 });
            const out = k === "belleza" ? kf(t, [[25.7, 0], [26.1, 1]]) : 0;
            return (
              <div key={k} style={{ position: "absolute", left: x + out * 700, top: y + Math.sin(t * 1.3 + i) * 6, transform: `translateX(${(1 - kk) * (k === "moda" ? -700 : k === "belleza" ? 700 : 0)}px) scale(${k === "restaurante" ? 0.5 + 0.5 * kk : 1}) rotate(${r}deg)`, opacity: Math.min(1, kk * 2) * (1 - out) }}>
                <CatalogBook th={CATALOGS[k]} open={k === "restaurante" ? open : kf(t, [[at + 0.6, 0], [at + 1.3, 1]])} w={w} />
              </div>
            );
          })}
          {t > 25.86 && (
            <div style={{ position: "absolute", left: 830, top: 350, transform: `scale(${pop(frame, 25.86, { damping: 8 })}) rotate(10deg)`, padding: "12px 26px", borderRadius: 16, background: "#e63946", color: "#fff", fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, boxShadow: "0 14px 30px rgba(0,0,0,.4)" }}>PDF</div>
          )}
          <Phone width={220} glow={0.8} style={{ left: 800, top: 770, transform: `translateX(${(1 - pop(frame, 25.9, { damping: 14 })) * 500}px) rotate(6deg)` }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 1000, transform: `scale(${(220 * 0.93) / 480})`, transformOrigin: "0 0" }}>
              <PdfViewer t={t} accent={CATALOGS.restaurante.accent} />
            </div>
          </Phone>
          <Kinetic top={205} size={68} exitAt={25.75} words={[{ text: "CATÁLOGO", at: 22.65 }, { text: "DIGITAL", at: 24.62, color: C.cyan }]} />
          <Kinetic top={205} size={68} exitAt={26.8} words={[{ text: "EN FORMATO", at: 25.86 }, { text: "PDF", at: 25.9, color: C.yellow }]} />
        </>
      )}
      {priceMode && (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: "#fff", transform: `scale(${pop(frame, 26.9)})` }}>
            CATÁLOGO DIGITAL <span style={{ color: "#fff", background: "#e63946", padding: "0 14px", borderRadius: 10 }}>PDF</span>
          </div>
          <PriceSlam at={27.11} preAt={26.17} top={265} pre="DESDE" price="S/35" size={180} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 525, textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, color: C.yellow, opacity: pop(frame, 27.4) }}>Precio base</div>
          <div style={{ position: "absolute", left: 110, right: 110, top: 588, textAlign: "center", fontFamily: BODY, fontWeight: 600, fontSize: 28, color: "#e7eefb", padding: "10px 16px", borderRadius: 14, background: "rgba(11,31,59,.8)", border: "2px solid rgba(255,255,255,.18)", opacity: pop(frame, 27.73) }}>
            Precio final según cantidad de páginas, productos y diseño
          </div>
          <div style={{ position: "absolute", left: 60, top: 690 + Math.sin(t * 1.2) * 8, transform: `scale(${pop(frame, 27.0)})` }}>
            <CatalogBook th={styleTh} open={1} w={700} accent={accent} swap={swap} tags={tags} />
          </div>
          <Phone width={210} glow={0.8} style={{ left: 820, top: 720, transform: "rotate(6deg)" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 1000, transform: `scale(${(210 * 0.93) / 480})`, transformOrigin: "0 0" }}>
              <PdfViewer t={t} accent={accent} />
            </div>
          </Phone>
          {t >= 29.17 && (
            <div style={{ position: "absolute", left: 60, top: 660, padding: "8px 18px", borderRadius: 999, background: C.cyan, color: C.navy, fontFamily: DISPLAY, fontWeight: 900, fontSize: 28, transform: `scale(${pop(frame, 29.17)})` }}>
              {step(t, [[29.17, "TUS COLORES"], [29.74, "TUS PRODUCTOS"], [30.45, "TUS PRECIOS"], [31.02, "TU ESTILO"]])}
            </div>
          )}
        </>
      )}
    </AbsoluteFill>
  );
};
