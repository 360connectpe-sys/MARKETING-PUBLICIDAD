import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PremiumBg } from "../components/PremiumBg";
import { Check } from "../components/Brand";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { C, BODY, DISPLAY } from "../theme";
import { FPS } from "../timing";

/** Tarjeta grande con título, ilustración y sello "INCLUIDO". */
const Feature: React.FC<{ at: number; okAt: number; top: number; title: string; accent: string; children: React.ReactNode }> = ({ at, okAt, top, title, accent, children }) => {
  const frame = useCurrentFrame();
  const k = pop(frame, at, { damping: 15, stiffness: 160 });
  const ok = pop(frame, okAt, { damping: 9, stiffness: 240 });
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top, height: 340, borderRadius: 40, background: "linear-gradient(140deg, rgba(13,140,255,.28), rgba(11,31,59,.92))", border: `3px solid ${accent}`, boxShadow: `0 30px 70px rgba(0,0,0,.45), 0 0 50px rgba(0,212,255,.18)`, transform: `translateX(${(1 - k) * (top < 600 ? -1100 : 1100)}px)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 44, top: 30, fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: "#fff", letterSpacing: 1 }}>{title}</div>
      <div style={{ position: "absolute", right: 36, top: 26, display: "flex", alignItems: "center", gap: 12, padding: "10px 24px", borderRadius: 999, background: "#22c55e", color: "#fff", fontFamily: DISPLAY, fontWeight: 900, fontSize: 32, transform: `scale(${ok})`, boxShadow: "0 10px 26px rgba(34,197,94,.45)" }}>
        <Check size={34} color="#15803d" /> INCLUIDO
      </div>
      <div style={{ position: "absolute", left: 44, right: 44, top: 120, bottom: 34 }}>{children}</div>
    </div>
  );
};

/** Escena 3 — la web incluye dominio .com y hosting. */
export const S3Hosting: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const url = "www.tunegocio.com";
  const n = Math.max(0, Math.min(url.length, Math.floor((t - 11.6) / 0.035)));
  const live = pop(frame, 12.95, { damping: 12 });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PremiumBg seed="s3" drift={t * 30} />
      <Kinetic top={200} size={84} words={[{ text: "INCLUYE", at: 11.5, color: C.yellow }]} />
      {/* DOMINIO .COM */}
      <Feature at={11.55} okAt={11.78} top={340} title="DOMINIO .COM" accent={C.cyan}>
        <div style={{ height: 120, borderRadius: 26, background: "#fff", display: "flex", alignItems: "center", gap: 18, padding: "0 28px", boxShadow: "inset 0 -4px 0 rgba(0,0,0,.08)" }}>
          <svg width={46} height={46} viewBox="0 0 24 24"><rect x={5} y={11} width={14} height={10} rx={2} fill="#22c55e" /><path d="M8 11 V8 a4 4 0 0 1 8 0 V11" stroke="#22c55e" strokeWidth={2.4} fill="none" /></svg>
          <span style={{ fontFamily: BODY, fontWeight: 800, fontSize: 54, color: C.navy, letterSpacing: -0.5 }}>
            {url.slice(0, n).replace(".com", "")}
            {n > url.length - 4 && <span style={{ color: C.blue }}>{url.slice(url.length - 4, n)}</span>}
            <span style={{ color: C.blue, opacity: Math.floor(t * 4) % 2 ? 1 : 0 }}>|</span>
          </span>
        </div>
        <div style={{ marginTop: 16, fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.muted }}>Tu propia dirección en internet (ejemplo)</div>
      </Feature>
      {/* HOSTING */}
      <Feature at={12.3} okAt={12.5} top={720} title="HOSTING" accent={C.yellow}>
        <div style={{ display: "flex", alignItems: "center", gap: 34, height: "100%" }}>
          {/* servidor */}
          <div style={{ width: 200, height: 170, borderRadius: 20, background: "linear-gradient(180deg,#1d2b4a,#0e1730)", border: `3px solid ${C.blue}`, padding: 14, boxSizing: "border-box", display: "grid", gap: 10, flexShrink: 0 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ borderRadius: 8, background: "#0a1226", display: "flex", alignItems: "center", gap: 8, padding: "0 12px" }}>
                {[0, 1, 2].map((k) => <div key={k} style={{ width: 11, height: 11, borderRadius: 6, background: (Math.floor(t * 8) + i + k) % 3 ? C.cyan : "#22c55e", boxShadow: `0 0 8px ${C.cyan}` }} />)}
                <div style={{ flex: 1, height: 7, borderRadius: 4, background: "rgba(255,255,255,.2)" }} />
              </div>
            ))}
          </div>
          {/* datos viajando hacia la web */}
          <svg width={180} height={60} style={{ flexShrink: 0 }}>
            <line x1={0} y1={30} x2={180} y2={30} stroke={C.cyan} strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={-t * 90} />
            <circle cx={((t * 220) % 180)} cy={30} r={10} fill="#fff" />
          </svg>
          {/* web publicada */}
          <div style={{ position: "relative", width: 230, height: 170, borderRadius: 18, background: "#fff", overflow: "hidden", flexShrink: 0, boxShadow: `0 0 ${30 * live}px rgba(34,197,94,.8)` }}>
            <div style={{ height: 34, background: C.navy, display: "flex", alignItems: "center", gap: 6, padding: "0 10px" }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 10, height: 10, borderRadius: 5, background: c }} />)}
            </div>
            <div style={{ margin: 12, height: 52, borderRadius: 8, background: "linear-gradient(135deg,#3b2a20,#140d09)" }} />
            <div style={{ display: "flex", gap: 8, margin: "0 12px" }}>{[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, height: 44, borderRadius: 6, background: "#eef2f8" }} />)}</div>
          </div>
        </div>
      </Feature>
      {/* en línea */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1100, display: "flex", justifyContent: "center", transform: `scale(${live})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 30px", borderRadius: 999, background: "rgba(11,31,59,.9)", border: "3px solid #22c55e", fontFamily: DISPLAY, fontWeight: 900, fontSize: 36, color: "#fff" }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#22c55e", boxShadow: `0 0 ${10 + Math.sin(t * 8) * 6}px #22c55e` }} />
          TU WEB, EN LÍNEA
        </div>
      </div>
    </AbsoluteFill>
  );
};
