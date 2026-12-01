import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { kf, step } from "../components/kf";
import { Phone } from "../components/Phone";
import { TapDot, WebDemo, THEMES } from "../ui/WebDemo";
import { FeaturePill } from "../components/Pill";
import { Dish } from "../ui/Dish";
import { FPS } from "../timing";

/** Fondo cálido desenfocado (luces del restaurante). */
export const Bokeh: React.FC<{ t: number; seed: string; warm?: boolean }> = ({ t, seed, warm = true }) => (
  <AbsoluteFill style={{ background: warm ? "linear-gradient(180deg,#1a1430,#2b1d3d 50%,#120d22)" : "linear-gradient(180deg,#06122e,#0f2556 55%,#06122e)" }}>
    {[...Array(16)].map((_, i) => {
      const s = 80 + random(`${seed}s${i}`) * 220;
      return (
        <div key={i} style={{ position: "absolute", left: random(`${seed}x${i}`) * 1180 - 100 + Math.sin(t * 0.4 + i) * 20, top: random(`${seed}y${i}`) * 1900 - 50, width: s, height: s, borderRadius: "50%", background: warm ? (i % 3 ? "rgba(255,190,110,.16)" : "rgba(34,195,255,.14)") : "rgba(34,195,255,.12)", filter: "blur(2px)" }} />
      );
    })}
  </AbsoluteFill>
);

const SCALE = 446 / 484; // la web se diseña a 484 px y se ajusta a la pantalla

/** Escena 2 — la página web del restaurante en el celular, con interacciones reales. */
export const S2Web: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const scroll = kf(t, [[10.95, 0], [11.55, 400], [16.6, 400], [17.0, 1010], [18.45, 1010], [18.85, 1180]]);
  const s = {
    scroll,
    cat: step(t, [[0, 0], [12.71, 1]]),
    cart: t >= 15.47 ? 1 : 0,
    pricePulse: kf(t, [[14.2, 0], [14.4, 1], [14.7, 0], [14.9, 1], [15.2, 0]]),
    added: t >= 15.47 ? 1 : -1,
    socialPulse: t > 16.9 && t < 18.4 ? 1 : 0,
    promoPulse: kf(t, [[18.9, 0], [19.1, 1], [19.35, 0], [19.6, 1], [19.8, 0]]),
    sheet: kf(t, [[15.9, 0], [16.15, 1], [16.45, 1], [16.65, 0]]),
  };
  const loading = t < 6.95;
  // el celular entra en primer plano con un leve balanceo
  const tilt = Math.sin(t * 0.9) * 1.2;
  const taps = [
    { at: 10.95, x: 110, y: 268 },
    { at: 12.66, x: 212, y: 74 },
    { at: 15.42, x: 437, y: 336 },
    { at: 15.95, x: 240, y: 948 },
    { at: 18.95, x: 240, y: 330 },
  ];
  return (
    <AbsoluteFill>
      <Bokeh t={t} seed="s2" />
      {/* platos flotando a los costados (parallax) */}
      {([["ceviche", 70, 520, 0], ["chicha", 900, 760, 1], ["lomo", 60, 1030, 2], ["arroz", 905, 330, 3]] as const).map(([k, x, y, i]) => (
        <div key={k} style={{ position: "absolute", left: x - 70, top: y + Math.sin(t * 1.2 + i) * 16, transform: `rotate(${Math.sin(t * 0.8 + i) * 6}deg)`, opacity: 0.9 }}>
          <Dish kind={k} size={140} bg="rgba(255,255,255,.92)" />
        </div>
      ))}
      <Phone width={480} glow={0.5} style={{ left: 300, top: 240, transform: `rotate(${tilt}deg)` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 484, height: 1040, transform: `scale(${SCALE})`, transformOrigin: "0 0" }}>
          {loading ? (
            <div style={{ position: "absolute", inset: 0, background: THEMES.norteno.bg, display: "grid", placeItems: "center" }}>
              <div style={{ textAlign: "center", fontFamily: "Poppins", color: THEMES.norteno.ink }}>
                <div style={{ transform: `scale(${1 + Math.sin(t * 10) * 0.08})` }}>{THEMES.norteno.logo}</div>
                <div style={{ fontWeight: 800, fontSize: 34, marginTop: 10 }}>Sabor Norteño</div>
                <div style={{ width: 200, height: 8, borderRadius: 4, background: "#f1e2d3", margin: "18px auto 0", overflow: "hidden" }}>
                  <div style={{ width: `${Math.min(100, (t - 6.3) / 0.6 * 100)}%`, height: "100%", background: THEMES.norteno.primary }} />
                </div>
              </div>
            </div>
          ) : (
            <WebDemo theme="norteno" s={s} t={t} />
          )}
          {taps.map((p) => (
            <TapDot key={p.at} x={p.x} y={p.y} t={t} at={p.at} />
          ))}
        </div>
      </Phone>
      <FeaturePill
        items={[
          { at: 6.95, text: "TU WEB, AL INSTANTE" },
          { at: 10.95, text: "CARTA DIGITAL" },
          { at: 12.71, text: "PRODUCTOS" },
          { at: 14.24, text: "PRECIOS (DEMO)" },
          { at: 15.47, text: "PEDIDOS" },
          { at: 16.92, text: "REDES SOCIALES" },
          { at: 18.9, text: "PROMOCIONES" },
        ]}
      />
    </AbsoluteFill>
  );
};
