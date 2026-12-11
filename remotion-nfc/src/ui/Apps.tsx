import React from "react";
import { Phone } from "../components/Phone";
import { Glyph, GoogleG } from "../components/BrandIcon";
import { C } from "../theme";

/** Pantallas de las apps (interfaz interna 480 × 1000). t = segundos desde que se abre la app. */
const F = "Inter, sans-serif";

const Heart: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.4 1.1 4.1 2.4C11.2 6.1 12.6 5 14.6 5 18 5 20.1 8.4 18.6 11.8 16.5 16.4 12 21 12 21z" fill={color} /></svg>
);

export const BigPhone: React.FC<{ x: number; y: number; w: number; rot?: number; children: React.ReactNode; glow?: number }> = ({ x, y, w, rot = 0, children, glow = 0.6 }) => (
  <Phone width={w} glow={glow} style={{ left: x, top: y, transform: `rotate(${rot}deg)` }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 1000, transform: `scale(${(w * 0.93) / 480})`, transformOrigin: "0 0" }}>{children}</div>
  </Phone>
);

/** Banner de notificación NFC (estilo sistema). */
export const NfcBanner: React.FC<{ k: number; title: string; sub: string; icon: React.ReactNode; top?: number }> = ({ k, title, sub, icon, top = 330 }) => (
  <div style={{ position: "absolute", left: 120, right: 120, top, padding: "20px 26px", borderRadius: 30, background: "rgba(255,255,255,.96)", boxShadow: "0 24px 60px rgba(0,0,0,.35)", display: "flex", alignItems: "center", gap: 18, transform: `translateY(${(1 - k) * -260}px)`, opacity: Math.min(1, k * 1.5), border: "4px solid #1b1b2f" }}>
    <div style={{ width: 74, height: 74, borderRadius: 20, display: "grid", placeItems: "center", background: "#f1f4fa" }}>{icon}</div>
    <div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 32, color: "#111" }}>{title}</div>
      <div style={{ fontFamily: F, fontWeight: 500, fontSize: 24, color: "#5f6368" }}>{sub}</div>
    </div>
  </div>
);

/** Búsqueda fallida en redes (escena 1). */
export const SearchFail: React.FC<{ t: number }> = ({ t }) => {
  const q = "Tu Negocio".slice(0, Math.max(0, Math.floor(t / 0.08)));
  const done = t > 1.2;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: F }}>
      <div style={{ height: 120 }} />
      <div style={{ margin: "0 24px", height: 76, borderRadius: 38, background: "#f1f3f6", display: "flex", alignItems: "center", gap: 14, padding: "0 26px", fontSize: 30, color: "#111" }}>
        <svg width={30} height={30} viewBox="0 0 24 24"><circle cx={10} cy={10} r={7} stroke="#555" strokeWidth={2.5} fill="none" /><path d="M15 15 L21 21" stroke="#555" strokeWidth={2.5} /></svg>
        {q}
        <span style={{ opacity: Math.floor(t * 4) % 2 ? 1 : 0 }}>|</span>
      </div>
      {!done ? (
        <div style={{ margin: "120px auto 0", width: 90, height: 90, borderRadius: 45, border: "10px solid #e5e7eb", borderTopColor: C.blue, transform: `rotate(${t * 600}deg)` }} />
      ) : (
        <div style={{ textAlign: "center", marginTop: 110 }}>
          <svg width={150} height={150} viewBox="0 0 24 24"><circle cx={12} cy={12} r={10} fill="#fde2e2" /><path d="M8 9.5h.01M16 9.5h.01" stroke="#e11d48" strokeWidth={2.4} strokeLinecap="round" /><path d="M8 16.5 Q12 13 16 16.5" stroke="#e11d48" strokeWidth={2} fill="none" strokeLinecap="round" /></svg>
          <div style={{ fontWeight: 800, fontSize: 34, color: "#111", marginTop: 20 }}>Sin resultados</div>
          <div style={{ fontSize: 26, color: "#6b7280", marginTop: 10, padding: "0 40px" }}>No encontramos este perfil</div>
        </div>
      )}
    </div>
  );
};

/** Reseñas de Google: estrellas que se llenan y una reseña que se escribe. */
export const GoogleReview: React.FC<{ t: number }> = ({ t }) => {
  const stars = Math.max(0, Math.min(5, (t - 0.35) / 0.13));
  const text = "¡Excelente atención! Muy recomendado.";
  const typed = text.slice(0, Math.max(0, Math.floor((t - 1.2) / 0.045)));
  const posted = t > 2.95;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: F }}>
      <div style={{ height: 130, display: "flex", alignItems: "flex-end", gap: 14, padding: "0 28px 20px" }}><GoogleG size={48} /><span style={{ fontSize: 30, fontWeight: 600, color: "#202124" }}>Reseñas</span></div>
      <div style={{ margin: "20px 28px 0", fontWeight: 800, fontSize: 38, color: "#202124" }}>Tu Negocio</div>
      <div style={{ margin: "6px 28px", fontSize: 26, color: "#5f6368" }}>Califica tu experiencia</div>
      <div style={{ display: "flex", gap: 10, margin: "26px 28px" }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} width={70} height={70} viewBox="0 0 24 24" style={{ transform: `scale(${stars > i ? 1 + 0.3 * Math.max(0, 1 - (stars - i)) : 1})` }}>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z" fill={stars > i ? "#fbbc04" : "#dadce0"} />
          </svg>
        ))}
      </div>
      <div style={{ margin: "0 28px", minHeight: 170, borderRadius: 18, border: `3px solid ${t > 1.1 ? "#1a73e8" : "#dadce0"}`, padding: 20, fontSize: 30, color: "#202124", lineHeight: 1.35 }}>
        {typed}
        {t > 1.1 && !posted && <span style={{ color: "#1a73e8", opacity: Math.floor(t * 4) % 2 ? 1 : 0 }}>|</span>}
      </div>
      <div style={{ margin: "26px 28px", height: 80, borderRadius: 40, background: posted ? "#188038" : "#1a73e8", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 30 }}>{posted ? "✓ Reseña publicada" : "Publicar"}</div>
    </div>
  );
};

/** Perfil de Instagram del negocio: publicaciones y botón Seguir. */
export const InstaProfile: React.FC<{ t: number }> = ({ t }) => {
  const followed = t > 1.5;
  const press = Math.max(0, 1 - Math.abs(t - 1.5) / 0.12);
  const followers = 1240 + (followed ? Math.min(1, (t - 1.5) / 0.4) : 0);
  const tiles = ["#f472b6", "#60a5fa", "#fbbf24", "#a78bfa", "#34d399", "#f87171", "#fb923c", "#22d3ee", "#e879f9"];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: F }}>
      <div style={{ height: 120, display: "flex", alignItems: "flex-end", gap: 12, padding: "0 26px 18px", fontWeight: 700, fontSize: 30 }}>
        <Glyph brand="instagram" size={40} color="#111" /> tu.boutique
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "10px 26px" }}>
        <div style={{ width: 130, height: 130, borderRadius: 65, padding: 6, background: "linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)" }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#7c3aed", border: "5px solid #fff", display: "grid", placeItems: "center", color: "#fff", fontFamily: "Georgia, serif", fontSize: 44, fontWeight: 700 }}>B</div>
        </div>
        {[["86", "posts"], [Math.round(followers).toLocaleString("es"), "seguidores"], ["210", "seguidos"]].map(([n, l], i) => (
          <div key={l} style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 800, fontSize: 32, color: i === 1 && followed ? "#d62976" : "#111" }}>{n}</div>
            <div style={{ fontSize: 20, color: "#555" }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ margin: "16px 26px", height: 72, borderRadius: 14, background: followed ? "#efefef" : "#0095f6", color: followed ? "#111" : "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 30, transform: `scale(${1 - press * 0.06})` }}>{followed ? "Siguiendo ✓" : "Seguir"}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4, marginTop: 14 }}>
        {tiles.map((c, i) => (
          <div key={i} style={{ height: 156, background: `linear-gradient(160deg, ${c}, #ffffff)`, display: "grid", placeItems: "center", opacity: Math.min(1, Math.max(0, (t - 0.2 - i * 0.06) / 0.2)) }}>
            <svg width={80} height={80} viewBox="0 0 40 40"><path d="M12 8 L17 6 Q20 10 23 6 L28 8 L34 15 L30 18 L28 16 L28 34 L12 34 L12 16 L10 18 L6 15 Z" fill="#fff" stroke="#1b1b2f" strokeWidth={1.6} strokeLinejoin="round" /></svg>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Video de TikTok del negocio: corazones, reproducciones y seguidores. */
export const TikTokFeed: React.FC<{ t: number }> = ({ t }) => {
  const views = Math.round(1200 + Math.max(0, t - 0.3) * 3800);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#111", fontFamily: F, color: "#fff", overflow: "hidden" }}>
      {/* video: latte art */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 42%, #6b4226 0%, #2a1a10 70%)" }} />
      <div style={{ position: "absolute", left: 90, top: 250, width: 300, height: 300, borderRadius: "50%", background: "#a0663a", border: "14px solid #f4f4f4", transform: `rotate(${t * 40}deg)` }}>
        <svg width={272} height={272} viewBox="0 0 100 100"><path d="M50 30 C 30 30 30 58 50 72 C 70 58 70 30 50 30 Z M50 40 C 40 42 40 56 50 64 C 60 56 60 42 50 40 Z" fill="#f4e2c8" /></svg>
      </div>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center", fontWeight: 700, fontSize: 28 }}>Siguiendo · <span style={{ borderBottom: "4px solid #fff", paddingBottom: 6 }}>Para ti</span></div>
      <div style={{ position: "absolute", right: 22, top: 560, display: "grid", gap: 30, justifyItems: "center" }}>
        {[`${(views / 1000).toFixed(1)}K`, "312", "1.2K"].map((n, i) => (
          <div key={i} style={{ textAlign: "center", display: "grid", justifyItems: "center" }}>
            <div style={{ transform: i === 0 ? `scale(${1 + 0.25 * Math.max(0, Math.sin(t * 9))})` : undefined }}>
              {i === 0 ? <Heart size={64} color="#FE2C55" /> : i === 1 ? <svg width={60} height={60} viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" fill="#fff" /></svg> : <svg width={60} height={60} viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4c-6 0-9 2-11 5 1-6 4-10 11-11z" fill="#fff" /></svg>}
            </div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{n}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 24, bottom: 110, right: 110 }}>
        <div style={{ fontWeight: 800, fontSize: 30 }}>@tucafeteria</div>
        <div style={{ fontSize: 24, marginTop: 8, opacity: 0.9 }}>Nuestro latte de hoy #cafe</div>
        <div style={{ marginTop: 12, display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 10, background: "rgba(255,255,255,.18)", fontSize: 22, fontWeight: 700 }}>▶ {views.toLocaleString("es")} vistas</div>
      </div>
      {/* corazones flotando */}
      {[...Array(10)].map((_, i) => {
        const st = 0.6 + i * 0.18;
        const k = (t - st) / 1.4;
        if (k < 0 || k > 1) return null;
        return <div key={i} style={{ position: "absolute", right: 40 + Math.sin(i * 2 + k * 5) * 40, top: 560 - k * 420, opacity: 1 - k, transform: `scale(${0.6 + k})` }}><Heart size={48} color={i % 2 ? "#FE2C55" : "#25F4EE"} /></div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 8, background: "rgba(255,255,255,.25)" }}>
        <div style={{ width: `${Math.min(100, t * 28)}%`, height: "100%", background: "#fff" }} />
      </div>
    </div>
  );
};

/** Chat de WhatsApp con el negocio. */
export const WhatsChat: React.FC<{ t: number }> = ({ t }) => {
  const msg = "Hola, quiero hacer un pedido";
  const typed = msg.slice(0, Math.max(0, Math.floor((t - 0.4) / 0.04)));
  const sent = t > 1.6;
  const reply = t > 2.6;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#efe7dd", fontFamily: F }}>
      <div style={{ height: 130, background: "#008069", display: "flex", alignItems: "flex-end", gap: 14, padding: "0 22px 18px", color: "#fff" }}>
        <div style={{ width: 62, height: 62, borderRadius: 31, background: "#c1121f", display: "grid", placeItems: "center", fontWeight: 900, fontSize: 30 }}>R</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 30 }}>Tu Restaurante</div>
          <div style={{ fontSize: 20, opacity: 0.85 }}>Cuenta de empresa</div>
        </div>
      </div>
      <div style={{ margin: "26px 22px 0", maxWidth: 340, background: "#fff", borderRadius: "0 18px 18px 18px", padding: "16px 20px", fontSize: 26, color: "#111" }}>¡Hola! ¿En qué podemos ayudarte?</div>
      {sent && (
        <div style={{ margin: "20px 22px 0 auto", maxWidth: 340, background: "#d9fdd3", borderRadius: "18px 0 18px 18px", padding: "16px 20px", fontSize: 26, color: "#111", transform: `scale(${Math.min(1, (t - 1.6) / 0.15)})`, transformOrigin: "100% 0" }}>
          {msg} <span style={{ color: t > 2.0 ? "#53bdeb" : "#8696a0", fontWeight: 800 }}>✓✓</span>
        </div>
      )}
      {reply && <div style={{ margin: "20px 22px 0", maxWidth: 340, background: "#fff", borderRadius: "0 18px 18px 18px", padding: "16px 20px", fontSize: 26, color: "#111", transform: `scale(${Math.min(1, (t - 2.6) / 0.15)})`, transformOrigin: "0 0" }}>¡Claro! Te enviamos el menú</div>}
      <div style={{ position: "absolute", left: 16, right: 16, bottom: 24, height: 80, borderRadius: 40, background: "#fff", display: "flex", alignItems: "center", padding: "0 24px", fontSize: 26, color: sent ? "#8696a0" : "#111", gap: 10 }}>
        {sent ? "Mensaje" : typed || "Mensaje"}
        <div style={{ marginLeft: "auto", width: 60, height: 60, borderRadius: 30, background: "#00a884", display: "grid", placeItems: "center", color: "#fff", fontSize: 28 }}>➤</div>
      </div>
    </div>
  );
};

/** Enlace abriéndose sin app (escena 6). */
export const LinkOpen: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: F }}>
    <div style={{ height: 120 }} />
    <div style={{ margin: "0 22px", height: 70, borderRadius: 35, background: "#f1f3f6", display: "flex", alignItems: "center", gap: 12, padding: "0 24px", fontSize: 26, color: "#111" }}>
      <svg width={26} height={26} viewBox="0 0 24 24"><rect x={5} y={11} width={14} height={10} rx={2} fill="#22c55e" /><path d="M8 11 V8 a4 4 0 0 1 8 0 V11" stroke="#22c55e" strokeWidth={2.4} fill="none" /></svg>
      tunegocio.link
    </div>
    <div style={{ margin: "10px 22px", height: 8, borderRadius: 4, background: "#e5e7eb", overflow: "hidden" }}>
      <div style={{ width: `${Math.min(100, t * 160)}%`, height: "100%", background: C.blue }} />
    </div>
    <div style={{ opacity: Math.min(1, Math.max(0, (t - 0.5) / 0.3)), padding: 22 }}>
      <div style={{ height: 220, borderRadius: 22, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})` }} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 16 }}>
        {(["instagram", "tiktok", "whatsapp", "google"] as const).map((b) => (
          <div key={b} style={{ height: 120, borderRadius: 20, background: "#f1f4fa", display: "grid", placeItems: "center" }}>
            {b === "google" ? <GoogleG size={60} /> : <Glyph brand={b} size={60} color={b === "whatsapp" ? "#25D366" : b === "instagram" ? "#d62976" : "#111"} />}
          </div>
        ))}
      </div>
    </div>
  </div>
);
