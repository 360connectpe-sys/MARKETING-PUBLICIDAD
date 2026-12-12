import React from "react";
import { AbsoluteFill } from "remotion";
import { Qr, QrStyle } from "./ui/Qr";
import { BizLogo } from "./ui/Logos";
const T: [QrStyle, any?][] = [[{ fg: "#000" }], [{ fg: "#0D8CFF", fg2: "#0B1F3B" }], [{ fg: "#0B1F3B", fg2: "#0D8CFF", rounded: true }], [{ fg: "#4c1d95", fg2: "#111" }], [{ fg: "#991b1b" }, "resto"], [{ fg: "#111", rounded: true }, "barber"], [{ fg: "#6d28d9", fg2: "#111" }, "tienda"], [{ fg: "#4e342e", rounded: true }, "cafe"], [{ fg: "#0B1F3B", fg2: "#0D8CFF", rounded: true }, "360"]];
export const QrTest: React.FC = () => (
  <AbsoluteFill style={{ background: "#888", display: "grid", gridTemplateColumns: "repeat(3, 360px)", gap: 0 }}>
    {T.map(([s, l], i) => <div key={i} style={{ width: 360, height: 360, display: "grid", placeItems: "center" }}><Qr size={330} style={{ ...s, logo: l ? <BizLogo k={l} s={l === "360" ? 76 : 66} /> : undefined }} /></div>)}
  </AbsoluteFill>
);
