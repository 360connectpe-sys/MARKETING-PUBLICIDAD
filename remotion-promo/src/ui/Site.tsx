import React from "react";
import { Item, ItemKind, PhotoCard } from "./Items";
import { Glyph } from "../components/BrandIcon";

/** Página web de negocio, con temas intercambiables (logo, colores, tipografía, fotos). */
export type LogoKind = "chef" | "leaf" | "cart" | "scissors" | "hanger" | "cup" | "flower";
export type SiteTheme = {
  name: string;
  logo: LogoKind;
  primary: string; // botones y acentos
  dark: string; // cabecera / portada
  light: string; // fondo
  ink: string;
  font: string;
  hero: ItemKind;
  heroBg: string;
  products: ItemKind[];
  cardBg?: string;
};

export const THEMES: Record<string, SiteTheme> = {
  restaurante: { name: "Tu Restaurante", logo: "chef", primary: "#FFC107", dark: "#0B1F3B", light: "#f3f6fb", ink: "#0B1F3B", font: "Poppins, sans-serif", hero: "steak", heroBg: "linear-gradient(160deg,#3b2a20,#140d09)", products: ["burger", "pasta", "pizza"] },
  burger: { name: "Burger House", logo: "chef", primary: "#e63946", dark: "#111111", light: "#fff7ec", ink: "#111", font: "Poppins, sans-serif", hero: "burger", heroBg: "linear-gradient(160deg,#2a1d14,#0d0906)", products: ["burger", "fries", "juice"] },
  cafe: { name: "Café Central", logo: "cup", primary: "#a0663a", dark: "#2b1b12", light: "#f7efe6", ink: "#2b1b12", font: "Georgia, 'DejaVu Serif', serif", hero: "coffee", heroBg: "linear-gradient(160deg,#5a3a24,#1c120b)", products: ["coffee", "cake", "smoothie"] },
  barberia: { name: "Barber Club", logo: "scissors", primary: "#e63946", dark: "#0d0d0d", light: "#f4f4f4", ink: "#0d0d0d", font: "Inter, sans-serif", hero: "watch", heroBg: "linear-gradient(160deg,#222,#050505)", products: ["pump", "tube", "cream"] },
  tienda: { name: "Moda Urbana", logo: "hanger", primary: "#7c3aed", dark: "#2b1655", light: "#f6f2ff", ink: "#2b1655", font: "Poppins, sans-serif", hero: "hoodie", heroBg: "linear-gradient(160deg,#5b3aa8,#1d1040)", products: ["tshirt", "sneaker", "watch"], cardBg: "linear-gradient(160deg,#efe9ff,#d9cdfb)" },
  belleza: { name: "Bella Spa", logo: "flower", primary: "#e0679b", dark: "#5a2340", light: "#fff3f8", ink: "#5a2340", font: "Georgia, 'DejaVu Serif', serif", hero: "serum", heroBg: "linear-gradient(160deg,#f7c6da,#c4648f)", products: ["serum", "cream", "pump"], cardBg: "linear-gradient(160deg,#fff,#ffd6e7)" },
  verde: { name: "Tu Restaurante", logo: "leaf", primary: "#2fb36b", dark: "#0f2f22", light: "#f1faf4", ink: "#0f2f22", font: "Inter, sans-serif", hero: "pizza", heroBg: "linear-gradient(160deg,#284a33,#0b1a12)", products: ["pizza", "cake", "coffee"] },
};

export const LogoMark: React.FC<{ kind: LogoKind; size: number; color: string }> = ({ kind, size, color }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
    {kind === "chef" && <path d="M14 30 a8 8 0 0 1 -2 -15 a10 10 0 0 1 18 -4 a9 9 0 0 1 8 15 v12 h-24 z M14 36 h24" />}
    {kind === "leaf" && <path d="M10 38 C 10 18 24 8 40 8 C 40 26 30 38 10 38 Z M10 38 L 28 20" />}
    {kind === "cart" && <path d="M6 8 h6 l5 22 h20 l4 -14 H14 M20 38 a2 2 0 1 0 .1 0 M34 38 a2 2 0 1 0 .1 0" />}
    {kind === "scissors" && <path d="M14 38 a5 5 0 1 0 .1 0 M34 38 a5 5 0 1 0 .1 0 M17 34 L 36 8 M31 34 L 12 8" />}
    {kind === "hanger" && <path d="M24 14 a4 4 0 1 1 4 4 c0 2 -4 3 -4 6 L 6 36 h36 L 24 24" />}
    {kind === "cup" && <path d="M8 18 h26 v10 a10 10 0 0 1 -10 10 h-6 a10 10 0 0 1 -10 -10 z M34 21 h3 a4 4 0 0 1 0 8 h-3 M16 6 c-2 3 2 5 0 8 M24 6 c-2 3 2 5 0 8" />}
    {kind === "flower" && <path d="M24 24 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M24 19 c-4 -10 4 -12 0 0 M29 24 c10 -4 12 4 0 0 M24 29 c4 10 -4 12 0 0 M19 24 c-10 4 -12 -4 0 0 M24 30 v12" />}
  </svg>
);

const Bars: React.FC<{ w: number[]; c: string; h?: number; gap?: number }> = ({ w, c, h = 12, gap = 10 }) => (
  <div style={{ display: "grid", gap }}>{w.map((x, i) => <div key={i} style={{ width: `${x}%`, height: h, borderRadius: h / 2, background: c }} />)}</div>
);

/** Versión escritorio: 1280 × 800 (más alto con desplazamiento). */
export const SiteDesktop: React.FC<{ th: SiteTheme; scroll?: number; wa?: number; t: number; highlight?: number }> = ({ th, scroll = 0, wa = 0, t, highlight = -1 }) => (
  <div style={{ position: "absolute", inset: 0, background: th.light, fontFamily: th.font, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: -scroll }}>
      <div style={{ height: 96, background: th.dark, display: "flex", alignItems: "center", padding: "0 48px", gap: 16 }}>
        <LogoMark kind={th.logo} size={56} color={th.primary} />
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 30 }}>{th.name}</div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 26, alignItems: "center" }}>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 70, height: 8, borderRadius: 4, background: "rgba(255,255,255,.5)" }} />)}
          <div style={{ width: 130, height: 44, borderRadius: 22, background: th.primary }} />
        </div>
      </div>
      <div style={{ position: "relative", height: 420, background: th.heroBg, overflow: "hidden" }}>
        <div style={{ position: "absolute", right: 60, top: 10, transform: `rotate(${Math.sin(t * 0.8) * 2}deg) scale(${1 + Math.sin(t * 0.6) * 0.015})` }}>
          <Item kind={th.hero} size={430} />
        </div>
        <div style={{ position: "absolute", left: 70, top: 110 }}>
          <Bars w={[100, 70]} c="rgba(255,255,255,.85)" h={22} gap={14} />
          <div style={{ width: 420 }} />
          <div style={{ marginTop: 28, width: 190, height: 58, borderRadius: 29, background: th.primary }} />
        </div>
        <svg style={{ position: "absolute", left: 0, bottom: -2, width: 1280, height: 90 }} viewBox="0 0 1280 90" preserveAspectRatio="none">
          <path d="M0 60 Q 320 0 640 40 T 1280 30 L1280 90 L0 90 Z" fill={th.primary} />
          <path d="M0 76 Q 320 20 640 56 T 1280 48 L1280 90 L0 90 Z" fill={th.light} />
        </svg>
      </div>
      <div style={{ padding: "30px 70px 0", display: "flex", alignItems: "center" }}>
        <div style={{ width: 300, height: 18, borderRadius: 9, background: th.ink }} />
        <div style={{ marginLeft: "auto", width: 160, height: 40, borderRadius: 20, background: "rgba(0,0,0,.08)" }} />
      </div>
      <div style={{ display: "flex", gap: 30, padding: "26px 70px" }}>
        {th.products.map((k, i) => (
          <div key={i} style={{ flex: 1, borderRadius: 22, background: "#fff", boxShadow: highlight === i ? `0 0 0 6px ${th.primary}` : "0 10px 26px rgba(0,0,0,.1)", overflow: "hidden" }}>
            <PhotoCard kind={k} w={360} h={190} radius={0} bg={th.cardBg ?? th.heroBg} />
            <div style={{ padding: 20 }}>
              <Bars w={[80, 55]} c="rgba(0,0,0,.14)" />
              <div style={{ margin: "18px auto 0", width: 150, height: 40, borderRadius: 20, background: th.primary }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ height: 300 }} />
    </div>
    {wa > 0 && (
      <div style={{ position: "absolute", right: 40, bottom: 40, width: 96, height: 96, borderRadius: 48, background: "#25D366", display: "grid", placeItems: "center", boxShadow: `0 0 0 ${10 + Math.sin(t * 6) * 6}px rgba(37,211,102,.3), 0 14px 30px rgba(0,0,0,.35)`, transform: `scale(${wa})` }}>
        <Glyph brand="whatsapp" size={58} />
      </div>
    )}
  </div>
);

/** Versión celular: 480 × 1000 interno. */
export const SiteMobile: React.FC<{ th: SiteTheme; scroll?: number; wa?: number; t: number }> = ({ th, scroll = 0, wa = 0, t }) => (
  <div style={{ position: "absolute", inset: 0, background: th.light, fontFamily: th.font, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: -scroll }}>
      <div style={{ height: 120, background: th.dark, display: "flex", alignItems: "flex-end", padding: "0 26px 18px", gap: 12 }}>
        <LogoMark kind={th.logo} size={44} color={th.primary} />
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 28 }}>{th.name}</div>
        <div style={{ marginLeft: "auto", width: 70, height: 30, borderRadius: 15, background: th.primary }} />
      </div>
      <div style={{ position: "relative", height: 330, background: th.heroBg, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 40, top: 10 }}><Item kind={th.hero} size={380} /></div>
        <svg style={{ position: "absolute", left: 0, bottom: -2, width: 480, height: 60 }} viewBox="0 0 480 60" preserveAspectRatio="none">
          <path d="M0 40 Q 120 0 240 26 T 480 20 L480 60 L0 60 Z" fill={th.primary} />
          <path d="M0 50 Q 120 12 240 38 T 480 32 L480 60 L0 60 Z" fill={th.light} />
        </svg>
      </div>
      <div style={{ padding: "24px 26px 0" }}>
        <div style={{ width: 220, height: 16, borderRadius: 8, background: th.ink }} />
        <div style={{ width: 300, height: 10, borderRadius: 5, background: "rgba(0,0,0,.12)", marginTop: 12 }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, padding: "22px 26px" }}>
        {[...th.products, th.hero].map((k, i) => (
          <div key={i} style={{ borderRadius: 18, background: "#fff", overflow: "hidden", boxShadow: "0 8px 20px rgba(0,0,0,.1)" }}>
            <PhotoCard kind={k} w={200} h={130} radius={0} bg={th.cardBg ?? th.heroBg} />
            <div style={{ padding: 14 }}>
              <Bars w={[85, 60]} c="rgba(0,0,0,.13)" h={9} gap={8} />
              <div style={{ margin: "12px auto 0", width: 100, height: 28, borderRadius: 14, background: th.primary }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ height: 300 }} />
    </div>
    {wa > 0 && (
      <div style={{ position: "absolute", right: 22, bottom: 26, width: 86, height: 86, borderRadius: 43, background: "#25D366", display: "grid", placeItems: "center", boxShadow: `0 0 0 ${8 + Math.sin(t * 6) * 5}px rgba(37,211,102,.3), 0 10px 24px rgba(0,0,0,.35)`, transform: `scale(${wa})` }}>
        <Glyph brand="whatsapp" size={52} />
      </div>
    )}
  </div>
);
