import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { TechBg } from "../ui/Bg";
import { Monitor, PanelHeader } from "../ui/Panel";
import { Qr } from "../ui/Qr";
import { DestIcon } from "../ui/DestIcon";
import { Connecti } from "../characters/Connecti";
import { cPose, gait, idle } from "../components/Extras";
import { pop } from "../components/anim";
import { C } from "../theme";
import { FPS } from "../timing";

const F = "Inter, sans-serif";
const NAVY = "#0f1f3d";
const STATS = 38.64; // "estadísticas"
const n = (t: number, a: number, b: number, to: number) => Math.round(interpolate(t, [a, b], [0, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })).toLocaleString("en-US");
const BARS = [32, 48, 41, 66, 58, 80, 72, 95, 88, 110, 102, 126];

const Card: React.FC<{ icon: React.ReactNode; bg: string; value: string; label: string }> = ({ icon, bg, value, label }) => (
  <div style={{ flex: 1, padding: 16, borderRadius: 20, background: "#fff", boxShadow: "0 6px 16px rgba(15,31,61,.08)" }}>
    <div style={{ width: 44, height: 44, borderRadius: 12, background: bg, display: "grid", placeItems: "center" }}>{icon}</div>
    <div style={{ marginTop: 10, fontFamily: "Poppins", fontWeight: 900, fontSize: 36, color: NAVY }}>{value}</div>
    <div style={{ fontSize: 18, color: "#475569", fontWeight: 600 }}>{label}</div>
  </div>
);
const Ico: React.FC<{ d: React.ReactNode }> = ({ d }) => <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round">{d}</svg>;

/** Escena 7 — el panel del cliente (recreado del sistema real) con estadísticas de escaneos. */
export const S7Stats: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const enter = pop(frame, 34.39, { damping: 16 });
  const zoom = kf(t, [[STATS, 1], [STATS + 0.35, 1.55], [39.45, 1.55], [39.9, 1]]);
  const walk = t < 35.3;
  const cx = kf(t, [[34.4, 1180], [35.3, 950]]);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "780px 640px" }}>
        <TechBg cam={(t - 34.4) * 20} floor={1180} />
        <div style={{ position: "absolute", left: 50, top: 420 + (1 - enter) * 700 }}>
          <Monitor w={980} h={620}>
            <div style={{ position: "absolute", inset: 0, background: "#eef3fb", fontFamily: F }}>
              <PanelHeader biz="Café Aroma" />
              <div style={{ position: "absolute", right: 18, top: 22, padding: "6px 14px", borderRadius: 999, background: "#fde68a", color: "#78350f", fontWeight: 800, fontSize: 17 }}>DEMO · datos ficticios</div>
              <div style={{ display: "flex", gap: 16, padding: 16 }}>
                {/* columna izquierda: bienvenida, filtros y tarjetas */}
                <div style={{ width: 430 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: 14, borderRadius: 20, background: "linear-gradient(135deg,#0f1f3d,#1d4ed8)", color: "#fff" }}>
                    <Img src={staticFile("img/connecti.jpg")} style={{ width: 70, height: 70, borderRadius: 16, objectFit: "cover" }} />
                    <div>
                      <div style={{ fontSize: 17, opacity: 0.85 }}>¡Hola! Bienvenido a tu panel</div>
                      <div style={{ fontFamily: "Poppins", fontWeight: 800, fontSize: 24 }}>Café Aroma</div>
                      <div style={{ marginTop: 4, display: "inline-block", padding: "3px 10px", borderRadius: 999, background: "#dcfce7", color: "#15803d", fontWeight: 800, fontSize: 15 }}>✓ Activo</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", marginTop: 12, padding: 5, borderRadius: 14, background: "#e2e8f0" }}>
                    {["Hoy", "7 días", "30 días", "Total"].map((x, i) => <div key={x} style={{ flex: 1, textAlign: "center", padding: "6px 0", borderRadius: 10, background: i === 2 ? "#fff" : "transparent", color: i === 2 ? "#1d4ed8" : "#475569", fontWeight: 800, fontSize: 17 }}>{x}</div>)}
                  </div>
                  <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
                    <Card bg="#1e3a8a" icon={<Ico d={<><path d="M5 20V10M12 20V4M19 20v-7" /></>} />} value={n(t, 35.0, 37.5, 2473)} label="Escaneos QR" />
                    <Card bg="#0D8CFF" icon={<Ico d={<><rect x={4} y={4} width={7} height={7} /><rect x={13} y={4} width={7} height={7} /><rect x={4} y={13} width={7} height={7} /></>} />} value={n(t, 35.0, 36.2, 3)} label="QR activos" />
                  </div>
                </div>
                {/* columna derecha: actividad y lista de QR */}
                <div style={{ flex: 1 }}>
                  <div style={{ padding: 14, borderRadius: 20, background: "#fff", boxShadow: "0 6px 16px rgba(15,31,61,.08)" }}>
                    <div style={{ fontWeight: 800, fontSize: 20, color: NAVY }}>Actividad <span style={{ color: "#0D8CFF", fontSize: 15 }}>● Escaneos QR</span></div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 7, height: 150, marginTop: 10 }}>
                      {BARS.map((b, i) => <div key={i} style={{ flex: 1, height: b * kf(t, [[35.4 + i * 0.12, 0], [35.8 + i * 0.12, 1]]), borderRadius: "6px 6px 0 0", background: "linear-gradient(180deg,#38bdf8,#1d4ed8)" }} />)}
                    </div>
                  </div>
                  <div style={{ marginTop: 12, padding: 12, borderRadius: 20, background: "#fff", boxShadow: "0 6px 16px rgba(15,31,61,.08)" }}>
                    <div style={{ fontWeight: 800, fontSize: 20, color: NAVY, marginBottom: 8 }}>Mis QR</div>
                    {[["QR Mostrador", "catalogo", "Catálogo digital"], ["QR Mesas", "carta", "Carta digital"]].map(([nm, k, d]) => (
                      <div key={nm} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderTop: "2px solid #f1f5f9" }}>
                        <Qr size={52} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 800, fontSize: 18, color: NAVY }}>{nm} <span style={{ fontSize: 14, color: "#15803d" }}>● Activo</span></div>
                          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 15, color: "#475569" }}><DestIcon k={k} size={22} /> {d}</div>
                        </div>
                        <div style={{ padding: "6px 12px", borderRadius: 10, background: "#e0efff", color: "#1d4ed8", fontWeight: 800, fontSize: 15 }}>Descargar</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Monitor>
        </div>
        <Connecti idPrefix="s7c" pose={cPose(t, {
          x: cx, y: 1184, scale: 0.42, ...(walk ? gait(t, 2) : idle(t)), flip: walk,
          eyes: t > 38.9 ? "happy" : "normal", smile: 1, browL: 0.5, browR: 0.5, lookX: -0.7, lookY: -0.6,
          armR: walk ? gait(t, 2).armR : t > 38.9 ? [kf(t, [[38.9, 20], [39.1, 120]]), -60] : [25, 15], handR: t > 38.9 ? "thumb" : "mitten",
          armL: walk ? gait(t, 2).armL : [25, 15], handL: "mitten", waves: 0.8, glow: 0.3,
          hop: t > 38.9 && t < 39.5 ? Math.max(0, Math.sin((t - 38.9) * 10)) * 20 : 0,
        })} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,13,31,.92) 0%, rgba(5,13,31,.8) 17%, transparent 23%)", opacity: kf(t, [[STATS, 0], [STATS + 0.3, 1], [39.6, 1], [39.9, 0]]) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 66, color: "#fff", opacity: kf(t, [[34.8, 0], [35.0, 1], [37.4, 1], [37.55, 0]]) }}>PLANES <span style={{ color: C.cyan }}>PROFESIONALES</span></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 70, color: "#fff", opacity: kf(t, [[37.55, 0], [37.75, 1]]) }}>CONTROLA <span style={{ color: C.cyan }}>TUS QR</span></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 285, textAlign: "center", fontFamily: "Poppins", fontWeight: 700, fontSize: 38, color: C.yellow, opacity: kf(t, [[STATS, 0], [STATS + 0.2, 1]]) }}>Consulta tus estadísticas</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 350, display: "flex", justifyContent: "center", opacity: kf(t, [[35.5, 0], [35.8, 1], [STATS, 1], [STATS + 0.2, 0], [39.7, 0], [39.9, 1]]) }}>
        <div style={{ padding: "6px 18px", borderRadius: 999, background: "rgba(255,255,255,.14)", border: "2px solid rgba(255,255,255,.35)", color: "#fff", fontFamily: F, fontWeight: 700, fontSize: 22 }}>Panel y estadísticas: en los planes que los incluyen</div>
      </div>
    </AbsoluteFill>
  );
};
