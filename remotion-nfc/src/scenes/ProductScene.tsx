import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Set, SetKind } from "../ui/Sets";
import { Plate, PlateName } from "../components/Plate";
import { CAST, Toon, ToonLook } from "../characters/Toon";
import { BigPhone, NfcBanner } from "../ui/Apps";
import { NfcWaves } from "../components/NfcWaves";
import { Kinetic, KWord } from "../components/Kinetic";
import { pop } from "../components/anim";
import { blinkAt } from "../components/talk";
import { FPS } from "../timing";

export type ProductSceneProps = {
  set: SetKind;
  start: number;
  tap: number; // momento del toque NFC
  plate: { name: PlateName; w: number; y: number };
  client: ToonLook;
  clientId: string;
  App: React.FC<{ t: number }>;
  title: KWord[];
  banner: { title: string; sub: string; icon: React.ReactNode };
  extra?: React.ReactNode;
  appUntil?: number; // el celular grande sale de cuadro
};

const PLATE_X = 330;

/** Escena de producto: el cliente se acerca, toca la placa con su celular y se abre la app. */
export const ProductScene: React.FC<ProductSceneProps> = ({ set, start, tap, plate, client, clientId, App, title, banner, extra, appUntil }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const r = t - start;
  // el cliente entra caminando y se detiene junto a la placa
  const cx = kf(t, [[start, 1050], [start + 0.65, 620]]);
  const walking = r < 0.65;
  // brazo: levanta el celular y lo acerca a la placa (anticipación + toque)
  const armA = kf(t, [[start + 0.5, 20], [start + 0.75, 70], [tap - 0.25, 62], [tap, 100], [tap + 0.35, 96], [tap + 0.7, 60]]);
  const armB = kf(t, [[start + 0.5, 10], [start + 0.75, -110], [tap - 0.25, -100], [tap, -20], [tap + 0.35, -20], [tap + 0.7, -110]]);
  const lean = kf(t, [[tap - 0.2, 0], [tap, -7], [tap + 0.4, -4], [tap + 0.7, 0]]);
  const app = pop(frame, tap + 0.45, { damping: 15, stiffness: 140 });
  const appOut = appUntil ? interpolate(t, [appUntil, appUntil + 0.35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const dim = (1 - appOut) * interpolate(t, [tap + 0.4, tap + 0.8], [0, 0.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const happy = t > tap + 1.2;
  const push = 1 + Math.min(1, Math.max(0, r) / 3.5) * 0.06;
  const glow = t > tap ? Math.max(0, 1 - (t - tap) / 1.2) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: `${PLATE_X}px 900px` }}>
        <Set kind={set} drift={r * 30} />
        {/* placa NFC real, protagonista */}
        <div style={{ position: "absolute", left: PLATE_X - 150, top: plate.y - 40, width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, rgba(0,212,255,${0.15 + 0.5 * glow}), transparent 70%)` }} />
        <Plate name={plate.name} width={plate.w} x={PLATE_X} y={plate.y} float={3} />
        <NfcWaves x={PLATE_X} y={plate.y + 120} at={tap} until={tap + 0.8} size={300} />
        {/* cliente */}
        {!(appUntil && t > appUntil + 0.1) && <Toon
          look={client}
          id={clientId}
          p={{ x: cx, y: 1320, scale: 0.95, flip: true, walk: walking ? t * 9 : 0, walkAmt: walking ? 1 : 0, lean, armR: r > 0.5 ? [armA, armB] : undefined, handR: "phone", phoneScreen: t > tap ? "#ffffff" : "#0D8CFF", lookX: 0.4, lookY: 0.5, face: happy ? "grin" : "smile", brow: t > tap && t < tap + 0.6 ? 0.8 : 0, blink: blinkAt(t, start) }}
        />}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#06122a", opacity: dim }} />
      {t > tap + 0.4 && <Plate name={plate.name} width={plate.w * push} x={PLATE_X + (PLATE_X - PLATE_X) } y={900 + (plate.y - 900) * push} float={3} opacity={Math.min(1, dim * 3)} />}
      {/* notificación NFC y app abierta */}
      {t > tap + 0.1 && t < tap + 1.1 && <NfcBanner k={pop(frame, tap + 0.1, { damping: 13 }) * (1 - Math.max(0, (t - tap - 0.85) / 0.25))} title={banner.title} sub={banner.sub} icon={banner.icon} top={360} />}
      {t > tap + 0.4 && appOut < 1 && (
        <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - appOut, transform: `translate(${appOut * 700}px, ${(1 - app) * 380}px) scale(${0.35 + 0.65 * app})`, transformOrigin: "760px 1050px" }}>
          <BigPhone x={540} y={470} w={370} glow={0.9}>
            <App t={t - tap - 0.45} />
          </BigPhone>
        </div>
      )}
      {extra}
      <Kinetic top={200} size={76} words={title} />
    </AbsoluteFill>
  );
};
