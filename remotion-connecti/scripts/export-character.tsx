// Exporta a Connecti en SVG: poses completas, expresiones y bocas para la sincronía de labios.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import fs from "node:fs";
import { BASE_POSE, Connecti, Pose } from "../src/character/Connecti";
import { SHEET_POSES } from "../src/character/CharacterSheet";

const OUT = "personaje";
fs.mkdirSync(`${OUT}/poses`, { recursive: true });
fs.mkdirSync(`${OUT}/bocas`, { recursive: true });
fs.mkdirSync(`${OUT}/expresiones`, { recursive: true });

const svg = (pose: Partial<Pose>, viewBox = "-40 -20 480 580") => {
  const html = renderToStaticMarkup(<Connecti pose={{ ...BASE_POSE, ...pose, x: 200, y: 540, scale: 1 }} idPrefix="cx" />);
  return html
    .replace(/<svg[^>]*?viewBox="0 0 400 560"[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="960" height="${Math.round((960 * +viewBox.split(" ")[3]) / +viewBox.split(" ")[2])}">`)
    .replace(/style="[^"]*"/, "");
};
const slug = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");

for (const p of SHEET_POSES) fs.writeFileSync(`${OUT}/poses/connecti-${slug(p.name)}.svg`, svg(p.pose));

const FACE = "100 140 200 170"; // recorte de la pantalla-cara
const MOUTHS: [string, Partial<Pose>][] = [
  ["cerrada-sonrisa", { mouthOpen: 0, smile: 1 }],
  ["cerrada-neutral", { mouthOpen: 0, smile: 0 }],
  ["a", { mouthOpen: 0.9, mouthWide: 0.6 }],
  ["e", { mouthOpen: 0.5, mouthWide: 1 }],
  ["i", { mouthOpen: 0.3, mouthWide: 1, smile: 1 }],
  ["o", { mouthOpen: 0.75, mouthWide: 0 }],
  ["u", { mouthOpen: 0.4, mouthWide: 0 }],
  ["m-b-p", { mouthOpen: 0, smile: 0.2 }],
];
for (const [n, p] of MOUTHS) fs.writeFileSync(`${OUT}/bocas/boca-${n}.svg`, svg(p, FACE));

const EXPR: [string, Partial<Pose>][] = [
  ["feliz", { eyes: "happy", smile: 1, browL: 0.4, browR: 0.4 }],
  ["sorpresa", { eyes: "wide", browL: 1, browR: 1, mouthOpen: 0.6, mouthWide: 0.1 }],
  ["aburrida", { eyes: "squint", smile: -0.3, browL: -0.3, browR: -0.3 }],
  ["pensativa", { lookX: -0.7, lookY: -0.8, browTilt: 0.6, smile: 0 }],
  ["picara", { browTilt: -0.5, browR: 0.6, smile: 0.9, lookX: 0.4 }],
  ["guino", { blinkR: 1, smile: 1, browL: 0.5 }],
  ["parpadeo", { blinkL: 1, blinkR: 1 }],
  ["dormida", { screenOn: 0 }],
];
for (const [n, p] of EXPR) fs.writeFileSync(`${OUT}/expresiones/cara-${n}.svg`, svg(p, FACE));
console.log("ok");
