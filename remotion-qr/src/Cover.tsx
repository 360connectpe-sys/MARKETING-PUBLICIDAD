import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Fonts } from "./components/Fonts";
import { TechBg } from "./ui/Bg";
import { Qr } from "./ui/Qr";
import { BizLogo } from "./ui/Logos";
import { Connecti } from "./characters/Connecti";
import { cPose } from "./components/Extras";
import { C } from "./theme";

/** Portada vertical para TikTok e Instagram. */
export const Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#0B1F3B" }}>
    <Fonts />
    <TechBg hue="deep" floor={1330} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "12px 28px", borderRadius: 26, background: "#fff", border: "5px solid #1b1b2f" }}><Img src={staticFile("img/logo.png")} style={{ width: 300, display: "block" }} /></div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 120, lineHeight: 1, color: "#fff", textShadow: "0 8px 30px rgba(0,0,0,.5)" }}>QR<br /><span style={{ color: C.cyan }}>DINÁMICOS</span></div>
    <div style={{ position: "absolute", left: 470, top: 600, transform: "rotate(4deg)" }}>
      <Qr size={480} style={{ fg: "#0B1F3B", fg2: "#0D8CFF", rounded: true, logo: <BizLogo k="360" s={104} /> }} glow={1} />
    </div>
    <Connecti idPrefix="cov" pose={cPose(0, { x: 250, y: 1180, scale: 0.78, eyes: "happy", smile: 1, browL: 0.6, browR: 0.6, armR: [125, -10], handR: "point", armL: [150, -30], handL: "open", lookX: 0.8, lookY: -0.4, waves: 1, glow: 0.7 })} />
    <div style={{ position: "absolute", left: 60, right: 60, top: 1200, display: "grid", gap: 20, justifyItems: "center" }}>
      <div style={{ padding: "10px 36px", borderRadius: 999, background: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 62, color: C.navy, border: "6px solid #1b1b2f", position: "relative" }}><span style={{ position: "absolute", left: -30, top: -34, padding: "4px 16px", borderRadius: 10, background: "#e11d48", color: "#fff", fontSize: 30, transform: "rotate(-6deg)", border: "3px solid #fff" }}>PROMO</span>DESDE <span style={{ color: "#e11d48" }}>S/ 9.90</span> <span style={{ fontSize: 40 }}>POR 1 AÑO</span></div>
      <div style={{ padding: "10px 40px", borderRadius: 999, background: C.yellow, fontFamily: "Poppins", fontWeight: 900, fontSize: 60, color: "#1b1b2f", border: "6px solid #1b1b2f", boxShadow: "0 0 50px rgba(255,193,7,.6)" }}>PRUEBA GRATIS 7 DÍAS</div>
    </div>
  </AbsoluteFill>
);
