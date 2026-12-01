import React from "react";
import { useCurrentFrame } from "remotion";
import { Connecti, Pose } from "../character/Connecti";
import { performance } from "../character/acting";
import { FPS } from "../timing";

/** Connecti actuando en el segundo actual, con el encuadre de cada escena. */
export const usePose = (x: number, y: number, scale: number, over: Partial<Pose> = {}): Pose => {
  const t = useCurrentFrame() / FPS;
  return { ...performance(t), x, y, scale, ...over };
};

export const Actor: React.FC<{ pose: Pose; id: string }> = ({ pose, id }) => <Connecti pose={pose} idPrefix={id} />;
