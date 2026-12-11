"""Analiza la narración y genera la apertura de boca por fotograma (30 fps).
open: energía de la voz (0 = cerrada, 1 = muy abierta)
wide: brillo espectral (alto = vocales abiertas/sonrisa "e/i", bajo = redondas "o/u")"""
import json, sys, wave
import numpy as np
src, dst = sys.argv[1], sys.argv[2]
w = wave.open(src)
sr = w.getframerate(); n = w.getnframes(); ch = w.getnchannels()
a = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
if ch > 1: a = a.reshape(-1, ch).mean(1)
fps = 30; hop = sr // fps; win = hop * 2
frames = int(np.ceil(len(a) / hop))
rms, cen = [], []
freqs = np.fft.rfftfreq(win, 1 / sr)
band = (freqs > 200) & (freqs < 4000)
for i in range(frames):
    seg = a[max(0, i * hop - hop // 2): i * hop - hop // 2 + win]
    if len(seg) < win: seg = np.pad(seg, (0, win - len(seg)))
    seg = seg * np.hanning(win)
    rms.append(np.sqrt((seg ** 2).mean()))
    sp = np.abs(np.fft.rfft(seg))[band]
    cen.append((freqs[band] * sp).sum() / (sp.sum() + 1e-9))
rms = np.array(rms); cen = np.array(cen)
db = 20 * np.log10(rms + 1e-6)
hi = np.percentile(db, 97); lo = hi - 34
op = np.clip((db - lo) / (hi - lo), 0, 1) ** 1.6
# suavizado: ataque rápido, caída suave
out = np.zeros_like(op)
for i, v in enumerate(op):
    prev = out[i - 1] if i else 0
    out[i] = v if v > prev else prev * 0.55 + v * 0.45
out[out < 0.08] = 0
wide = np.clip((cen - 900) / 1600, 0, 1)
json.dump([[round(float(o), 2), round(float(x), 2)] for o, x in zip(out, wide)], open(dst, "w"))
print(frames, "frames; open>0:", int((out > 0).sum()))
