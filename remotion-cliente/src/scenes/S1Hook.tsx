import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { BurgerBack, BurgerCounter, BurgerFront, FLOOR } from "../ui/Burger";
import { CAST, Toon } from "../characters/Toon";
import { Connecti } from "../characters/Connecti";
import { cPose, Siren, Stamp } from "../components/Extras";
import { pop } from "../components/anim";
import { blinkAt } from "../components/talk";
import { FPS } from "../timing";

/** Escena 1 — el cliente sale feliz… y Connecti da la alarma: ¡cliente perdido! */
export const S1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  // cliente: camina de la caja hacia la puerta y sale
  const cx = kf(t, [[0, 470], [2.9, 930]]);
  const cy = kf(t, [[0, 1480], [2.9, FLOOR + 10]]);
  const cs = kf(t, [[0, 0.95], [2.9, 0.78]]);
  const gone = kf(t, [[3.0, 1], [3.4, 0]]);
  const door = kf(t, [[2.5, 0], [2.9, 1], [3.5, 1], [3.9, 0]]);
  // cámara: plano general → acercamiento rápido hacia la puerta
  const zoom = kf(t, [[1.55, 1], [1.95, 1.32]]);
  const cK = pop(frame, 1.05, { damping: 12, stiffness: 170 });
  const alarm = t > 1.2 ? 0.5 + 0.5 * Math.sin(t * 14) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "820px 1180px" }}>
        <BurgerBack door={door} drift={t * 10} />
        <Toon look={CAST.dueno} id="s1-owner" p={{ x: 400, y: 1310, scale: 0.92, armR: [kf(t, [[0, 20], [0.4, 150], [1.2, 150], [1.5, 20]]), Math.sin(t * 14) * 25 - 20], handR: "open", face: t < 1.6 ? "happy" : "o", lookX: 0.8, worry: kf(t, [[1.6, 0], [2.2, 0.5]]), blink: blinkAt(t, 3) }} />
        <BurgerCounter />
        {t > 0.95 && (
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${(1 - cK) * -700}px)` }}>
            <Connecti idPrefix="s1c" pose={cPose(t, { x: 640, y: 1046, scale: 0.5, eyes: "wide", browL: 0.9, browR: 0.9, browTilt: 1, smile: -0.6, armR: [kf(t, [[1.2, 30], [1.45, 120]]), -10], handR: "point", armL: [kf(t, [[1.2, 20], [1.45, 140]]), 30 + Math.sin(t * 16) * 20], handL: "open", hop: Math.abs(Math.sin(t * 9)) * 14, waves: 1, glow: 0.3 })} />
            <Siren x={640} y={1046 - 0.5 * 545 + 8} size={80} on={kf(t, [[1.15, 0], [1.3, 1]])} />
          </div>
        )}
        {gone > 0 && (
          <div style={{ opacity: gone }}>
            <Toon look={CAST.cliente4} id="s1-cli" p={{ x: cx, y: cy, scale: cs, walk: t * 8.5, walkAmt: 1, armL: [150, -40], handL: "thumb", armR: [24, 10], face: "happy", lookX: 0.6, blink: blinkAt(t, 1) }} />
          </div>
        )}
        <BurgerFront />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,4,.75) 0%, rgba(20,8,4,.45) 16%, transparent 26%)" }} />
      {/* alarma roja */}
      <AbsoluteFill style={{ boxShadow: `inset 0 0 ${120 + 80 * alarm}px rgba(255,0,0,${0.55 * alarm})`, background: `rgba(255,0,0,${0.08 * alarm})` }} />
      <Stamp text="¡CLIENTE PERDIDO!" at={1.22} top={200} size={86} />
      {t > 2.0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 410, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 64, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.6)", opacity: kf(t, [[2.0, 0], [2.2, 1]]), transform: `translateY(${kf(t, [[2.0, 30], [2.3, 0]])}px)` }}>
          ¡Y NI TE DISTE CUENTA!
        </div>
      )}
    </AbsoluteFill>
  );
};
