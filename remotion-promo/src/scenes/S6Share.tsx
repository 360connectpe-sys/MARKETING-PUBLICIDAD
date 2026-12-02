import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { PremiumBg } from "../components/PremiumBg";
import { CatalogBook, CATALOGS } from "../ui/Catalog";
import { CAST, Toon, ToonLook } from "../characters/Toon";
import { BrandBadge, Brand } from "../components/BrandIcon";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { blinkAt } from "../components/talk";
import { C, BODY } from "../theme";
import { FPS } from "../timing";

const CLIENTS: { look: ToonLook; y: number; at: number; msg: string }[] = [
  { look: CAST.cliente1, y: 470, at: 33.55, msg: "¡Me interesa!" },
  { look: CAST.cliente2, y: 760, at: 33.85, msg: "¿Tienen stock?" },
  { look: CAST.cliente3, y: 1050, at: 34.15, msg: "Quiero pedir" },
];

/** Escena 6 — el emprendedor comparte su catálogo por WhatsApp y redes con sus clientes. */
export const S6Share: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const phone = { x: 330, y: 830 };
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PremiumBg seed="s6" drift={t * 15} />
      {/* conexiones hacia los clientes */}
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
        {CLIENTS.map((c, i) => {
          const d = kf(t, [[c.at - 0.3, 0], [c.at, 1]]);
          const ph = ((t - c.at) * 1.3 + i * 0.3) % 1;
          const ex = 800;
          return (
            <g key={i}>
              <path d={`M ${phone.x} ${phone.y} Q ${560} ${(phone.y + c.y) / 2 - 80} ${phone.x + (ex - phone.x) * d} ${phone.y + (c.y - phone.y) * d}`} stroke={C.cyan} strokeWidth={5} fill="none" strokeDasharray="12 10" strokeDashoffset={-t * 70} />
              {t > c.at && <circle cx={phone.x + (ex - phone.x) * ph} cy={phone.y + (c.y - phone.y) * ph - Math.sin(ph * Math.PI) * 80} r={11} fill="#fff" style={{ filter: `drop-shadow(0 0 10px ${C.cyan})` }} />}
            </g>
          );
        })}
      </svg>
      {/* catálogo flotante que se comparte */}
      <div style={{ position: "absolute", left: 70, top: 330 + Math.sin(t * 1.4) * 10, transform: `scale(${pop(frame, 32.4, { damping: 14 })}) rotate(-4deg)`, borderRadius: 16, boxShadow: `0 0 0 4px ${C.cyan}, 0 0 40px rgba(0,212,255,.6)` }}>
        <CatalogBook th={CATALOGS.restaurante} open={1} w={420} />
      </div>
      <div style={{ position: "absolute", left: 40, top: 300, transform: `scale(${pop(frame, 32.93, { damping: 9 })})` }}>
        <BrandBadge brand="whatsapp" size={100} />
      </div>
      {/* redes sociales alrededor del catálogo */}
      {(["instagram", "facebook", "tiktok"] as Brand[]).map((b, i) => (
        <div key={b} style={{ position: "absolute", left: 120 + i * 120, top: 650 + Math.sin(t * 2 + i) * 8, transform: `scale(${pop(frame, 35.56 + i * 0.12, { damping: 10 })})` }}>
          <BrandBadge brand={b} size={84} />
        </div>
      ))}
      {/* emprendedor con su celular */}
      <Toon look={CAST.emprendedor} id="s6-emp" p={{ x: phone.x - 20, y: 1230, scale: 0.85, armR: [70, -100], handR: "phone", phoneScreen: "#25D366", armL: [t > 32.93 && t < 33.6 ? 150 : 25, t > 32.93 && t < 33.6 ? -30 : 10], handL: t > 32.93 && t < 33.6 ? "open" : "ball", face: t > 34.2 ? "grin" : "smile", lookY: 0.5, lookX: 0.3, blink: blinkAt(t, 4) }} />
      {/* clientes */}
      {CLIENTS.map((c, i) => {
        const k = pop(frame, c.at, { damping: 12 });
        return (
          <div key={i} style={{ position: "absolute", left: 800 - 120, top: c.y - 120, width: 240, height: 240, transform: `scale(${k})` }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", background: "linear-gradient(160deg,#1a4a8f,#0b1f3b)", border: `5px solid ${C.cyan}`, boxShadow: `0 0 30px rgba(0,212,255,.5)` }}>
              <Toon look={c.look} id={`s6-c${i}`} p={{ x: 120, y: 330, scale: 0.48, armR: [60, -110], handR: "phone", phoneScreen: "#FFC107", lookY: 0.6, face: t > c.at + 0.6 ? "happy" : "smile", blink: blinkAt(t, i) }} />
            </div>
            {t > c.at + 0.5 && (
              <div style={{ position: "absolute", right: 150, top: -10, padding: "10px 16px", borderRadius: "18px 18px 4px 18px", background: "#fff", fontFamily: BODY, fontWeight: 700, fontSize: 24, color: "#111", whiteSpace: "nowrap", transform: `scale(${pop(frame, c.at + 0.5)})`, transformOrigin: "100% 100%", boxShadow: "0 10px 24px rgba(0,0,0,.3)" }}>{c.msg}</div>
            )}
          </div>
        );
      })}
      <Kinetic top={200} size={68} words={[{ text: "COMPARTE", at: 32.93 }, { text: "TU CATÁLOGO", at: 33.2, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
