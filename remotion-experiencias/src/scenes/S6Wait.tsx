import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Camera, ChairBack, Dust, RestaurantBack, Table } from "../world/Restaurant";
import { CAST, Person } from "../characters/Person";
import { Dish } from "../ui/Dish";
import { Kinetic } from "../components/Kinetic";
import { C } from "../theme";
import { FPS } from "../timing";

/** Escena 6 — clientes entretenidos; la propietaria llega con la comida. */
export const S6Wait: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const cx = kf(t, [[39.23, 1100], [41.0, 1000], [43.0, 860], [46.5, 820]]);
  const zoom = kf(t, [[39.23, 0.82], [43.0, 1.0], [46.5, 1.12]]);
  // Lucía camina desde la cocina con la bandeja
  const lx = kf(t, [[40.6, 1240], [42.8, 1035]]);
  const walking = t > 40.6 && t < 42.8;
  const served = t >= 43.1;
  const phoneDown = t > 43.3;
  return (
    <AbsoluteFill>
      <Camera cx={cx} cy={1080} zoom={zoom}>
        <RestaurantBack t={t} chefBusy={!served} />
        <ChairBack x={1380} y={1060} />
        <Table x={1380} y={1250} w={420}>
          <Person look={CAST.ana} id="s6-ana" b={{ x: 1300, y: 1430, scale: 0.92, sit: 1, armR: [55, -95], hold: "phoneUp", screen: "#3fae6e", lookX: 0.7, smile: 1, laugh: Math.max(0, Math.sin(t * 3.4)) * 0.9 }} />
          <Person look={CAST.mateo} id="s6-mateo" b={{ x: 1470, y: 1430, scale: 0.92, sit: 1, armR: [150, -40], armL: [40, -60], smile: 1, laugh: Math.max(0, Math.sin(t * 3.4 + 1)) * 0.8, lookX: -0.7 }} />
        </Table>
        <ChairBack x={760} y={1000} />
        <Table x={760} y={1190}>
          <Person
            look={CAST.diego}
            id="s6-diego"
            b={{ x: 760, y: 1370, scale: 1, sit: 1, flip: true, armR: phoneDown ? [20, 10] : [55, -95], armL: phoneDown ? [120, -30] : [50, -95], hold: phoneDown ? "none" : "phoneUp", screen: "#5c94fc", lookY: phoneDown ? 0 : 0.7, lookX: phoneDown ? -0.5 : 0, smile: 1, laugh: phoneDown ? 0.9 : Math.max(0, Math.sin(t * 4)) * 0.4, brow: phoneDown ? 0.8 : 0 }}
          />
        </Table>
        {served && (
          <div style={{ position: "absolute", left: 770, top: 1045, transform: `scale(${Math.min(1, (t - 43.1) * 4)})`, transformOrigin: "50% 100%" }}>
            <Dish kind="lomo" size={200} bg="transparent" />
          </div>
        )}
        {/* propietaria con la bandeja */}
        <Person look={CAST.lucia} id="s6-lucia" b={{ x: lx, y: 1470, scale: 1.02, flip: true, walk: walking ? t * 8 : 0, walkAmt: walking ? 1 : 0, armR: served ? [30, 10] : [95, -95], hold: "tray", smile: 1, lookX: 0.5 }} />
        {!served && (
          <div style={{ position: "absolute", left: lx - 290, top: 1470 - 700 * 1.02 + 330 + Math.abs(Math.cos(t * 8)) * (walking ? -8 : 0) }}>
            <div style={{ width: 230, height: 16, borderRadius: 8, background: "#9aa4b5" }} />
            <div style={{ position: "absolute", left: 20, top: -150 }}>
              <Dish kind="lomo" size={190} bg="transparent" />
            </div>
          </div>
        )}
        {/* corazones al servir */}
        {t > 45.6 &&
          [0, 1, 2, 3].map((i) => {
            const k = (t - 45.6 - i * 0.15) / 1.2;
            if (k < 0 || k > 1) return null;
            return (
              <svg key={i} width={70} height={70} viewBox="0 0 24 24" style={{ position: "absolute", left: 700 + i * 60, top: 880 - k * 260, opacity: 1 - k }}>
                <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.4 1.1 4.1 2.4C11.2 6.1 12.6 5 14.6 5 18 5 20.1 8.4 18.6 11.8 16.5 16.4 12 21 12 21z" fill="#ff5c7a" />
              </svg>
            );
          })}
        <Dust t={t} seed="s6" />
      </Camera>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,10,30,.75) 0%, transparent 26%)" }} />
      <Kinetic top={200} size={70} words={[{ text: "CONVIERTE", at: 40.27 }, { text: "LA ESPERA", at: 41.03 }, { text: "", at: 0, br: true }, { text: "EN ENTRETENIMIENTO.", at: 42.34, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
