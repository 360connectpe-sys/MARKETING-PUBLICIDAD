import React from "react";
import { Glyph } from "../components/BrandIcon";
import { BurgerIcon } from "./Burger";
import { C } from "../theme";

const F = "Inter, sans-serif";
const INK = "#1b1b2f";

/** Tarjeta flotante: el cliente se fue sin seguir la cuenta. */
export const NotFollowed: React.FC<{ t: number }> = ({ t }) => {
  const cross = Math.min(1, Math.max(0, (t - 0.7) / 0.3));
  return (
    <div style={{ width: 520, padding: 26, borderRadius: 34, background: "#fff", border: `5px solid ${INK}`, boxShadow: "0 30px 60px rgba(0,0,0,.4)", fontFamily: F }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", padding: 4, background: "conic-gradient(#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)" }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center" }}><BurgerIcon s={52} /></div>
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 30, color: "#111" }}>tu.hamburgueseria</div>
          <div style={{ fontSize: 24, color: "#666" }}>Seguidores nuevos hoy: <b style={{ color: "#e11d48" }}>0</b></div>
        </div>
      </div>
      <div style={{ position: "relative", marginTop: 20, height: 74, borderRadius: 18, background: "#0095f6", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 32 }}>
        Seguir
        <svg width={460} height={74} viewBox="0 0 460 74" style={{ position: "absolute", left: 4, top: 0 }}>
          <line x1={20} y1={10} x2={20 + 420 * cross} y2={10 + 54 * cross} stroke="#e11d48" strokeWidth={10} strokeLinecap="round" />
        </svg>
      </div>
      <div style={{ marginTop: 14, fontSize: 24, color: "#e11d48", fontWeight: 700, textAlign: "center", opacity: cross }}>El cliente se fue sin seguirte</div>
    </div>
  );
};

/** Composición de una publicación con la promo de hamburguesas. */
export const PostComposer: React.FC<{ t: number }> = ({ t }) => {
  const posted = t > 1.0;
  const press = t > 0.8 && t < 1.0;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: F }}>
      <div style={{ height: 110 }} />
      <div style={{ padding: "0 26px", display: "flex", alignItems: "center", gap: 12, fontWeight: 800, fontSize: 30 }}>
        <Glyph brand="instagram" size={40} /> Nueva publicación
      </div>
      <div style={{ margin: "22px 26px 0", height: 430, borderRadius: 22, background: "linear-gradient(160deg,#ffcf5c,#ff7b3a)", border: `4px solid ${INK}`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 46, color: "#fff", textShadow: `0 4px 0 ${INK}` }}>¡PROMO!</div>
        <div style={{ position: "absolute", left: 100, top: 110 }}><BurgerIcon s={240} /></div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 24, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 34, color: INK }}>HAMBURGUESAS</div>
      </div>
      <div style={{ margin: "18px 26px", fontSize: 26, color: "#333" }}>¡Nueva promo de hamburguesas hoy!</div>
      <div style={{ margin: "0 26px", height: 84, borderRadius: 20, background: posted ? "#16a34a" : "#0095f6", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 34, transform: `scale(${press ? 0.94 : 1})` }}>
        {posted ? "✓ Publicado" : "Compartir"}
      </div>
    </div>
  );
};

/** Feed del cliente con promociones de OTROS negocios. */
const POSTS = [
  { name: "pizza.nostra", color: "#e63946", title: "PIZZA", sub: "Promo familiar", shape: "pizza" },
  { name: "pollo.dorado", color: "#f4a261", title: "POLLO", sub: "Combo del día", shape: "pollo" },
  { name: "cafe.luna", color: "#6d4c41", title: "CAFÉ", sub: "Nuevo frappé", shape: "cafe" },
  { name: "taco.loco", color: "#2a9d8f", title: "TACOS", sub: "Martes de tacos", shape: "taco" },
];
const Food: React.FC<{ shape: string }> = ({ shape }) => (
  <svg width={170} height={150} viewBox="0 0 100 90">
    {shape === "pizza" && <><path d="M50 8 L92 80 L8 80 Z" fill="#ffcf5c" stroke={INK} strokeWidth={4} /><circle cx={45} cy={50} r={7} fill="#c0392b" /><circle cx={60} cy={65} r={7} fill="#c0392b" /><circle cx={35} cy={68} r={6} fill="#c0392b" /></>}
    {shape === "pollo" && <><ellipse cx={45} cy={50} rx={34} ry={26} fill="#d9822b" stroke={INK} strokeWidth={4} /><rect x={72} y={56} width={22} height={10} rx={5} fill="#fff" stroke={INK} strokeWidth={3} /></>}
    {shape === "cafe" && <><path d="M22 24 L78 24 L70 84 L30 84 Z" fill="#fff" stroke={INK} strokeWidth={4} /><rect x={20} y={14} width={60} height={12} rx={4} fill="#6d4c41" stroke={INK} strokeWidth={3} /><rect x={30} y={44} width={40} height={20} fill="#c8a27a" /></>}
    {shape === "taco" && <><path d="M8 70 Q50 -10 92 70 Z" fill="#ffcf5c" stroke={INK} strokeWidth={4} /><path d="M20 60 Q50 20 80 60" stroke="#4caf50" strokeWidth={8} fill="none" /></>}
  </svg>
);
export const CompetitorFeed: React.FC<{ t: number }> = ({ t }) => {
  const scroll = Math.max(0, t) * 190;
  const liked = (i: number) => t > 0.9 + i * 1.0;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: F, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 110, background: "#fff", zIndex: 2, display: "flex", alignItems: "flex-end", padding: "0 26px 10px", fontWeight: 900, fontSize: 36, fontFamily: "Georgia, serif" }}>Inicio</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120 - scroll }}>
        {POSTS.map((p, i) => (
          <div key={p.name} style={{ padding: "16px 22px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 800, fontSize: 26 }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", background: p.color, border: `3px solid ${INK}` }} /> {p.name}
            </div>
            <div style={{ marginTop: 12, height: 300, borderRadius: 18, background: p.color, border: `4px solid ${INK}`, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 18, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 46, color: "#fff", textShadow: `0 4px 0 ${INK}` }}>{p.title}</div>
              <div style={{ position: "absolute", left: 128, top: 84 }}><Food shape={p.shape} /></div>
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", fontWeight: 800, fontSize: 28, color: "#fff" }}>{p.sub}</div>
            </div>
            <div style={{ marginTop: 10, display: "flex", gap: 16, alignItems: "center", fontSize: 24, fontWeight: 700 }}>
              <svg width={40} height={40} viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.4 1.1 4.1 2.4C11.2 6.1 12.6 5 14.6 5 18 5 20.1 8.4 18.6 11.8 16.5 16.4 12 21 12 21z" fill={liked(i) ? "#ef4444" : "none"} stroke={liked(i) ? "#ef4444" : "#111"} strokeWidth={2} /></svg>
              {liked(i) ? "Te gusta" : "Me gusta"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Perfil de la hamburguesería (destino común de NFC y QR). */
export const BurgerProfile: React.FC<{ t: number; follow?: number }> = ({ t, follow = 1.0 }) => {
  const following = t > follow;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: F }}>
      <div style={{ height: 110 }} />
      <div style={{ padding: "0 26px", fontWeight: 800, fontSize: 30 }}>tu.hamburgueseria</div>
      <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "22px 26px" }}>
        <div style={{ width: 130, height: 130, borderRadius: "50%", padding: 5, background: "conic-gradient(#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)" }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center" }}><BurgerIcon s={84} /></div>
        </div>
        <div style={{ display: "flex", gap: 22, textAlign: "center" }}>
          {[["128", "posts"], [following ? "2.541" : "2.540", "seguidores"], ["87", "seguidos"]].map(([a, b]) => (
            <div key={b}><div style={{ fontWeight: 800, fontSize: 30 }}>{a}</div><div style={{ fontSize: 20, color: "#666" }}>{b}</div></div>
          ))}
        </div>
      </div>
      <div style={{ margin: "0 26px", height: 72, borderRadius: 16, background: following ? "#efefef" : "#0095f6", color: following ? "#111" : "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 30 }}>{following ? "Siguiendo ✓" : "Seguir"}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, padding: "22px 6px" }}>
        {[...Array(9)].map((_, i) => (
          <div key={i} style={{ height: 150, background: ["#ffcf5c", "#ff7b3a", "#e63946", "#ffd6a5", "#f4a261", "#ffb4a2"][i % 6], display: "grid", placeItems: "center" }}><BurgerIcon s={80} /></div>
        ))}
      </div>
    </div>
  );
};

/** Visor de cámara escaneando un QR. */
export const QrCamera: React.FC<{ t: number }> = ({ t }) => {
  const line = (t * 1.6) % 1;
  const found = t > 1.1;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#1d1f24", fontFamily: F, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 60, top: 260, width: 360, height: 360, background: "#fff", borderRadius: 12, display: "grid", gridTemplateColumns: "repeat(9,1fr)", padding: 22, gap: 3 }}>
        {[...Array(81)].map((_, i) => {
          const r = Math.sin(i * 91.7) * 999; const on = r - Math.floor(r) > 0.48;
          const corner = [0, 1, 2, 9, 10, 11, 18, 19, 20, 6, 7, 8, 15, 16, 17, 24, 25, 26, 54, 55, 56, 63, 64, 65, 72, 73, 74].includes(i);
          return <div key={i} style={{ background: corner || on ? "#111" : "#fff" }} />;
        })}
      </div>
      {[[40, 240], [380, 240], [40, 580], [380, 580]].map(([x, y], i) => (
        <div key={i} style={{ position: "absolute", left: x, top: y, width: 60, height: 60, borderColor: found ? "#22c55e" : "#fff", borderStyle: "solid", borderWidth: `${i < 2 ? 8 : 0}px ${i % 2 ? 8 : 0}px ${i >= 2 ? 8 : 0}px ${i % 2 ? 0 : 8}px` }} />
      ))}
      {!found && <div style={{ position: "absolute", left: 50, width: 380, top: 250 + line * 380, height: 6, background: "#00D4FF", boxShadow: "0 0 20px #00D4FF" }} />}
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", color: "#fff", fontSize: 28, fontWeight: 700 }}>Cámara</div>
      {found && (
        <div style={{ position: "absolute", left: 40, right: 40, top: 700, padding: "18px 20px", borderRadius: 22, background: "rgba(255,255,255,.95)", display: "flex", alignItems: "center", gap: 14, fontSize: 26, fontWeight: 700, color: "#111" }}>
          <Glyph brand="instagram" size={44} /> Abrir en Instagram
        </div>
      )}
    </div>
  );
};

/** Notificación de Instagram en el celular del cliente. */
export const PromoNotif: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#203a6b,#0B1F3B)", fontFamily: F }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", color: "#fff", fontSize: 110, fontWeight: 300 }}>12:30</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", color: "#cfe3ff", fontSize: 28 }}>sábado</div>
    <div style={{ position: "absolute", left: 22, right: 22, top: 380, padding: 20, borderRadius: 26, background: "rgba(255,255,255,.95)", transform: `translateY(${Math.max(0, 1 - t / 0.25) * -120}px)`, opacity: Math.min(1, t / 0.2) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: "#555", fontWeight: 700 }}><Glyph brand="instagram" size={34} /> INSTAGRAM · ahora</div>
      <div style={{ marginTop: 8, fontSize: 28, fontWeight: 800, color: "#111" }}>tu.hamburgueseria</div>
      <div style={{ fontSize: 25, color: "#333" }}>publicó: ¡Nueva promo de hamburguesas!</div>
      <div style={{ marginTop: 12, height: 200, borderRadius: 16, background: "linear-gradient(160deg,#ffcf5c,#ff7b3a)", display: "grid", placeItems: "center" }}><BurgerIcon s={150} /></div>
    </div>
  </div>
);
export { C };
