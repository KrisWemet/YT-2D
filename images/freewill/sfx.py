#!/usr/bin/env python3
"""Procedural SFX for the free will Short -> public/freewill/sfx/*.wav (48 kHz mono, peak -1 dBFS).
Run from images/freewill/."""
import os, wave
import numpy as np

SR = 48000
OUT = '../../public/freewill/sfx'
rng = np.random.default_rng(23)


def save(name, x):
    x = np.asarray(x, np.float64); f = int(0.003 * SR)
    if len(x) > 2 * f:
        x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    x = x / (np.abs(x).max() + 1e-12) * 10 ** (-1 / 20)
    with wave.open(f'{OUT}/{name}.wav', 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def tt(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))


def svf(x, fc, q=1.2, mode='lp'):
    fc = np.broadcast_to(np.asarray(fc, np.float64), x.shape); low = band = 0.0; y = np.zeros_like(x)
    for i in range(len(x)):
        f = 2 * np.sin(np.pi * min(fc[i], SR / 6) / SR); high = x[i] - low - band / q
        band += f * high; low += f * band; y[i] = low if mode == 'lp' else band
    return y


def env(d, tau, att=0.004):
    t = tt(d); return np.minimum(1, t / att) * np.exp(-t / tau)


os.makedirs(OUT, exist_ok=True)

# unzip: a run of zipper-tooth ticks, speeding up and rising in pitch
d = 0.5; x = np.zeros(int(d * SR)); tcur = 0.0; k = 0
while tcur < d - 0.012:
    n = int(0.006 * SR); s = int(tcur * SR)
    tooth = svf(rng.standard_normal(n), 1800 + 3400 * (tcur / d), 4, 'bp') * np.exp(-np.arange(n) / (0.0015 * SR))
    x[s:s + n] += tooth * (0.6 + 0.4 * (k % 2))
    tcur += 0.028 * (1 - 0.7 * tcur / d); k += 1
save('unzip', x + 0.08 * svf(noise(d), 2600, 1.0, 'bp') * np.sin(np.pi * tt(d) / d))

# sting: a low minor chord that swells in and dies away, with a dark noise breath
d = 1.0; t = tt(d)
chord = sum(a * np.sin(2 * np.pi * f * t + p) for f, a, p in [(55, 0.9, 0), (110, 0.7, 0.3), (130.81, 0.55, 1.1), (164.81, 0.5, 2.0), (220.6, 0.25, 0.7)])
chord *= 1 + 0.15 * np.sin(2 * np.pi * 5.5 * t)
shape = np.minimum(1, t / 0.12) ** 2 * np.exp(-np.maximum(t - 0.12, 0) / 0.45)
save('sting', chord * shape + 0.3 * svf(noise(d), 400, 0.8) * shape)

# crumple: a crackle of paper snaps
d = 0.4; x = np.zeros(int(d * SR))
for _ in range(70):
    s = int(rng.uniform(0, d - 0.02) * SR); n = int(rng.uniform(0.002, 0.012) * SR)
    x[s:s + n] += rng.standard_normal(n) * rng.uniform(0.3, 1.0) * np.exp(-np.arange(n) / (0.003 * SR))
x = svf(x, 3800, 0.9, 'bp') + 0.3 * svf(x, 1200, 0.9, 'bp')
save('crumple', x * np.sin(np.pi * np.minimum(tt(d) / d, 1)) ** 0.5)

# scribble: a pencil scratching in quick strokes
d = 0.6; t = tt(d)
strokes = np.abs(np.sin(2 * np.pi * 7.5 * t + 0.6 * np.sin(2 * np.pi * 2.1 * t))) ** 1.5
scratch = svf(noise(d), 3000 + 900 * np.sin(2 * np.pi * 7.5 * t), 2.2, 'bp')
save('scribble', scratch * strokes * (0.8 + 0.2 * rng.random(len(t))))

# cluck: two quick "buk" blips, the second higher
d = 0.35; x = np.zeros(int(d * SR))
for s0, f0 in [(0.0, 620), (0.15, 760)]:
    n = int(0.085 * SR); u = np.arange(n) / SR
    f = f0 * (1 - 1.8 * u)
    ph = 2 * np.pi * np.cumsum(f) / SR
    blip = (np.sin(ph) + 0.6 * np.sin(2 * ph) + 0.35 * np.sin(3 * ph)) * np.exp(-u / 0.03) * np.minimum(1, u / 0.002)
    s = int(s0 * SR); x[s:s + n] += blip
save('cluck', x)
print('ok')
