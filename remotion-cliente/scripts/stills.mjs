// Uso: node scripts/stills.mjs 1.0 4.7 8.2 ...  → out/review/*.png + hoja de contacto
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const secs = process.argv.slice(2).map(Number);
const BROWSER = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: process.env.COMP || "ClientePerdido", browserExecutable: BROWSER });
fs.mkdirSync("out/review", { recursive: true });
const files = [];
for (const s of secs) {
  const out = `out/review/f-${String(s).padStart(5, "0")}.png`;
  await renderStill({ serveUrl, composition, output: out, frame: Math.round(s * 30), browserExecutable: BROWSER, chromiumOptions: { gl: "swiftshader" }, scale: 0.5 });
  files.push(out);
}
execFileSync("python3", ["-I", "-c", `
import sys
from PIL import Image, ImageDraw
fs=sys.argv[1:]; n=len(fs); cols=min(5,n); rows=(n+cols-1)//cols
W,H=540,960; sheet=Image.new('RGB',(cols*W,rows*(H+30)),(20,20,20)); d=ImageDraw.Draw(sheet)
for i,f in enumerate(fs):
  im=Image.open(f).convert('RGB'); x=(i%cols)*W; y=(i//cols)*(H+30)
  sheet.paste(im,(x,y+30)); d.text((x+8,y+6),f.split('f-')[1][:-4]+'s',fill=(255,255,255))
sheet.save('out/review/sheet.jpg',quality=82)
`, ...files]);
console.log("out/review/sheet.jpg");
