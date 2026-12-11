import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { f } from "../timing";

// [archivo, segundo, volumen] — Pixabay Content License. Discretos, siempre por debajo de la voz.
export const SFX: [string, number, number][] = [
  ["pop.mp3", 0.4, 0.14], ["glitch-1.mp3", 1.9, 0.12], ["pop.mp3", 2.78, 0.18], ["chime.mp3", 3.02, 0.18],
  ["whoosh-short.mp3", 3.35, 0.14], ["whoosh-short.mp3", 3.6, 0.12],
  ["whoosh.mp3", 4.0, 0.2], ["ping.mp3", 4.9, 0.22], ["notification.mp3", 5.0, 0.18],
  ["sparkle.mp3", 5.6, 0.18], ["typing.mp3", 6.2, 0.1],
  ["whoosh.mp3", 7.2, 0.2], ["ping.mp3", 8.0, 0.22], ["notification.mp3", 8.1, 0.18], ["click.mp3", 9.95, 0.22], ["pop.mp3", 10.0, 0.16],
  ["whoosh.mp3", 10.72, 0.2], ["ping.mp3", 11.5, 0.22], ["notification.mp3", 11.6, 0.18], ["pop.mp3", 12.4, 0.12], ["pop.mp3", 12.8, 0.12],
  ["whoosh.mp3", 14.24, 0.2], ["ping.mp3", 15.0, 0.22], ["notification.mp3", 15.1, 0.18], ["typing.mp3", 15.5, 0.1], ["whoosh-short.mp3", 17.05, 0.18], ["notification.mp3", 17.6, 0.2],
  ["whoosh.mp3", 18.12, 0.2], ["pop.mp3", 18.4, 0.16], ["whoosh-short.mp3", 20.0, 0.16], ["ping.mp3", 20.95, 0.24], ["notification.mp3", 21.1, 0.18],
  ["riser.mp3", 21.3, 0.1], ["whoosh-cinematic.mp3", 22.05, 0.22], ["sparkle.mp3", 22.3, 0.2],
  ["pop.mp3", 22.6, 0.14], ["pop.mp3", 22.72, 0.14], ["pop.mp3", 22.84, 0.14], ["pop.mp3", 22.96, 0.14], ["click-soft.mp3", 23.2, 0.2],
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
