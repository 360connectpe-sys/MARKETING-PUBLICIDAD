import React from "react";
import { Glyph, GoogleG } from "../components/BrandIcon";

/** Pantallas (480 × 1000) de los destinos del QR para el negocio ficticio "Café Aroma". */
const F = "Inter, sans-serif";
const INK = "#1b1b2f";
const Cup: React.FC<{ s: number; c?: string }> = ({ s, c = "#6d4c41" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M18 34 L72 34 L66 84 Q64 92 56 92 L34 92 Q26 92 24 84 Z" fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M72 44 Q90 44 88 58 Q86 70 70 70" fill="none" stroke={INK} strokeWidth={5} />
    <rect x={22} y={40} width={46} height={14} fill={c} />
    <path d="M36 12 Q30 20 38 26 M50 8 Q44 18 52 26" stroke="#9aa5b8" strokeWidth={4} fill="none" strokeLinecap="round" />
  </svg>
);
export { Cup };
const Top: React.FC<{ title: string; bg: string; fg?: string; icon?: React.ReactNode }> = ({ title, bg, fg = "#fff", icon }) => (
  <div style={{ height: 150, background: bg, color: fg, display: "flex", alignItems: "flex-end", gap: 14, padding: "0 24px 20px", fontFamily: F, fontWeight: 800, fontSize: 30 }}>{icon}{title}</div>
);

export const WaScreen: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, background: "#ece5dd", fontFamily: F }}>
    <Top title="Café Aroma" bg="#075E54" icon={<div style={{ width: 54, height: 54, borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center" }}><Cup s={40} /></div>} />
    <div style={{ padding: 20, display: "grid", gap: 14 }}>
      <div style={{ justifySelf: "start", maxWidth: 360, padding: "14px 18px", borderRadius: 18, background: "#fff", fontSize: 24, opacity: t > 0.1 ? 1 : 0 }}>¡Hola! Bienvenido a Café Aroma</div>
      {t > 0.35 && <div style={{ justifySelf: "end", maxWidth: 360, padding: "14px 18px", borderRadius: 18, background: "#dcf8c6", fontSize: 24, transform: `scale(${Math.min(1, (t - 0.35) * 6)})`, transformOrigin: "100% 100%" }}>Quiero hacer un pedido ✓✓</div>}
    </div>
  </div>
);
export const IgScreen: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: F }}>
    <div style={{ height: 110 }} />
    <div style={{ padding: "0 24px", fontWeight: 800, fontSize: 30 }}>cafe.aroma</div>
    <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "20px 24px" }}>
      <div style={{ width: 120, height: 120, borderRadius: "50%", padding: 5, background: "conic-gradient(#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)" }}><div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center" }}><Cup s={70} /></div></div>
      <div style={{ display: "flex", gap: 20, textAlign: "center" }}>{[["86", "posts"], [t > 0.4 ? "1.241" : "1.240", "seguidores"], ["210", "seguidos"]].map(([a, b]) => <div key={b}><div style={{ fontWeight: 800, fontSize: 28 }}>{a}</div><div style={{ fontSize: 19, color: "#666" }}>{b}</div></div>)}</div>
    </div>
    <div style={{ margin: "0 24px", height: 66, borderRadius: 14, background: t > 0.4 ? "#efefef" : "#0095f6", color: t > 0.4 ? "#111" : "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 28 }}>{t > 0.4 ? "Siguiendo ✓" : "Seguir"}</div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 5, padding: "20px 5px" }}>{[...Array(9)].map((_, i) => <div key={i} style={{ height: 150, background: ["#d7b899", "#8d6e63", "#f3e5d8", "#bcaaa4", "#a1887f", "#efebe9"][i % 6], display: "grid", placeItems: "center" }}><Cup s={70} /></div>)}</div>
  </div>
);
export const TtScreen: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: F, textAlign: "center" }}>
    <div style={{ height: 120 }} />
    <div style={{ width: 120, height: 120, margin: "0 auto", borderRadius: "50%", background: "#f3e5d8", display: "grid", placeItems: "center", border: "4px solid #111" }}><Cup s={74} /></div>
    <div style={{ fontWeight: 800, fontSize: 30, marginTop: 12 }}>@cafe.aroma</div>
    <div style={{ display: "flex", justifyContent: "center", gap: 30, margin: "12px 0", fontSize: 20, color: "#555" }}><span><b style={{ color: "#111" }}>320</b> Siguiendo</span><span><b style={{ color: "#111" }}>8.4 K</b> Seguidores</span></div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 4, padding: "10px 4px" }}>{[...Array(6)].map((_, i) => (
      <div key={i} style={{ height: 230, background: ["#3e2723", "#5d4037", "#4e342e"][i % 3], position: "relative", display: "grid", placeItems: "center" }}>
        <div style={{ width: 0, height: 0, borderLeft: "34px solid rgba(255,255,255,.9)", borderTop: "22px solid transparent", borderBottom: "22px solid transparent", transform: `scale(${i === 0 ? 1 + 0.1 * Math.sin(t * 10) : 1})` }} />
        <div style={{ position: "absolute", left: 8, bottom: 6, color: "#fff", fontSize: 18, fontWeight: 700 }}>▷ {(1.2 + i * 0.7).toFixed(1)} K</div>
      </div>
    ))}</div>
  </div>
);
export const GoogleScreen: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: F }}>
    <div style={{ height: 110 }} />
    <div style={{ margin: "0 22px", height: 64, borderRadius: 32, border: "2px solid #dfe1e5", display: "flex", alignItems: "center", gap: 14, padding: "0 20px", fontSize: 26 }}><GoogleG size={34} /> Café Aroma</div>
    <div style={{ margin: 22, height: 220, borderRadius: 18, background: "linear-gradient(160deg,#d7b899,#8d6e63)", display: "grid", placeItems: "center" }}><Cup s={140} /></div>
    <div style={{ padding: "0 22px" }}>
      <div style={{ fontWeight: 800, fontSize: 34 }}>Café Aroma</div>
      <div style={{ fontSize: 22, color: "#5f6368", margin: "6px 0 14px" }}>Cafetería · Abierto</div>
      <div style={{ display: "flex", gap: 6 }}>{[0, 1, 2, 3, 4].map((i) => <svg key={i} width={50} height={50} viewBox="0 0 24 24" style={{ opacity: t > 0.15 + i * 0.08 ? 1 : 0.2 }}><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z" fill="#FBBC05" /></svg>)}</div>
      <div style={{ marginTop: 22, height: 70, borderRadius: 35, background: "#1a73e8", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 28 }}>Escribir una reseña</div>
    </div>
  </div>
);
export const WebScreen: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, background: "#faf6f1", fontFamily: F, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: -t * 120 }}>
      <div style={{ height: 120, background: "#3e2723", color: "#fff", display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 24px 18px", fontWeight: 800, fontSize: 28 }}><span>Café Aroma</span><span style={{ fontSize: 34 }}>≡</span></div>
      <div style={{ height: 380, background: "linear-gradient(160deg,#8d6e63,#3e2723)", color: "#fff", padding: 30, display: "grid", alignContent: "center", gap: 14 }}>
        <div style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 48, lineHeight: 1.05 }}>El mejor café<br />de la ciudad</div>
        <div style={{ width: 220, height: 60, borderRadius: 30, background: "#ffb74d", color: "#3e2723", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 24 }}>Ver carta</div>
      </div>
      {["Nosotros", "Ubicación", "Horarios"].map((s) => <div key={s} style={{ margin: 20, padding: 24, borderRadius: 16, background: "#fff", fontWeight: 800, fontSize: 26, boxShadow: "0 4px 12px rgba(0,0,0,.08)" }}>{s}<div style={{ height: 12, width: "80%", background: "#eee", borderRadius: 6, marginTop: 12 }} /><div style={{ height: 12, width: "60%", background: "#eee", borderRadius: 6, marginTop: 8 }} /></div>)}
    </div>
  </div>
);
const PRODUCTS = [["Café en grano", "#6d4c41"], ["Taza Aroma", "#0D8CFF"], ["Prensa francesa", "#455a64"], ["Pack regalo", "#e65100"]];
export const CatalogScreen: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, background: "#f4f6fb", fontFamily: F }}>
    <Top title="Catálogo de productos" bg="#0B1F3B" />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, padding: 18 }}>
      {PRODUCTS.map(([n, c], i) => (
        <div key={n} style={{ borderRadius: 18, background: "#fff", padding: 12, boxShadow: "0 6px 14px rgba(0,0,0,.1)", transform: `translateY(${Math.max(0, 1 - (t - i * 0.08) * 5) * 60}px)`, opacity: Math.min(1, Math.max(0, (t - i * 0.08) * 5)) }}>
          <div style={{ height: 150, borderRadius: 12, background: c, display: "grid", placeItems: "center" }}><Cup s={90} c={c} /></div>
          <div style={{ fontWeight: 800, fontSize: 22, marginTop: 10 }}>{n}</div>
          <div style={{ marginTop: 8, height: 40, borderRadius: 10, background: "#25D366", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 18 }}>Consultar</div>
        </div>
      ))}
    </div>
  </div>
);
const MENU = [["Espresso", "Clásico"], ["Capuchino", "Cremoso"], ["Latte", "Suave"], ["Frappé", "Helado"], ["Torta de chocolate", "Postre"], ["Sándwich", "Salado"]];
export const MenuScreen: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, background: "#fffaf3", fontFamily: F }}>
    <Top title="Carta digital" bg="#5d4037" />
    <div style={{ display: "flex", gap: 10, padding: "16px 18px" }}>{["Bebidas", "Postres", "Salados"].map((c, i) => <div key={c} style={{ padding: "8px 16px", borderRadius: 20, background: i === 0 ? "#5d4037" : "#efe3d6", color: i === 0 ? "#fff" : "#5d4037", fontWeight: 800, fontSize: 20 }}>{c}</div>)}</div>
    {MENU.map(([n, d], i) => (
      <div key={n} style={{ display: "flex", alignItems: "center", gap: 16, margin: "0 18px 12px", padding: 14, borderRadius: 16, background: "#fff", boxShadow: "0 4px 10px rgba(0,0,0,.06)", opacity: Math.min(1, Math.max(0, (t - i * 0.05) * 6)) }}>
        <div style={{ width: 70, height: 70, borderRadius: 14, background: "#efe3d6", display: "grid", placeItems: "center" }}><Cup s={52} /></div>
        <div><div style={{ fontWeight: 800, fontSize: 24 }}>{n}</div><div style={{ fontSize: 19, color: "#8d6e63" }}>{d}</div></div>
      </div>
    ))}
  </div>
);
export const DESTS = [
  { key: "whatsapp", label: "WhatsApp", at: 15.47, color: "#25D366", Screen: WaScreen },
  { key: "instagram", label: "Instagram", at: 16.11, color: "#d62976", Screen: IgScreen },
  { key: "tiktok", label: "TikTok", at: 16.82, color: "#111111", Screen: TtScreen },
  { key: "google", label: "Reseñas de Google", at: 17.34, color: "#1a73e8", Screen: GoogleScreen },
  { key: "web", label: "Página web", at: 18.44, color: "#0D8CFF", Screen: WebScreen },
  { key: "catalogo", label: "Catálogo de productos", at: 19.26, color: "#e65100", Screen: CatalogScreen },
  { key: "carta", label: "Carta digital", at: 20.45, color: "#5d4037", Screen: MenuScreen },
] as const;
export { Glyph };
