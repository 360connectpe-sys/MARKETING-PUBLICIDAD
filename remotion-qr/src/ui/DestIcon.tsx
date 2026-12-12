import React from "react";
import { BrandBadge } from "../components/BrandIcon";

/** Ícono redondeado de cada destino del QR. */
export const DestIcon: React.FC<{ k: string; size: number }> = ({ k, size }) => {
  if (k === "whatsapp" || k === "instagram" || k === "tiktok" || k === "google") return <BrandBadge brand={k} size={size} style={{ border: "4px solid #fff" }} />;
  const bg = k === "web" ? "#0D8CFF" : k === "catalogo" ? "#e65100" : "#5d4037";
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.26, background: bg, display: "grid", placeItems: "center", border: "4px solid #fff", boxShadow: `0 ${size * 0.12}px ${size * 0.3}px rgba(0,0,0,.35)` }}>
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        {k === "web" && <><circle cx={12} cy={12} r={9} /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></>}
        {k === "catalogo" && <><rect x={3} y={3} width={7} height={7} rx={1.5} /><rect x={14} y={3} width={7} height={7} rx={1.5} /><rect x={3} y={14} width={7} height={7} rx={1.5} /><rect x={14} y={14} width={7} height={7} rx={1.5} /></>}
        {k === "carta" && <><path d="M6 3h12v18H6z" /><path d="M9 8h6M9 12h6M9 16h4" /></>}
      </svg>
    </div>
  );
};
