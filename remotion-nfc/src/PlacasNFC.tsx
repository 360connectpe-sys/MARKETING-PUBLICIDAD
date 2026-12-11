import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Fonts } from "./components/Fonts";
import { Captions } from "./components/Captions";
import { SceneWindow } from "./components/SceneWindow";
import { SoundEffects } from "./components/Sfx";
import { Glyph } from "./components/BrandIcon";
import { pop } from "./components/anim";
import { blinkAt } from "./components/talk";
import { FPS, S, TOTAL_SECONDS } from "./timing";
import { C } from "./theme";
import { S1Problem } from "./scenes/S1Problem";
import { ProductScene } from "./scenes/ProductScene";
import { S6Nfc } from "./scenes/S6Nfc";
import { S7Close } from "./scenes/S7Close";
import { GoogleReview, InstaProfile, TikTokFeed, WhatsChat } from "./ui/Apps";
import { CAST, Toon } from "./characters/Toon";

/** Dueño del restaurante que recibe el mensaje de WhatsApp. */
const OwnerNotice: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = pop(frame, 16.75, { damping: 14 });
  if (t < 16.6) return null;
  const got = t > 17.55;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${(1 - k) * 600}px)` }}>
      <div style={{ position: "absolute", left: 560, top: 640, width: 460, height: 460, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,.45), transparent 70%)" }} />
      <Toon look={CAST.emprendedor} id="s5-owner" p={{ x: 800, y: 1320, scale: 0.9, flip: true, armR: [60, -110], handR: "phone", phoneScreen: "#25D366", armL: got ? [150, -30] : [20, 10], handL: got ? "open" : "ball", face: got ? "grin" : "smile", lookX: 0.4, lookY: 0.5, blink: blinkAt(t, 7) }} />
      {got && (
        <div style={{ position: "absolute", left: 470, top: 450, width: 480, padding: "16px 20px", borderRadius: 22, background: "#fff", border: "4px solid #1b1b2f", boxShadow: "0 12px 30px rgba(0,0,0,.3)", display: "flex", gap: 12, alignItems: "center", transform: `scale(${pop(frame, 17.55, { damping: 11 })})`, transformOrigin: "70% 100%" }}>
          <div style={{ width: 70, height: 70, borderRadius: 18, background: "#25D366", display: "grid", placeItems: "center", flex: "none" }}>
            <Glyph brand="whatsapp" size={46} color="#fff" />
          </div>
          <div style={{ fontFamily: "Inter", lineHeight: 1.15 }}>
            <div style={{ fontWeight: 800, fontSize: 30, color: C.navy }}>Nuevo pedido</div>
            <div style={{ fontSize: 24, color: "#555" }}>«Hola, quiero hacer un pedido»</div>
          </div>
        </div>
      )}
    </div>
  );
};

export const PlacasNFC: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Fonts />
      <SceneWindow from={0} to={S.s2 - 0.12} exit="zoom">
        <S1Problem />
      </SceneWindow>
      <SceneWindow from={S.s2 - 0.12} to={S.s3 - 0.12} enter="zoom" exit="whip">
        <ProductScene set="negocio" start={S.s2} tap={4.9} plate={{ name: "google-blanca", w: 330, y: 760 }} client={CAST.cliente4} clientId="s2-cli" App={GoogleReview}
          title={[{ text: "CONSIGUE", at: 4.12 }, { text: "MÁS RESEÑAS", at: 4.74, color: C.yellow }]}
          banner={{ title: "Etiqueta NFC detectada", sub: "Abriendo Google Reseñas", icon: <Glyph brand="google" size={50} /> }} />
      </SceneWindow>
      <SceneWindow from={S.s3 - 0.12} to={S.s4 - 0.12} enter="whip" exit="whip">
        <ProductScene set="ropa" start={S.s3} tap={8.0} plate={{ name: "instagram-b", w: 380, y: 800 }} client={CAST.cliente1} clientId="s3-cli" App={InstaProfile}
          title={[{ text: "MÁS", at: 7.32 }, { text: "SEGUIDORES", at: 8.04, color: C.cyan }]}
          banner={{ title: "Etiqueta NFC detectada", sub: "Abriendo Instagram", icon: <Glyph brand="instagram" size={50} /> }} />
      </SceneWindow>
      <SceneWindow from={S.s4 - 0.12} to={S.s5 - 0.12} enter="whip" exit="whip">
        <ProductScene set="cafe" start={S.s4} tap={11.5} plate={{ name: "tiktok", w: 360, y: 770 }} client={CAST.cliente2} clientId="s4-cli" App={TikTokFeed}
          title={[{ text: "CONECTA", at: 10.84 }, { text: "", at: 0, br: true }, { text: "CON MÁS PERSONAS", at: 11.54, color: C.cyan }]}
          banner={{ title: "Etiqueta NFC detectada", sub: "Abriendo TikTok", icon: <Glyph brand="tiktok" size={50} /> }} />
      </SceneWindow>
      <SceneWindow from={S.s5 - 0.12} to={S.s6 - 0.12} enter="whip" exit="zoom">
        <ProductScene set="restaurante" start={S.s5} tap={15.0} plate={{ name: "whatsapp", w: 360, y: 770 }} client={CAST.cliente3} clientId="s5-cli" App={WhatsChat}
          title={[{ text: "RECIBE MÁS", at: 14.36 }, { text: "", at: 0, br: true }, { text: "CONSULTAS Y PEDIDOS", at: 14.81, color: "#25D366" }]}
          banner={{ title: "Etiqueta NFC detectada", sub: "Abriendo WhatsApp", icon: <Glyph brand="whatsapp" size={50} /> }}
          extra={<OwnerNotice />} appUntil={16.55} />
      </SceneWindow>
      <SceneWindow from={S.s6 - 0.12} to={S.s7 - 0.15} enter="zoom" exit="zoom">
        <S6Nfc />
      </SceneWindow>
      <SceneWindow from={S.s7 - 0.15} to={TOTAL_SECONDS + 1} enter="radial">
        <S7Close />
      </SceneWindow>
      <CutFlash />
      <Captions />
      {/* Narración original intacta + música (CC BY 3.0) + efectos */}
      <Audio src={staticFile("audio/narracion.wav")} volume={1.26} />
      <Audio src={staticFile("audio/musica.wav")} volume={(fr) => interpolate(fr / FPS, [0, 0.4, 26.0, 26.5, TOTAL_SECONDS], [0, 0.1, 0.1, 0.2, 0.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      <SoundEffects />
    </AbsoluteFill>
  );
};

const CUTS = [S.s2 - 0.12, S.s3 - 0.12, S.s4 - 0.12, S.s5 - 0.12, S.s6 - 0.12, S.s7 - 0.15];
const CutFlash: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CUTS.find((x) => t >= x - 0.08 && t < x + 0.4);
  if (c === undefined) return null;
  const k = (t - (c - 0.08)) / 0.48;
  return <AbsoluteFill style={{ background: `linear-gradient(110deg, transparent ${k * 140 - 40}%, rgba(0,212,255,.55) ${k * 140 - 25}%, rgba(255,255,255,.85) ${k * 140 - 20}%, transparent ${k * 140 - 5}%)`, mixBlendMode: "screen" }} />;
};
