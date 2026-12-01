import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { outExpo, pop, prog } from "../components/anim";
import { Actor, usePose } from "../components/Actor";
import { handWorld } from "../character/acting";
import { BrandBadge, Glyph, GoogleG } from "../components/BrandIcon";
import { Star } from "../components/Props";
import { Kinetic } from "../components/Kinetic";
import { S } from "../timing";

/** Escena 5 — Instagram, WhatsApp y Google: una interacción distinta con cada plataforma. */
export const S5Skills: React.FC = () => {
  const t = useCurrentFrame() / 30;
  if (t < S.s5b) return <Insta />;
  if (t < S.s5c) return <Whats />;
  return <Google />;
};

const Title: React.FC<{ brand: "instagram" | "whatsapp" | "google"; at: number; text: string; color: string }> = ({ brand, at, text, color }) => {
  const frame = useCurrentFrame();
  const k = pop(frame, at, { damping: 11, stiffness: 200 });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, transform: `scale(${k})`, opacity: Math.min(1, k * 2) }}>
      <BrandBadge brand={brand} size={96} />
      <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 74, color, textShadow: "0 6px 24px rgba(0,0,0,.3)" }}>{text}</span>
    </div>
  );
};

/** Instagram: se toma una selfie; el flash dispara corazones y seguidores. */
const Insta: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const pose = usePose(540, 1185, 1.18);
  const hr = handWorld(pose, "R");
  const flash = interpolate(t, [23.05, 23.1, 23.45], [0, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "linear-gradient(160deg,#4f5bd5 0%,#962fbf 30%,#d62976 60%,#fa7e1e 85%,#feda75 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, transparent 30%, rgba(30,0,40,.45) 100%)" }} />
      {new Array(10).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`b${i}`) * 1080 - 80, top: random(`c${i}`) * 1300 + 200 - t * 10, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,.08)" }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1185, height: 760, background: "rgba(30,0,40,.35)" }} />
      <Actor pose={pose} id="s5a" />
      {/* celular de la selfie en la mano */}
      {t > 21.9 && t < 23.85 && (
        <div style={{ position: "absolute", left: hr.x - 60, top: hr.y - 170, width: 120, height: 220, borderRadius: 22, background: "#111", padding: 8, transform: "rotate(-8deg)", boxShadow: "0 18px 30px rgba(0,0,0,.35)" }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 16, background: "linear-gradient(160deg,#962fbf,#fa7e1e)", display: "grid", placeItems: "center" }}>
            <Glyph brand="instagram" size={56} color="#fff" />
          </div>
        </div>
      )}
      {/* corazones y nuevos seguidores */}
      {t > 23.1 &&
        new Array(9).fill(0).map((_, i) => {
          const st = 23.1 + i * 0.16;
          const k = Math.max(0, (t - st) / 1.6);
          if (k <= 0 || k > 1) return null;
          const x = 540 + (random(`h${i}`) - 0.5) * 760;
          const y = 1050 - k * 650;
          return i % 3 === 0 ? (
            <div key={i} style={{ position: "absolute", left: x - 110, top: y, padding: "10px 20px", borderRadius: 999, background: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#d62976", opacity: 1 - k, transform: `scale(${Math.min(1, k * 6)})` }}>+1 seguidor</div>
          ) : (
            <svg key={i} width={70} height={70} viewBox="0 0 24 24" style={{ position: "absolute", left: x - 35, top: y, opacity: 1 - k, transform: `scale(${Math.min(1, k * 6)}) rotate(${(random(`r${i}`) - 0.5) * 40}deg)` }}>
              <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.4 1.1 4.1 2.4C11.2 6.1 12.6 5 14.6 5 18 5 20.1 8.4 18.6 11.8 16.5 16.4 12 21 12 21z" fill="#fff" />
            </svg>
          );
        })}
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      <Kinetic top={235} size={70} weight={800} words={[{ text: "¿QUIERES QUE", at: 21.44 }, { text: "TE SIGAN?", at: 22.46 }]} exitAt={24.7} />
      {t > 23.0 && <Title brand="instagram" at={23.05} text="Instagram" color="#fff" />}
      <Kinetic top={520} size={64} weight={800} words={[{ text: "YO ME ENCARGO", at: 23.9, color: "#feda75" }]} exitAt={24.7} />
    </AbsoluteFill>
  );
};

/** WhatsApp: atrapa un mensaje, llegan conversaciones y lo envía de vuelta. */
const Whats: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const pose = usePose(540, 1185, 1.18);
  const hl = handWorld(pose, "L");
  const BUBBLES = [
    { text: "¡Hola! Quiero información", x: 70, y: 600, at: 26.4, me: false },
    { text: "¿Atienden hoy?", x: 560, y: 720, at: 26.75, me: false },
    { text: "¡Claro! Escríbenos", x: 520, y: 860, at: 27.45, me: true },
  ];
  // mensaje que atrapa y lanza
  const catchK = prog(frame, 25.1, 25.55, outExpo);
  const throwK = prog(frame, 27.2, 27.75, outExpo);
  const bx = throwK > 0 ? hl.x + throwK * 900 : 1150 - catchK * (1150 - hl.x);
  const by = throwK > 0 ? hl.y - throwK * 900 : 300 + catchK * (hl.y - 300);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "linear-gradient(170deg,#0b3d2e 0%,#128c7e 55%,#25d366 100%)" }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.07) 2px, transparent 2px)", backgroundSize: "46px 46px", transform: `translateY(${-t * 12}px)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1185, height: 760, background: "rgba(0,30,20,.35)" }} />
      <Actor pose={pose} id="s5b" />
      {t > 25.1 && t < 27.8 && (
        <div style={{ position: "absolute", left: bx - 48, top: by - 48, transform: `rotate(${throwK * 360}deg) scale(${1 - throwK * 0.4})` }}>
          <BrandBadge brand="whatsapp" size={96} />
        </div>
      )}
      {throwK > 0 && throwK < 1 && (
        <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
          <path d={`M ${hl.x} ${hl.y} L ${bx} ${by}`} stroke="rgba(255,255,255,.6)" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
        </svg>
      )}
      {BUBBLES.map((b) => {
        const k = pop(frame, b.at, { damping: 13, stiffness: 220 });
        return (
          <div key={b.text} style={{ position: "absolute", left: b.x, top: b.y, maxWidth: 450, padding: "16px 22px", borderRadius: b.me ? "22px 4px 22px 22px" : "4px 22px 22px 22px", background: b.me ? "#d9fdd3" : "#fff", fontFamily: FONT, fontSize: 32, fontWeight: 600, color: "#111", boxShadow: "0 12px 30px rgba(0,0,0,.25)", transform: `scale(${k})`, transformOrigin: b.me ? "100% 0" : "0 0", opacity: Math.min(1, k * 2) }}>
            {b.text}
            {b.me && t > 27.75 && <span style={{ color: "#53bdeb", marginLeft: 10, fontWeight: 800 }}>✓✓</span>}
          </div>
        );
      })}
      <Kinetic top={235} size={66} weight={800} words={[{ text: "¿QUE TE", at: 24.95 }, { text: "CONTACTEN?", at: 25.7 }]} exitAt={27.85} />
      {t > 26.3 && <Title brand="whatsapp" at={26.38} text="WhatsApp" color="#fff" />}
    </AbsoluteFill>
  );
};

/** Google: hace malabares con estrellas y las ordena en una calificación de cinco. */
const Google: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const pose = usePose(540, 1185, 1.18);
  const hl = handWorld(pose, "L");
  const hr = handWorld(pose, "R");
  const line = prog(frame, 30.4, 30.8, outExpo);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#f7faff,#dce8ff)" }} />
      {[
        ["#4285F4", -120, 280],
        ["#EA4335", 900, 360],
        ["#FBBC05", -80, 1000],
        ["#34A853", 960, 1060],
      ].map(([c, x, y], i) => (
        <div key={i} style={{ position: "absolute", left: (x as number) + Math.sin(t + i) * 12, top: y as number, width: 240, height: 240, borderRadius: "50%", background: c as string, opacity: 0.16 }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1185, height: 760, background: "linear-gradient(180deg,#c7d8f7,#a9c1ea)" }} />
      <Actor pose={pose} id="s5c" />
      {/* malabares: cinco estrellas en arco entre las manos, luego se alinean */}
      {t > 28.95 &&
        [0, 1, 2, 3, 4].map((i) => {
          const fallK = prog(frame, 28.95 + i * 0.08, 29.35 + i * 0.08, outExpo);
          const ph = ((t - 29.3) * 1.25 + i / 5) % 1;
          const jx = hl.x + (hr.x - hl.x) * ph;
          const jy = Math.min(hl.y, hr.y) - Math.sin(ph * Math.PI) * 420;
          const rowX = 540 + (i - 2) * 120;
          const rowY = 520;
          const sx = t < 29.35 ? 540 + (i - 2) * 160 : jx;
          const sy = t < 29.35 ? -100 + fallK * (hl.y + 100) : jy;
          const x = sx + (rowX - sx) * line;
          const y = sy + (rowY - sy) * line;
          return (
            <div key={i} style={{ position: "absolute", left: x - 50, top: y - 50, transform: `rotate(${(1 - line) * t * 300 * (i % 2 ? 1 : -1)}deg) scale(${1 + line * 0.1})` }}>
              <Star size={100} />
            </div>
          );
        })}
      {line > 0.95 &&
        new Array(12).fill(0).map((_, i) => {
          const k = prog(frame, 30.75, 31.5, outExpo);
          const a = (i / 12) * Math.PI * 2;
          return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * (300 + k * 120) - 8, top: 570 + Math.sin(a) * (80 + k * 60) - 8, width: 16, height: 16, borderRadius: 4, background: ["#4285F4", "#EA4335", "#FBBC05", "#34A853"][i % 4], opacity: 1 - k }} />;
        })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 235, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, transform: `scale(${pop(frame, 29.55, { damping: 11 })})` }}>
        <GoogleG size={86} />
        <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 72, color: "#202124" }}>Más reseñas</span>
      </div>
      <Kinetic top={370} size={54} weight={800} words={[{ text: "TE FACILITO", at: 30.42, color: "#1a73e8" }, { text: "EL TRABAJO", at: 31.22, color: "#1a73e8" }]} shadow={false} />
    </AbsoluteFill>
  );
};
