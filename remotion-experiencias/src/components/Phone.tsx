import React from "react";

/** Smartphone vectorial; la pantalla recibe cualquier contenido. */
export const Phone: React.FC<{ width?: number; children?: React.ReactNode; style?: React.CSSProperties; glow?: number }> = ({
  width = 440,
  children,
  style,
  glow = 0,
}) => {
  const h = width * 2.06;
  return (
    <div
      style={{
        position: "absolute",
        width,
        height: h,
        borderRadius: width * 0.15,
        background: "linear-gradient(145deg,#2a3147,#0b0f1c 60%,#1b2236)",
        padding: width * 0.035,
        boxShadow: `0 ${width * 0.08}px ${width * 0.2}px rgba(0,0,0,.55), 0 0 ${glow * 80}px rgba(34,195,255,${0.6 * glow}), inset 0 0 0 3px rgba(255,255,255,.08)`,
        ...style,
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: width * 0.12, overflow: "hidden", background: "#fff" }}>
        {children}
        <div
          style={{
            position: "absolute",
            top: width * 0.03,
            left: "50%",
            width: width * 0.3,
            height: width * 0.075,
            marginLeft: -width * 0.15,
            borderRadius: 999,
            background: "#05070d",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(115deg, rgba(255,255,255,.18) 0%, transparent 30%, transparent 100%)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
};
