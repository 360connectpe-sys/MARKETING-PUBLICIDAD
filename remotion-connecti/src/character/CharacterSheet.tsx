import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BASE_POSE, Connecti, Pose } from "./Connecti";
import { Fonts } from "../components/Fonts";

export const SHEET_POSES: { name: string; pose: Partial<Pose> }[] = [
  { name: "Neutral", pose: {} },
  { name: "Habla (A)", pose: { mouthOpen: 0.85, mouthWide: 0.6, browL: 0.3, browR: 0.3 } },
  { name: "Saludo", pose: { armR: [165, -25], handR: "open", eyes: "happy", smile: 1, mouthOpen: 0.4, lean: 4 } },
  { name: "Señala", pose: { armR: [100, -10], handR: "point", browR: 0.6, smile: 0.8, lookX: 0.6 } },
  { name: "Piensa", pose: { armL: [150, -135], handL: "fist", lookX: -0.6, lookY: -0.8, browTilt: 0.6, smile: 0, browL: 0.4 } },
  { name: "Sorpresa", pose: { eyes: "wide", browL: 1, browR: 1, mouthOpen: 0.7, mouthWide: 0.1, armL: [110, 30], armR: [110, 30], handL: "open", handR: "open" } },
  { name: "Guiño", pose: { blinkL: 1, eyes: "normal", armR: [150, -60], handR: "thumb", smile: 1, browR: 0.5 } },
  { name: "Apagada", pose: { screenOn: 0, waves: 0, squash: 0.95 } },
];

export const CharacterSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#eaf2ff,#cfe0ff)", fontFamily: "Poppins" }}>
    <Fonts />
    <div style={{ position: "absolute", left: 60, top: 40, fontSize: 56, fontWeight: 800, color: "#0a1a3d" }}>Connecti · hoja de personaje</div>
    <Img src={staticFile("img/connecti-referencia.jpg")} style={{ position: "absolute", right: 50, top: 30, height: 300, borderRadius: 20 }} />
    {SHEET_POSES.map((s, i) => (
      <React.Fragment key={s.name}>
        <Connecti idPrefix={`sheet${i}`} pose={{ ...BASE_POSE, ...s.pose, x: 150 + (i % 4) * 340, y: 560 + Math.floor(i / 4) * 460, scale: 0.72 }} />
        <div style={{ position: "absolute", left: 50 + (i % 4) * 340, width: 200, textAlign: "center", top: 575 + Math.floor(i / 4) * 460, fontSize: 28, fontWeight: 700, color: "#0a1a3d" }}>{s.name}</div>
      </React.Fragment>
    ))}
  </AbsoluteFill>
);
