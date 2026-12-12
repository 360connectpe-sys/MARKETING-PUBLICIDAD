import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { TechBg } from "../ui/Bg";
import { Connecti } from "../characters/Connecti";
import { cPose, idle } from "../components/Extras";
import { pop } from "../components/anim";
import { C } from "../theme";
import { FPS } from "../timing";

const INK = "#1b1b2f";
const PRESS = 40.62;
const CARDS = 42.1;
const BASIC = 43.1; // "9 soles con 90 céntimos"

/** Planes vigentes (precios exactos indicados por 360 Connect). */
export const PLANS = [
  { name: "QR EXPRESS", qrs: 1, dur: "3 meses", price: "4.90" },
  { name: "QR BÁSICO", qrs: 1, dur: "1 año", price: "9.90", basic: true },
  { name: "QR PROFESIONAL", qrs: 1, dur: "1 año", price: "14.90", extra: "Panel y estadísticas" },
  { name: "QR NEGOCIOS", qrs: 3, dur: "1 año", price: "34.90" },
  { name: "QR EMPRESARIAL", qrs: 5, dur: "1 año", price: "49.90" },
  { name: "QR AGENCIAS", qrs: 10, dur: "1 año", price: "79.90" },
];

const QrIcon: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: "relative", width: 76, height: 76, borderRadius: 18, background: "linear-gradient(135deg,#0D8CFF,#0B1F3B)", display: "grid", placeItems: "center", border: "3px solid #fff" }}>
    <svg width={44} height={44} viewBox="0 0 24 24" fill="#fff"><rect x={2} y={2} width={8} height={8} rx={1.5} /><rect x={14} y={2} width={8} height={8} rx={1.5} /><rect x={2} y={14} width={8} height={8} rx={1.5} /><rect x={14} y={14} width={3} height={3} /><rect x={19} y={19} width={3} height={3} /><rect x={14} y={19} width={3} height={3} /><rect x={19} y={14} width={3} height={3} /></svg>
    <div style={{ position: "absolute", right: -10, top: -10, minWidth: 34, height: 34, borderRadius: 17, padding: "0 6px", background: C.yellow, color: INK, fontFamily: "Poppins", fontWeight: 900, fontSize: 20, display: "grid", placeItems: "center", border: `3px solid ${INK}` }}>{n}</div>
  </div>
);

/** Escena 8 — precios: "desde S/ 9.90" y los seis planes. */
export const S8Prices: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const R = kf(t, [[PRESS + 0.05, 0], [PRESS + 0.55, 2300]]);
  const hero = pop(frame, 40.95, { damping: 12 });
  const toTop = kf(t, [[CARDS - 0.1, 0], [CARDS + 0.3, 1]]);
  const press = t > PRESS - 0.06 && t < PRESS + 0.12;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      <TechBg hue="deep" cam={(t - 40.4) * 20} floor={1180} />
      {/* el escenario se transforma desde el botón */}
      <div style={{ position: "absolute", left: 540 - R, top: 980 - R, width: R * 2, height: R * 2, borderRadius: "50%", background: "radial-gradient(circle, #1d6fe0 0%, #0d3f8f 50%, #0B1F3B 75%)", opacity: R > 0 ? 1 : 0 }} />
      {R > 0 && R < 2300 && <div style={{ position: "absolute", left: 540 - R, top: 980 - R, width: R * 2, height: R * 2, borderRadius: "50%", border: "12px solid rgba(0,212,255,.8)", boxShadow: "0 0 50px rgba(0,212,255,.9)" }} />}
      {/* botón virtual */}
      {t < PRESS + 0.5 && (
        <div style={{ position: "absolute", left: 540 - 150, top: 940, width: 300, height: 90, borderRadius: 45, background: "linear-gradient(180deg,#22d3ee,#0D8CFF)", border: "5px solid #fff", boxShadow: `0 ${press ? 2 : 12}px 0 #0b4fa8, 0 0 40px rgba(0,212,255,.7)`, transform: `translateY(${press ? 10 : 0}px) scale(${pop(frame, 40.4)})`, display: "grid", placeItems: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 34, color: "#fff", opacity: kf(t, [[PRESS + 0.3, 1], [PRESS + 0.5, 0]]) }}>VER PLANES</div>
      )}
      {/* Connecty pulsa el botón y luego presenta */}
      <Connecti idPrefix="s8c" pose={cPose(t, {
        x: kf(t, [[40.4, 760], [40.95, 760], [41.35, 940], [CARDS, 940], [CARDS + 0.35, 960]]), y: kf(t, [[CARDS, 1050], [CARDS + 0.35, 1430]]), scale: kf(t, [[40.95, 0.62], [41.35, 0.52], [CARDS, 0.52], [CARDS + 0.35, 0.4]]),
        ...idle(t), flip: t < CARDS, eyes: t > PRESS ? "happy" : "normal", smile: 1, browL: 0.5, browR: 0.5,
        armR: t < PRESS + 0.2 ? [kf(t, [[40.4, 30], [PRESS - 0.1, 120], [PRESS, 95]]), 30] : t < CARDS ? [150, -30] : [150, -40], handR: t < PRESS + 0.2 ? "mitten" : "point",
        armL: [25, 15], handL: "mitten", hop: t < PRESS ? 0 : Math.max(0, Math.sin((t - PRESS) * 8)) * 26 * Math.exp(-(t - PRESS) * 1.5), waves: 1, glow: 0.5,
      })} />
      {/* precio protagonista en modo PROMOCIÓN que luego sube a la cabecera */}
      {t > 40.9 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 360 - toTop * 175, textAlign: "center", transform: `scale(${(0.5 + 0.5 * hero) * (1 - toTop * 0.55)})`, transformOrigin: "50% 0%" }}>
          <div style={{ display: "inline-block", padding: "8px 34px", borderRadius: 999, background: "#e11d48", color: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 52, letterSpacing: 3, border: "5px solid #fff", boxShadow: "0 0 40px rgba(225,29,72,.6)", transform: `rotate(-3deg) scale(${1 + 0.04 * Math.sin(t * 6)})` }}>¡PROMOCIÓN!</div>
          <div style={{ position: "relative", display: "inline-block", marginTop: 6 }}>
            <div style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 230, lineHeight: 1, color: C.yellow, textShadow: "0 10px 0 #b45309, 0 0 60px rgba(255,193,7,.5)" }}>S/ 9.90</div>
            {/* sello giratorio */}
            <div style={{ position: "absolute", right: -70, top: -40, width: 150, height: 150, transform: `rotate(${t * 40}deg)` }}>
              <svg width={150} height={150} viewBox="0 0 100 100"><polygon points={[...Array(24)].map((_, i) => { const a = (i / 24) * Math.PI * 2; const r = i % 2 ? 40 : 50; return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`; }).join(" ")} fill="#e11d48" stroke="#fff" strokeWidth={3} /></svg>
            </div>
            <div style={{ position: "absolute", right: -70, top: -40, width: 150, height: 150, display: "grid", placeItems: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 30, lineHeight: 1, color: "#fff", transform: "rotate(12deg)" }}>1<br />AÑO</div>
          </div>
          <div style={{ marginTop: 10, display: "inline-block", padding: "10px 36px", borderRadius: 999, background: "#fff", color: C.navy, fontFamily: "Poppins", fontWeight: 900, fontSize: 56, border: `6px solid ${C.yellow}` }}>POR 1 AÑO</div>
          <div style={{ marginTop: 10, fontFamily: "Poppins", fontWeight: 800, fontSize: 34, color: "#fff" }}>Plan Básico · 1 QR dinámico</div>
        </div>
      )}
      {/* los seis planes */}
      {t > CARDS - 0.05 && PLANS.map((p, i) => {
        const k = pop(frame, CARDS + i * 0.08, { damping: 14 });
        const col = i % 2, row = Math.floor(i / 2);
        const hi = p.basic && t > BASIC ? 0.5 + 0.5 * Math.sin((t - BASIC) * 6) : 0;
        return (
          <div key={p.name} style={{ position: "absolute", left: 40 + col * 510, top: 432 + row * 258, width: 490, height: 240, borderRadius: 30, background: p.basic ? "linear-gradient(160deg,#ffffff,#e0f2ff)" : "#ffffff", border: `5px solid ${p.basic && t > BASIC ? C.yellow : INK}`, boxShadow: `0 18px 36px rgba(0,0,0,.35)${hi ? `, 0 0 ${30 + 30 * hi}px rgba(255,193,7,.8)` : ""}`, padding: "20px 22px", transform: `translateY(${(1 - k) * 120}px) scale(${(0.8 + 0.2 * k) * (p.basic && t > BASIC ? 1.03 : 1)})`, opacity: Math.min(1, k * 1.6), fontFamily: "Poppins" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <QrIcon n={p.qrs} />
              <div style={{ fontWeight: 900, fontSize: 32, color: C.navy, lineHeight: 1.05 }}>{p.name}</div>
            </div>
            <div style={{ marginTop: p.extra ? 8 : 14, fontFamily: "Inter", fontWeight: 700, fontSize: 25, color: "#334155" }}>{p.qrs} QR {p.qrs > 1 ? "dinámicos" : "dinámico"}</div>
            {p.extra && <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 21, color: "#15803d" }}>+ {p.extra}</div>}
            <div style={{ marginTop: p.extra ? 4 : 8, display: "inline-block", padding: "4px 14px", borderRadius: 999, background: p.dur === "3 meses" ? "#fef3c7" : "#dbeafe", color: p.dur === "3 meses" ? "#92400e" : "#1e40af", fontFamily: "Inter", fontWeight: 800, fontSize: 22 }}>{p.dur}</div>
            <div style={{ position: "absolute", right: 22, bottom: p.basic ? 30 : 16, fontWeight: 900, fontSize: 58, color: p.basic ? "#e11d48" : C.navy, lineHeight: 1 }}><span style={{ fontSize: 30 }}>S/ </span>{p.price}</div>
            {p.basic && <div style={{ position: "absolute", right: 22, bottom: 6, fontFamily: "Inter", fontWeight: 800, fontSize: 20, color: "#e11d48" }}>por 1 año</div>}
            {p.basic && <div style={{ position: "absolute", right: -12, top: 18, padding: "6px 18px", borderRadius: 10, background: "#e11d48", color: "#fff", fontWeight: 900, fontSize: 24, border: "3px solid #fff", transform: "rotate(6deg)", boxShadow: "0 6px 14px rgba(0,0,0,.3)" }}>PROMO</div>}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
