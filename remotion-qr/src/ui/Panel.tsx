import React from "react";
import { Img, staticFile } from "remotion";
import { Qr } from "./Qr";
import { DestIcon } from "./DestIcon";

/**
 * Panel de clientes de 360 Connect (recreado a partir de la captura real del sistema):
 * cabecera azul oscuro con el logo y el negocio, tarjetas blancas redondeadas y acentos azules.
 */
const F = "Inter, sans-serif";
const NAVY = "#0f1f3d";

export const PanelHeader: React.FC<{ biz: string }> = ({ biz }) => (
  <div style={{ height: 86, background: NAVY, display: "flex", alignItems: "center", gap: 18, padding: "0 22px" }}>
    <div style={{ padding: "6px 12px", borderRadius: 12, background: "#fff" }}><Img src={staticFile("img/logo.png")} style={{ height: 34, display: "block" }} /></div>
    <div style={{ color: "#fff", fontFamily: "Poppins", fontWeight: 800, fontSize: 28 }}>{biz}</div>
  </div>
);

/** Tarjeta "Mis QR" con el destino editable. step: 0 ver · 1 editando · 2 nuevo destino · 3 guardado */
export const QrEditCard: React.FC<{ step: number; pressEdit: boolean; pressSave: boolean }> = ({ step, pressEdit, pressSave }) => {
  const dest = step >= 2 ? { k: "catalogo", n: "Catálogo digital" } : { k: "whatsapp", n: "WhatsApp" };
  return (
    <div style={{ position: "absolute", inset: 0, background: "#eef3fb", fontFamily: F }}>
      <PanelHeader biz="Café Aroma" />
      <div style={{ padding: "18px 22px 6px", fontWeight: 800, fontSize: 26, color: NAVY }}>Mis QR</div>
      <div style={{ margin: "0 22px", padding: 20, borderRadius: 22, background: "#fff", boxShadow: "0 8px 20px rgba(15,31,61,.08)", display: "flex", gap: 20 }}>
        <Qr size={130} />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontWeight: 800, fontSize: 26, color: NAVY }}>QR Mostrador</div>
            <div style={{ padding: "4px 12px", borderRadius: 999, background: "#dcfce7", color: "#15803d", fontWeight: 800, fontSize: 18 }}>● Activo</div>
          </div>
          <div style={{ marginTop: 12, fontSize: 19, color: "#64748b", fontWeight: 700 }}>{step >= 2 ? "Nuevo destino" : "Destino actual"}</div>
          <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 14, border: `3px solid ${step === 1 || step === 2 ? "#0D8CFF" : "#e2e8f0"}`, background: step === 1 ? "#f0f7ff" : "#fff" }}>
            <DestIcon k={dest.k} size={40} />
            <div style={{ fontWeight: 800, fontSize: 24, color: NAVY }}>{dest.n}</div>
            {step === 1 && <div style={{ marginLeft: "auto", color: "#0D8CFF", fontWeight: 900 }}>▾</div>}
          </div>
          <div style={{ marginTop: 14, display: "flex", gap: 12 }}>
            {step < 1 ? (
              <div style={{ padding: "10px 22px", borderRadius: 12, background: "#0D8CFF", color: "#fff", fontWeight: 800, fontSize: 22, transform: `scale(${pressEdit ? 0.92 : 1})` }}>Editar</div>
            ) : step < 3 ? (
              <div style={{ padding: "10px 22px", borderRadius: 12, background: "#16a34a", color: "#fff", fontWeight: 800, fontSize: 22, transform: `scale(${pressSave ? 0.92 : 1})` }}>Guardar</div>
            ) : (
              <div style={{ padding: "10px 22px", borderRadius: 12, background: "#dcfce7", color: "#15803d", fontWeight: 800, fontSize: 22 }}>✓ Guardado</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/** Monitor de escritorio. */
export const Monitor: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <div style={{ position: "relative", width: w, height: h + 120 }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, borderRadius: 26, background: "#111827", border: "6px solid #1b1b2f", padding: 16, boxShadow: "0 30px 60px rgba(0,0,0,.45), 0 0 50px rgba(0,212,255,.25)" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
        {children}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(125deg, rgba(255,255,255,.16) 0 22%, transparent 22% 100%)", pointerEvents: "none" }} />
      </div>
    </div>
    <div style={{ position: "absolute", left: w / 2 - 40, top: h, width: 80, height: 90, background: "linear-gradient(90deg,#9aa5b8,#cbd5e1)", border: "5px solid #1b1b2f", borderTop: "none" }} />
    <div style={{ position: "absolute", left: w / 2 - 150, top: h + 86, width: 300, height: 30, borderRadius: 15, background: "#cbd5e1", border: "5px solid #1b1b2f" }} />
  </div>
);

/** Cursor de mouse. */
export const Cursor: React.FC<{ x: number; y: number; press?: boolean }> = ({ x, y, press }) => (
  <svg width={46} height={56} viewBox="0 0 24 30" style={{ position: "absolute", left: x, top: y, transform: `scale(${press ? 0.85 : 1})`, filter: "drop-shadow(0 4px 6px rgba(0,0,0,.4))" }}>
    <path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 17 L20 17 Z" fill="#fff" stroke="#111" strokeWidth={2} strokeLinejoin="round" />
  </svg>
);
