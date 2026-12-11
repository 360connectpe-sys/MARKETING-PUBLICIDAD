import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { BurgerBack, BurgerCounter, BurgerFront, COUNTER_TOP, FLOOR } from "../ui/Burger";
import { CAST, Toon } from "../characters/Toon";
import { Connecti } from "../characters/Connecti";
import { Confetti, cPose } from "../components/Extras";
import { Plate } from "../components/Plate";
import { BigPhone } from "../ui/Apps";
import { PromoNotif } from "../ui/Social";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { blinkAt } from "../components/talk";
import { C } from "../theme";
import { FPS } from "../timing";

const ENTER = 27.75; // se abre la puerta

/** Escena 6 — el cliente ve la nueva promo y regresa con sus amigos. */
export const S6Return: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const phoneOut = kf(t, [[27.5, 0], [27.85, 1]]);
  const door = kf(t, [[ENTER - 0.2, 0], [ENTER + 0.2, 1], [29.3, 1], [29.6, 0]]);
  const walker = (delay: number, toX: number) => {
    const u = t - ENTER - delay;
    return {
      x: kf(u, [[0, 935], [1.1, toX]]),
      y: kf(u, [[0, FLOOR + 10], [1.1, 1470]]),
      s: kf(u, [[0, 0.72], [1.1, 0.92]]),
      op: kf(u, [[0, 0], [0.15, 1]]),
      walking: u < 1.1,
    };
  };
  const crew = [
    { look: CAST.cliente4, id: "s6-a", d: 0, x: 600 },
    { look: CAST.cliente1, id: "s6-b", d: 0.22, x: 860 },
    { look: CAST.cliente2, id: "s6-c", d: 0.44, x: 380 },
  ];
  const owner = t > ENTER + 0.5;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${kf(t, [[26.85, 1.06], [29.65, 1.0]])})`, transformOrigin: "540px 1100px" }}>
        <BurgerBack door={door} drift={t * 10} />
        <Toon look={CAST.dueno} id="s6-owner" p={{ x: 330, y: 1300, scale: 0.92, armR: owner ? [150 + Math.sin(t * 12) * 15, -30] : [20, 10], handR: "open", armL: owner ? [140 - Math.sin(t * 12) * 15, 30] : [20, 10], handL: "open", face: owner ? "joy" : "smile", lookX: 0.8, bob: owner ? Math.abs(Math.sin(t * 8)) * -12 : 0, blink: blinkAt(t, 10) }} />
        <BurgerCounter tray={false} />
        {/* la placa de Instagram ya está en el mostrador */}
        <Plate name="instagram-b" width={260} x={560} y={COUNTER_TOP - 176} float={0} />
        {crew.map((c) => {
          const w = walker(c.d, c.x);
          if (t < ENTER + c.d) return null;
          return (
            <div key={c.id} style={{ opacity: w.op }}>
              <Toon look={c.look} id={c.id} p={{ x: w.x, y: w.y, scale: w.s, walk: w.walking ? t * 8.5 : 0, walkAmt: w.walking ? 1 : 0, armL: !w.walking ? [150, -20 + Math.sin(t * 10 + c.d * 9) * 15] : undefined, handL: "open", face: "joy", lookX: -0.6, blink: blinkAt(t, c.d * 10) }} />
            </div>
          );
        })}
        {/* Connecti celebra sobre el mostrador */}
        <Connecti idPrefix="s6c" pose={cPose(t, { x: 140, y: COUNTER_TOP + 4, scale: 0.42, eyes: "happy", smile: 1, armL: [160, -20 + Math.sin(t * 14) * 20], armR: [160, 20 - Math.sin(t * 14) * 20], handL: "open", handR: "open", hop: Math.max(0, Math.sin(t * 9)) * 40, squash: 1 + Math.cos(t * 9) * 0.04, waves: 1, glow: 0.7 })} />
        <BurgerFront />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,4,.75) 0%, rgba(20,8,4,.45) 16%, transparent 26%)" }} />
      {t > ENTER + 0.6 && <Confetti at={ENTER + 0.6} />}
      {/* el celular del cliente: notificación de la nueva promo */}
      {phoneOut < 1 && (
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${phoneOut * 1400 + (1 - pop(frame, 26.85, { damping: 15 })) * 1200}px)` }}>
          <AbsoluteFill style={{ background: "rgba(6,18,42,.55)", width: 1080, height: 1920 }} />
          <BigPhone x={310} y={420} w={460} rot={-2} glow={0.9}>
            <PromoNotif t={t - 26.95} />
          </BigPhone>
        </div>
      )}
      <Kinetic top={200} size={64} exitAt={27.6} words={[{ text: "AHORA SÍ", at: 26.9 }, { text: "", at: 0, br: true }, { text: "SE ENTERA", at: 27.01, color: C.yellow }]} />
      {t > ENTER && <Kinetic top={200} size={64} words={[{ text: "¡Y VUELVE", at: ENTER + 0.05 }, { text: "", at: 0, br: true }, { text: "CON SUS AMIGOS!", at: 28.3, color: C.cyan }]} />}
    </AbsoluteFill>
  );
};
