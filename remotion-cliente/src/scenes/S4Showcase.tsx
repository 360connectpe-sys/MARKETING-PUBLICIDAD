import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { BurgerBack } from "../ui/Burger";
import { Connecti } from "../characters/Connecti";
import { cPose } from "../components/Extras";
import { Fit, PlateGrid } from "../ui/Catalog";
import { BrandBadge } from "../components/BrandIcon";
import { pop } from "../components/anim";
import { FPS } from "../timing";

const W = { grid: [15.55, 17.15], ig: [17.15, 18.15], tt: [18.15, 19.35], wa: [19.35, 20.25], g: [20.25, 22.3] } as const;
const win = (t: number, [a, b]: readonly [number, number]) => interpolate(t, [a - 0.12, a + 0.1, b - 0.1, b + 0.12], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const st = (frame: number, at: number) => pop(frame, at, { damping: 13, stiffness: 150 });

const Badge: React.FC<{ k: number; top: number; color: string; children: React.ReactNode }> = ({ k, top, color, children }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 2) }}>
    <div style={{ transform: `scale(${0.6 + 0.4 * k})`, display: "flex", alignItems: "center", gap: 16, padding: "16px 34px", borderRadius: 999, background: color, color: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 44, border: "5px solid #fff", boxShadow: `0 0 40px ${color}` }}>{children}</div>
  </div>
);
const Head: React.FC<{ k: number; brand: "instagram" | "tiktok" | "whatsapp" | "google"; text: string }> = ({ k, brand, text }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 210, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: k, transform: `translateY(${(1 - k) * -40}px)` }}>
    <BrandBadge brand={brand} size={100} style={{ border: "5px solid #fff" }} />
    <div style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 76, color: "#fff", textShadow: "0 6px 24px rgba(0,0,0,.5)" }}>{text}</div>
  </div>
);
const Count: React.FC<{ from: number; to: number; a: number; b: number; t: number }> = ({ from, to, a, b, t }) => <>{Math.round(interpolate(t, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })).toLocaleString("es-PE")}</>;

/** Escena 4 — Connecti presenta TODOS los modelos y destaca cada plataforma. */
export const S4Showcase: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const intro = t < 15.75;
  const cIn = pop(frame, 14.3, { damping: 12, stiffness: 160 });
  const shrink = kf(t, [[15.45, 0], [15.85, 1]]);
  const logo = pop(frame, 14.67, { damping: 11 }) * kf(t, [[15.4, 1], [15.6, 0]]);
  const g = win(t, W.grid), ig = win(t, W.ig), tt = win(t, W.tt), wa = win(t, W.wa), go = win(t, W.g);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      {/* la misma hamburguesería, desenfocada y en penumbra: vitrina de productos */}
      <AbsoluteFill style={{ filter: "blur(9px)", transform: "scale(1.08)" }}><BurgerBack drift={t * 6} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(11,31,59,.55), rgba(6,14,32,.92) 70%)" }} />
      {[220, 540, 860].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: x - 260, top: -40, width: 520, height: 1400, background: "linear-gradient(180deg, rgba(0,212,255,.22), transparent 80%)", clipPath: "polygon(45% 0, 55% 0, 100% 100%, 0 100%)", opacity: 0.6 + 0.4 * Math.sin(t * 2 + i) }} />
      ))}
      {[...Array(24)].map((_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 137) % 1080, top: 1300 - ((t * 60 + i * 97) % 1100), width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, borderRadius: "50%", background: "#00D4FF", opacity: 0.4 }} />
      ))}
      {/* repisa de exhibición */}
      <div style={{ position: "absolute", left: 40, right: 40, top: 1196, height: 24, borderRadius: 12, background: "linear-gradient(90deg,#0D8CFF,#00D4FF)", boxShadow: "0 0 40px #00D4FF", opacity: 0.8 }} />

      {/* intro: Connecti + logo */}
      {intro && (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", transform: `scale(${logo})`, opacity: logo }}>
            <div style={{ padding: "18px 34px", borderRadius: 30, background: "#fff", border: "5px solid #1b1b2f", boxShadow: "0 0 60px rgba(0,212,255,.6)" }}>
              <Img src={staticFile("img/logo.png")} style={{ width: 420, display: "block" }} />
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 210, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 64, color: "#fff", opacity: kf(t, [[14.36, 0], [14.5, 1], [15.4, 1], [15.6, 0]]) }}>CON LAS PLACAS DE</div>
        </>
      )}
      <Connecti idPrefix="s4c" pose={cPose(t, {
        x: 540 + shrink * 420 + (1 - cIn) * -700, y: 1180 + shrink * 330, scale: 0.85 - shrink * 0.47,
        eyes: "happy", smile: 1, browL: 0.6, browR: 0.6,
        armL: intro ? [kf(t, [[14.5, 20], [14.8, 130]]), 30] : [30, 10], handL: "open",
        armR: intro ? [kf(t, [[14.5, 20], [14.8, 130]]), 30] : [150, -40 + Math.sin(t * 4) * 6], handR: intro ? "open" : "point",
        flip: !intro, waves: 1, glow: 0.6, hop: intro ? Math.max(0, Math.sin((t - 14.3) * 7)) * 30 * (1 - shrink) : 0,
      })} />

      {/* 1) todos los modelos */}
      {g > 0 && (
        <AbsoluteFill style={{ opacity: g }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 60, color: "#fff" }}>TODOS LOS <span style={{ color: "#FFC107" }}>MODELOS</span></div>
          <PlateGrid top={320} rowH={290} ks={(i) => st(frame, 15.6 + i * 0.09)} />
        </AbsoluteFill>
      )}
      {/* 2) Instagram: nuevos seguidores */}
      {ig > 0 && (
        <AbsoluteFill style={{ opacity: ig, transform: `scale(${1 + (t - W.ig[0]) * 0.03})` }}>
          <Head k={ig} brand="instagram" text="INSTAGRAM" />
          <Fit name="instagram-a" cx={280} cy={700} w={460} h={340} k={st(frame, W.ig[0])} />
          <Fit name="instagram-b" cx={800} cy={700} w={460} h={340} k={st(frame, W.ig[0] + 0.12)} phase={2} />
          <Badge k={st(frame, W.ig[0] + 0.3)} top={960} color="#d62976">+<Count from={0} to={128} a={17.4} b={18.1} t={t} /> NUEVOS SEGUIDORES</Badge>
        </AbsoluteFill>
      )}
      {/* 3) TikTok: más visibilidad */}
      {tt > 0 && (
        <AbsoluteFill style={{ opacity: tt, transform: `scale(${1 + (t - W.tt[0]) * 0.03})` }}>
          <Head k={tt} brand="tiktok" text="TIKTOK" />
          <Fit name="tiktok" cx={540} cy={680} w={480} h={500} k={st(frame, W.tt[0])} />
          <Badge k={st(frame, W.tt[0] + 0.3)} top={980} color="#111">
            <svg width={56} height={40} viewBox="0 0 28 20"><path d="M1 10 Q14 -6 27 10 Q14 26 1 10 Z" fill="#fff" /><circle cx={14} cy={10} r={5} fill="#ff0050" /><circle cx={14} cy={10} r={2.4} fill="#00f2ea" /></svg>
            MÁS VISIBILIDAD · <Count from={1200} to={48500} a={18.4} b={19.3} t={t} />
          </Badge>
        </AbsoluteFill>
      )}
      {/* 4) WhatsApp: consultas y pedidos */}
      {wa > 0 && (
        <AbsoluteFill style={{ opacity: wa, transform: `scale(${1 + (t - W.wa[0]) * 0.03})` }}>
          <Head k={wa} brand="whatsapp" text="WHATSAPP" />
          <Fit name="whatsapp" cx={540} cy={690} w={470} h={490} k={st(frame, W.wa[0])} />
          {[["¿Tienen delivery?", 90, 430, 19.55], ["Quiero 2 hamburguesas", 610, 860, 19.75]].map(([m, x, y, a]) => (
            <div key={m as string} style={{ position: "absolute", left: x as number, top: y as number, padding: "14px 22px", borderRadius: 22, background: "#dcf8c6", border: "4px solid #1b1b2f", fontFamily: "Inter", fontWeight: 700, fontSize: 28, color: "#111", transform: `scale(${st(frame, a as number)})`, opacity: Math.min(1, st(frame, a as number) * 2) }}>{m}</div>
          ))}
          <Badge k={st(frame, W.wa[0] + 0.25)} top={1000} color="#25D366">CONSULTAS Y PEDIDOS</Badge>
        </AbsoluteFill>
      )}
      {/* 5) Google: los 5 modelos, reseñas y confianza */}
      {go > 0 && (
        <AbsoluteFill style={{ opacity: go, transform: `scale(${1 + (t - W.g[0]) * 0.015})` }}>
          <Head k={go} brand="google" text="GOOGLE" />
          <Fit name="google-blanca" cx={190} cy={500} w={260} h={300} k={st(frame, W.g[0])} />
          <Fit name="google-negra" cx={450} cy={500} w={260} h={300} k={st(frame, W.g[0] + 0.1)} phase={1} />
          <Fit name="google-tarjetas" cx={800} cy={500} w={360} h={300} k={st(frame, W.g[0] + 0.2)} phase={2} />
          <Fit name="google-feedback" cx={290} cy={830} w={420} h={290} k={st(frame, W.g[0] + 0.3)} phase={3} />
          <Fit name="google-negra-cuadrada" cx={790} cy={830} w={420} h={290} k={st(frame, W.g[0] + 0.4)} phase={4} />
          <Badge k={st(frame, 21.0)} top={1030} color="#1a73e8">
            {[0, 1, 2, 3, 4].map((i) => <svg key={i} width={40} height={40} viewBox="0 0 24 24" style={{ transform: `scale(${st(frame, 21.1 + i * 0.08)})` }}><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z" fill="#FFC107" stroke="#1b1b2f" strokeWidth={1.2} /></svg>)}
            RESEÑAS Y CONFIANZA
          </Badge>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
