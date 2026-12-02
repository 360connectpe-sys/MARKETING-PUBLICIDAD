import React from "react";
import { Item, ItemKind } from "./Items";

/** Catálogo impreso/digital en vector: portada + doble página, con apertura animada. */
export type CatalogTheme = { cover: string; accent: string; page: string; ink: string; title: string; heroCover: ItemKind; items: ItemKind[]; photoBg: string; person?: "modelo" | "spa" };

export const CATALOGS: Record<"restaurante" | "moda" | "belleza", CatalogTheme> = {
  restaurante: { cover: "linear-gradient(160deg,#2b2f3a,#11141b)", accent: "#FFC107", page: "#f5f7fb", ink: "#1b1b2f", title: "MENÚ", heroCover: "steak", items: ["burger", "pasta", "chicken", "juice", "smoothie"], photoBg: "linear-gradient(160deg,#3a2a22,#16100c)" },
  moda: { cover: "linear-gradient(160deg,#7c3aed,#4c1d95)", accent: "#a78bfa", page: "#f8f6ff", ink: "#2b1655", title: "COLECCIÓN", heroCover: "bag", items: ["tshirt", "hoodie", "jeans", "sneaker", "watch"], photoBg: "linear-gradient(160deg,#f3efff,#ddd2fb)", person: "modelo" },
  belleza: { cover: "linear-gradient(160deg,#fbe1ec,#f0a8c8)", accent: "#e0679b", page: "#fff7fb", ink: "#5a2340", title: "BELLEZA", heroCover: "flower", items: ["serum", "cream", "pump", "tube", "cream"], photoBg: "linear-gradient(160deg,#fff,#ffe1ee)", person: "spa" },
};

/** Figura ilustrada (minimalista, sin rasgos realistas) para portadas de moda y belleza. */
const CoverFigure: React.FC<{ kind: "modelo" | "spa" }> = ({ kind }) => (
  <svg width={240} height={300} viewBox="0 0 240 300">
    {kind === "modelo" ? (
      <g>
        <path d="M 60 300 Q 64 190 120 186 Q 176 190 180 300 Z" fill="#fff" />
        <circle cx={120} cy={120} r={52} fill="#f2c9a6" />
        <path d="M 66 120 Q 60 60 120 58 Q 180 60 174 130 Q 160 90 120 88 Q 86 90 66 120 Z" fill="#5a3320" />
        <ellipse cx={120} cy={72} rx={92} ry={18} fill="#f2e3c2" />
        <path d="M 74 70 Q 120 20 166 70 Z" fill="#f2e3c2" />
        <rect x={84} y={110} width={30} height={16} rx={8} fill="#1b1b2f" />
        <rect x={126} y={110} width={30} height={16} rx={8} fill="#1b1b2f" />
        <path d="M 104 146 Q 120 158 136 146" stroke="#b5533c" strokeWidth={5} fill="none" strokeLinecap="round" />
        <rect x={170} y={210} width={56} height={70} rx={6} fill="#c8915a" />
      </g>
    ) : (
      <g>
        <path d="M 60 300 Q 64 200 120 196 Q 176 200 180 300 Z" fill="#fde3ee" />
        <circle cx={120} cy={140} r={56} fill="#f2c9a6" />
        <path d="M 60 120 Q 60 50 120 48 Q 180 50 180 120 Q 170 84 120 82 Q 70 84 60 120 Z" fill="#fff" />
        <path d="M 92 140 q 10 -8 20 0 M 128 140 q 10 -8 20 0" stroke="#5a2340" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M 106 164 Q 120 174 134 164" stroke="#b5533c" strokeWidth={5} fill="none" strokeLinecap="round" />
        <ellipse cx={176} cy={220} rx={26} ry={12} fill="#5bc57f" transform="rotate(-30 176 220)" />
      </g>
    )}
  </svg>
);

/** open: 0 cerrado (solo portada) … 1 abierto (doble página). variant cambia colores/estilo. */
export const CatalogBook: React.FC<{ th: CatalogTheme; open: number; w: number; accent?: string; swap?: number; tags?: number }> = ({ th, open, w, accent, swap = 0, tags = 0 }) => {
  const h = w * 0.68;
  const pw = w / 2;
  const ac = accent ?? th.accent;
  const items = swap > 0.5 ? [...th.items].reverse() : th.items;
  const Page: React.FC<{ side: "L" | "R" }> = ({ side }) => (
    <div style={{ position: "absolute", left: side === "L" ? 0 : pw, top: 0, width: pw, height: h, background: th.page, borderRadius: side === "L" ? "14px 0 0 14px" : "0 14px 14px 0", padding: pw * 0.07, boxSizing: "border-box", display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: side === "L" ? "1.3fr 1fr" : "1fr 1fr", gap: pw * 0.05, boxShadow: side === "L" ? "inset -16px 0 24px rgba(0,0,0,.12)" : "inset 16px 0 24px rgba(0,0,0,.12)" }}>
      {(side === "L" ? items.slice(0, 3) : items.slice(2, 6)).map((k, i) => (
        <div key={i} style={{ position: "relative", borderRadius: 10, background: th.photoBg, overflow: "hidden", gridColumn: side === "L" && i === 0 ? "1 / span 2" : undefined, display: "grid", placeItems: "center" }}>
          <Item kind={k} size={side === "L" && i === 0 ? pw * 0.62 : pw * 0.34} />
          <div style={{ position: "absolute", left: 8, bottom: 8, width: "55%", height: 8, borderRadius: 4, background: ac }} />
          {tags > 0 && <div style={{ position: "absolute", right: 6, top: 6, padding: "3px 8px", borderRadius: 8, background: ac, color: "#fff", fontFamily: "Inter", fontWeight: 800, fontSize: pw * 0.045, transform: `scale(${tags})` }}>PRECIO</div>}
        </div>
      ))}
    </div>
  );
  return (
    <div style={{ position: "relative", width: w, height: h, transform: `translateX(${(-w / 4) * (1 - open)}px)` }}>
      <div style={{ position: "absolute", left: 6 + pw * (1 - open), top: 14, width: pw + pw * open, height: h, borderRadius: 14, background: "rgba(0,0,0,.35)", filter: "blur(10px)" }} />
      {open > 0.02 && (
        <>
          <Page side="L" />
          <Page side="R" />
        </>
      )}
      {/* portada que gira sobre el lomo */}
      <div style={{ position: "absolute", left: pw, top: 0, width: pw, height: h, transformOrigin: "0 50%", transform: `perspective(1600px) rotateY(${-open * 178}deg)`, backfaceVisibility: "hidden", borderRadius: "0 14px 14px 0", overflow: "hidden", background: th.cover, boxShadow: "0 20px 40px rgba(0,0,0,.4)" }}>
        <div style={{ position: "absolute", left: -20, top: -10, width: pw * 0.6, height: pw * 0.25, background: ac, transform: "rotate(-24deg)", opacity: 0.9 }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: pw * 0.18, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: pw * 0.12, color: th.person === "spa" ? th.ink : "#fff", letterSpacing: 2 }}>{th.title}</div>
        <div style={{ position: "absolute", left: "50%", bottom: 0, transform: "translateX(-50%)" }}>
          {th.person ? <CoverFigure kind={th.person} /> : <Item kind={th.heroCover} size={pw * 0.9} />}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: pw * 0.06, height: 10, background: ac }} />
      </div>
    </div>
  );
};
