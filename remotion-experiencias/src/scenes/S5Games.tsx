import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Phone } from "../components/Phone";
import { Platformer, Race, Sprite, TROPHY } from "../ui/PixelGames";
import { Camera, ChairBack, Dust, RestaurantBack, Table } from "../world/Restaurant";
import { CAST, Person } from "../characters/Person";
import { DemoTag } from "../components/Pill";
import { Background } from "../components/Background";
import { pop } from "../components/anim";
import { C, FONT } from "../theme";
import { FPS } from "../timing";

const PIX = "'Courier New', monospace";

/** Escena 5 — clientes jugando mientras esperan: individual, multijugador, ranking y premios. */
export const S5Games: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < 33.28) return <Waiting />;
  return <Arcade />;
};

/** 29,8–33,3 s: en el restaurante, todos juegan en su celular mientras esperan. */
const Waiting: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cx = kf(t, [[29.8, 760], [31.3, 900], [33.3, 1150]]);
  const zoom = kf(t, [[29.8, 1.05], [33.3, 1.0]]);
  const bubble = (x: number, y: number, at: number, i: number) => {
    const k = Math.max(0, Math.min(1, (t - at) / 1.2));
    if (k <= 0 || k >= 1) return null;
    return (
      <div key={`${x}${at}`} style={{ position: "absolute", left: x + Math.sin(t * 4 + i) * 20, top: y - k * 220, opacity: 1 - k, transform: `scale(${Math.min(1, k * 5)})` }}>
        <Sprite rows={i % 2 ? ["..yyyy..", ".yyooyy.", "yyoyyoyy", "yyoyyoyy", "yyoyyoyy", "yyoyyoyy", ".yyooyy.", "..yyyy.."] : [".rr.rr.", "rrrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."]} px={7} />
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Camera cx={cx} cy={1080} zoom={zoom}>
        <RestaurantBack t={t} />
        <ChairBack x={760} y={1000} />
        <Table x={760} y={1190}>
          <Person look={CAST.diego} id="s5-diego" b={{ x: 760, y: 1370, scale: 1, sit: 1, flip: true, armR: [55, -95], armL: [50, -95], hold: "phoneUp", screen: "#5c94fc", lookY: 0.7, smile: 1, laugh: Math.max(0, Math.sin(t * 4)) * 0.5 }} />
        </Table>
        <ChairBack x={1380} y={1060} />
        <Table x={1380} y={1250} w={420}>
          <Person look={CAST.ana} id="s5-ana" b={{ x: 1300, y: 1430, scale: 0.92, sit: 1, armR: [55, -95], armL: [50, -95], hold: "phoneUp", screen: "#3fae6e", lookY: 0.7, smile: 1, laugh: Math.max(0, Math.sin(t * 3 + 1)) * 0.7 }} />
          <Person look={CAST.mateo} id="s5-mateo" b={{ x: 1470, y: 1430, scale: 0.92, sit: 1, armR: [55, -95], armL: [50, -95], hold: "phoneUp", screen: "#e63946", lookY: 0.7, smile: 1, brow: Math.sin(t * 5) }} />
        </Table>
        {[0, 1, 2, 3, 4, 5].map((i) => bubble(i % 3 === 0 ? 700 : i % 3 === 1 ? 1280 : 1450, 980, 30.0 + i * 0.5, i))}
        <Dust t={t} seed="s5" />
      </Camera>
      {/* pedido en preparación */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", transform: `scale(${pop(frame, 32.0)})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 26px", borderRadius: 20, background: "rgba(255,255,255,.95)", fontFamily: FONT, fontWeight: 700, fontSize: 32, color: "#2d1608", boxShadow: "0 14px 34px rgba(0,0,0,.35)" }}>
          <svg width={40} height={40} viewBox="0 0 24 24"><circle cx={12} cy={12} r={9} stroke="#d9480f" strokeWidth={2.5} fill="none" /><path d={`M12 12 L${12 + Math.sin(t * 3) * 6} ${12 - Math.cos(t * 3) * 6}`} stroke="#d9480f" strokeWidth={2.5} strokeLinecap="round" /></svg>
          Tu pedido se está preparando
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RANK = [
  { n: "ANA", s0: 4200, s1: 4200 },
  { n: "DIEGO", s0: 3900, s1: 4650 },
  { n: "MESA 7", s0: 3600, s1: 3600 },
  { n: "MATEO", s0: 3100, s1: 3400 },
  { n: "LUIS", s0: 2800, s1: 2800 },
];

/** 33,3–39,2 s: juegos en primer plano. */
const Arcade: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const mode = t < 36.0 ? "solo" : t < 36.62 ? "multi" : t < 37.95 ? "rank" : "prize";
  const lead = kf(t, [[36.0, 0], [36.6, 1]]);
  const climb = kf(t, [[36.9, 0], [37.5, 1]]);
  const order = RANK.map((r) => ({ ...r, s: Math.round(r.s0 + (r.s1 - r.s0) * climb) })).sort((a, b) => b.s - a.s);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Background seed="s5b" drift={t * 30} />
      {/* rejilla retro */}
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,210,63,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(255,210,63,.07) 2px, transparent 2px)", backgroundSize: "48px 48px", transform: `translateY(${(t * 40) % 48}px)` }} />
      <DemoTag />
      {/* juego individual */}
      {mode === "solo" && (
        <Phone width={420} glow={0.8} style={{ left: 330, top: 335, transform: `rotate(${Math.sin(t * 1.2) * 1.5}deg) scale(${0.9 + 0.1 * pop(frame, 33.28)})` }}>
          <Platformer t={t - 33} w={391} h={800} />
        </Phone>
      )}
      {/* multijugador: dos celulares */}
      {mode === "multi" && (
        <>
          <Phone width={400} glow={0.7} style={{ left: 60, top: 400, transform: `rotate(-6deg) scale(${pop(frame, 36.0)})` }}>
            <Race t={t} w={372} h={760} lead={lead} />
          </Phone>
          <Phone width={400} glow={0.7} style={{ left: 620, top: 400, transform: `rotate(6deg) scale(${pop(frame, 36.08)})` }}>
            <Race t={t + 0.3} w={372} h={760} lead={-lead * 0.5} />
          </Phone>
          <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", fontFamily: PIX, fontWeight: 900, fontSize: 110, color: "#ffd23f", textShadow: "6px 6px 0 #e63946", transform: `scale(${pop(frame, 36.15, { damping: 8 })})` }}>VS</div>
        </>
      )}
      {/* ranking semanal */}
      {mode === "rank" && (
        <div style={{ position: "absolute", left: 110, width: 860, top: 250, padding: "30px 36px", borderRadius: 18, background: "#1b1b2f", border: "8px solid #ffd23f", boxShadow: "0 0 0 8px #e63946, 0 30px 60px rgba(0,0,0,.5)", fontFamily: PIX, color: "#fff", transform: `scale(${pop(frame, 36.62, { damping: 13 })})` }}>
          <div style={{ textAlign: "center", fontWeight: 900, fontSize: 52, color: "#ffd23f", textShadow: "4px 4px 0 #e63946" }}>RANKING SEMANAL</div>
          {order.map((r, i) => (
            <div key={r.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20, padding: "14px 22px", background: r.n === "DIEGO" ? "#2f6bff" : "rgba(255,255,255,.06)", fontWeight: 900, fontSize: 44, transition: "none" }}>
              <span style={{ color: i === 0 ? "#ffd23f" : "#9ad7ff" }}>{i + 1}.</span>
              <span style={{ flex: 1, marginLeft: 24 }}>{r.n}</span>
              <span>{String(r.s).padStart(5, "0")}</span>
            </div>
          ))}
        </div>
      )}
      {/* premios y descuentos (concepto) */}
      {mode === "prize" && (
        <>
          <div style={{ position: "absolute", left: 540 - 144, top: 330, transform: `scale(${pop(frame, 37.98, { damping: 8 })}) rotate(${Math.sin(t * 6) * 4}deg)` }}>
            <Sprite rows={TROPHY} px={24} />
          </div>
          <div style={{ position: "absolute", left: 150, width: 780, top: 690, padding: "30px 34px", borderRadius: 26, background: "#fff", border: "6px dashed #2f6bff", fontFamily: FONT, color: "#0a1a3d", textAlign: "center", transform: `scale(${pop(frame, 38.47, { damping: 11 })}) rotate(-2deg)`, boxShadow: "0 30px 60px rgba(0,0,0,.45)" }}>
            <div style={{ fontWeight: 900, fontSize: 52, color: "#2f6bff" }}>CUPÓN DE DESCUENTO</div>
            <div style={{ fontWeight: 700, fontSize: 30, marginTop: 8 }}>Premio de ejemplo</div>
            <div style={{ fontWeight: 600, fontSize: 24, marginTop: 10, color: "#5b6785" }}>Cada negocio define sus premios</div>
          </div>
          {/* lluvia de monedas y confeti */}
          {[...Array(36)].map((_, i) => {
            const st = 37.95 + random(`m${i}`) * 0.6;
            const k = (t - st) / 1.6;
            if (k < 0 || k > 1) return null;
            const x = random(`mx${i}`) * 1080;
            return i % 2 ? (
              <div key={i} style={{ position: "absolute", left: x, top: -60 + k * 1500, transform: `scaleX(${Math.abs(Math.cos(t * 8 + i))})` }}>
                <Sprite rows={["..yyyy..", ".yyooyy.", "yyoyyoyy", "yyoyyoyy", "yyoyyoyy", "yyoyyoyy", ".yyooyy.", "..yyyy.."]} px={6} />
              </div>
            ) : (
              <div key={i} style={{ position: "absolute", left: x, top: -40 + k * 1500, width: 18, height: 30, background: ["#22c3ff", "#ffd23f", "#e63946", "#3fae6e"][i % 4], transform: `rotate(${t * 400 + i * 40}deg)` }} />
            );
          })}
        </>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 245, textAlign: "center", fontFamily: PIX, fontWeight: 900, fontSize: 56, color: "#fff", textShadow: "4px 4px 0 #1b1b2f" }}>
        {mode === "solo" ? "JUEGO INDIVIDUAL" : mode === "multi" ? "MULTIJUGADOR" : mode === "rank" ? "" : "PREMIOS Y DESCUENTOS"}
      </div>
    </AbsoluteFill>
  );
};
