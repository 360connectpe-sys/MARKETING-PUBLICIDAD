import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Set } from "../ui/Sets";
import { CAST, Toon } from "../characters/Toon";
import { BASE_POSE, Connecti } from "../characters/Connecti";
import { BigPhone, LinkOpen, NfcBanner } from "../ui/Apps";
import { Plate } from "../components/Plate";
import { NfcWaves, NfcGlyph } from "../components/NfcWaves";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { blinkAt, talkAt } from "../components/talk";
import { C } from "../theme";
import { FPS } from "../timing";

/** Escena 6 — sin apps: Jimmy acerca su celular a la placa que señala Connecti. */
export const S6Nfc: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const zoom = kf(t, [[20.0, 1], [20.6, 1.4]]);
  const phoneX = kf(t, [[20.35, 1200], [20.95, 610]]);
  const tap = 20.95;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "540px 820px" }}>
        <Set kind="estudio" />
        {/* pedestal con la placa */}
        <div style={{ position: "absolute", left: 540 - 170, top: 1010, width: 340, height: 70, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(0,212,255,.7), rgba(13,140,255,.2) 60%, transparent 75%)" }} />
        <div style={{ position: "absolute", left: 540 - 140, top: 1020, width: 280, height: 200, background: "linear-gradient(180deg,#1d5fc4,#0B1F3B)", border: "5px solid #1b1b2f", borderRadius: "0 0 20px 20px" }} />
        <Plate name="google-negra" width={280} x={540} y={700} float={4} />
        <NfcWaves x={540} y={850} at={tap} until={tap + 1.0} size={320} />
        <Toon look={CAST.jimmy} id="s6-jimmy" p={{ x: 200, y: 1330, scale: 0.95, armR: [60, -110], handR: "phone", phoneScreen: "#0D8CFF", armL: [kf(t, [[18.4, 20], [18.8, 110]]), -30], handL: "open", face: "smile", talk: talkAt(t), lookX: 0.6, blink: blinkAt(t, 3) }} />
        <Connecti idPrefix="s6c" pose={{ ...BASE_POSE, x: 880, y: 1300, scale: 0.75, flip: true, armR: [kf(t, [[18.6, 20], [18.9, 95]]), -5], handR: "point", lookX: -0.6, eyes: t > tap + 0.2 ? "happy" : "normal", smile: 1, waves: 0.6 + 0.4 * Math.sin(t * 6), mouthOpen: 0, browL: 0.5, browR: 0.5 }} />
      </AbsoluteFill>
      {/* celular que se acerca a la placa (plano detalle) */}
      {t > 20.3 && (
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${phoneX - 610}px) rotate(${kf(t, [[20.35, 14], [20.95, -4]])}deg)`, transformOrigin: "700px 900px" }}>
          <BigPhone x={600} y={560} w={320} glow={t > tap ? 1 : 0.4}>
            {t > tap + 0.4 ? <LinkOpen t={t - tap - 0.4} /> : <div style={{ position: "absolute", inset: 0, background: `linear-gradient(160deg, ${C.blue}, ${C.navy})`, display: "grid", placeItems: "center" }}><NfcGlyph size={170} color="#fff" progress={((t * 1.5) % 1) + 0.01} /></div>}
          </BigPhone>
        </div>
      )}
      {t > tap + 0.15 && <NfcBanner k={pop(frame, tap + 0.15, { damping: 13 })} title="Etiqueta NFC detectada" sub="Abriendo enlace…" icon={<NfcGlyph size={54} color={C.blue} />} top={410} />}
      {/* sin descargar aplicaciones */}
      {t < 20.1 && (
        <div style={{ position: "absolute", left: 540 - 80, top: 360, width: 160, height: 160, borderRadius: 40, background: "#fff", border: "5px solid #1b1b2f", display: "grid", placeItems: "center", transform: `scale(${pop(frame, 18.4, { damping: 10 })})` }}>
          <svg width={110} height={110} viewBox="0 0 100 100">
            <rect x={30} y={10} width={40} height={78} rx={8} fill="none" stroke="#1b1b2f" strokeWidth={6} />
            <path d="M50 26 v28 m-11 -11 l11 11 l11 -11" stroke={C.blue} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <line x1={14} y1={14} x2={14 + 72 * kf(t, [[18.7, 0], [19.0, 1]])} y2={14 + 72 * kf(t, [[18.7, 0], [19.0, 1]])} stroke="#ef4444" strokeWidth={9} strokeLinecap="round" />
          </svg>
        </div>
      )}
      <Kinetic top={200} size={66} exitAt={20.0} words={[{ text: "SIN DESCARGAR", at: 18.24 }, { text: "", at: 0, br: true }, { text: "APLICACIONES", at: 18.46, color: C.yellow }]} />
      <Kinetic top={200} size={70} words={[{ text: "SOLO ACERCA", at: 20.11 }, { text: "", at: 0, br: true }, { text: "Y CONECTA", at: 21.53, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
