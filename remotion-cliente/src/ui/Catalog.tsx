import React from "react";
import { Plate, PlateName } from "../components/Plate";

/** Inventario completo de modelos (fotos originales sin fondo) y su proporción ancho/alto. */
export const MODELS: { name: PlateName; ar: number; label: string }[] = [
  { name: "google-blanca", ar: 615 / 830, label: "Google · blanca" },
  { name: "google-negra", ar: 613 / 831, label: "Google · negra" },
  { name: "google-tarjetas", ar: 906 / 638, label: "Google · tarjetas" },
  { name: "google-feedback", ar: 856 / 576, label: "Google · feedback" },
  { name: "google-negra-cuadrada", ar: 856 / 574, label: "Google · negra cuadrada" },
  { name: "instagram-a", ar: 858 / 576, label: "Instagram · A" },
  { name: "instagram-b", ar: 857 / 576, label: "Instagram · B" },
  { name: "tiktok", ar: 741 / 773, label: "TikTok" },
  { name: "whatsapp", ar: 740 / 770, label: "WhatsApp" },
];
const AR = Object.fromEntries(MODELS.map((m) => [m.name, m.ar])) as Record<PlateName, number>;

/** Coloca un modelo centrado en (cx, cy) dentro de una caja máxima w×h, sin deformarlo. */
export const Fit: React.FC<{ name: PlateName; cx: number; cy: number; w: number; h: number; k?: number; phase?: number; float?: number }> = ({ name, cx, cy, w, h, k = 1, phase = 0, float = 3 }) => {
  const ar = AR[name];
  const width = Math.min(w, h * ar);
  const height = width / ar;
  return <Plate name={name} width={width} x={cx} y={cy - height / 2 + (1 - k) * 160} opacity={Math.min(1, k * 1.6)} scale={0.7 + 0.3 * k} float={float} phase={phase} />;
};

/** Cuadrícula 3×3 con los 9 modelos. */
export const GRID: PlateName[] = ["google-blanca", "google-negra", "google-tarjetas", "google-feedback", "google-negra-cuadrada", "instagram-a", "instagram-b", "tiktok", "whatsapp"];
export const PlateGrid: React.FC<{ top: number; rowH: number; cellW?: number; ks: (i: number) => number }> = ({ top, rowH, cellW = 310, ks }) => (
  <>
    {GRID.map((n, i) => (
      <Fit key={n} name={n} cx={540 + ((i % 3) - 1) * (cellW + 20)} cy={top + Math.floor(i / 3) * rowH + rowH / 2} w={cellW} h={rowH - 24} k={ks(i)} phase={i * 0.9} />
    ))}
  </>
);
