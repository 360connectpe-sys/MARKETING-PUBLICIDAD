import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";
import { Actor, usePose } from "../components/Actor";
import { handWorld } from "../character/acting";
import { Battery, DownloadApp, Plug } from "../components/Props";

const CHIPS = [
  { at: 11.3, label: "SIN BATERÍA" },
  { at: 12.88, label: "SIN CABLES" },
  { at: 14.51, label: "SIN DESCARGAR APPS" },
];

/** Escena 3 — batería, cables y descargas: Connecti los aparta con humor. */
export const S3NoNeed: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const pose = usePose(540, 1180, 1.28);
  // batería: cae, Connecti la patea
  const batFall = prog(frame, 10.95, 11.3, (x) => x * x);
  const batKick = prog(frame, 11.65, 12.3, outExpo);
  const batX = 800 + batKick * 700;
  const batY = -200 + batFall * 1320 - Math.sin(batKick * Math.PI) * 500 - batKick * 300;
  // cable: entra serpenteando, ella lo agarra y lo lanza
  const handR = handWorld(pose, "R");
  const cabIn = prog(frame, 12.45, 13.0, outExpo);
  const grabbed = t >= 13.0 && t < 13.55;
  const thrown = prog(frame, 13.55, 14.1, outExpo);
  let plugX = 1250 - cabIn * (1250 - handR.x);
  let plugY = 900 + Math.sin(t * 9) * 20 * (1 - cabIn) + (handR.y - 900) * cabIn;
  if (grabbed) { plugX = handR.x; plugY = handR.y; }
  if (t >= 13.55) { plugX = handR.x - thrown * 900; plugY = handR.y - thrown * 900; }
  // descarga: cae junto a la mano izquierda y recibe un manotazo
  const handL = handWorld(pose, "L");
  const dlIn = prog(frame, 14.45, 15.1, outExpo);
  const swat = prog(frame, 15.28, 15.85, outExpo);
  const dlX = 230 - swat * 700;
  const dlY = -150 + dlIn * 950 - swat * 500;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Background seed="s3" hue="blue" drift={t * 30} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, height: 760, background: "linear-gradient(180deg,rgba(4,12,32,.55),rgba(4,12,32,.9))", borderTop: `3px solid ${C.cyan}` }} />
      {/* cable */}
      {t > 12.45 && t < 14.2 && (
        <>
          <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920, overflow: "visible" }}>
            <path d={`M ${plugX} ${plugY} C ${plugX + 200} ${plugY + 120 + Math.sin(t * 8) * 60}, ${plugX + 380} ${plugY - 80}, ${plugX + 700} ${plugY + 60}`} stroke="#1d2540" strokeWidth={22} fill="none" strokeLinecap="round" />
            <path d={`M ${plugX} ${plugY} C ${plugX + 200} ${plugY + 120 + Math.sin(t * 8) * 60}, ${plugX + 380} ${plugY - 80}, ${plugX + 700} ${plugY + 60}`} stroke="#3a4670" strokeWidth={8} fill="none" strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", left: plugX - 50, top: plugY - 50, transform: `rotate(${-90 + thrown * 540}deg)` }}>
            <Plug size={100} />
          </div>
        </>
      )}
      <Actor pose={pose} id="s3" />
      {/* batería */}
      {t > 10.95 && t < 12.4 && (
        <div style={{ position: "absolute", left: batX - 90, top: batY - 50, transform: `rotate(${batKick * 720 + (1 - batFall) * 20}deg)` }}>
          <Battery size={180} />
        </div>
      )}
      {t > 11.62 && t < 11.9 && <Impact x={760} y={1120} t={t - 11.62} />}
      {/* descarga */}
      {t > 14.45 && t < 16.0 && (
        <div style={{ position: "absolute", left: dlX - 70, top: dlY - 70, transform: `rotate(${swat * -600 + Math.sin(t * 6) * 8}deg)` }}>
          <DownloadApp size={140} />
        </div>
      )}
      {t > 15.28 && t < 15.55 && <Impact x={handL.x} y={handL.y} t={t - 15.28} />}
      {t > 13.5 && t < 13.75 && <Impact x={handR.x} y={handR.y} t={t - 13.5} />}
      {/* lista de "sin …" */}
      <div style={{ position: "absolute", left: 70, top: 230, display: "grid", gap: 16 }}>
        {CHIPS.map((c) => {
          const k = pop(frame, c.at, { damping: 12, stiffness: 220 });
          const strike = prog(frame, c.at + 0.12, c.at + 0.4, outExpo);
          return (
            <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 16, transform: `translateX(${(1 - k) * -700}px)`, opacity: t >= c.at ? 1 : 0 }}>
              <div style={{ position: "relative", width: 74, height: 74, borderRadius: 20, background: "#ff4d6d", display: "grid", placeItems: "center", boxShadow: "0 10px 24px rgba(0,0,0,.3)" }}>
                <svg width={40} height={40} viewBox="0 0 40 40"><path d={`M6 6 L${6 + 28 * strike} ${6 + 28 * strike} M34 6 L${34 - 28 * strike} ${6 + 28 * strike}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" /></svg>
              </div>
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 54, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.4)" }}>{c.label}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Golpe cómico: líneas radiales breves. */
const Impact: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  const k = Math.min(1, t / 0.25);
  return (
    <svg style={{ position: "absolute", left: x - 120, top: y - 120, width: 240, height: 240 }}>
      {new Array(8).fill(0).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1={120 + Math.cos(a) * (30 + k * 40)} y1={120 + Math.sin(a) * (30 + k * 40)} x2={120 + Math.cos(a) * (60 + k * 60)} y2={120 + Math.sin(a) * (60 + k * 60)} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" opacity={1 - k} />;
      })}
    </svg>
  );
};
