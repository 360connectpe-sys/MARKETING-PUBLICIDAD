import React from "react";
import { Img, staticFile } from "remotion";
import { Cup } from "./Screens";

/** Logos de marcas ficticias para los ejemplos de QR personalizados. */
export const BizLogo: React.FC<{ k: "resto" | "barber" | "tienda" | "cafe" | "360"; s: number }> = ({ k, s }) => {
  if (k === "cafe") return <Cup s={s} />;
  if (k === "360") return <Img src={staticFile("img/logo.png")} style={{ width: s * 1.05, objectFit: "contain" }} />;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {k === "resto" && <><circle cx={12} cy={12} r={10.5} fill="#b91c1c" /><path d="M8 6v5a1.5 1.5 0 0 0 3 0V6M9.5 11v7M15 6c-1.5 1-1.5 5 0 6v6" stroke="#fff" strokeWidth={1.6} /></>}
      {k === "barber" && <><circle cx={12} cy={12} r={10.5} fill="#111" /><circle cx={8.5} cy={16} r={2} stroke="#fff" strokeWidth={1.5} /><circle cx={15.5} cy={16} r={2} stroke="#fff" strokeWidth={1.5} /><path d="M9.8 14.5 L16 6M14.2 14.5 L8 6" stroke="#fff" strokeWidth={1.5} /></>}
      {k === "tienda" && <><circle cx={12} cy={12} r={10.5} fill="#7c3aed" /><path d="M7 9h10l-1 9H8z" stroke="#fff" strokeWidth={1.6} /><path d="M9.5 9V8a2.5 2.5 0 0 1 5 0v1" stroke="#fff" strokeWidth={1.6} /></>}
    </svg>
  );
};
