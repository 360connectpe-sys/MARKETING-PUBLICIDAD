import React from "react";
import { Dish, DishKind } from "./Dish";
import { Glyph } from "../components/BrandIcon";

/**
 * Página web de demostración para restaurantes (marcas ficticias). Los precios se muestran
 * siempre como "precio demo" y la promoción como "ejemplo".
 * Pantalla interior de 484 × 1000 px.
 */
export type ThemeName = "norteno" | "cafe" | "burger";

type Theme = {
  name: string;
  sub: string;
  bg: string;
  card: string;
  ink: string;
  muted: string;
  primary: string;
  onPrimary: string;
  font: string;
  upper: boolean;
  hero: DishKind;
  heroBg: string;
  cats: string[];
  items: { kind: DishKind; name: string; price: string }[];
  logo: React.ReactNode;
};

const flame = (c: string) => (
  <svg width={38} height={38} viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3 0-5 1-8z" fill={c} /></svg>
);
const cup = (c: string) => (
  <svg width={38} height={38} viewBox="0 0 24 24"><path d="M4 9h13v5a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6zM17 10h1.5a2.5 2.5 0 0 1 0 5H17" stroke={c} strokeWidth={2} fill="none" /><path d="M8 3c-1 2 1 3 0 5M12 3c-1 2 1 3 0 5" stroke={c} strokeWidth={1.6} fill="none" /></svg>
);
const bun = (c: string) => (
  <svg width={38} height={38} viewBox="0 0 24 24"><path d="M3 11a9 7 0 0 1 18 0zM3 13h18M4 16h16a4 3 0 0 1-4 3H8a4 3 0 0 1-4-3z" stroke={c} strokeWidth={2} fill="none" /></svg>
);

export const THEMES: Record<ThemeName, Theme> = {
  norteno: {
    name: "Sabor Norteño",
    sub: "Cocina norteña de autor",
    bg: "#fffaf3",
    card: "#ffffff",
    ink: "#2d1608",
    muted: "#8a6a55",
    primary: "#d9480f",
    onPrimary: "#fff",
    font: "Poppins, sans-serif",
    upper: false,
    hero: "ceviche",
    heroBg: "#ffe8d2",
    cats: ["Entradas", "Fondos", "Bebidas", "Postres"],
    items: [
      { kind: "ceviche", name: "Ceviche clásico", price: "S/ 35.00" },
      { kind: "lomo", name: "Lomo saltado", price: "S/ 38.00" },
      { kind: "arroz", name: "Arroz con pato", price: "S/ 42.00" },
      { kind: "chicha", name: "Chicha morada", price: "S/ 9.00" },
    ],
    logo: flame("#d9480f"),
  },
  cafe: {
    name: "Café Aroma",
    sub: "Café de especialidad",
    bg: "#f6efe6",
    card: "#fffaf3",
    ink: "#3b2a1f",
    muted: "#8c7461",
    primary: "#6f4e37",
    onPrimary: "#fff",
    font: "Georgia, 'DejaVu Serif', serif",
    upper: false,
    hero: "capuchino",
    heroBg: "#ead7c2",
    cats: ["Cafés", "Dulces", "Fríos", "Salados"],
    items: [
      { kind: "capuchino", name: "Capuchino", price: "S/ 12.00" },
      { kind: "croissant", name: "Croissant", price: "S/ 8.00" },
      { kind: "cheesecake", name: "Cheesecake", price: "S/ 14.00" },
      { kind: "frappe", name: "Frappé", price: "S/ 15.00" },
    ],
    logo: cup("#6f4e37"),
  },
  burger: {
    name: "BURGER LAB",
    sub: "SMASH BURGERS",
    bg: "#111111",
    card: "#1d1d1d",
    ink: "#ffffff",
    muted: "#a3a3a3",
    primary: "#facc15",
    onPrimary: "#111",
    font: "Poppins, sans-serif",
    upper: true,
    hero: "doble",
    heroBg: "#2a2a2a",
    cats: ["BURGERS", "PAPAS", "BEBIDAS", "COMBOS"],
    items: [
      { kind: "burger", name: "Clásica", price: "S/ 22.00" },
      { kind: "doble", name: "Doble queso", price: "S/ 29.00" },
      { kind: "papas", name: "Papas", price: "S/ 10.00" },
      { kind: "malteada", name: "Malteada", price: "S/ 14.00" },
    ],
    logo: bun("#facc15"),
  },
};

export type WebState = {
  scroll: number; // px desplazados
  cat: number; // categoría activa
  cart: number; // productos en el pedido
  pricePulse: number; // 0..1 resalta precios
  added: number; // índice del producto agregado (-1 ninguno)
  socialPulse: number;
  promoPulse: number;
  sheet: number; // 0..1 hoja inferior "tu pedido"
};

export const WebDemo: React.FC<{ theme: ThemeName; s: WebState; t: number }> = ({ theme, s, t }) => {
  const T = THEMES[theme];
  const up = (x: string) => (T.upper ? x.toUpperCase() : x);
  return (
    <div style={{ position: "absolute", inset: 0, background: T.bg, fontFamily: T.font, color: T.ink, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: -s.scroll }}>
        {/* cabecera */}
        <div style={{ height: 120, display: "flex", alignItems: "flex-end", padding: "0 24px 16px", gap: 12 }}>
          {T.logo}
          <div>
            <div style={{ fontWeight: 800, fontSize: 30, lineHeight: 1 }}>{T.name}</div>
            <div style={{ fontSize: 17, color: T.muted }}>{T.sub}</div>
          </div>
          <div style={{ marginLeft: "auto", position: "relative" }}>
            <svg width={40} height={40} viewBox="0 0 24 24"><path d="M3 4h2l2.5 11h11L21 7H6.2" stroke={T.ink} strokeWidth={2} fill="none" strokeLinecap="round" /><circle cx={9} cy={19} r={1.6} fill={T.ink} /><circle cx={17} cy={19} r={1.6} fill={T.ink} /></svg>
            {s.cart > 0 && (
              <div style={{ position: "absolute", right: -8, top: -8, width: 26, height: 26, borderRadius: 13, background: T.primary, color: T.onPrimary, fontSize: 16, fontWeight: 800, display: "grid", placeItems: "center" }}>{s.cart}</div>
            )}
          </div>
        </div>
        {/* portada */}
        <div style={{ margin: "0 20px", height: 300, borderRadius: 26, background: T.heroBg, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: -30, top: 20, transform: `rotate(${Math.sin(t * 0.8) * 3}deg)` }}>
            <Dish kind={T.hero} size={280} bg="transparent" />
          </div>
          <div style={{ position: "absolute", left: 24, top: 40, width: 220 }}>
            <div style={{ fontWeight: 800, fontSize: 34, lineHeight: 1.05 }}>{up("Bienvenido a la mesa")}</div>
            <div style={{ marginTop: 18, display: "inline-block", padding: "12px 22px", borderRadius: 999, background: T.primary, color: T.onPrimary, fontWeight: 700, fontSize: 20 }}>{up("Ver carta")}</div>
          </div>
          <div style={{ position: "absolute", left: 16, bottom: 14, padding: "4px 10px", borderRadius: 8, background: "rgba(0,0,0,.55)", color: "#fff", fontSize: 13, fontWeight: 700, fontFamily: "Poppins" }}>SITIO DE DEMOSTRACIÓN</div>
        </div>
        {/* categorías */}
        <div style={{ display: "flex", gap: 10, padding: "22px 20px 10px", overflow: "hidden" }}>
          {T.cats.map((c, i) => (
            <div key={c} style={{ padding: "10px 18px", borderRadius: 999, fontWeight: 700, fontSize: 19, whiteSpace: "nowrap", background: i === s.cat ? T.primary : T.card, color: i === s.cat ? T.onPrimary : T.ink, border: `2px solid ${i === s.cat ? T.primary : "rgba(128,128,128,.25)"}` }}>
              {c}
            </div>
          ))}
        </div>
        {/* productos */}
        <div style={{ padding: "8px 20px", display: "grid", gap: 14 }}>
          {T.items.map((it, i) => (
            <div key={it.name} style={{ display: "flex", gap: 14, alignItems: "center", padding: 12, borderRadius: 22, background: T.card, boxShadow: "0 6px 16px rgba(0,0,0,.08)", outline: s.added === i ? `3px solid ${T.primary}` : "none" }}>
              <Dish kind={it.kind} size={104} bg={T.heroBg} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 22 }}>{up(it.name)}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                  <span style={{ fontWeight: 800, fontSize: 21, color: T.primary, transform: `scale(${1 + 0.15 * s.pricePulse})`, display: "inline-block" }}>{it.price}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, padding: "2px 7px", borderRadius: 6, background: "rgba(128,128,128,.18)", color: T.muted, fontFamily: "Poppins" }}>PRECIO DEMO</span>
                </div>
              </div>
              <div style={{ width: 54, height: 54, borderRadius: 16, background: s.added === i ? "#22c55e" : T.primary, color: T.onPrimary, display: "grid", placeItems: "center", fontSize: 32, fontWeight: 800 }}>{s.added === i ? "✓" : "+"}</div>
            </div>
          ))}
        </div>
        {/* redes sociales */}
        <div style={{ margin: "26px 20px 0", padding: 22, borderRadius: 24, background: T.card }}>
          <div style={{ fontWeight: 800, fontSize: 24 }}>{up("Síguenos")}</div>
          <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
            {(["instagram", "facebook", "tiktok", "whatsapp"] as const).map((b, i) => (
              <div key={b} style={{ width: 70, height: 70, borderRadius: 20, display: "grid", placeItems: "center", background: { instagram: "linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)", facebook: "#0866FF", tiktok: "#010101", whatsapp: "#25D366" }[b], transform: `scale(${1 + 0.18 * s.socialPulse * Math.max(0, Math.sin(t * 10 - i))})` }}>
                <Glyph brand={b} size={40} />
              </div>
            ))}
          </div>
        </div>
        {/* promoción */}
        <div style={{ margin: "22px 20px 0", height: 200, borderRadius: 26, background: T.primary, color: T.onPrimary, position: "relative", overflow: "hidden", transform: `scale(${1 + 0.04 * s.promoPulse})` }}>
          <div style={{ position: "absolute", right: -20, bottom: -30 }}>
            <Dish kind={T.items[1].kind} size={220} bg="transparent" />
          </div>
          <div style={{ position: "absolute", left: 22, top: 22, width: 240 }}>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: 2, opacity: 0.85, fontFamily: "Poppins" }}>PROMOCIÓN DE EJEMPLO</div>
            <div style={{ fontWeight: 800, fontSize: 32, lineHeight: 1.05, marginTop: 6 }}>{up("Promo de la semana")}</div>
            <div style={{ marginTop: 10, fontSize: 17, opacity: 0.9 }}>{up("Configúrala a tu medida")}</div>
          </div>
        </div>
        <div style={{ height: 160 }} />
      </div>
      {/* barra inferior: pedido */}
      <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, height: 74, borderRadius: 22, background: T.primary, color: T.onPrimary, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", fontWeight: 800, fontSize: 22, transform: `translateY(${s.cart > 0 ? 0 : 120}px)` }}>
        <span>{up("Ver pedido")}</span>
        <span>({s.cart})</span>
      </div>
      {/* hoja "tu pedido" */}
      {s.sheet > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 360, borderRadius: "28px 28px 0 0", background: T.card, boxShadow: "0 -10px 40px rgba(0,0,0,.25)", transform: `translateY(${(1 - s.sheet) * 380}px)`, padding: 24 }}>
          <div style={{ width: 60, height: 6, borderRadius: 3, background: "rgba(128,128,128,.4)", margin: "0 auto 16px" }} />
          <div style={{ fontWeight: 800, fontSize: 26 }}>{up("Tu pedido")}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14 }}>
            <Dish kind={T.items[1].kind} size={70} bg={T.heroBg} />
            <div style={{ flex: 1, fontWeight: 700, fontSize: 20 }}>{up(T.items[1].name)} × 1</div>
          </div>
          <div style={{ marginTop: 20, height: 66, borderRadius: 18, background: T.primary, color: T.onPrimary, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 21 }}>{up("Pedir a la mesa")}</div>
          <div style={{ marginTop: 10, height: 60, borderRadius: 18, background: "#25D366", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontWeight: 700, fontSize: 19 }}>
            <Glyph brand="whatsapp" size={28} /> {up("Pedir por WhatsApp")}
          </div>
        </div>
      )}
    </div>
  );
};

/** Indicador de toque: círculo que se presiona y se expande. */
export const TapDot: React.FC<{ x: number; y: number; t: number; at: number }> = ({ x, y, t, at }) => {
  const d = t - at;
  if (d < -0.3 || d > 0.6) return null;
  const pre = d < 0 ? 1 + d / 0.3 : 1;
  const press = d >= 0 ? Math.max(0, 1 - d / 0.15) : 0;
  const ring = d >= 0 ? d / 0.6 : 0;
  return (
    <>
      <div style={{ position: "absolute", left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, background: "rgba(255,255,255,.85)", boxShadow: "0 0 0 6px rgba(0,0,0,.15)", opacity: pre * (1 - ring), transform: `scale(${1 - press * 0.25})` }} />
      {d >= 0 && <div style={{ position: "absolute", left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, border: "4px solid rgba(34,195,255,.9)", transform: `scale(${1 + ring * 1.6})`, opacity: 1 - ring }} />}
    </>
  );
};
