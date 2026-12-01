import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C } from "../theme";
import { T } from "../timing";
import { inOut, outExpo, pop, prog } from "../components/anim";
import { Plate } from "../components/Plate";
import { Person } from "../components/Person";
import { HandPhone } from "../components/HandPhone";
import { NfcWaves } from "../components/NfcWaves";
import { Kinetic } from "../components/Kinetic";

/** Escena 1 — mostrador comercial; un cliente acerca su celular a la placa. */
export const S1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  // cámara virtual: deriva lenta y luego acercamiento dinámico a la placa
  const push = prog(frame, 3.55, 4.6, inOut);
  const camScale = 1.02 + t * 0.012 + push * 0.5;
  const punch = t > T.celular ? Math.exp(-(t - T.celular) * 9) * Math.sin((t - T.celular) * 60) * 10 : 0;
  const plateX = 400;
  const plateTop = 640;
  const tapX = plateX + 40;
  const tapY = plateTop + 250;
  // mano entra al acercar
  const hand = prog(frame, 3.85, T.celular, outExpo);
  const lamps = [190, 540, 890];
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: C.navy }}>
      <AbsoluteFill style={{ transform: `translateY(${push * 95}px) scale(${camScale}) translate(${punch}px, ${punch * 0.4}px)`, transformOrigin: `${tapX}px ${tapY}px` }}>
        {/* pared con degradado y luz de ventana */}
        <AbsoluteFill style={{ background: "linear-gradient(180deg,#0b1d48 0%,#12307a 55%,#0b1d48 100%)" }} />
        <AbsoluteFill
          style={{
            background: `linear-gradient(115deg, transparent 0 30%, rgba(143,220,255,.10) 30% 40%, transparent 40% 52%, rgba(143,220,255,.08) 52% 58%, transparent 58%)`,
            transform: `translateX(${-t * 6}px)`,
          }}
        />
        {/* estantería al fondo (parallax lento) */}
        <div style={{ position: "absolute", left: 560, top: 420, width: 460, height: 420, transform: `translateX(${-t * 4}px)` }}>
          {[0, 1, 2].map((r) => (
            <div key={r} style={{ position: "absolute", left: 0, right: 0, top: r * 140 + 110, height: 14, borderRadius: 7, background: "#0a1838" }}>
              {[0, 1, 2, 3, 4].map((k) => (
                <div
                  key={k}
                  style={{
                    position: "absolute",
                    bottom: 14,
                    left: 20 + k * 88,
                    width: 56,
                    height: 60 + ((k + r) % 3) * 18,
                    borderRadius: 10,
                    background: ["#1c56c9", "#22c3ff", "#2f6bff", "#8fdcff", "#1570ff"][(k + r) % 5],
                    opacity: 0.55,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        {/* lámparas colgantes */}
        {lamps.map((lx, i) => {
          const sw = Math.sin(t * 1.6 + i) * 3;
          return (
            <div key={i} style={{ position: "absolute", left: lx, top: 0, transform: `rotate(${sw}deg)`, transformOrigin: "0 0" }}>
              <div style={{ position: "absolute", left: -2, top: 0, width: 4, height: 300, background: "#061026" }} />
              <div style={{ position: "absolute", left: -60, top: 296, width: 120, height: 56, borderRadius: "60px 60px 10px 10px", background: "#0a1838" }} />
              <div
                style={{
                  position: "absolute",
                  left: -170,
                  top: 340,
                  width: 340,
                  height: 520,
                  background: "radial-gradient(ellipse at 50% 0%, rgba(255,226,160,.32), transparent 70%)",
                  clipPath: "polygon(38% 0, 62% 0, 100% 100%, 0 100%)",
                }}
              />
              <div style={{ position: "absolute", left: -18, top: 340, width: 36, height: 20, borderRadius: 18, background: "#ffe6a6", boxShadow: "0 0 40px 18px rgba(255,220,140,.55)" }} />
            </div>
          );
        })}
        {/* mostrador */}
        <div style={{ position: "absolute", left: -60, right: -60, top: 1040, height: 30, borderRadius: 16, background: "linear-gradient(180deg,#e9f2ff,#9fb8e6)" }} />
        <div style={{ position: "absolute", left: -60, right: -60, top: 1066, height: 900, background: "linear-gradient(180deg,#132f73,#0a1a3d)" }} />
        <div style={{ position: "absolute", left: -60, right: -60, top: 1070, height: 6, background: C.cyan, boxShadow: `0 0 30px ${C.cyan}`, opacity: 0.8 }} />
        {[0, 1, 2, 3].map((k) => (
          <div key={k} style={{ position: "absolute", left: 30 + k * 260, top: 1120, width: 230, height: 560, borderRadius: 22, background: "linear-gradient(180deg,rgba(47,107,255,.22),rgba(10,26,61,.0))", border: "2px solid rgba(143,220,255,.14)" }} />
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, top: 1300, height: 4, background: "linear-gradient(90deg,transparent,rgba(34,195,255,.5),transparent)" }} />
        {/* objetos del mostrador */}
        <div style={{ position: "absolute", left: 90, top: 930, width: 110, height: 112, borderRadius: "14px 14px 20px 20px", background: "#e8f1ff" }}>
          <div style={{ position: "absolute", left: 14, top: -70, width: 82, height: 90, borderRadius: "50%", background: "#2fae6b" }} />
          <div style={{ position: "absolute", left: 30, top: -110, width: 54, height: 70, borderRadius: "50%", background: "#47c97f" }} />
        </div>
        <div style={{ position: "absolute", left: 640, top: 960, width: 170, height: 84, borderRadius: 16, background: "#0d1530", boxShadow: "inset 0 0 0 4px #24345f" }}>
          <div style={{ position: "absolute", left: 18, top: 16, width: 90, height: 26, borderRadius: 6, background: "#22c3ff", opacity: 0.7 }} />
        </div>
        {/* placa original sobre el mostrador */}
        <Plate name="google-blanca" width={380} x={plateX} y={plateTop} float={0} />
        {/* cliente */}
        <Person
          x={840}
          y={1110}
          scale={1.25}
          flip
          arm={interpolate(t, [0.4, 1.6], [0, 0.55], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: outExpo })}
          shirt="#2f6bff"
          hair="#2b1b12"
          hairStyle="long"
          skin="#e9b48f"
          bob={Math.sin(t * 2.2) * 4}
          blink={Math.floor(t * 30) % 96 < 4}
          smile={t > T.celular ? 1.6 : 1}
        />
        {/* mano con celular que toca la placa */}
        <HandPhone x={tapX + (1 - hand) * 640} y={tapY - 140 + (1 - hand) * 300} rotate={-28 + (1 - hand) * 22} scale={0.62} sleeve="#2f6bff" />
        <NfcWaves x={tapX} y={tapY} at={T.celular} size={520} />
      </AbsoluteFill>
      {/* destello en el contacto */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${tapX}px ${tapY - 100}px, rgba(143,220,255,.9), transparent 55%)`,
          opacity: interpolate(t, [T.celular, T.celular + 0.08, T.celular + 0.5], [0, 0.85, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          mixBlendMode: "screen",
        }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,12,32,.75) 0%, transparent 28%)" }} />
      <Kinetic
        top={250}
        size={92}
        words={[
          { text: "CONECTA", at: T.conectar },
          { text: "CON UN", at: 3.49 },
          { text: "", at: 0, br: true },
          { text: "SOLO", at: 3.71 },
          { text: "TOQUE", at: T.celular, color: C.cyan, size: 112 },
        ]}
      />
      {/* pista visual a los 0 s para que el primer fotograma ya diga algo */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 250,
          textAlign: "center",
          opacity: interpolate(t, [0, 0.2, 1.0, 1.16], [1, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          transform: `scale(${1 + pop(frame, 0) * 0.02})`,
        }}
      >
        <span style={{ fontFamily: "Poppins", fontWeight: 800, fontSize: 64, color: C.sky, letterSpacing: 4 }}>¿SABÍAS QUE…?</span>
      </div>
    </AbsoluteFill>
  );
};
