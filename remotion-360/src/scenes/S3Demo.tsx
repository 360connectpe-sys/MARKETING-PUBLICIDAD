import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { T } from "../timing";
import { inOut, outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";
import { Phone } from "../components/Phone";
import { Plate, PlateName } from "../components/Plate";
import { BrandBadge, Brand, Glyph, GoogleG } from "../components/BrandIcon";
import { NfcGlyph, NfcWaves } from "../components/NfcWaves";
import { Kinetic } from "../components/Kinetic";

const ORDER: { brand: Brand; at: number }[] = [
  { brand: "instagram", at: T.instagram },
  { brand: "facebook", at: T.facebook },
  { brand: "tiktok", at: T.tiktok },
  { brand: "whatsapp", at: T.whatsapp },
  { brand: "google", at: T.google },
];
// placa original que corresponde a cada momento (Facebook no tiene placa propia: se mantiene la anterior)
const PLATES: { name: PlateName; at: number }[] = [
  { name: "instagram-b", at: 0 },
  { name: "tiktok", at: T.tiktok },
  { name: "whatsapp", at: T.whatsapp },
  { name: "google-blanca", at: T.google },
];

/** Escena 3 — el celular toca las placas y abre cada red en el momento en que se nombra. */
export const S3Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const active = [...ORDER].reverse().find((o) => t >= o.at);
  const plate = [...PLATES].reverse().find((p) => t >= p.at)!;
  const plateSwap = PLATES.filter((p) => p.at > 0).map((p) => p.at).find((a) => t >= a - 0.18 && t < a + 0.18);
  const squeeze = plateSwap ? Math.abs(t - plateSwap) / 0.18 : 1;
  // el celular se acerca a la placa, toca y vuelve; luego toca de nuevo en cada cambio
  const approach = prog(frame, T.s3, 12.25, outExpo);
  const back = prog(frame, 12.75, 13.05, inOut);
  const taps = [T.tiktok, T.whatsapp, T.google].map((a) => Math.max(0, 1 - Math.abs(t - (a - 0.05)) / 0.22));
  const tap = Math.max(...taps);
  const phoneX = 560 + (1 - approach) * 600 - (approach - back) * 230 - tap * 150;
  const phoneRot = -6 + (approach - back) * -10 + tap * -6;
  const rapid = t >= T.rapida;
  return (
    <AbsoluteFill>
      <Background seed="s3" hue="blue" drift={t * 20} />
      {/* fila de plataformas: se encienden al nombrarse */}
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26, opacity: 1 - prog(frame, 18.9, 19.15) }}>
        {ORDER.map((o, i) => {
          const on = t >= o.at;
          const k = pop(frame, o.at, { damping: 9, stiffness: 260 });
          const intro = pop(frame, T.s3 + 0.1 + i * 0.06);
          return (
            <div key={o.brand} style={{ transform: `scale(${(0.7 + 0.3 * intro) * (on ? 1 + 0.25 * k - 0.25 * Math.min(1, Math.max(0, (t - o.at - 0.35) / 0.3)) : 0.82)})`, opacity: on ? 1 : 0.35 * intro, filter: on ? "none" : "grayscale(1)" }}>
              <BrandBadge brand={o.brand} size={130} style={{ boxShadow: on ? `0 0 40px rgba(34,195,255,.6), 0 14px 30px rgba(0,0,0,.4)` : undefined }} />
            </div>
          );
        })}
      </div>
      <Kinetic top={250} size={88} words={[{ text: "RÁPIDA", at: T.rapida, color: C.cyan }, { text: "Y SENCILLA", at: 19.55 }]} />
      {/* placa original a la izquierda */}
      <Plate name={plate.name} width={400} x={270} y={560} float={8} style={{ transform: `scaleX(${squeeze})` }} />
      <NfcWaves x={300} y={760} at={12.25} until={12.9} size={360} />
      {[T.tiktok, T.whatsapp, T.google].map((a) => (
        <NfcWaves key={a} x={300} y={760} at={a - 0.05} until={a + 0.35} size={300} />
      ))}
      {/* celular */}
      <Phone width={375} glow={tap + (approach - back)} style={{ left: phoneX + 20, top: 400, transform: `rotate(${phoneRot}deg)` }}>
        <Screen t={t} frame={frame} />
      </Phone>
      {/* insignia grande de la red activa */}
      {active && !rapid && (
        <div style={{ position: "absolute", left: 470, top: 1010, transform: `scale(${pop(frame, active.at, { damping: 10, stiffness: 240 })}) rotate(${-8 + Math.sin(t * 3) * 3}deg)` }}>
          <BrandBadge brand={active.brand} size={140} />
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Interfaces reconocibles de cada plataforma (sin datos inventados). */
const Screen: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const scr = (at: number, until: number) => t >= at && t < until;
  const slide = (at: number) => (1 - prog(frame, at, at + 0.3, outExpo)) * 100;
  const base: React.CSSProperties = { position: "absolute", inset: 0, fontFamily: FONT };
  if (t < T.instagram)
    return (
      <div style={{ ...base, background: `linear-gradient(160deg, ${C.blue}, ${C.navy3})`, display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center", color: "#fff" }}>
          <div style={{ transform: `scale(${1 + Math.sin(t * 8) * 0.06})` }}>
            <NfcGlyph size={150} color="#fff" progress={((t * 1.5) % 1) + 0.01} />
          </div>
          <div style={{ fontWeight: 700, fontSize: 30, marginTop: 10 }}>Acerca tu celular</div>
        </div>
      </div>
    );
  const Header: React.FC<{ bg: string; children: React.ReactNode; color?: string }> = ({ bg, children, color = "#fff" }) => (
    <div style={{ height: 120, background: bg, color, display: "flex", alignItems: "flex-end", padding: "0 26px 18px", gap: 14, fontWeight: 700, fontSize: 30 }}>{children}</div>
  );
  const Avatar: React.FC<{ ring: string }> = ({ ring }) => (
    <div style={{ width: 150, height: 150, borderRadius: "50%", padding: 6, background: ring, margin: "0 auto" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center", fontWeight: 900, fontSize: 40, color: C.blue }}>
        <svg width={78} height={78} viewBox="0 0 64 64"><path d="M8 26 L12 10 H52 L56 26 Z" fill={C.blue} /><path d="M8 26 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0" fill={C.cyan} /><rect x={12} y={30} width={40} height={24} rx={3} fill={C.blue} /><rect x={28} y={38} width={10} height={16} fill="#fff" /><rect x={16} y={36} width={9} height={8} fill="#fff" /></svg>
      </div>
    </div>
  );
  const Bars: React.FC<{ c?: string }> = ({ c = "#e6e9f0" }) => (
    <div style={{ display: "grid", gap: 10, margin: "24px 30px" }}>
      {[1, 0.7, 0.85].map((w, i) => <div key={i} style={{ height: 14, width: `${w * 100}%`, borderRadius: 7, background: c }} />)}
    </div>
  );
  const Button: React.FC<{ bg: string; label: string; done: string; at: number; color?: string }> = ({ bg, label, done, at, color = "#fff" }) => {
    const pressed = t >= at;
    return (
      <div style={{ margin: "10px 30px", height: 74, borderRadius: 16, background: pressed ? "#e9edf5" : bg, color: pressed ? "#111" : color, display: "grid", placeItems: "center", fontWeight: 700, fontSize: 30, transform: `scale(${1 - 0.06 * Math.max(0, 1 - Math.abs(t - at) / 0.12)})` }}>
        {pressed ? done : label}
      </div>
    );
  };
  if (scr(T.instagram, T.facebook))
    return (
      <div style={{ ...base, background: "#fff", transform: `translateY(${slide(T.instagram)}%)` }}>
        <Header bg="#fff" color="#111"><Glyph brand="instagram" size={40} color="#111" /> Instagram</Header>
        <Avatar ring="linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)" />
        <div style={{ textAlign: "center", fontWeight: 700, fontSize: 32, marginTop: 14 }}>Tu negocio</div>
        <Bars />
        <Button bg="#0095f6" label="Seguir" done="Siguiendo ✓" at={13.5} />
      </div>
    );
  if (scr(T.facebook, T.tiktok))
    return (
      <div style={{ ...base, background: "#f0f2f5", transform: `translateY(${slide(T.facebook)}%)` }}>
        <Header bg="#0866FF"><Glyph brand="facebook" size={40} /> Facebook</Header>
        <div style={{ height: 150, background: "linear-gradient(120deg,#8fdcff,#1570ff)" }} />
        <div style={{ marginTop: -75 }}><Avatar ring="#fff" /></div>
        <div style={{ textAlign: "center", fontWeight: 700, fontSize: 32, marginTop: 10 }}>Tu negocio</div>
        <Button bg="#0866FF" label="Me gusta" done="Te gusta ✓" at={14.2} />
      </div>
    );
  if (scr(T.tiktok, T.whatsapp))
    return (
      <div style={{ ...base, background: "#121212", color: "#fff", transform: `translateY(${slide(T.tiktok)}%)` }}>
        <Header bg="#121212"><Glyph brand="tiktok" size={40} /> TikTok</Header>
        <Avatar ring="linear-gradient(45deg,#25F4EE,#FE2C55)" />
        <div style={{ textAlign: "center", fontWeight: 700, fontSize: 32, marginTop: 14 }}>@tunegocio</div>
        <Bars c="#2b2b2b" />
        <Button bg="#FE2C55" label="Seguir" done="Siguiendo ✓" at={15.3} />
      </div>
    );
  if (scr(T.whatsapp, T.google)) {
    const typed = "Hola, quiero información 👋".length;
    const n = Math.floor(Math.max(0, Math.min(1, (t - 16.45) / 0.9)) * typed);
    const msg = "Hola, quiero información".slice(0, n);
    return (
      <div style={{ ...base, background: "#efe7dd", transform: `translateY(${slide(T.whatsapp)}%)` }}>
        <Header bg="#008069"><Glyph brand="whatsapp" size={40} /> Tu negocio</Header>
        <div style={{ position: "absolute", left: 24, top: 170, background: "#fff", borderRadius: "0 18px 18px 18px", padding: "16px 20px", fontSize: 26, color: "#111", maxWidth: 280 }}>¡Hola! ¿En qué podemos ayudarte?</div>
        {msg.length > 0 && (
          <div style={{ position: "absolute", right: 24, top: 330, background: "#d9fdd3", borderRadius: "18px 0 18px 18px", padding: "16px 20px", fontSize: 26, color: "#111", maxWidth: 280 }}>
            {msg}
            {t > 17.4 && <span style={{ color: "#53bdeb", marginLeft: 8, fontWeight: 700 }}>✓✓</span>}
          </div>
        )}
        <div style={{ position: "absolute", left: 18, right: 18, bottom: 26, height: 70, borderRadius: 35, background: "#fff", display: "flex", alignItems: "center", padding: "0 22px", color: "#8696a0", fontSize: 24 }}>Mensaje</div>
      </div>
    );
  }
  if (scr(T.google, T.rapida)) {
    const stars = Math.max(0, Math.min(5, (t - 18.1) / 0.13));
    return (
      <div style={{ ...base, background: "#fff", transform: `translateY(${slide(T.google)}%)` }}>
        <div style={{ height: 120, display: "flex", alignItems: "flex-end", padding: "0 26px 18px", gap: 14 }}><GoogleG size={44} /><span style={{ fontWeight: 600, fontSize: 30, color: "#202124" }}>Google</span></div>
        <div style={{ margin: "30px 30px 0", fontWeight: 700, fontSize: 34, color: "#202124" }}>Tu negocio</div>
        <div style={{ margin: "8px 30px", fontSize: 24, color: "#5f6368" }}>Califica tu experiencia</div>
        <div style={{ display: "flex", gap: 8, margin: "26px 30px" }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} width={56} height={56} viewBox="0 0 24 24" style={{ transform: `scale(${stars > i ? 1 + 0.25 * Math.max(0, 1 - (stars - i)) : 1})` }}>
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z" fill={stars > i ? "#fbbc04" : "#dadce0"} />
            </svg>
          ))}
        </div>
        <div style={{ margin: "0 30px", height: 140, borderRadius: 14, border: "2px solid #dadce0" }} />
        <div style={{ margin: "20px 30px", height: 70, borderRadius: 35, background: "#1a73e8", color: "#fff", display: "grid", placeItems: "center", fontWeight: 600, fontSize: 28 }}>Publicar</div>
      </div>
    );
  }
  // listo
  const k = pop(frame, T.rapida, { damping: 10 });
  return (
    <div style={{ ...base, background: `linear-gradient(160deg, ${C.cyan}, ${C.blue})`, display: "grid", placeItems: "center" }}>
      <div style={{ textAlign: "center", color: "#fff", transform: `scale(${k})` }}>
        <svg width={170} height={170} viewBox="0 0 100 100">
          <circle cx={50} cy={50} r={46} fill="#fff" />
          <path d="M28 52 L44 67 L73 36" stroke={C.blue} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={80} strokeDashoffset={80 * (1 - interpolate(t, [T.rapida + 0.1, T.rapida + 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))} />
        </svg>
        <div style={{ fontWeight: 800, fontSize: 40, marginTop: 16 }}>¡Listo!</div>
      </div>
    </div>
  );
};
