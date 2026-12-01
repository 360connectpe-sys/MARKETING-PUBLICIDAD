import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Camera, ChairBack, Dust, RestaurantBack, Table } from "../world/Restaurant";
import { CAST, Person } from "../characters/Person";
import { NfcWaves } from "../components/NfcWaves";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { C, FONT } from "../theme";
import { FPS } from "../timing";

/** Escena 8 — otro día: el mismo cliente regresa, la propietaria lo recibe y vuelve a tocar la placa. */
export const S8Return: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cx = kf(t, [[54.13, 520], [56.2, 560], [57.6, 720], [59.0, 680], [61.1, 660]]);
  const zoom = kf(t, [[54.13, 0.9], [56.2, 0.95], [57.6, 1.0], [58.6, 1.4], [61.1, 1.25]]);
  const door = kf(t, [[54.4, 0], [54.8, 1], [55.8, 1], [56.2, 0]]);
  // Diego entra y camina a su mesa
  const dx = kf(t, [[54.8, 300], [55.7, 470], [56.4, 470], [57.2, 760]]);
  const walking = (t > 54.8 && t < 55.7) || (t > 56.4 && t < 57.2);
  const sit = kf(t, [[57.2, 0], [57.6, 1]]);
  // Lucía sale a recibirlo
  const lx = kf(t, [[54.5, 1050], [55.5, 700], [56.6, 700], [57.5, 1060]]);
  const lWalk = (t > 54.5 && t < 55.5) || (t > 56.6 && t < 57.5);
  const greet = t > 55.5 && t < 56.6;
  const tap = 58.45;
  const armR: [number, number] = [kf(t, [[57.7, 15], [58.0, 80], [58.4, 118]]), kf(t, [[57.7, 10], [58.0, -55], [58.4, -10]])];
  return (
    <AbsoluteFill>
      <Camera cx={cx} cy={1060} zoom={zoom}>
        <RestaurantBack t={t} doorOpen={door} />
        <ChairBack x={760} y={1000} />
        <Table x={760} y={1190} plateGlow={t > tap ? Math.max(0.3, 1 - (t - tap) / 1.5) : 0}>
          <Person
            look={CAST.diego}
            id="s8-diego"
            b={{ x: dx, y: 1370, scale: 1, flip: t > 57.2 || (t > 55.6 && t < 56.4), walk: walking ? t * 9 : 0, walkAmt: walking ? 1 : 0, sit, armR: t > 57.6 ? armR : greet ? [150, -30] : undefined, hold: t > 57.75 ? "phone" : "none", smile: 1, laugh: greet ? 0.6 : 0, blink: Math.floor(t * 30) % 90 < 4, lookX: t > 57.7 ? 0.7 : 0, lookY: t > 57.7 ? 0.7 : 0 }}
          />
        </Table>
        <Person look={CAST.lucia} id="s8-lucia" b={{ x: lx, y: 1450, scale: 1.02, flip: t < 56.6, walk: lWalk ? t * 8 : 0, walkAmt: lWalk ? 1 : 0, armR: greet ? [150, Math.sin(t * 12) * 25 - 20] : [15, 10], smile: 1, laugh: greet ? 0.5 : 0, lookX: 0.6 }} />
        <NfcWaves x={612} y={1080} at={tap} size={260} />
        {t > 59.3 &&
          [0, 1, 2].map((i) => {
            const k = (t - 59.3 - i * 0.25) / 1.4;
            if (k < 0 || k > 1) return null;
            return (
              <svg key={i} width={64} height={64} viewBox="0 0 24 24" style={{ position: "absolute", left: 640 + i * 70, top: 900 - k * 240, opacity: 1 - k }}>
                <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.4 1.1 4.1 2.4C11.2 6.1 12.6 5 14.6 5 18 5 20.1 8.4 18.6 11.8 16.5 16.4 12 21 12 21z" fill="#ff5c7a" />
              </svg>
            );
          })}
        <Dust t={t} seed="s8" />
      </Camera>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,10,30,.75) 0%, transparent 26%)" }} />
      {/* "otro día" */}
      {t < 56.0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", transform: `scale(${pop(frame, 54.15)})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 28px", borderRadius: 999, background: "rgba(255,255,255,.95)", fontFamily: FONT, fontWeight: 800, fontSize: 38, color: "#0a1a3d" }}>
            <svg width={44} height={44} viewBox="0 0 24 24"><circle cx={12} cy={12} r={5} fill="#f59e0b" />{[...Array(8)].map((_, i) => <line key={i} x1={12 + Math.cos(i * 0.785 + t) * 8} y1={12 + Math.sin(i * 0.785 + t) * 8} x2={12 + Math.cos(i * 0.785 + t) * 11} y2={12 + Math.sin(i * 0.785 + t) * 11} stroke="#f59e0b" strokeWidth={2} strokeLinecap="round" />)}</svg>
            Días después…
          </div>
        </div>
      )}
      <Kinetic top={200} size={66} words={[{ text: "CREA EXPERIENCIAS", at: 57.78 }, { text: "", at: 0, br: true }, { text: "QUE INVITEN", at: 58.34, color: C.sky }, { text: "A REGRESAR.", at: 59.52, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
