import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { f } from "../timing";

// Efectos de sonido (Pixabay Content License). Cada uno empieza 1 fotograma después de su
// acción en pantalla y queda por debajo de la voz.
export const SFX: [string, number, number][] = [
  ["ping", 4.69, 0.35],
  ["sparkle", 4.72, 0.3],
  ["whoosh-cinematic", 5.05, 0.32],
  ["impact-bass-1", 5.5, 0.25],
  ["whoosh-short", 7.9, 0.28],
  ["pop", 10.12, 0.38],
  ["pop", 10.86, 0.38],
  ["whoosh", 10.95, 0.3],
  ["ping", 12.45, 0.25],
  ["click-soft", 13.12, 0.45],
  ["click-soft", 13.88, 0.45],
  ["click-soft", 14.55, 0.45],
  ["notification", 16.15, 0.3],
  ["key-press", 16.5, 0.25],
  ["sparkle", 18.05, 0.3],
  ["ping", 19.15, 0.3],
  ["whoosh-short", 20.2, 0.3],
  ["pop", 20.4, 0.35],
  ["pop", 22.28, 0.35],
  ["pop", 23.06, 0.35],
  ["whoosh", 23.86, 0.3],
  ["whoosh-short", 26.8, 0.25],
  ["whoosh-short", 27.88, 0.22],
  ["whoosh-short", 28.79, 0.25],
  ["whoosh-short", 29.62, 0.22],
  ["pop", 30.42, 0.35],
  ["whoosh-cinematic", 31.75, 0.28],
  ["notification", 32.35, 0.22],
  ["notification", 33.25, 0.2],
  ["notification", 34.05, 0.2],
  ["whoosh", 36.2, 0.3],
  ["impact-bass-1", 37.4, 0.22],
  ["click-soft", 39.25, 0.5],
  ["sparkle", 40.6, 0.3],
  ["riser", 40.3, 0.18],
  ["impact-bass-1", 41.97, 0.3],
  ["sparkle", 44.25, 0.28],
];

export const SoundEffects: React.FC = () => (
  <>
    {SFX.map(([name, at, vol], i) => (
      <Sequence key={i} from={f(at)} durationInFrames={f(3)}>
        <Audio src={staticFile(`audio/sfx/${name}.mp3`)} volume={vol} />
      </Sequence>
    ))}
  </>
);
