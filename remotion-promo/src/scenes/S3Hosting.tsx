import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { PremiumBg } from "../components/PremiumBg";
import { Chip, Check } from "../components/Brand";
import { Phone } from "../components/Phone";
import { SiteMobile, THEMES } from "../ui/Site";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { C, BODY, DISPLAY } from "../theme";
import { FPS } from "../timing";

/** Escena 3 — dominio + hosting incluidos: la web se publica en internet. */
export const S3Hosting: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const url = "www.tunegocio.com";
  const typed = url.slice(0, Math.max(0, Math.min(url.length, Math.floor((t - 11.2) / 0.03))));
  const hub = { x: 540, y: 800 };
  const server = { x: 230, y: 830 };
  const phone = { x: 850, y: 830 };
  const live = t > 12.95;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PremiumBg seed="s3" drift={t * 40} yellow={false} />
      {/* barra de dirección */}
      <div style={{ position: "absolute", left: 90, right: 90, top: 330, height: 110, borderRadius: 30, background: "#fff", display: "flex", alignItems: "center", gap: 18, padding: "0 30px", boxShadow: "0 20px 50px rgba(0,0,0,.45)", transform: `scale(${pop(frame, 11.15, { damping: 14 })})` }}>
        <svg width={40} height={40} viewBox="0 0 24 24"><rect x={5} y={11} width={14} height={10} rx={2} fill="#22c55e" /><path d="M8 11 V8 a4 4 0 0 1 8 0 V11" stroke="#22c55e" strokeWidth={2.4} fill="none" /></svg>
        <span style={{ fontFamily: BODY, fontWeight: 700, fontSize: 44, color: C.navy }}>
          {typed}
          <span style={{ opacity: Math.floor(t * 4) % 2 ? 1 : 0, color: C.blue }}>|</span>
        </span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 466, display: "flex", justifyContent: "center" }}>
        <Chip text="DOMINIO INCLUIDO" at={11.75} icon={<Check size={40} />} size={40} />
      </div>
      {/* conexiones servidor → internet → celular */}
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
        {[server, phone].map((p, i) => {
          const d = Math.max(0, Math.min(1, (t - 12.3 - i * 0.2) / 0.35));
          const ph = ((t * 1.4 + i * 0.5) % 1);
          return (
            <g key={i}>
              <line x1={hub.x} y1={hub.y} x2={hub.x + (p.x - hub.x) * d} y2={hub.y + (p.y - hub.y) * d} stroke={C.cyan} strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={-t * 80} />
              {d >= 1 && <circle cx={i ? hub.x + (p.x - hub.x) * ph : p.x + (hub.x - p.x) * ph} cy={i ? hub.y + (p.y - hub.y) * ph : p.y + (hub.y - p.y) * ph} r={12} fill="#fff" style={{ filter: `drop-shadow(0 0 10px ${C.cyan})` }} />}
            </g>
          );
        })}
        {/* globo */}
        <g transform={`translate(${hub.x} ${hub.y}) scale(${pop(frame, 11.9)})`}>
          <circle r={110} fill="rgba(13,140,255,.25)" stroke={C.cyan} strokeWidth={6} />
          {[0, 1, 2].map((i) => <ellipse key={i} rx={Math.abs(Math.cos(t * 0.8 + i)) * 110} ry={110} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.7} />)}
          {[-50, 0, 50].map((y) => <ellipse key={y} cy={y} rx={Math.sqrt(110 * 110 - y * y)} ry={16} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.6} />)}
        </g>
      </svg>
      {/* servidor */}
      <div style={{ position: "absolute", left: server.x - 110, top: server.y - 170, width: 220, height: 340, borderRadius: 24, background: "linear-gradient(180deg,#1d2b4a,#0e1730)", border: `4px solid ${C.blue}`, boxShadow: `0 0 40px rgba(13,140,255,.5)`, transform: `translateX(${(1 - pop(frame, 12.2, { damping: 14 })) * -500}px)`, padding: 20, boxSizing: "border-box", display: "grid", gap: 14 }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ height: 52, borderRadius: 10, background: "#0a1226", display: "flex", alignItems: "center", gap: 10, padding: "0 14px" }}>
            {[0, 1, 2].map((k) => <div key={k} style={{ width: 12, height: 12, borderRadius: 6, background: (Math.floor(t * 8) + i + k) % 3 ? C.cyan : "#22c55e", boxShadow: `0 0 10px ${C.cyan}` }} />)}
            <div style={{ flex: 1, height: 8, borderRadius: 4, background: "rgba(255,255,255,.18)" }} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: server.x - 120, width: 240, top: server.y + 190, textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, color: "#fff", opacity: pop(frame, 12.3) }}>Servidor</div>
      {/* celular con la web publicada */}
      <Phone width={200} glow={live ? 1 : 0.3} style={{ left: phone.x - 100, top: phone.y - 206, transform: `translateX(${(1 - pop(frame, 12.3, { damping: 14 })) * 500}px)` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 1000, transform: `scale(${(200 * 0.93) / 480})`, transformOrigin: "0 0" }}>
          <SiteMobile th={THEMES.restaurante} t={t} />
        </div>
      </Phone>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1070, display: "flex", justifyContent: "center" }}>
        <Chip text="HOSTING INCLUIDO" at={12.46} icon={<Check size={40} />} size={40} color={C.cyan} />
      </div>
      {live && (
        <div style={{ position: "absolute", left: phone.x - 120, top: phone.y - 300, transform: `scale(${pop(frame, 12.95, { damping: 9 })}) rotate(-6deg)` }}>
          <div style={{ padding: "10px 22px", borderRadius: 14, background: "#22c55e", color: "#fff", fontFamily: DISPLAY, fontWeight: 900, fontSize: 30 }}>¡EN LÍNEA!</div>
        </div>
      )}
      <Kinetic top={205} size={80} words={[{ text: "INCLUYE", at: 11.12, color: C.yellow }]} />
    </AbsoluteFill>
  );
};
