import React, { useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

const WEIGHTS = [400, 500, 600, 700, 800, 900];
let loaded: Promise<void> | null = null;
const loadAll = () => {
  if (!loaded) {
    loaded = Promise.all(
      WEIGHTS.map(async (w) => {
        const face = new FontFace("Poppins", `url(${staticFile(`fonts/poppins-latin-${w}-normal.woff2`)}) format("woff2")`, {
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
  const [handle] = useState(() => delayRender("Cargando Poppins"));
  React.useEffect(() => {
    loadAll().then(() => continueRender(handle));
  }, [handle]);
  return null;
};
