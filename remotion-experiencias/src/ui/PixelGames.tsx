import React from "react";

/** Juegos 2D en pixel art (16 bits) para la demostración conceptual. */

const PAL: Record<string, string> = {
  k: "#1b1b2f", w: "#ffffff", s: "#f2b48a", h: "#5a2e14", b: "#2f6bff", c: "#22c3ff", r: "#e63946", y: "#ffd23f",
  o: "#f59e0b", g: "#3fae6e", d: "#2b7a4b", n: "#8a5a3c", m: "#6b4226", p: "#a78bfa", l: "#9ad7ff", x: "#ff7ab6",
};

/** Dibuja un sprite a partir de filas de caracteres (cada carácter = color de PAL, "." = vacío). */
export const Sprite: React.FC<{ rows: string[]; px: number; flip?: boolean; style?: React.CSSProperties }> = ({ rows, px, flip, style }) => {
  const w = rows[0].length;
  return (
    <svg width={w * px} height={rows.length * px} viewBox={`0 0 ${w} ${rows.length}`} shapeRendering="crispEdges" style={{ transform: flip ? "scaleX(-1)" : undefined, ...style }}>
      {rows.map((r, y) =>
        r.split("").map((ch, x) => (ch === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PAL[ch]} />)),
      )}
    </svg>
  );
};

export const HERO = [
  "....rrrrr...",
  "...rrrrrrrr.",
  "...hhhsshs..",
  "..hshsssshss",
  "..hshhsssshs",
  "..hhssssshh.",
  "....sssssss.",
  "...rrbrrr...",
  "..rrrbrrbrrr",
  ".rrrrbbbbrrr",
  ".ssrbybbybrs",
  ".sssbbbbbbss",
  ".ssbbbbbbbbs",
  "...bbb..bbb.",
  "..hhh....hhh",
  ".hhhh....hhhh",
].map((r) => r.slice(0, 12));
const HERO_JUMP = HERO.map((r, i) => (i >= 13 ? ["..bbb..bbb..", ".hhh....hhh.", "hhh......hhh"][i - 13] ?? r : r));
const COIN = ["..yyyy..", ".yyooyy.", "yyoyyoyy", "yyoyyoyy", "yyoyyoyy", "yyoyyoyy", ".yyooyy.", "..yyyy.."];
const BLOCK = ["oooooooo", "oyyyyyyo", "oyykkyyo", "oyyyykyo", "oyyykyyo", "oyyyyyyo", "oyyykyyo", "oooooooo"];
const CLOUD = ["...wwww.....", ".wwwwwwww...", "wwwwwwwwwww.", ".wwwwwwwwwww", "...wwwwwww.."];
export const TROPHY = [
  "yyyyyyyyyyyy",
  "yowyyyyyyyoy",
  "yo.yyyyyy.oy",
  ".yo.yyyyy.y.",
  "..y.yyyy.y..",
  "...yyyyyy...",
  "....yyyy....",
  ".....yy.....",
  ".....yy.....",
  "...oooooo...",
  "..nnnnnnnn..",
  "..nnnnnnnn..",
];
const CAR = (c: string) => ["..kk..kk..", `.${c}${c}${c}${c}${c}${c}${c}${c}.`, `${c}${c}llllll${c}${c}`, `${c}${c}llllll${c}${c}`, `${c}${c}${c}${c}${c}${c}${c}${c}${c}${c}`, `${c}${c}${c}${c}ww${c}${c}${c}${c}`, `${c}${c}${c}${c}${c}${c}${c}${c}${c}${c}`, `${c}${c}llllll${c}${c}`, `.${c}${c}${c}${c}${c}${c}${c}${c}.`, "..kk..kk.."];

const HUD: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", fontFamily: "'Courier New', monospace", fontWeight: 900, color: "#fff", textShadow: "3px 3px 0 #1b1b2f", letterSpacing: 2, ...style }}>{children}</div>
);

/** Plataformas: el héroe salta, recoge monedas y golpea bloques. */
export const Platformer: React.FC<{ t: number; w: number; h: number }> = ({ t, w, h }) => {
  const px = Math.round(w / 64); // tamaño de "pixel"
  const ground = h - px * 10;
  const scroll = (t * px * 22) % (px * 16);
  const jumpPh = (t * 1.25) % 1;
  const jumpY = jumpPh < 0.5 ? Math.sin(jumpPh * 2 * Math.PI) * px * 20 : 0;
  const coins = Math.floor(t * 2.5);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "linear-gradient(180deg,#5c94fc 0%,#5c94fc 60%,#8fb8ff 100%)", imageRendering: "pixelated" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: ((i * 220 - t * 30) % (w + 200)) + w, top: px * (6 + i * 5) }}>
          <Sprite rows={CLOUD} px={px} />
        </div>
      ))}
      {/* colinas */}
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: ((i * w * 0.7 - t * px * 6) % (w * 1.4)) + w * 0.2, top: ground - px * 12, width: px * 30, height: px * 24, borderRadius: "50% 50% 0 0", background: "#2b9d4b" }} />
      ))}
      {/* bloques y monedas */}
      {[0, 1, 2, 3].map((i) => {
        const x = i * px * 16 - scroll + px * 10;
        const coinX = x + px * 4;
        const spin = Math.abs(Math.cos(t * 6 + i));
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: x, top: ground - px * 34 }}>
              <Sprite rows={BLOCK} px={px} />
            </div>
            <div style={{ position: "absolute", left: coinX, top: ground - px * 22 + Math.sin(t * 5 + i) * px, transform: `scaleX(${0.25 + 0.75 * spin})` }}>
              <Sprite rows={COIN} px={px} />
            </div>
          </React.Fragment>
        );
      })}
      {/* suelo */}
      <div style={{ position: "absolute", left: 0, right: 0, top: ground, height: px * 10, background: `repeating-linear-gradient(90deg,#c84c0c 0 ${px * 7}px,#9c3a0a ${px * 7}px ${px * 8}px)`, backgroundPositionX: -scroll }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: ground, height: px * 2, background: "#3fae6e" }} />
      <div style={{ position: "absolute", left: px * 14, top: ground - px * 16 - jumpY }}>
        <Sprite rows={jumpY > 0 ? HERO_JUMP : HERO} px={px} />
      </div>
      <HUD style={{ left: px * 3, top: px * 3, fontSize: px * 3.2 }}>PUNTOS {String(1200 + coins * 50).padStart(6, "0")}</HUD>
      <HUD style={{ right: px * 3, top: px * 3, fontSize: px * 3.2, color: "#ffd23f" }}>× {String(coins).padStart(2, "0")}</HUD>
    </div>
  );
};

/** Carrera multijugador vista desde arriba: J1 contra J2. */
export const Race: React.FC<{ t: number; w: number; h: number; lead?: number }> = ({ t, w, h, lead = 0 }) => {
  const px = Math.round(w / 60);
  const off = (t * px * 60) % (px * 20);
  const p1 = h * 0.62 - Math.sin(t * 1.7) * px * 6 - lead * px * 10;
  const p2 = h * 0.62 + Math.sin(t * 1.3 + 1) * px * 6;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#3fae6e" }}>
      <div style={{ position: "absolute", left: w * 0.15, width: w * 0.7, top: 0, bottom: 0, background: "#3a3a4a" }} />
      {[...Array(14)].map((_, i) => (
        <div key={i} style={{ position: "absolute", left: w * 0.5 - px, top: i * px * 20 + off - px * 20, width: px * 2, height: px * 10, background: "#ffd23f" }} />
      ))}
      {[...Array(20)].map((_, i) => (
        <div key={i} style={{ position: "absolute", left: i % 2 ? w * 0.15 - px * 2 : w * 0.85, top: i * px * 10 + off - px * 20, width: px * 2, height: px * 5, background: i % 4 < 2 ? "#e63946" : "#fff" }} />
      ))}
      <div style={{ position: "absolute", left: w * 0.27, top: p1 }}><Sprite rows={CAR("b")} px={px * 1.4} /></div>
      <div style={{ position: "absolute", left: w * 0.57, top: p2 }}><Sprite rows={CAR("r")} px={px * 1.4} /></div>
      <HUD style={{ left: px * 2, top: px * 2, fontSize: px * 3.4, color: "#9ad7ff" }}>J1</HUD>
      <HUD style={{ right: px * 2, top: px * 2, fontSize: px * 3.4, color: "#ff8a8a" }}>J2</HUD>
      <HUD style={{ left: 0, right: 0, textAlign: "center", top: px * 2, fontSize: px * 3.2 }}>VUELTA 2/3</HUD>
    </div>
  );
};
