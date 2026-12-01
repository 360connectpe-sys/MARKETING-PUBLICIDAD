import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Camera, ChairBack, Dust, RestaurantBack, Table } from "../world/Restaurant";
import { CAST, Person } from "../characters/Person";
import { NfcWaves } from "../components/NfcWaves";
import { FPS } from "../timing";

/** Escena 1 — el cliente llega, se sienta, descubre la placa y la toca con su celular. */
export const S1Arrival: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  // cámara: plano general → mesa → acercamiento al celular sobre la placa
  const cx = kf(t, [[0, 820], [2.9, 760], [4.4, 700], [5.4, 660], [6.4, 640]]);
  const cy = kf(t, [[0, 1020], [2.9, 1060], [4.4, 1060], [5.4, 1070], [6.4, 1060]]);
  const zoom = kf(t, [[0, 0.74], [2.9, 0.86], [4.4, 1.15], [5.4, 1.6], [6.4, 2.6]]);
  // caminata de Diego desde la puerta hasta su silla
  const dx = kf(t, [[0.95, 300], [2.75, 760]]);
  const walking = t > 0.95 && t < 2.75;
  const sit = kf(t, [[2.7, 0], [3.15, 1]]);
  const door = kf(t, [[0.45, 0], [0.85, 1], [2.2, 1], [2.6, 0]]);
  // brazo con el celular (volteado: su mano derecha queda hacia la placa)
  const armR: [number, number] = [kf(t, [[3.7, 15], [4.2, 70], [4.6, 95], [5.0, 118]]), kf(t, [[3.7, 10], [4.2, -60], [4.6, -40], [5.0, -10]])];
  const reaction = t > 3.3;
  const tap = 5.05;
  return (
    <AbsoluteFill>
      <Camera cx={cx} cy={cy} zoom={zoom}>
        <RestaurantBack t={t} doorOpen={door} />
        {/* propietaria saluda desde la cocina */}
        <Person look={CAST.lucia} id="s1-lucia" b={{ x: 1130, y: 1440, scale: 1, armR: [kf(t, [[1.4, 15], [1.8, 150], [2.6, 150], [2.9, 15]]), Math.sin(t * 12) * (t > 1.8 && t < 2.6 ? 25 : 0) - 20], smile: 0.9, lookX: -0.6, blink: Math.floor(t * 30) % 110 < 4 }} />
        {/* otra mesa con clientes */}
        <ChairBack x={1380} y={1060} />
        <Table x={1380} y={1250} w={420} plate>
          <Person look={CAST.ana} id="s1-ana" b={{ x: 1300, y: 1430, scale: 0.92, sit: 1, armR: [40, -100], hold: "phone", smile: 0.6, lookX: 0.3, lookY: 0.6 }} />
          <Person look={CAST.mateo} id="s1-mateo" b={{ x: 1470, y: 1430, scale: 0.92, sit: 1, armL: [30, -60], smile: 0.8, laugh: Math.max(0, Math.sin(t * 3)) * 0.6, lookX: -0.6 }} />
        </Table>
        <ChairBack x={760} y={1000} />
        <Table x={760} y={1190} plateGlow={t > tap ? Math.max(0, 1 - (t - tap) / 1.5) + 0.3 : 0}>
          <Person
            look={CAST.diego}
            id="s1-diego"
            b={{
              x: dx,
              y: 1370,
              scale: 1,
              flip: t > 2.75,
              walk: walking ? t * 9 : 0,
              walkAmt: walking ? 1 : 0,
              sit,
              armR: t > 3.6 ? armR : undefined,
              hold: t > 3.75 ? "phone" : "none",
              lookX: reaction ? 0.7 : 0,
              lookY: reaction ? 0.7 : 0,
              brow: t > 3.3 && t < 4.2 ? 1 : 0,
              smile: t > tap ? 1 : 0.6,
              blink: Math.floor(t * 30) % 96 < 4,
              headTilt: reaction ? -6 : 0,
            }}
          />
        </Table>
        <NfcWaves x={612} y={1080} at={tap} size={260} />
        <Dust t={t} seed="s1" />
      </Camera>
    </AbsoluteFill>
  );
};
