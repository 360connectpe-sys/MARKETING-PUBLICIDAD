import React from "react";
import { useCurrentFrame } from "remotion";
import { C, BODY as FONT } from "../theme";
import { CAPTIONS, FPS } from "../timing";

/** Subtítulos dinámicos sincronizados palabra por palabra, dentro de la zona segura. */
/** Palabras importantes: se resaltan en amarillo. */
const KEY = new Set(["dinero", "imprimir", "qr", "dinámicos", "dinámico", "actualizar", "imprimirlos", "enlace", "mismo", "personalízalo", "colores", "logo", "panel", "estadísticas", "9", "soles", "90", "céntimos", "digital", "perú", "prueba", "gratuita", "7", "días", "360", "connect"]);

export const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const line = CAPTIONS.find((l) => t >= l.words[0].t - 0.05 && t < l.end);
  if (!line) return null;
  const start = line.words[0].t;
  const appear = Math.min(1, (t - start + 0.05) / 0.18);
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 150,
        top: 1228,
        display: "flex",
        justifyContent: "center",
        opacity: appear,
        transform: `translateY(${(1 - appear) * 16}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "4px 14px",
          padding: "10px 24px",
          borderRadius: 26,
          background: "rgba(4,12,32,.72)",
          border: "2px solid rgba(34,195,255,.25)",
          boxShadow: "0 18px 40px rgba(0,0,0,.35)",
          maxWidth: 850,
        }}
      >
        {line.words.map((w, i) => {
          const next = line.words[i + 1]?.t ?? line.end;
          const active = t >= w.t && t < next;
          const said = t >= w.t;
          const key = KEY.has(w.w.toLowerCase().replace(/[¡!¿?,.]/g, ""));
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 44,
                lineHeight: 1.25,
                color: active ? C.navy : said ? (key ? C.yellow : C.white) : "rgba(255,255,255,.45)",
                background: active ? (key ? C.yellow : C.cyan) : "transparent",
                borderRadius: 12,
                padding: "0 8px",
                margin: "0 -8px",
                transform: `scale(${active ? 1.06 : 1})`,
              }}
            >
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
