import React from "react";
import { Qr } from "./Qr";

const INK = "#1b1b2f";
export const FLOOR = 1180;
const UP = 150; // todo el set sube para dejar libre la franja de subtítulos

/** Hoja impresa con un QR. */
export const Sheet: React.FC<{ w?: number }> = ({ w = 110 }) => (
  <div style={{ width: w, height: w * 1.3, background: "#fff", border: `3px solid ${INK}`, borderRadius: 4, display: "grid", placeItems: "center", boxShadow: "0 6px 12px rgba(0,0,0,.25)" }}>
    <Qr size={w * 0.78} />
  </div>
);

/** Moneda que gira (ancho oscilante). */
export const Coin: React.FC<{ spin: number; size?: number }> = ({ spin, size = 40 }) => (
  <div style={{ width: size * Math.max(0.12, Math.abs(Math.cos(spin))), height: size, margin: "0 auto", borderRadius: "50%", background: "radial-gradient(circle at 35% 35%,#fff3b0,#f5b301 60%,#b97f00)", border: `3px solid ${INK}` }} />
);

/** Oficina del comerciante: pared, ventana, estante y escritorio con impresora. */
export const OfficeBack: React.FC<{ t: number; cam: number }> = ({ t, cam }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#2a3346 0%,#3b4660 40%,#4a5672 70%)" }} />
    {/* capa lejana: ventana nocturna y estante */}
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-cam * 0.25}px)` }}>
      <div style={{ position: "absolute", left: 620, top: 270, width: 360, height: 330, background: "linear-gradient(180deg,#0f1a33,#263a66)", border: `10px solid #6b7a99`, outline: `4px solid ${INK}` }}>
        {[...Array(12)].map((_, i) => <div key={i} style={{ position: "absolute", left: 20 + (i % 4) * 85, top: 170 - (i % 3) * 30, width: 60, height: 160, background: "#1a2747", border: `3px solid ${INK}` }} />)}
        {[...Array(10)].map((_, i) => <div key={i} style={{ position: "absolute", left: 30 + (i * 37) % 300, top: 200 + (i * 23) % 100, width: 10, height: 12, background: "#ffd98a", opacity: 0.5 + 0.5 * Math.sin(t * 2 + i) }} />)}
        <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 8, background: "#6b7a99" }} />
      </div>
      <div style={{ position: "absolute", left: 80, top: 370, width: 420, height: 16, background: "#7a5a43", border: `4px solid ${INK}` }}>
        {[...Array(6)].map((_, k) => <div key={k} style={{ position: "absolute", bottom: 16, left: 14 + k * 66, width: 46, height: 90 + (k % 3) * 18, background: ["#c0392b", "#1f4fa8", "#e0b040", "#3f7a5a", "#8e5aa8", "#d35400"][k], border: `3px solid ${INK}` }} />)}
      </div>
      {/* reloj */}
      <div style={{ position: "absolute", left: 300, top: 230, width: 100, height: 100, borderRadius: "50%", background: "#f4f4f4", border: `6px solid ${INK}` }}>
        <div style={{ position: "absolute", left: 47, top: 14, width: 6, height: 38, background: INK, transformOrigin: "3px 36px", transform: `rotate(${t * 40}deg)` }} />
        <div style={{ position: "absolute", left: 47, top: 26, width: 6, height: 26, background: "#c0392b", transformOrigin: "3px 24px", transform: `rotate(${t * 6}deg)` }} />
      </div>
    </div>
    {/* zócalo y piso */}
    <div style={{ position: "absolute", left: 0, right: 0, top: FLOOR - 20, height: 20, background: "#20283a" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: FLOOR, bottom: 0, background: "repeating-linear-gradient(90deg,#5a4a3e 0 140px,#514236 140px 144px)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: FLOOR, bottom: 0, background: "linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.55))" }} />
  </div>
);

/** Escritorio con impresora. `printing` 0..1 anima el rodillo y la luz. */
export const Desk: React.FC<{ t: number; printing: boolean; led: string }> = ({ t, printing, led }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    {/* impresora */}
    <div style={{ position: "absolute", left: 150, top: 630, width: 340, height: 200 }}>
      <div style={{ position: "absolute", left: 40, top: -40, width: 260, height: 60, background: "#d9dde4", border: `5px solid ${INK}`, borderRadius: "12px 12px 0 0", transform: "skewX(-8deg)" }} />
      <div style={{ position: "absolute", left: 0, top: 10, width: 340, height: 190, background: "linear-gradient(180deg,#eef1f6,#b8c0cf)", border: `6px solid ${INK}`, borderRadius: 22 }}>
        <div style={{ position: "absolute", left: 30, top: 30, width: 200, height: 18, borderRadius: 9, background: "#1b1b2f" }} />
        <div style={{ position: "absolute", left: 250, top: 22, width: 64, height: 40, borderRadius: 8, background: "#0f172a", border: `3px solid ${INK}`, color: led, fontFamily: "monospace", fontWeight: 900, fontSize: 16, display: "grid", placeItems: "center" }}>{printing ? "▶▶" : "■"}</div>
        <div style={{ position: "absolute", left: 270, top: 80, width: 22, height: 22, borderRadius: "50%", background: led, boxShadow: `0 0 ${printing ? 18 + 10 * Math.sin(t * 20) : 6}px ${led}` }} />
        {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 40 + k * 40, top: 110, width: 28, height: 14, borderRadius: 4, background: "#9aa5b8", border: `2px solid ${INK}` }} />)}
        <div style={{ position: "absolute", left: 30, right: 30, bottom: 18, height: 16, borderRadius: 8, background: "#4a5568" }} />
      </div>
    </div>
    {/* escritorio */}
    <div style={{ position: "absolute", left: 90, top: 830, width: 470, height: 34, background: "linear-gradient(180deg,#a8683d,#7a4524)", border: `5px solid ${INK}`, borderRadius: 8 }} />
    <div style={{ position: "absolute", left: 120, top: 862, width: 30, height: FLOOR - 862, background: "#5a3a22", border: `4px solid ${INK}` }} />
    <div style={{ position: "absolute", left: 500, top: 862, width: 30, height: FLOOR - 862, background: "#5a3a22", border: `4px solid ${INK}` }} />
  </div>
);

/** Primer plano: cajas de resmas de papel. */
export const Foreground: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    {[0, 1].map((k) => (
      <div key={k} style={{ position: "absolute", left: 40 + k * 60, top: 1360 - k * 130, width: 300, height: 150, background: "linear-gradient(180deg,#c99a63,#a87843)", border: `6px solid ${INK}`, borderRadius: 8 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 40, height: 22, background: "#e8d2a8", borderTop: `3px solid ${INK}`, borderBottom: `3px solid ${INK}` }} />
        <div style={{ position: "absolute", left: 90, top: 76, fontFamily: "Poppins", fontWeight: 900, fontSize: 34, color: INK }}>PAPEL</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, bottom: 0, background: "linear-gradient(180deg,transparent,rgba(0,0,0,.45))" }} />
  </div>
);

/** Papelera rebosando de hojas arrugadas. */
export const TrashBin: React.FC<{ x: number }> = ({ x }) => (
  <div style={{ position: "absolute", left: x - 90, top: FLOOR - 200, width: 180, height: 200 }}>
    {[...Array(7)].map((_, i) => <div key={i} style={{ position: "absolute", left: 10 + (i * 29) % 150, top: -30 - (i % 3) * 22, width: 50, height: 44, borderRadius: "40% 55% 45% 50%", background: "#f4f4f4", border: `3px solid ${INK}`, transform: `rotate(${i * 47}deg)` }} />)}
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#8a95a8,#5f6b80)", border: `5px solid ${INK}`, clipPath: "polygon(0 0,100% 0,88% 100%,12% 100%)" }} />
    <div style={{ position: "absolute", left: -8, right: -8, top: -6, height: 18, borderRadius: 8, background: "#9aa5b8", border: `4px solid ${INK}` }} />
  </div>
);
