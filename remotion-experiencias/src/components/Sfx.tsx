import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { f } from "../timing";

// [archivo, segundo, volumen]. Pixabay Content License (mp3) y sonidos retro sintetizados
// para este proyecto (wav). Cada efecto cae 1 fotograma después de su acción en pantalla.
export const SFX: [string, number, number][] = [
  ["click-soft.mp3", 0.5, 0.22], ["click-soft.mp3", 2.92, 0.2], ["pop.mp3", 3.32, 0.18],
  ["ping.mp3", 5.08, 0.35], ["sparkle.mp3", 5.1, 0.28], ["whoosh-cinematic.mp3", 6.0, 0.3], ["notification.mp3", 6.97, 0.22],
  ["click.mp3", 10.97, 0.32], ["whoosh-short.mp3", 11.05, 0.14], ["click.mp3", 12.68, 0.32], ["pop.mp3", 14.26, 0.22],
  ["click.mp3", 15.44, 0.32], ["ping.mp3", 15.5, 0.28], ["click.mp3", 15.97, 0.3], ["whoosh-short.mp3", 16.6, 0.14],
  ["pop.mp3", 16.94, 0.22], ["whoosh-short.mp3", 18.45, 0.14], ["click.mp3", 18.97, 0.3], ["sparkle.mp3", 19.0, 0.24],
  ["whoosh.mp3", 19.62, 0.26], ["pop.mp3", 21.42, 0.2], ["pop.mp3", 22.02, 0.2], ["pop.mp3", 22.62, 0.2],
  ["whoosh-short.mp3", 23.62, 0.24], ["sparkle.mp3", 24.72, 0.22], ["whoosh-short.mp3", 25.5, 0.2], ["sparkle.mp3", 26.93, 0.22],
  ["glitch-1.mp3", 28.2, 0.28], ["key-press.mp3", 28.7, 0.2], ["retro-punto.wav", 29.22, 0.3], ["whoosh-cinematic.mp3", 29.5, 0.3],
  ["retro-moneda.wav", 30.05, 0.12], ["retro-moneda.wav", 30.55, 0.12], ["retro-moneda.wav", 31.05, 0.12], ["notification.mp3", 32.02, 0.2], ["retro-moneda.wav", 32.55, 0.12],
  ["retro-salto.wav", 33.4, 0.16], ["retro-moneda.wav", 33.82, 0.15], ["retro-salto.wav", 34.2, 0.15], ["retro-moneda.wav", 34.62, 0.15], ["retro-salto.wav", 35.0, 0.15], ["retro-moneda.wav", 35.42, 0.15],
  ["whoosh-short.mp3", 35.98, 0.24], ["impact-bass-2.mp3", 36.17, 0.28], ["whoosh-short.mp3", 36.6, 0.22],
  ["retro-punto.wav", 37.0, 0.18], ["retro-punto.wav", 37.2, 0.18], ["retro-punto.wav", 37.4, 0.18], ["retro-victoria.wav", 37.52, 0.28],
  ["retro-fanfarria.wav", 38.0, 0.3], ["pop.mp3", 38.49, 0.28],
  ["whoosh.mp3", 39.08, 0.26], ["click-soft.mp3", 43.12, 0.3], ["sparkle.mp3", 43.15, 0.22], ["pop.mp3", 45.62, 0.18],
  ["whoosh.mp3", 46.38, 0.26], ["impact-bass-1.mp3", 46.7, 0.24], ["sparkle.mp3", 46.72, 0.24],
  ["pop.mp3", 48.14, 0.24], ["ping.mp3", 49.06, 0.3], ["pop.mp3", 50.28, 0.24], ["sparkle.mp3", 51.32, 0.24],
  ["whoosh.mp3", 53.98, 0.26], ["click-soft.mp3", 54.45, 0.22], ["pop.mp3", 55.55, 0.2], ["click-soft.mp3", 57.5, 0.2],
  ["ping.mp3", 58.48, 0.35], ["sparkle.mp3", 58.5, 0.28], ["pop.mp3", 59.32, 0.18],
  ["whoosh.mp3", 60.98, 0.26], ["impact-bass-1.mp3", 61.15, 0.3], ["sparkle.mp3", 61.2, 0.28], ["pop.mp3", 61.47, 0.28], ["sparkle.mp3", 63.7, 0.2],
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
