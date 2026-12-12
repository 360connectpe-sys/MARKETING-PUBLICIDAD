import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { TechBg, Pedestal } from "../ui/Bg";
import { Qr } from "../ui/Qr";
import { Connecti } from "../characters/Connecti";
import { cPose, gait, idle } from "../components/Extras";
import { BigPhone } from "../ui/Apps";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { C } from "../theme";
import { FPS } from "../timing";

const SCAN = 10.5;
const READ = 11.3;

/** Escena 3 — el QR dinámico: aparece, se escanea y se conecta con el celular. */
export const S3Dynamic: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const walking = t < 9.15;
  const cx = kf(t, [[8.19, -120], [9.15, 190]]);
  const qrIn = pop(frame, 9.3, { damping: 15 });
  const reveal = kf(t, [[9.3, 0], [9.85, 1]]);
  const phone = pop(frame, 10.05, { damping: 15 });
  const flash = kf(t, [[READ, 0], [READ + 0.08, 1], [READ + 0.45, 0]]);
  const beam = kf(t, [[READ + 0.05, 0], [READ + 0.6, 1]]);
  const through = kf(t, [[13.25, 0], [13.74, 1]]); // zoom a través del QR hacia la siguiente escena
  const camS = kf(t, [[8.19, 1.0], [9.6, 1.06]]) * (1 + through * through * 7);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      <AbsoluteFill style={{ transform: `scale(${camS})`, transformOrigin: "460px 660px" }}>
        <TechBg cam={(t - 8.19) * 40} floor={1180} />
        <Pedestal x={460} y={930} w={520} glow={0.6 + 0.4 * qrIn} />
        {/* el QR comercial, independiente del personaje */}
        <div style={{ position: "absolute", left: 460 - 230, top: 430 + (1 - qrIn) * 120 + Math.sin(t * 1.6) * 6, opacity: Math.min(1, qrIn * 1.5), transform: `scale(${0.85 + 0.15 * qrIn})` }}>
          <Qr size={460} reveal={reveal} scan={t > SCAN && t < READ ? (t - SCAN) / (READ - SCAN) : undefined} glow={0.4 + flash} />
        </div>
        {/* conexión QR → celular */}
        {beam > 0 && (
          <svg style={{ position: "absolute", inset: 0 }} width={1080} height={1920}>
            <path d="M 690 640 C 760 600, 780 700, 830 720" stroke="#00D4FF" strokeWidth={8} fill="none" strokeDasharray="18 14" strokeDashoffset={-t * 120} opacity={beam} />
            {[0, 1, 2].map((i) => { const u = ((t * 1.4 + i / 3) % 1); return <circle key={i} cx={690 + 140 * u} cy={640 + 80 * u} r={9} fill="#fff" opacity={beam} />; })}
          </svg>
        )}
        <Connecti idPrefix="s3c" pose={cPose(t, {
          x: cx, y: 1184, scale: 0.6,
          ...(walking ? gait(t, 1.9) : idle(t)),
          eyes: t > READ ? "happy" : "normal", smile: 1, browL: 0.5, browR: 0.5,
          lookX: t > 10.1 ? 0.8 : 0.4, lookY: -0.3,
          armR: walking ? gait(t, 1.9).armR : [kf(t, [[9.2, 30], [9.55, 125]]), -10], handR: walking ? "mitten" : "point",
          armL: walking ? gait(t, 1.9).armL : t > READ ? [150, -30 + Math.sin(t * 10) * 15] : [25, 15], handL: t > READ ? "open" : "mitten",
          waves: t > READ ? 1 : 0.4, glow: 0.3,
        })} />
      </AbsoluteFill>
      {/* celular que escanea */}
      {t > 10.0 && (
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${(1 - phone) * 500}px) rotate(${(1 - phone) * 12}deg) scale(${1 + through * through * 6})`, transformOrigin: "460px 660px", opacity: 1 - through }}>
          <BigPhone x={790} y={520} w={240} rot={-6} glow={0.5 + flash}>
            <div style={{ position: "absolute", inset: 0, background: t < READ ? "#1d1f24" : "#fff", fontFamily: "Inter" }}>
              {t < READ ? (
                <div style={{ position: "absolute", left: 60, top: 300, width: 360, height: 360, border: "8px solid #00D4FF", borderRadius: 24 }}>
                  <div style={{ position: "absolute", left: 0, right: 0, top: ((t * 1.8) % 1) * 340, height: 6, background: "#00D4FF", boxShadow: "0 0 20px #00D4FF" }} />
                </div>
              ) : (
                <div style={{ padding: "160px 30px 0", textAlign: "center" }}>
                  <div style={{ width: 150, height: 150, margin: "0 auto", borderRadius: "50%", background: "#22c55e", display: "grid", placeItems: "center", transform: `scale(${pop(frame, READ, { damping: 10 })})` }}>
                    <svg width={90} height={90} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                  <div style={{ marginTop: 30, fontWeight: 800, fontSize: 40, color: "#111" }}>Enlace abierto</div>
                  <div style={{ marginTop: 12, fontSize: 28, color: "#555" }}>Destino actualizado al instante</div>
                </div>
              )}
            </div>
          </BigPhone>
        </div>
      )}
      {/* sin volver a imprimir */}
      {t > 12.0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1035, display: "flex", justifyContent: "center", opacity: 1 - through, transform: `scale(${pop(frame, 12.02, { damping: 11 })})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 30px", borderRadius: 999, background: "#16a34a", border: "5px solid #fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 40, color: "#fff", boxShadow: "0 0 40px rgba(34,197,94,.6)" }}>
            <svg width={50} height={50} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><rect x={6} y={3} width={12} height={6} /><rect x={3} y={9} width={18} height={8} rx={2} /><rect x={7} y={14} width={10} height={7} /><path d="M3 3 L21 21" strokeWidth={2.6} /></svg>
            SIN VOLVER A IMPRIMIR
          </div>
        </div>
      )}
      <AbsoluteFill style={{ background: "#fff", opacity: kf(t, [[13.45, 0], [13.74, 1]]) }} />
      <div style={{ opacity: 1 - through }}>
        <Kinetic top={190} size={92} words={[{ text: "QR", at: 9.34 }, { text: "DINÁMICO", at: 9.45, color: C.cyan }]} />
        {t > 10.2 && <div style={{ position: "absolute", left: 60, right: 60, top: 315, textAlign: "center", fontFamily: "Poppins", fontWeight: 700, fontSize: 38, color: "#fff", opacity: kf(t, [[10.27, 0], [10.5, 1]]), transform: `translateY(${kf(t, [[10.27, 20], [10.55, 0]])}px)` }}>Actualiza el enlace <span style={{ color: C.yellow }}>sin cambiar tu código</span>.</div>}
      </div>
    </AbsoluteFill>
  );
};
