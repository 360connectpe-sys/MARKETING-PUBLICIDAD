import React from "react";
import { siFacebook, siGoogle, siInstagram, siTiktok, siWhatsapp } from "simple-icons";

// Íconos oficiales (Simple Icons, CC0) en los colores de cada marca.
export type Brand = "instagram" | "facebook" | "tiktok" | "whatsapp" | "google";
const DATA = {
  instagram: { path: siInstagram.path, bg: "linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5 100%)", fg: "#fff" },
  facebook: { path: siFacebook.path, bg: "#0866FF", fg: "#fff" },
  tiktok: { path: siTiktok.path, bg: "#010101", fg: "#fff" },
  whatsapp: { path: siWhatsapp.path, bg: "#25D366", fg: "#fff" },
  google: { path: siGoogle.path, bg: "#ffffff", fg: "#4285F4" },
};
export const BRAND_NAME: Record<Brand, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  whatsapp: "WhatsApp",
  google: "Google",
};

export const Glyph: React.FC<{ brand: Brand; size: number; color?: string }> = ({ brand, size, color }) => {
  if (brand === "google") return <GoogleG size={size} />;
  if (brand === "tiktok" && !color) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24">
        <path d={DATA.tiktok.path} fill="#25F4EE" transform="translate(-0.7,-0.5)" />
        <path d={DATA.tiktok.path} fill="#FE2C55" transform="translate(0.7,0.5)" />
        <path d={DATA.tiktok.path} fill="#fff" />
      </svg>
    );
  }
  if (brand === "instagram" && !color) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24">
        <defs><linearGradient id="ig-g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#feda75" /><stop offset=".3" stopColor="#fa7e1e" /><stop offset=".55" stopColor="#d62976" /><stop offset=".8" stopColor="#962fbf" /><stop offset="1" stopColor="#4f5bd5" /></linearGradient></defs>
        <path d={DATA.instagram.path} fill="url(#ig-g)" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d={DATA[brand].path} fill={color ?? DATA[brand].fg} />
    </svg>
  );
};

/** "G" de Google a cuatro colores. */
export const GoogleG: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

/** Ficha redondeada con el ícono de la marca. */
export const BrandBadge: React.FC<{ brand: Brand; size: number; style?: React.CSSProperties }> = ({ brand, size, style }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.26,
      background: DATA[brand].bg,
      display: "grid",
      placeItems: "center",
      boxShadow: `0 ${size * 0.12}px ${size * 0.3}px rgba(0,0,0,.35), inset 0 0 0 ${Math.max(2, size * 0.02)}px rgba(255,255,255,.18)`,
      ...style,
    }}
  >
    <Glyph brand={brand} size={size * 0.58} color={brand === "instagram" ? "#fff" : undefined} />
  </div>
);
