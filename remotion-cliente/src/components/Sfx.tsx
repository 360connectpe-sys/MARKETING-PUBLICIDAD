import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { f } from "../timing";

// [archivo, segundo, volumen] — Pixabay Content License; alarma y escaneo sintetizados aquí.
export const SFX: [string, number, number][] = [
  ["pop.mp3", 0.3, 0.12],
  ["alarma.wav", 1.15, 0.2], ["impact-bass-1.mp3", 1.22, 0.24], ["whoosh-short.mp3", 1.55, 0.16], ["chime.mp3", 2.6, 0.12],
  ["whoosh.mp3", 3.85, 0.18], ["caja.wav", 4.35, 0.24], ["retro-moneda.wav", 4.45, 0.08], ["retro-moneda.wav", 4.6, 0.08],
  ["pop.mp3", 6.0, 0.16], ["glitch-1.mp3", 6.85, 0.12], ["pop.mp3", 6.8, 0.14],
  ["whoosh-cinematic.mp3", 8.5, 0.18], ["sparkle.mp3", 8.8, 0.14], ["whoosh-short.mp3", 9.45, 0.14], ["click.mp3", 10.25, 0.22], ["whoosh-short.mp3", 10.55, 0.16], ["glitch-1.mp3", 11.05, 0.12],
  ["whoosh.mp3", 11.5, 0.18], ["notification.mp3", 12.2, 0.12], ["pop.mp3", 12.9, 0.1], ["pop.mp3", 13.9, 0.1],
  ["whoosh.mp3", 14.2, 0.18], ["pop.mp3", 14.35, 0.16], ["sparkle.mp3", 14.7, 0.18],
  ["pop.mp3", 15.6, 0.1], ["pop.mp3", 15.78, 0.1], ["pop.mp3", 15.96, 0.1], ["pop.mp3", 16.14, 0.1], ["pop.mp3", 16.32, 0.1],
  ["whoosh-short.mp3", 17.1, 0.14], ["notification.mp3", 17.45, 0.12], ["whoosh-short.mp3", 18.1, 0.14], ["whoosh-short.mp3", 19.3, 0.14], ["notification.mp3", 19.55, 0.14], ["whoosh-short.mp3", 20.2, 0.14], ["sparkle.mp3", 21.1, 0.18],
  ["whoosh.mp3", 22.05, 0.18], ["ping.mp3", 23.45, 0.22], ["notification.mp3", 23.6, 0.14], ["escaneo.wav", 24.95, 0.16], ["ping.mp3", 26.05, 0.2], ["pop.mp3", 26.35, 0.16],
  ["notification.mp3", 26.95, 0.2], ["whoosh.mp3", 27.5, 0.16], ["campana.wav", 27.65, 0.2], ["sparkle.mp3", 28.35, 0.18], ["retro-fanfarria.wav", 28.4, 0.06],
  ["whoosh-cinematic.mp3", 29.55, 0.2], ["sparkle.mp3", 29.8, 0.18], ["pop.mp3", 30.3, 0.16],
];

export const SoundEffects: React.FC = () => (
  <>
    {SFX.map(([name, at, vol], i) => (
      <Sequence key={i} from={f(at)} durationInFrames={f(2.5)}>
        <Audio src={staticFile(`audio/sfx/${name}`)} volume={vol} />
      </Sequence>
    ))}
  </>
);
