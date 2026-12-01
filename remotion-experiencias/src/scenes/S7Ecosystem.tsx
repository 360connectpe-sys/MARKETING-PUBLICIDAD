import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Logo } from "../components/Logo";
import { Phone } from "../components/Phone";
import { Plate } from "../components/Plate";
import { NfcGlyph } from "../components/NfcWaves";
import { WebDemo } from "../ui/WebDemo";
import { Sprite, TROPHY } from "../ui/PixelGames";
import { pop, prog, outExpo } from "../components/anim";
import { C, FONT } from "../theme";
import { FPS } from "../timing";

const HUB = { x: 540, y: 840 };
const NODES = [
  { key: "web", label: "DISEÑO WEB\nPERSONALIZADO", at: 48.12, a: 2.5 },
  { key: "nfc", label: "TECNOLOGÍA\nNFC + QR", at: 49.04, a: -1.57 },
  { key: "fid", label: "EXPERIENCIAS DE\nFIDELIZACIÓN", at: 50.26, a: 0.64 },
];

/** Escena 7 — el ecosistema: web, NFC/QR y fidelización alrededor del restaurante. */
export const S7Ecosystem: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const R = 320;
  const rot = Math.sin((t - 46.5) * 0.5) * 0.08;
  const unite = prog(frame, 51.3, 52.0, outExpo);
  return (
    <AbsoluteFill>
      <Background seed="s7" drift={t * 20} />
      <Logo x={540} y={250} width={400} at={46.67} />
      {/* anillos */}
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
        {[0, 1, 2].map((i) => {
          const ph = ((t * 0.5 + i / 3) % 1);
          return <circle key={i} cx={HUB.x} cy={HUB.y} r={120 + ph * 360} fill="none" stroke={C.cyan} strokeWidth={5 * (1 - ph) + 1} opacity={(1 - ph) * 0.6} />;
        })}
        <circle cx={HUB.x} cy={HUB.y} r={R} fill="none" stroke="rgba(143,220,255,.35)" strokeWidth={3} strokeDasharray="8 14" transform={`rotate(${rot * 57} ${HUB.x} ${HUB.y})`} />
        {NODES.map((n, i) => {
          const a = n.a + rot;
          const nx = HUB.x + Math.cos(a) * R * (1 - unite * 0.25);
          const ny = HUB.y + Math.sin(a) * R * (1 - unite * 0.25);
          const d = prog(frame, n.at - 0.1, n.at + 0.3);
          const ph = ((t - n.at) * 1.2 + i * 0.3) % 1;
          return (
            <g key={n.key}>
              <line x1={HUB.x} y1={HUB.y} x2={HUB.x + (nx - HUB.x) * d} y2={HUB.y + (ny - HUB.y) * d} stroke={C.cyan} strokeWidth={6} strokeLinecap="round" />
              {t > n.at + 0.3 && <circle cx={nx + (HUB.x - nx) * ph} cy={ny + (HUB.y - ny) * ph} r={11} fill="#fff" style={{ filter: `drop-shadow(0 0 10px ${C.cyan})` }} />}
              {/* conexiones entre nodos */}
              {t > 50.6 && (() => {
                const m = NODES[(i + 1) % 3];
                const am = m.a + rot;
                const mx = HUB.x + Math.cos(am) * R * (1 - unite * 0.25);
                const my = HUB.y + Math.sin(am) * R * (1 - unite * 0.25);
                const k = prog(frame, 50.6 + i * 0.15, 51.1 + i * 0.15);
                return <line x1={nx} y1={ny} x2={nx + (mx - nx) * k} y2={ny + (my - ny) * k} stroke="rgba(143,220,255,.7)" strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-t * 60} />;
              })()}
            </g>
          );
        })}
      </svg>
      {/* restaurante al centro */}
      <div style={{ position: "absolute", left: HUB.x - 150, top: HUB.y - 150, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #2f6bff, #0f2556)", border: `6px solid ${C.cyan}`, display: "grid", placeItems: "center", boxShadow: `0 0 ${60 + unite * 60}px rgba(34,195,255,.6)`, transform: `scale(${pop(frame, 46.6) * (1 + unite * 0.12)})` }}>
        <svg width={150} height={150} viewBox="0 0 64 64">
          <path d="M8 26 L12 10 H52 L56 26 Z" fill="#fff" />
          <path d="M8 26 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0" fill={C.cyan} />
          <rect x={12} y={30} width={40} height={24} rx={3} fill="#fff" />
          <rect x={28} y={38} width={10} height={16} fill={C.blue} />
          <rect x={16} y={36} width={9} height={8} fill={C.blue} />
          <rect x={41} y={36} width={8} height={8} fill={C.blue} />
        </svg>
      </div>
      {/* nodos */}
      {NODES.map((n) => {
        const a = n.a + rot;
        const nx = HUB.x + Math.cos(a) * R * (1 - unite * 0.25);
        const ny = HUB.y + Math.sin(a) * R * (1 - unite * 0.25);
        const k = pop(frame, n.at, { damping: 11, stiffness: 200 });
        return (
          <div key={n.key} style={{ position: "absolute", left: nx - 110, top: ny - 110, width: 220, transform: `scale(${k * 1.12})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 170, height: 170, borderRadius: 40, background: "rgba(255,255,255,.96)", display: "grid", placeItems: "center", boxShadow: "0 18px 40px rgba(0,0,0,.4)", overflow: "hidden", position: "relative" }}>
              {n.key === "web" && (
                <Phone width={84} style={{ left: 43, top: 0 }}>
                  <div style={{ position: "absolute", left: 0, top: 0, width: 484, height: 1040, transform: `scale(${78 / 484})`, transformOrigin: "0 0" }}>
                    <WebDemo theme="norteno" s={{ scroll: ((t * 120) % 900), cat: 1, cart: 0, pricePulse: 0, added: -1, socialPulse: 0, promoPulse: 0, sheet: 0 }} t={t} />
                  </div>
                </Phone>
              )}
              {n.key === "nfc" && (
                <>
                  <Plate name="google-blanca" width={120} x={70} y={30} float={0} shadow={false} />
                  <div style={{ position: "absolute", right: 6, top: 8 }}><NfcGlyph size={56} color={C.blue} progress={((t * 1.5) % 1) + 0.01} /></div>
                </>
              )}
              {n.key === "fid" && (
                <div style={{ transform: `rotate(${Math.sin(t * 3) * 5}deg)` }}>
                  <Sprite rows={TROPHY} px={10} />
                </div>
              )}
            </div>
            <div style={{ marginTop: 12, padding: "6px 14px", borderRadius: 12, background: "rgba(4,12,32,.8)", color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 24, textAlign: "center", lineHeight: 1.15, whiteSpace: "pre-line" }}>{n.label}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
