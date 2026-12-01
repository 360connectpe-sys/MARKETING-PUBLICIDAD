import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Phone } from "../components/Phone";
import { WebDemo, ThemeName, THEMES, WebState } from "../ui/WebDemo";
import { Kinetic } from "../components/Kinetic";
import { Background } from "../components/Background";
import { pop } from "../components/anim";
import { C, FONT } from "../theme";
import { FPS } from "../timing";

const STILL: WebState = { scroll: 0, cat: 0, cart: 0, pricePulse: 0, added: -1, socialPulse: 0, promoPulse: 0, sheet: 0 };

/** Celular con la web en un tema; `next` aparece con un barrido circular desde el centro. */
const ThemedPhone: React.FC<{ w: number; x: number; y: number; rot: number; theme: ThemeName; next?: ThemeName; wipe?: number; t: number; scroll?: number }> = ({ w, x, y, rot, theme, next, wipe = 0, t, scroll = 0 }) => {
  const inner = w * 0.93;
  const sc = inner / 484;
  return (
    <Phone width={w} glow={0.35} style={{ left: x - w / 2, top: y, transform: `rotate(${rot}deg)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 484, height: 1040, transform: `scale(${sc})`, transformOrigin: "0 0" }}>
        <WebDemo theme={theme} s={{ ...STILL, scroll }} t={t} />
        {next && wipe > 0 && (
          <div style={{ position: "absolute", inset: 0, clipPath: `circle(${wipe * 140}% at 50% 22%)` }}>
            <WebDemo theme={next} s={{ ...STILL, scroll }} t={t} />
          </div>
        )}
      </div>
    </Phone>
  );
};

/** Escena 3 — la misma solución adaptada a tres negocios distintos. */
export const S3Brands: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  // fichas de diseño que "construyen" la web (20,7–23,4 s)
  const tokens = [
    { at: 21.4, label: "Logo", node: THEMES.norteno.logo, x: 150, y: 560 },
    { at: 22.0, label: "Colores", node: <div style={{ display: "flex", gap: 6 }}>{["#d9480f", "#2d1608", "#ffe8d2"].map((c) => <div key={c} style={{ width: 30, height: 30, borderRadius: 8, background: c }} />)}</div>, x: 930, y: 640 },
    { at: 22.6, label: "Tipografía", node: <div style={{ fontWeight: 800, fontSize: 40 }}>Aa</div>, x: 160, y: 900 },
  ];
  const spread = kf(t, [[23.6, 0], [24.4, 1]]);
  // el celular central cambia de identidad: restaurante → cafetería → hamburguesería
  const w1 = kf(t, [[24.69, 0], [25.2, 1]]);
  const w2 = kf(t, [[25.49, 0], [26.0, 1]]);
  const w3 = kf(t, [[26.91, 0], [27.4, 1]]);
  let theme: ThemeName = "norteno";
  let next: ThemeName | undefined = "cafe";
  let wipe = w1;
  if (t >= 25.2) { theme = "cafe"; next = "burger"; wipe = w2; }
  if (t >= 26.0) { theme = "burger"; next = "norteno"; wipe = w3; }
  if (t >= 27.4) { theme = "norteno"; next = undefined; wipe = 0; }
  const cw = 420 - spread * 70;
  return (
    <AbsoluteFill>
      <Background seed="s3" hue="blue" drift={t * 12} />
      {/* celulares laterales con otras identidades */}
      {spread > 0 && (
        <>
          <ThemedPhone w={300} x={540 - spread * 330} y={560 + (1 - spread) * 60} rot={-9 * spread} theme="cafe" t={t} />
          <ThemedPhone w={300} x={540 + spread * 330} y={560 + (1 - spread) * 60} rot={9 * spread} theme="burger" t={t} />
        </>
      )}
      <ThemedPhone w={cw} x={540} y={kf(t, [[19.8, 330], [23.6, 330], [24.4, 470]])} rot={0} theme={theme} next={next} wipe={wipe} t={t} scroll={kf(t, [[19.8, 0], [21.0, 0], [22.5, 380], [23.4, 0]])} />
      {/* fichas de diseño */}
      {tokens.map((k) => {
        const p = pop(frame, k.at, { damping: 12 });
        const fly = interpolate(t, [k.at + 0.55, k.at + 0.85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const x = k.x + (540 - k.x) * fly;
        const y = k.y + (700 - k.y) * fly;
        return (
          <div key={k.label} style={{ position: "absolute", left: x - 90, top: y - 55, width: 180, padding: "14px 0", borderRadius: 20, background: "#fff", color: "#2d1608", fontFamily: FONT, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, boxShadow: "0 16px 40px rgba(0,0,0,.35)", transform: `scale(${p * (1 - fly * 0.7)})`, opacity: 1 - fly }}>
            {k.node}
            <div style={{ fontWeight: 700, fontSize: 22 }}>{k.label}</div>
          </div>
        );
      })}
      <Kinetic top={185} size={64} words={[{ text: "DISEÑADA PARA", at: 21.4 }, { text: "", at: 0, br: true }, { text: "TU NEGOCIO", at: 23.36, color: C.cyan }]} exitAt={24.5} />
      <Kinetic
        top={190}
        size={70}
        words={[
          { text: "TU NEGOCIO.", at: 24.55 },
          { text: "", at: 0, br: true },
          { text: "TU MARCA.", at: 24.69, color: C.sky },
          { text: "", at: 0, br: true },
          { text: "TU PROPIA WEB.", at: 26.38, color: C.cyan },
        ]}
      />
    </AbsoluteFill>
  );
};
