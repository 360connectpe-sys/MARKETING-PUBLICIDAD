import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { f } from "../timing";

// [archivo, segundo, volumen] — efectos discretos (Pixabay Content License y sintetizados para el proyecto).
export const SFX: [string, number, number][] = [
  ["click-soft.mp3", 0.1, 0.1], ["key-press.mp3", 0.4, 0.06], ["key-press.mp3", 0.7, 0.06], ["key-press.mp3", 1.0, 0.06],
  ["retro-moneda.wav", 1.0, 0.05], ["retro-moneda.wav", 1.6, 0.05], ["retro-moneda.wav", 2.2, 0.05],
  ["notification.mp3", 3.62, 0.12], ["whoosh-short.mp3", 3.65, 0.1],
  ["whoosh.mp3", 5.15, 0.14], ["pop.mp3", 6.3, 0.1], ["impact-bass-1.mp3", 6.75, 0.14], ["glitch-1.mp3", 6.95, 0.08],
  ["whoosh-cinematic.mp3", 7.07, 0.16], ["sparkle.mp3", 7.35, 0.12],
  ["sparkle.mp3", 9.34, 0.12], ["whoosh-short.mp3", 10.05, 0.1], ["escaneo.wav", 10.5, 0.1], ["chime.mp3", 11.3, 0.12], ["pop.mp3", 12.02, 0.1],
  ["whoosh-cinematic.mp3", 13.3, 0.14],
  ["pop.mp3", 15.47, 0.09], ["pop.mp3", 16.11, 0.09], ["pop.mp3", 16.82, 0.09], ["pop.mp3", 17.34, 0.09], ["pop.mp3", 18.44, 0.09], ["pop.mp3", 19.26, 0.09], ["pop.mp3", 20.45, 0.09],
  ["sparkle.mp3", 21.0, 0.1],
  ["pop.mp3", 21.54, 0.08], ["pop.mp3", 22.63, 0.08], ["pop.mp3", 24.07, 0.08], ["whoosh.mp3", 25.2, 0.12],
  ["click.mp3", 25.9, 0.14], ["click.mp3", 26.35, 0.12], ["click.mp3", 26.95, 0.14], ["chime.mp3", 27.03, 0.12],
  ["whoosh.mp3", 27.3, 0.12], ["escaneo.wav", 28.0, 0.1], ["retro-moneda.wav", 28.55, 0.05], ["retro-moneda.wav", 28.75, 0.05], ["impact-bass-2.mp3", 28.52, 0.12],
  ["whoosh-short.mp3", 29.5, 0.12], ["click-soft.mp3", 30.73, 0.12], ["click-soft.mp3", 31.0, 0.12], ["whoosh-short.mp3", 31.23, 0.1], ["sparkle.mp3", 31.65, 0.1],
  ["whoosh.mp3", 32.3, 0.1], ["pop.mp3", 32.4, 0.07], ["pop.mp3", 32.55, 0.07], ["pop.mp3", 32.7, 0.07],
  ["whoosh.mp3", 34.35, 0.12], ["sparkle.mp3", 38.64, 0.1],
  ["click.mp3", 40.6, 0.14], ["whoosh-cinematic.mp3", 40.68, 0.14], ["sparkle.mp3", 41.0, 0.12],
  ["pop.mp3", 42.1, 0.07], ["pop.mp3", 42.18, 0.07], ["pop.mp3", 42.26, 0.07], ["pop.mp3", 42.34, 0.07], ["pop.mp3", 42.42, 0.07], ["pop.mp3", 42.5, 0.07], ["retro-moneda.wav", 43.1, 0.06],
  ["whoosh.mp3", 45.2, 0.12], ["sparkle.mp3", 45.9, 0.1], ["whoosh-short.mp3", 46.8, 0.1], ["notification.mp3", 47.45, 0.12],
  ["whoosh-cinematic.mp3", 48.85, 0.14], ["pop.mp3", 49.95, 0.1], ["riser.mp3", 51.2, 0.08], ["impact-bass-1.mp3", 52.26, 0.14], ["sparkle.mp3", 52.3, 0.14],
  ["whoosh.mp3", 53.35, 0.12], ["pop.mp3", 53.7, 0.1], ["sparkle.mp3", 57.7, 0.1],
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
