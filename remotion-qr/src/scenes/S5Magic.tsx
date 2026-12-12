import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf, step } from "../components/kf";
import { Qr } from "../ui/Qr";
import { Cup, CatalogScreen } from "../ui/Screens";
import { Monitor, QrEditCard, Cursor } from "../ui/Panel";
import { CAST, Face, Toon } from "../characters/Toon";
import { Connecti } from "../characters/Connecti";
import { cPose, gait, idle, Stamp } from "../components/Extras";
import { Coin } from "../ui/Office";
import { BigPhone } from "../ui/Apps";
import { pop } from "../components/anim";
import { blinkAt } from "../components/talk";
import { C } from "../theme";
import { FPS } from "../timing";

const INK = "#1b1b2f";
const FLOOR = 1184;
const DESK = 1020;
const EDIT = 25.9, PICK = 26.35, SAVE = 26.95, SCAN = 28.0;

const Question: React.FC<{ at: number; until: number; text: string; color: string }> = ({ at, until, text, color }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  if (t < at - 0.05 || t > until + 0.25) return null;
  const k = pop(frame, at, { damping: 12 });
  const out = kf(t, [[until, 0], [until + 0.25, 1]]);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 200, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 64, lineHeight: 1.05, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.45)", opacity: k * (1 - out), transform: `translateY(${(1 - k) * 40 - out * 30}px)` }}>
      {text.split("|").map((l, i) => <div key={i} style={{ color: i ? color : "#fff" }}>{l}</div>)}
    </div>
  );
};

/** Escena 5 — mismo QR impreso, nuevo destino: se edita en el panel y el código sigue igual. */
export const S5Magic: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const camX = kf(t, [[21.55, 0], [25.2, 0], [25.65, -1080], [27.3, -1080], [27.85, 0]]);
  const zoom = kf(t, [[25.65, 1], [25.95, 1.28], [27.1, 1.28], [27.35, 1]]);
  const stepN = t < EDIT ? 0 : t < PICK ? 1 : t < SAVE ? 2 : 3;
  // cursor dentro del monitor (coordenadas de pantalla con la cámara en el panel)
  const curX = kf(t, [[25.6, 600], [EDIT - 0.05, 372], [PICK - 0.12, 560], [PICK + 0.1, 560], [SAVE - 0.05, 372]]);
  const curY = kf(t, [[25.6, 950], [EDIT - 0.05, 800], [PICK - 0.12, 718], [PICK + 0.1, 718], [SAVE - 0.05, 800]]);
  // Connecty: en el escritorio junto al monitor; luego corre de vuelta a la tarjeta
  const run = t > 27.3 && t < 27.95;
  const cxW = kf(t, [[27.3, 2010], [27.95, 925]]);
  const cyW = kf(t, [[27.3, DESK], [27.5, DESK - 60], [27.75, FLOOR]]);
  const celebrate = t > 28.5;
  const toast = pop(frame, SAVE + 0.08, { damping: 12 }) * kf(t, [[27.25, 1], [27.4, 0]]);
  const face = step<Face>(t, [[21.55, "o"], [22.63, "flat"], [24.07, "sad"], [27.8, "o"], [28.4, "joy"]]);
  const scanK = kf(t, [[SCAN, 0], [SCAN + 0.35, 1]]);
  const phoneIn = pop(frame, 28.3, { damping: 14 });
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "470px 680px" }}>
        <div style={{ position: "absolute", left: camX, top: 0, width: 2160, height: 1920 }}>
          {/* ÁREA 1: el local con la tarjeta impresa */}
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, background: "linear-gradient(180deg,#123a74 0%,#1d5fc4 45%,#2f7ae0 70%)" }}>
            <div style={{ position: "absolute", left: -camX * 0.2 + 60, top: 430, width: 230, height: 300, borderRadius: 16, background: "#2b1d16", border: "8px solid #8d6e63", outline: `4px solid ${INK}`, textAlign: "center", fontFamily: "Poppins", color: "#ffe0b2" }}>
              <div style={{ marginTop: 18, fontWeight: 900, fontSize: 34 }}>CAFÉ</div>
              <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}><Cup s={110} /></div>
              <div style={{ fontWeight: 700, fontSize: 22, marginTop: 6 }}>recién hecho</div>
            </div>
            <div style={{ position: "absolute", left: -camX * 0.2 + 780, top: 380, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,212,255,.35),transparent 70%)" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: DESK, height: 40, background: "linear-gradient(180deg,#e8eef8,#b9c7dd)", borderTop: `5px solid ${INK}`, borderBottom: `5px solid ${INK}` }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: DESK + 40, bottom: 0, background: "linear-gradient(180deg,#0e3a7a,#071a3a)" }} />
          </div>
          {/* tarjeta publicitaria impresa: el QR NO cambia */}
          <div style={{ position: "absolute", left: 330, top: 380, width: 420, height: 600, borderRadius: 28, background: "#fff", border: `6px solid ${INK}`, boxShadow: "0 30px 60px rgba(0,0,0,.4)", overflow: "hidden", textAlign: "center", fontFamily: "Poppins" }}>
            <div style={{ height: 120, background: "#5d4037", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontWeight: 900, fontSize: 40 }}><div style={{ width: 70, height: 70, borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center" }}><Cup s={52} /></div>Café Aroma</div>
            <div style={{ marginTop: 18, fontWeight: 900, fontSize: 34, color: "#5d4037" }}>¡Escanéanos!</div>
            <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}><Qr size={300} glow={t > SCAN ? scanK * (1 - scanK) * 2 : 0} scan={t > SCAN && t < SCAN + 0.35 ? scanK : undefined} /></div>
          </div>
          <div style={{ position: "absolute", left: 480, top: 975, width: 120, height: 50, background: "#9aa5b8", border: `5px solid ${INK}`, borderRadius: "8px 8px 0 0" }} />
          {/* comerciante: las preguntas de siempre */}
          <Toon look={CAST.comerciante} id="s5-com" p={{ x: 900, y: FLOOR, scale: 0.78, armL: t < 25.2 ? [150, -150 + Math.sin(t * 5) * 10] : t > 28.4 ? [150, -20] : [20, 10], handL: t > 28.4 ? "thumb" : "open", armR: [20, 10], face, worry: t < 25.3 ? kf(t, [[21.55, 0.3], [24.5, 1]]) : 0, lookX: -0.6, lookY: -0.2, headTilt: t < 25.3 ? 7 : 0, blink: blinkAt(t, 5) }} />
          {/* íconos de cada pregunta sobre la cabeza del comerciante */}
          {[[21.54, 22.55, "num"], [22.63, 23.98, "promo"], [24.07, 25.3, "cat"]].map(([a, b, k]) => {
            const kk = pop(frame, a as number, { damping: 11 }) * kf(t, [[b as number, 1], [(b as number) + 0.2, 0]]);
            if (kk < 0.01) return null;
            return (
              <div key={k as string} style={{ position: "absolute", left: 790, top: 520, width: 220, height: 150, borderRadius: 30, background: "#fff", border: `5px solid ${INK}`, display: "grid", placeItems: "center", transform: `scale(${kk})`, transformOrigin: "60% 100%", fontFamily: "Poppins", fontWeight: 900, color: C.navy }}>
                {k === "num" && <div style={{ fontSize: 28, lineHeight: 1.2, textAlign: "center" }}><span style={{ textDecoration: "line-through", color: "#e11d48" }}>Nº antiguo</span><br />→ Nº nuevo</div>}
                {k === "promo" && <div style={{ fontSize: 40, color: "#e65100" }}>¡PROMO!</div>}
                {k === "cat" && <div style={{ fontSize: 30, textAlign: "center", lineHeight: 1.1 }}>Catálogo<br />nuevo</div>}
              </div>
            );
          })}
          {/* cliente que escanea al final */}
          {t > 27.5 && <Toon look={CAST.cliente1} id="s5-cli" p={{ x: kf(t, [[27.5, -80], [27.95, 170]]), y: FLOOR, scale: 0.78, walk: t < 27.95 ? t * 8 : 0, walkAmt: t < 27.95 ? 1 : 0, armR: [kf(t, [[27.9, 20], [28.0, 110]]), -40], handR: "phone", phoneScreen: "#ffffff", face: t > 28.4 ? "happy" : "smile", lookX: 0.6, lookY: -0.4, blink: blinkAt(t, 9) }} />}
          {/* ÁREA 2: escritorio con el panel */}
          <div style={{ position: "absolute", left: 1080, top: 0, width: 1080, height: 1920, background: "linear-gradient(180deg,#0B1F3B,#123a74 60%)" }}>
            {[...Array(10)].map((_, i) => <div key={i} style={{ position: "absolute", left: (i * 117) % 1080, top: 300 + (i * 97) % 600, width: 6, height: 6, borderRadius: "50%", background: "#00D4FF", opacity: 0.4 }} />)}
            <div style={{ position: "absolute", left: 0, right: 0, top: DESK, height: 36, background: "linear-gradient(180deg,#a8683d,#7a4524)", borderTop: `5px solid ${INK}`, borderBottom: `5px solid ${INK}` }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: DESK + 36, bottom: 0, background: "linear-gradient(180deg,#3d2a1d,#1b120c)" }} />
            <div style={{ position: "absolute", left: 120, top: 430 }}>
              <Monitor w={700} h={470}>
                <QrEditCard step={stepN} pressEdit={t > EDIT - 0.08 && t < EDIT + 0.05} pressSave={t > SAVE - 0.08 && t < SAVE + 0.05} />
              </Monitor>
            </div>
          </div>
          {/* Connecty */}
          <Connecti idPrefix="s5c" pose={cPose(t, {
            x: t < 27.3 ? 2010 : cxW, y: t < 27.3 ? DESK + 4 : cyW + 4, scale: 0.45,
            ...(run ? gait(t, 3.2, true) : idle(t)),
            flip: t < 27.3 || run,
            eyes: t > SAVE ? "happy" : t > 25.6 ? "normal" : "normal", smile: 1, browL: 0.5, browR: 0.5, lookX: t < 27.3 ? -0.8 : 0,
            armR: run ? gait(t, 3.2, true).armR : celebrate ? [165, -20 + Math.sin(t * 14) * 20] : t > 25.6 && t < 27.3 ? [kf(t, [[25.6, 20], [25.85, 100]]), -10] : [25, 15],
            handR: t > 25.6 && t < 27.3 ? "point" : celebrate ? "open" : "mitten",
            armL: run ? gait(t, 3.2, true).armL : celebrate ? [165, 20 - Math.sin(t * 14) * 20] : [25, 15], handL: celebrate ? "open" : "mitten",
            hop: run ? gait(t, 3.2, true).hop : celebrate ? Math.max(0, Math.sin((t - 28.5) * 9)) * 40 : 0,
            waves: t > SAVE ? 1 : 0.4, glow: t > SAVE ? 0.5 : 0.2,
          })} />
        </div>
      </AbsoluteFill>
      {/* cursor y confirmación (solo mientras se ve el panel) */}
      {t > 25.6 && t < 27.3 && <Cursor x={curX} y={curY} press={(t > EDIT - 0.08 && t < EDIT + 0.05) || (t > PICK - 0.08 && t < PICK + 0.05) || (t > SAVE - 0.08 && t < SAVE + 0.05)} />}
      {toast > 0.01 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1060, display: "flex", justifyContent: "center", transform: `scale(${toast})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 28px", borderRadius: 999, background: "#16a34a", color: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 36, border: "5px solid #fff", boxShadow: "0 0 40px rgba(34,197,94,.7)" }}>✓ DESTINO ACTUALIZADO</div>
        </div>
      )}
      {/* el cliente escanea el MISMO QR y ve el catálogo */}
      {t > 28.25 && (
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${(1 - phoneIn) * 900}px)` }}>
          <BigPhone x={40} y={470} w={270} rot={-4} glow={0.8}><CatalogScreen t={t - 28.35} /></BigPhone>
        </div>
      )}
      {/* ahorro */}
      {t > 28.55 && [...Array(6)].map((_, i) => {
        const u = t - 28.55 - i * 0.1;
        if (u < 0) return null;
        return <div key={i} style={{ position: "absolute", left: 360 + i * 70, top: 1000 - u * 260, opacity: Math.max(0, 1 - u / 1.2), width: 44 }}><Coin spin={u * 10} size={44} /></div>;
      })}
      <Question at={21.54} until={22.55} text="¿CAMBIASTE|DE NÚMERO?" color={C.yellow} />
      <Question at={22.63} until={23.98} text="¿NUEVAS|PROMOCIONES?" color={C.yellow} />
      <Question at={24.07} until={25.3} text="¿ACTUALIZASTE|TU CATÁLOGO?" color={C.yellow} />
      <Question at={25.47} until={27.4} text="PIDE EL CAMBIO|DE ENLACE" color={C.cyan} />
      {t > 27.6 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 16, transform: `scale(${pop(frame, 27.7, { damping: 12 })})` }}>
          <div style={{ padding: "12px 26px", borderRadius: 18, background: "#fff", color: C.navy, fontFamily: "Poppins", fontWeight: 900, fontSize: 44, border: `5px solid ${INK}` }}>MISMO QR</div>
          <div style={{ padding: "12px 26px", borderRadius: 18, background: "#0D8CFF", color: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 44, border: "5px solid #fff" }}>NUEVO DESTINO</div>
        </div>
      )}
      <Stamp text="¡SIN VOLVER A IMPRIMIR!" at={28.52} top={1050} size={52} color="#16a34a" rotate={-3} />
    </AbsoluteFill>
  );
};
