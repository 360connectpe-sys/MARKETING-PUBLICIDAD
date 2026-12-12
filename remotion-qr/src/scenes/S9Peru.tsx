import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { TechBg } from "../ui/Bg";
import { Qr } from "../ui/Qr";
import { Connecti } from "../characters/Connecti";
import { cPose, idle } from "../components/Extras";
import { BigPhone } from "../ui/Apps";
import { pop } from "../components/anim";
import { C } from "../theme";
import { FPS } from "../timing";

// Silueta estilizada del Perú (longitud, latitud).
const OUTLINE: [number, number][] = [
  [-80.3, -3.4], [-81.3, -4.3], [-81.2, -5.8], [-79.9, -6.9], [-79.0, -8.2], [-78.2, -9.6], [-77.2, -11.5], [-76.4, -13.3], [-75.2, -15.4],
  [-73.5, -16.5], [-71.4, -17.8], [-70.4, -18.35], [-69.5, -17.5], [-69.0, -16.2], [-69.4, -15.2], [-68.7, -12.5], [-69.6, -10.9], [-70.6, -11.0],
  [-70.5, -9.5], [-72.2, -10.0], [-72.9, -9.0], [-73.8, -7.4], [-72.9, -5.2], [-70.6, -4.2], [-69.95, -4.2], [-71.0, -2.3], [-72.9, -2.4],
  [-74.0, -1.0], [-75.2, -0.05], [-75.6, -0.4], [-77.8, -2.9], [-78.6, -4.5], [-79.3, -4.9],
];
const CITIES: [string, number, number][] = [
  ["Piura", -80.63, -5.19], ["Chiclayo", -79.84, -6.77], ["Chimbote", -78.58, -9.07], ["Lima", -77.04, -12.05], ["Iquitos", -73.25, -3.75],
  ["Huancayo", -75.2, -12.07], ["Cusco", -71.97, -13.53], ["Arequipa", -71.54, -16.4], ["Puno", -70.02, -15.84], ["Tacna", -70.25, -18.0],
];
const TRU: [number, number] = [-79.03, -8.11];
const P = (lon: number, lat: number) => [130 + (lon + 81.5) * 50, 290 + -lat * 48] as const;

/** Escena 9 — entrega 100 % digital y atención en todo el Perú. */
export const S9Peru: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const draw = kf(t, [[45.26, 0], [45.9, 1]]);
  const [tx, ty] = P(...TRU);
  const file = kf(t, [[46.8, 0], [47.5, 1]]);
  const phoneIn = pop(frame, 46.6, { damping: 14 });
  const path = OUTLINE.map(([a, b], i) => `${i ? "L" : "M"} ${P(a, b)[0]} ${P(a, b)[1]}`).join(" ") + " Z";
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      <TechBg hue="deep" cam={(t - 45.2) * 15} floor={1250} />
      <svg style={{ position: "absolute", inset: 0 }} width={1080} height={1920}>
        <defs>
          <linearGradient id="peru" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1d6fe0" /><stop offset="1" stopColor="#0b3f8f" /></linearGradient>
          <filter id="glowF"><feGaussianBlur stdDeviation="8" /></filter>
        </defs>
        <path d={path} fill="url(#peru)" opacity={0.9 * draw} />
        <path d={path} fill="none" stroke="#00D4FF" strokeWidth={6} strokeDasharray="4000" strokeDashoffset={4000 * (1 - draw)} strokeLinejoin="round" />
        <path d={path} fill="none" stroke="#00D4FF" strokeWidth={14} opacity={0.35} filter="url(#glowF)" />
        {/* ondas desde Trujillo */}
        {[0, 1, 2].map((i) => { const u = ((t - 45.6) * 0.8 + i / 3) % 1; return t > 45.6 ? <circle key={i} cx={tx} cy={ty} r={20 + u * 260} fill="none" stroke="#00D4FF" strokeWidth={4} opacity={(1 - u) * 0.8} /> : null; })}
        {/* líneas a cada ciudad */}
        {CITIES.map(([name, lo, la], i) => {
          const [x, y] = P(lo, la);
          const k = kf(t, [[45.9 + i * 0.12, 0], [46.4 + i * 0.12, 1]]);
          const mx = (tx + x) / 2 + 60, my = (ty + y) / 2 - 40;
          return (
            <g key={name} opacity={k > 0 ? 1 : 0}>
              <path d={`M ${tx} ${ty} Q ${mx} ${my} ${tx + (x - tx) * k} ${ty + (y - ty) * k}`} stroke="#7dd3fc" strokeWidth={4} fill="none" strokeDasharray="10 8" strokeDashoffset={-t * 80} />
              <circle cx={x} cy={y} r={11 * k} fill="#fff" />
              <circle cx={x} cy={y} r={22 * k} fill="none" stroke="#00D4FF" strokeWidth={3} opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} />
              <text x={x + 18} y={y + 8} fill="#fff" fontFamily="Poppins" fontWeight={800} fontSize={26} opacity={k}>{name}</text>
            </g>
          );
        })}
        <circle cx={tx} cy={ty} r={16} fill={C.yellow} stroke="#fff" strokeWidth={4} />
        <text x={tx + 26} y={ty - 6} fill={C.yellow} fontFamily="Poppins" fontWeight={900} fontSize={34}>Trujillo</text>
      </svg>
      {/* Connecty en Trujillo */}
      <Connecti idPrefix="s9c" pose={cPose(t, { x: tx - 70, y: ty + 20, scale: 0.28, ...idle(t), eyes: "happy", smile: 1, armR: [150, -30 + Math.sin(t * 10) * 15], handR: "open", armL: [25, 15], waves: 1, glow: 0.6, hop: Math.max(0, Math.sin((t - 45.3) * 8)) * 16 * (t < 46.5 ? 1 : 0) })} />
      {/* archivo QR enviado al celular del cliente */}
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${(1 - phoneIn) * 500}px)` }}>
        <BigPhone x={780} y={640} w={230} rot={4} glow={0.6}>
          <div style={{ position: "absolute", inset: 0, background: "#ece5dd", fontFamily: "Inter" }}>
            <div style={{ height: 130, background: "#075E54", color: "#fff", display: "flex", alignItems: "flex-end", padding: "0 20px 16px", fontWeight: 800, fontSize: 28 }}>360 Connect</div>
            {t > 47.45 && (
              <div style={{ margin: 18, padding: 14, borderRadius: 18, background: "#fff", transform: `scale(${pop(frame, 47.45, { damping: 12 })})`, transformOrigin: "0 0" }}>
                <div style={{ display: "flex", justifyContent: "center" }}><Qr size={250} /></div>
                <div style={{ marginTop: 10, fontWeight: 800, fontSize: 24 }}>tu-qr.png</div>
                <div style={{ fontSize: 20, color: "#15803d", fontWeight: 700 }}>✓ Recibido</div>
              </div>
            )}
          </div>
        </BigPhone>
      </div>
      {file > 0 && file < 1 && (
        <div style={{ position: "absolute", left: tx + (880 - tx) * file - 40, top: ty + (900 - ty) * file - 50 - Math.sin(file * Math.PI) * 200, width: 80, height: 100, borderRadius: 10, background: "#fff", border: "4px solid #1b1b2f", display: "grid", placeItems: "center", transform: `rotate(${file * 20}deg)`, boxShadow: "0 0 30px rgba(0,212,255,.8)" }}><Qr size={60} /></div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 64, lineHeight: 1.05, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.6)" }}>
        <div style={{ opacity: kf(t, [[45.26, 0], [45.45, 1]]) }}>ENTREGA <span style={{ color: C.cyan }}>100 % DIGITAL</span></div>
        <div style={{ opacity: kf(t, [[47.41, 0], [47.6, 1]]), fontSize: 50, color: C.yellow }}>ATENCIÓN EN TODO EL PERÚ</div>
      </div>
    </AbsoluteFill>
  );
};
