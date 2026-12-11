import { Config } from "@remotion/cli/config";

// Navegador local del entorno (no se descarga nada al renderizar).
Config.setBrowserExecutable(
  "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell",
);
Config.setChromiumOpenGlRenderer("swiftshader");
// Máxima calidad
Config.setVideoImageFormat("png");
Config.setCodec("h264");
Config.setCrf(14);
Config.setPixelFormat("yuv420p");
Config.setAudioBitrate("320k");
Config.setOverwriteOutput(true);
