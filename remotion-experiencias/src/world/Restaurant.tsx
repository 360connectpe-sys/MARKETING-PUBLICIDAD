import React from "react";
import { AbsoluteFill, random } from "remotion";
import { CAST, Person } from "../characters/Person";
import { Plate } from "../components/Plate";

/** Mundo del restaurante (coordenadas de mundo 1600 × 1920). La escena aplica la cámara. */
export const WORLD_W = 1600;
export const FLOOR_Y = 1150; // base de la pared del fondo

/** Cámara virtual 2D: centra el punto (cx, cy) del mundo y aplica zoom. */
export const Camera: React.FC<{ cx: number; cy: number; zoom: number; children: React.ReactNode }> = ({ cx, cy, zoom, children }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: WORLD_W, height: 1920, transformOrigin: "0 0", transform: `translate(${540 - cx * zoom}px, ${960 - cy * zoom}px) scale(${zoom})` }}>
      {children}
    </div>
  </AbsoluteFill>
);

/** Fondo del local: pared, ventanal, puerta, letrero, cocina y lámparas. */
export const RestaurantBack: React.FC<{ t: number; dusk?: number; doorOpen?: number; chefBusy?: boolean }> = ({ t, dusk = 0, doorOpen = 0, chefBusy = true }) => (
  <>
    {/* techo y pared */}
    <div style={{ position: "absolute", left: -600, top: -900, width: WORLD_W + 1200, height: 900 + FLOOR_Y, background: "linear-gradient(180deg,#14213f 0%,#22355f 45%,#2b4170 100%)" }} />
    {/* listones de madera */}
    <div style={{ position: "absolute", left: -600, top: 760, width: WORLD_W + 1200, height: FLOOR_Y - 760, background: "repeating-linear-gradient(90deg,#8a5a3c 0 46px,#7a4d33 46px 50px)" }} />
    <div style={{ position: "absolute", left: -600, top: 748, width: WORLD_W + 1200, height: 16, background: "#5c3a24" }} />
    {/* ventanal con el exterior */}
    <div style={{ position: "absolute", left: 520, top: 250, width: 420, height: 440, borderRadius: 18, overflow: "hidden", border: "14px solid #1a2442", boxShadow: "inset 0 0 0 4px rgba(255,255,255,.08)" }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${dusk ? "#ff9a6b" : "#8fd3ff"} 0%, ${dusk ? "#ffd29a" : "#d8f1ff"} 100%)` }} />
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", left: i * 90 - 10 + ((t * 4) % 90), bottom: 0, width: 70, height: 140 + ((i * 53) % 120), background: dusk ? "#a65a4a" : "#9fbfdf", opacity: 0.7 }} />
      ))}
      <div style={{ position: "absolute", left: 196, top: 0, bottom: 0, width: 14, background: "#1a2442" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 210, height: 14, background: "#1a2442" }} />
    </div>
    {/* letrero de neón del restaurante (marca ficticia de demostración) */}
    <div style={{ position: "absolute", left: 1010, top: 300, width: 460, textAlign: "center", fontFamily: "Poppins", fontWeight: 800, fontSize: 64, lineHeight: 1, color: "#ffd9a8", textShadow: `0 0 18px rgba(255,170,90,${0.75 + 0.2 * Math.sin(t * 9)}), 0 0 40px rgba(255,120,60,.6)` }}>
      Sabor
      <div style={{ fontSize: 44, letterSpacing: 6, color: "#8fdcff", textShadow: "0 0 16px rgba(34,195,255,.8)" }}>NORTEÑO</div>
    </div>
    {/* puerta */}
    <div style={{ position: "absolute", left: 140, top: 470, width: 300, height: FLOOR_Y - 470, background: "#0e1730", borderRadius: "16px 16px 0 0", border: "12px solid #5c3a24" }}>
      <div style={{ position: "absolute", inset: 10, background: "linear-gradient(160deg,#9fdcff,#4b88c7)", opacity: 0.8, transform: `scaleX(${1 - doorOpen * 0.75})`, transformOrigin: "0 50%" }} />
    </div>
    {/* cocina / pase */}
    <div style={{ position: "absolute", left: 1040, top: 560, width: 520, height: 330, background: "#0b1328", borderRadius: 18, border: "12px solid #5c3a24" }} />
    <ChefInKitchen t={t} busy={chefBusy} />
    <div style={{ position: "absolute", left: 1020, top: 880, width: 560, height: 40, background: "#e9eef7", borderRadius: 10 }} />
    {/* plantas */}
    {[
      [60, 980],
      [1490, 980],
    ].map(([x, y], i) => (
      <div key={i} style={{ position: "absolute", left: x, top: y }}>
        <div style={{ position: "absolute", left: 0, top: 70, width: 110, height: 110, borderRadius: "14px 14px 30px 30px", background: "#e7dccb" }} />
        {[0, 1, 2, 3, 4].map((k) => (
          <div key={k} style={{ position: "absolute", left: 40, top: 70, width: 30, height: 150, borderRadius: "50%", background: k % 2 ? "#2f8f5b" : "#3fae6e", transform: `rotate(${-50 + k * 25 + Math.sin(t * 1.3 + k) * 3}deg)`, transformOrigin: "50% 100%", marginTop: -150 }} />
        ))}
      </div>
    ))}
    {/* lámparas colgantes con su luz */}
    {[330, 800, 1270].map((lx, i) => (
      <div key={i} style={{ position: "absolute", left: lx, top: -300, transform: `rotate(${Math.sin(t * 1.4 + i) * 1.6}deg)`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", left: -2, top: 0, width: 4, height: 470, background: "#0a1226" }} />
        <div style={{ position: "absolute", left: -70, top: 466, width: 140, height: 64, borderRadius: "70px 70px 12px 12px", background: "#d9a441" }} />
        <div style={{ position: "absolute", left: -230, top: 520, width: 460, height: 900, background: "radial-gradient(ellipse at 50% 0%, rgba(255,214,150,.30), transparent 70%)", clipPath: "polygon(36% 0, 64% 0, 100% 100%, 0 100%)" }} />
        <div style={{ position: "absolute", left: -22, top: 520, width: 44, height: 20, borderRadius: 20, background: "#fff1c9", boxShadow: "0 0 50px 22px rgba(255,214,150,.55)" }} />
      </div>
    ))}
    {/* piso de madera en perspectiva */}
    <div style={{ position: "absolute", left: -600, top: FLOOR_Y, width: WORLD_W + 1200, height: 1500, background: "linear-gradient(180deg,#6b4630,#4a2f20)" }} />
    {[...Array(14)].map((_, i) => (
      <div key={i} style={{ position: "absolute", left: -600, top: FLOOR_Y + i * i * 9 + 8, width: WORLD_W + 1200, height: 3, background: "rgba(0,0,0,.18)" }} />
    ))}
  </>
);

/** Chef detrás del pase, con vapor y movimiento de sartén. */
const ChefInKitchen: React.FC<{ t: number; busy: boolean }> = ({ t, busy }) => {
  const toss = busy ? Math.max(0, Math.sin(t * 4)) * 16 : 0;
  return (
    <div style={{ position: "absolute", left: 1040, top: 560, width: 520, height: 330, overflow: "hidden", borderRadius: 10 }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#3b2a1f,#20160f)" }} />
      {[0, 1, 2].map((k) => (
        <div key={k} style={{ position: "absolute", left: 40 + k * 60, top: 20, width: 50, height: 50, borderRadius: "50%", border: "6px solid #9aa4b5", borderTopColor: "transparent" }} />
      ))}
      <Person look={CAST.chef} id="chef" b={{ x: 300, y: 430, scale: 0.55, armL: [60, -60], armR: [70 - toss, -40], smile: 0.6, headTilt: Math.sin(t * 2) * 3 }} />
      {/* sartén */}
      <div style={{ position: "absolute", left: 340, top: 230 - toss, width: 110, height: 24, borderRadius: "0 0 40px 40px", background: "#2b2f3a" }} />
      {/* vapor */}
      {[0, 1, 2, 3].map((k) => {
        const ph = (t * 0.6 + k / 4) % 1;
        return <div key={k} style={{ position: "absolute", left: 370 + Math.sin(t * 2 + k) * 14, top: 200 - ph * 160, width: 40, height: 60, borderRadius: "50%", background: "rgba(255,255,255,.35)", opacity: (1 - ph) * 0.8, filter: "blur(6px)" }} />;
      })}
    </div>
  );
};

/** Mesa redonda con mantel; se dibuja DELANTE de quien está sentado. */
export const Table: React.FC<{ x: number; y: number; w?: number; plate?: boolean; plateGlow?: number; children?: React.ReactNode }> = ({ x, y, w = 540, plate = true, plateGlow = 0, children }) => (
  <>
    {plate && (
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        <div style={{ position: "absolute", left: x - 260, top: y - 200, width: 220, height: 220, borderRadius: "50%", background: `radial-gradient(circle, rgba(34,195,255,${0.6 * plateGlow}), transparent 70%)` }} />
        <Plate name="google-blanca" width={170} x={x - 150} y={y - 168} float={0} shadow={false} />
      </div>
    )}
    {children}
    <div style={{ position: "absolute", left: x - w / 2, top: y - 26, width: w, height: 52, borderRadius: "50%", background: "linear-gradient(180deg,#ffffff,#e3e9f4)", boxShadow: "0 10px 0 #c9d3e6" }} />
    <div style={{ position: "absolute", left: x - w / 2 + 16, top: y + 6, width: w - 32, height: 240, background: "linear-gradient(180deg,#e9eef7,#cfd9ea)", clipPath: "polygon(0 0,100% 0,94% 100%,6% 100%)" }} />
    <div style={{ position: "absolute", left: x - 16, top: y + 240, width: 32, height: 70, background: "#2b2f3a" }} />
    <div style={{ position: "absolute", left: x - 90, top: y + 300, width: 180, height: 22, borderRadius: "50%", background: "#2b2f3a" }} />
  </>
);

/** Respaldo de silla (va DETRÁS de quien se sienta). */
export const ChairBack: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={{ position: "absolute", left: x - 110, top: y, width: 220, height: 260, borderRadius: "30px 30px 10px 10px", background: "linear-gradient(180deg,#c2753f,#8a4f28)", boxShadow: "inset 0 0 0 10px rgba(0,0,0,.12)" }} />
);

/** Partículas cálidas en el aire. */
export const Dust: React.FC<{ t: number; seed: string }> = ({ t, seed }) => (
  <>
    {[...Array(24)].map((_, i) => (
      <div key={i} style={{ position: "absolute", left: random(`${seed}${i}`) * WORLD_W, top: ((random(`${seed}y${i}`) * 1200 + t * (8 + random(`${seed}v${i}`) * 10)) % 1200) + 300, width: 5, height: 5, borderRadius: 3, background: "#ffe6a6", opacity: 0.2 + 0.25 * Math.sin(t * 2 + i) }} />
    ))}
  </>
);
