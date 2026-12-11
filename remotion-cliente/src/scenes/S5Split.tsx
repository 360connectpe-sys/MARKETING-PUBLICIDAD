import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { BurgerBack } from "../ui/Burger";
import { CAST, Toon } from "../characters/Toon";
import { Plate } from "../components/Plate";
import { NfcWaves, NfcGlyph } from "../components/NfcWaves";
import { BigPhone } from "../ui/Apps";
import { BurgerProfile, QrCamera } from "../ui/Social";
import { Glyph } from "../components/BrandIcon";
import { pop } from "../components/anim";
import { blinkAt } from "../components/talk";
import { C } from "../theme";
import { FPS } from "../timing";

const TAP = 23.45; // el celular toca la placa (lado NFC)
const SCAN = 24.95; // la cámara apunta al QR (lado QR)

const Banner: React.FC<{ k: number; icon: React.ReactNode; title: string; sub: string }> = ({ k, icon, title, sub }) => (
  <div style={{ position: "absolute", left: 24, right: 24, top: 500, padding: "14px 16px", borderRadius: 22, background: "rgba(255,255,255,.97)", border: "4px solid #1b1b2f", display: "flex", gap: 12, alignItems: "center", transform: `translateY(${(1 - k) * -120}px)`, opacity: Math.min(1, k * 2), boxShadow: "0 16px 40px rgba(0,0,0,.35)" }}>
    <div style={{ width: 54, height: 54, borderRadius: 14, background: "#eef3fb", display: "grid", placeItems: "center", flex: "none" }}>{icon}</div>
    <div style={{ fontFamily: "Inter", lineHeight: 1.15 }}>
      <div style={{ fontWeight: 800, fontSize: 24, color: "#111" }}>{title}</div>
      <div style={{ fontSize: 19, color: "#555" }}>{sub}</div>
    </div>
  </div>
);

/** Escena 5 — pantalla dividida: NFC a la izquierda, QR a la derecha → mismo destino. */
export const S5Split: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const open = kf(t, [[22.1, 0], [22.45, 1]]);
  // lado NFC: el celular se acerca, toca y se retira mostrando la app
  const lx = kf(t, [[22.6, 470], [TAP, 250], [TAP + 0.5, 250], [TAP + 0.9, 140]]);
  const ly = kf(t, [[22.6, 1200], [TAP, 760], [TAP + 0.5, 760], [TAP + 0.9, 820]]);
  const lr = kf(t, [[TAP, -18], [TAP + 0.9, 0]]);
  // lado QR: el celular se coloca frente a la placa a cierta distancia
  const rx = kf(t, [[24.1, 1100], [24.7, 640]]);
  const same = pop(frame, 26.35, { damping: 12 });
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      {/* mitad izquierda: NFC (tono cálido) */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, overflow: "hidden", transform: `translateX(${(1 - open) * -540}px)` }}>
        <div style={{ position: "absolute", left: -270, top: 0, width: 1080, height: 1920, filter: "blur(6px)" }}><BurgerBack /></div>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(13,140,255,.55), rgba(11,31,59,.85))" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 210, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 52, lineHeight: 1.05, color: "#fff", opacity: kf(t, [[22.94, 0], [23.1, 1]]), transform: `scale(${kf(t, [[22.94, 1.3], [23.15, 1]])})` }}>ACERCA TU<br /><span style={{ color: C.cyan }}>CELULAR</span></div>
        <Plate name="instagram-b" width={420} x={270} y={420} float={2} />
        <NfcWaves x={150} y={600} at={TAP} until={TAP + 0.9} size={260} />
        <Toon look={CAST.cliente1} id="s5-l" p={{ x: 150, y: 1330, scale: 0.62, armR: [kf(t, [[22.6, 20], [TAP, 120], [TAP + 0.9, 70]]), -40], handR: "ball", face: t > TAP + 0.4 ? "happy" : "smile", lookX: 0.6, lookY: -0.5, blink: blinkAt(t, 8) }} />
        {t > 22.55 && (
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${lx - 250}px, ${ly - 760}px) rotate(${lr}deg)`, transformOrigin: "250px 760px" }}>
            <BigPhone x={170} y={640} w={250} glow={t > TAP ? 0.9 : 0.3}>
              {t < TAP + 0.35 ? (
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(160deg, ${C.blue}, ${C.navy})`, display: "grid", placeItems: "center" }}><NfcGlyph size={170} color="#fff" progress={((t * 1.4) % 1) + 0.01} /></div>
              ) : (
                <>
                  <BurgerProfile t={t - TAP - 0.35} follow={1.1} />
                  {t < TAP + 1.6 && <Banner k={pop(frame, TAP + 0.1, { damping: 13 })} icon={<NfcGlyph size={40} color={C.blue} />} title="Etiqueta NFC detectada" sub="Abriendo Instagram" />}
                </>
              )}
            </BigPhone>
          </div>
        )}
      </div>
      {/* mitad derecha: QR (tono frío) */}
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, overflow: "hidden", transform: `translateX(${(1 - open) * 540}px)` }}>
        <div style={{ position: "absolute", left: -500, top: 0, width: 1080, height: 1920, filter: "blur(6px)" }}><BurgerBack /></div>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(124,58,237,.55), rgba(11,31,59,.85))" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 210, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 52, lineHeight: 1.05, color: "#fff", opacity: kf(t, [[24.82, 0], [25.0, 1]]), transform: `scale(${kf(t, [[24.82, 1.3], [25.05, 1]])})` }}>ESCANEA<br /><span style={{ color: C.yellow }}>EL QR</span></div>
        <Plate name="instagram-b" width={420} x={270} y={420} float={2} phase={1.5} />
        <Toon look={CAST.cliente2} id="s5-r" p={{ x: 420, y: 1330, scale: 0.62, flip: true, armR: [kf(t, [[24.1, 20], [24.6, 100]]), -60], handR: "ball", face: t > SCAN + 1.1 ? "happy" : "smile", lookX: 0.5, lookY: -0.4, blink: blinkAt(t, 9) }} />
        {t > 24.05 && (
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${rx - 640}px)` }}>
            <BigPhone x={140} y={700} w={250} glow={0.6}>
              {t < SCAN + 1.6 ? <QrCamera t={t - SCAN} /> : <BurgerProfile t={t - SCAN - 1.6} follow={0.4} />}
            </BigPhone>
          </div>
        )}
      </div>
      {/* divisor */}
      <div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1920 * open, background: "linear-gradient(180deg,#00D4FF,#fff,#00D4FF)", boxShadow: "0 0 30px #00D4FF" }} />
      {/* mismo destino */}
      {t > 26.3 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1110, display: "flex", justifyContent: "center", transform: `scale(${same})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 30px", borderRadius: 999, background: "#fff", border: "5px solid #1b1b2f", fontFamily: "Poppins", fontWeight: 900, fontSize: 38, color: C.navy, boxShadow: "0 0 40px rgba(0,212,255,.7)" }}>
            <Glyph brand="instagram" size={46} /> ¡EL MISMO DESTINO!
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
