import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { f } from "../timing";

// Efectos (Pixabay Content License): [archivo, segundo, volumen]. Cada uno cae 1 fotograma
// después de su acción en pantalla y queda por debajo de la voz.
export const SFX: [string, number, number][] = [
  ["glitch-1", 0.04, 0.25], ["whoosh-short", 0.3, 0.22], ["click-soft", 0.6, 0.3], ["sparkle", 0.32, 0.25],
  ["pop", 2.33, 0.3], ["whoosh", 4.1, 0.28],
  ["whoosh-short", 6.76, 0.25], ["impact-bass-2", 6.95, 0.3], ["click-soft", 7.3, 0.3],
  ["impact-bass-1", 8.75, 0.32], ["sparkle", 9.58, 0.3], ["whoosh", 10.55, 0.28],
  ["click", 11.32, 0.35], ["pop", 11.67, 0.42], ["whoosh-short", 12.5, 0.22], ["whoosh", 13.57, 0.25],
  ["click", 15.1, 0.3], ["pop", 15.3, 0.42], ["whoosh", 15.95, 0.28],
  ["sparkle", 16.77, 0.3], ["pop", 17.4, 0.18], ["pop", 18.62, 0.2], ["pop", 19.06, 0.2],
  ["click-soft", 19.72, 0.35], ["ping", 20.7, 0.35], ["whoosh", 21.3, 0.28],
  ["click", 23.07, 0.5], ["sparkle", 23.12, 0.28], ["pop", 24.0, 0.25], ["whoosh-short", 24.8, 0.25],
  ["pop", 25.52, 0.3], ["notification", 26.42, 0.28], ["key-press", 26.77, 0.25], ["whoosh-short", 27.22, 0.25], ["pop", 27.47, 0.25],
  ["whoosh", 27.88, 0.28], ["sparkle", 29.0, 0.28], ["ping", 30.55, 0.3], ["click-soft", 31.25, 0.3],
  ["whoosh", 31.82, 0.28], ["ping", 33.52, 0.35], ["notification", 33.64, 0.25],
  ["click-soft", 34.92, 0.35], ["key-press", 35.35, 0.18], ["ping", 36.25, 0.3],
  ["whoosh-short", 36.38, 0.25], ["pop", 36.75, 0.3], ["pop", 37.27, 0.3], ["sparkle", 37.57, 0.28],
  ["whoosh-short", 38.42, 0.22], ["click-soft", 38.9, 0.3],
  ["whoosh-cinematic", 41.4, 0.22], ["pop", 41.93, 0.28],
  ["whoosh", 43.62, 0.28], ["impact-bass-1", 44.74, 0.3], ["sparkle", 44.8, 0.28], ["sparkle", 46.2, 0.22], ["pop", 47.32, 0.22],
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
