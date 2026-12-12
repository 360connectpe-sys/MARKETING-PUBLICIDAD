import React from "react";
import QR_MATRIX from "../qr.json";

const M = QR_MATRIX as number[][];
export const QR_N = M.length;
const isFinder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c >= QR_N - 7) || (r >= QR_N - 7 && c < 7);

export type QrStyle = {
  fg?: string; // color de los módulos
  fg2?: string; // color de los ojos (patrones de posición)
  bg?: string;
  rounded?: boolean; // módulos redondeados
  logo?: React.ReactNode; // logo al centro (corrección de errores H)
  frame?: string; // color del marco/tarjeta
};

/**
 * QR real y escaneable (apunta a https://360connectpe.lat, corrección H) con zona de silencio de 4 módulos.
 * El patrón nunca cambia: solo cambian colores, forma de módulos y logo.
 */
export const Qr: React.FC<{ size: number; style?: QrStyle; reveal?: number; scan?: number; glow?: number }> = ({ size, style = {}, reveal = 1, scan, glow = 0 }) => {
  const { fg = "#0B1F3B", fg2, bg = "#ffffff", rounded = false, logo, frame } = style;
  const q = 4;
  const n = QR_N + q * 2;
  const cell = size / n;
  const eye = fg2 ?? fg;
  const finder = (r0: number, c0: number) => {
    const x = (c0 + q) * cell, y = (r0 + q) * cell;
    const R = rounded ? cell * 1.1 : 0;
    return (
      <g key={`${r0}-${c0}`}>
        <rect x={x} y={y} width={cell * 7} height={cell * 7} rx={R} fill={eye} />
        <rect x={x + cell} y={y + cell} width={cell * 5} height={cell * 5} rx={R * 0.7} fill={bg} />
        <rect x={x + cell * 2} y={y + cell * 2} width={cell * 3} height={cell * 3} rx={R * 0.5} fill={eye} />
      </g>
    );
  };
  return (
    <div style={{ position: "relative", width: size, height: size, borderRadius: size * 0.06, background: bg, boxShadow: `0 ${size * 0.05}px ${size * 0.12}px rgba(0,0,0,.35)${glow ? `, 0 0 ${80 * glow}px rgba(0,212,255,${0.8 * glow})` : ""}`, border: frame ? `${size * 0.02}px solid ${frame}` : undefined, overflow: "hidden" }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block" }}>
        {M.map((row, r) =>
          row.map((v, c) => {
            if (!v || isFinder(r, c)) return null;
            const k = (r * 7 + c * 13) % 23 / 23;
            if (k > reveal) return null;
            const x = (c + q) * cell, y = (r + q) * cell;
            return rounded ? <rect key={`${r}-${c}`} x={x + cell * 0.04} y={y + cell * 0.04} width={cell * 0.92} height={cell * 0.92} rx={cell * 0.38} fill={fg} /> : <rect key={`${r}-${c}`} x={x} y={y} width={cell + 0.4} height={cell + 0.4} fill={fg} />;
          }),
        )}
        {reveal > 0.05 && [finder(0, 0), finder(0, QR_N - 7), finder(QR_N - 7, 0)]}
      </svg>
      {logo && (
        <div style={{ position: "absolute", left: "50%", top: "50%", width: size * 0.24, height: size * 0.24, transform: "translate(-50%,-50%)", borderRadius: size * 0.04, background: bg, display: "grid", placeItems: "center", boxShadow: `0 0 0 ${size * 0.012}px ${bg}` }}>{logo}</div>
      )}
      {scan !== undefined && scan > 0 && scan < 1 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: size * (0.08 + 0.84 * scan), height: size * 0.018, background: "#00D4FF", boxShadow: "0 0 24px 6px rgba(0,212,255,.7)" }} />
      )}
    </div>
  );
};
