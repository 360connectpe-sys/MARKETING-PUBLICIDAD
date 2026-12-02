import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { f } from "../timing";

// [archivo, segundo, volumen] — Pixabay Content License (mp3) y retro sintetizados (wav).
export const SFX: [string, number, number][] = [
  ["whoosh.mp3", 0.1, 0.18], ["pop.mp3", 0.76, 0.2], ["pop.mp3", 2.6, 0.18],
  ["impact-bass-1.mp3", 3.71, 0.26], ["sparkle.mp3", 3.75, 0.24], ["pop.mp3", 4.96, 0.22], ["pop.mp3", 5.77, 0.24], ["pop.mp3", 6.17, 0.24],
  ["whoosh-cinematic.mp3", 6.9, 0.3], ["sparkle.mp3", 7.5, 0.2],
  ["click.mp3", 9.32, 0.3], ["riser.mp3", 9.4, 0.14], ["impact-bass-2.mp3", 10.34, 0.34], ["sparkle.mp3", 10.36, 0.28],
  ["whoosh.mp3", 11.0, 0.26], ["key-press.mp3", 11.25, 0.2], ["key-press.mp3", 11.45, 0.2], ["ping.mp3", 11.77, 0.3], ["ping.mp3", 12.48, 0.3], ["notification.mp3", 12.97, 0.24],
  ["whoosh.mp3", 13.1, 0.26], ["pop.mp3", 15.3, 0.16], ["pop.mp3", 15.45, 0.16], ["pop.mp3", 15.6, 0.16], ["pop.mp3", 15.75, 0.16],
  ["click.mp3", 16.72, 0.32], ["click.mp3", 17.33, 0.32], ["click.mp3", 17.92, 0.32], ["click.mp3", 18.16, 0.32], ["whoosh-short.mp3", 18.9, 0.2], ["pop.mp3", 20.02, 0.28], ["notification.mp3", 20.17, 0.26],
  ["whoosh.mp3", 20.62, 0.26], ["retro-moneda.wav", 20.95, 0.12], ["retro-moneda.wav", 21.25, 0.12], ["retro-moneda.wav", 21.55, 0.12],
  ["whoosh-short.mp3", 23.12, 0.22], ["whoosh-short.mp3", 23.48, 0.2], ["whoosh-short.mp3", 23.82, 0.22], ["click-soft.mp3", 24.05, 0.28], ["pop.mp3", 25.88, 0.26],
  ["riser.mp3", 26.2, 0.14], ["impact-bass-2.mp3", 27.13, 0.34], ["sparkle.mp3", 27.15, 0.28],
  ["pop.mp3", 29.19, 0.22], ["pop.mp3", 29.76, 0.22], ["pop.mp3", 30.47, 0.22], ["pop.mp3", 31.04, 0.22],
  ["whoosh.mp3", 32.15, 0.26], ["pop.mp3", 32.95, 0.26], ["notification.mp3", 34.05, 0.22], ["notification.mp3", 34.65, 0.2], ["pop.mp3", 35.58, 0.22],
  ["whoosh.mp3", 36.55, 0.26], ["whoosh-short.mp3", 37.87, 0.24], ["whoosh-short.mp3", 39.04, 0.24], ["whoosh-short.mp3", 39.94, 0.24], ["whoosh-short.mp3", 41.25, 0.24], ["sparkle.mp3", 42.27, 0.24],
  ["whoosh.mp3", 43.78, 0.26], ["pop.mp3", 44.1, 0.14], ["key-press.mp3", 45.9, 0.12], ["key-press.mp3", 46.3, 0.12], ["key-press.mp3", 46.7, 0.12], ["impact-bass-1.mp3", 47.14, 0.36], ["sparkle.mp3", 47.16, 0.3],
  ["whoosh-cinematic.mp3", 47.85, 0.26], ["sparkle.mp3", 48.05, 0.26], ["whoosh-short.mp3", 48.15, 0.2], ["whoosh-short.mp3", 48.4, 0.2], ["pop.mp3", 48.7, 0.26],
  ["ping.mp3", 50.43, 0.28], ["notification.mp3", 51.55, 0.26], ["sparkle.mp3", 54.2, 0.24],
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
