import React, { useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

const FACES: [string, string, number][] = [
  ...[400, 500, 600, 700, 800, 900].map((w) => ["Poppins", `fonts/poppins-latin-${w}-normal.woff2`, w] as [string, string, number]),
  ...[400, 600, 700, 800, 900].map((w) => ["Inter", `fonts/inter-latin-${w}-normal.woff2`, w] as [string, string, number]),
];
let loaded: Promise<void> | null = null;
const loadAll = () => {
  if (!loaded) {
    loaded = Promise.all(
      FACES.map(async ([fam, file, w]) => {
        const face = new FontFace(fam, `url(${staticFile(file)}) format("woff2")`, {
          weight: String(w),
        });
        await face.load();
        document.fonts.add(face);
      }),
    ).then(() => undefined);
  }
  return loaded;
};

export const Fonts: React.FC = () => {
  const [handle] = useState(() => delayRender("Cargando Poppins e Inter"));
  React.useEffect(() => {
    loadAll().then(() => continueRender(handle));
  }, [handle]);
  return null;
};
