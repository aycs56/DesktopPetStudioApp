import numpy as np
import wave
import sys

shots = int(sys.argv[1])
closing = 4 + 3 * shots
sr = 48000
rng = np.random.default_rng(16)
mix = np.zeros(((closing + 4) * sr, 2), dtype=float)


def note(t, d, key, vol, timbre=0, pan=0):
    start = round(sr * t)
    n = min(round(sr * d), len(mix) - start)
    if n <= 0:
        return
    dt = np.arange(n) / sr
    ph = 2 * np.pi * 440 * 2 ** ((key - 69) / 12) * dt
    env = np.minimum(1, dt / 0.009) * np.minimum(1, (dt[-1] - dt) / 0.045)
    if timbre == 0:
        y = (np.sin(ph) + 0.28 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)) * np.exp(-dt * 5)
    if timbre == 1:
        y = (np.sin(ph) + 0.24 * np.sin(2 * ph)) * np.exp(-dt * 3.8)
    if timbre == 2:
        y = (np.sin(ph) + 0.36 * np.sin(ph * 3) + 0.12 * np.sin(ph * 5)) * np.exp(-dt * 3.3)
    if timbre == 3:
        y = np.sin(2 * np.pi * (48 * dt + 3 * (1 - np.exp(-dt * 37)))) * np.exp(-dt * 14)
    if timbre == 4:
        y = (np.diff(rng.normal(size=n + 1)) * 0.45) * np.exp(-dt * 28)
    if timbre == 5:
        y = (np.sin(ph * (1 + 0.00045 * np.sin(dt * 13))) + 0.45 * np.sin(ph * 2.003)) * np.exp(
            -dt * 2
        )
    buf = y * env * vol
    mix[start : start + n] += buf[:, None] * np.array([1 - pan, 1 + pan])[None, :]


chords = [
    [50, 54, 57, 61, 64],
    [45, 52, 57, 59, 61],
    [47, 54, 57, 62, 66],
    [43, 50, 54, 57, 59],
    [50, 54, 57, 61, 64],
    [42, 49, 52, 57, 61],
    [43, 50, 54, 57, 59],
    [45, 52, 55, 59, 61],
]
mel = [
    [74, 78, 81, 85, 83, 81],
    [76, 73, 76, 78, 81, 0],
    [78, 81, 83, 86, 85, 81],
    [79, 78, 76, 74, 71, 0],
    [74, 78, 81, 85, 88, 86],
    [85, 81, 78, 76, 73, 0],
    [71, 74, 78, 83, 81, 78],
    [76, 73, 76, 79, 81, 0],
]
# Pairs of three-second portraits span three bars. For an odd cast,
# use a short pickup before the four-second resolution.
starts = list(range(0, closing, 2)) + [closing, closing + 2]
for bar, t in enumerate(starts):
    last = t == closing + 2
    pickup = t == closing - 1
    chord = 0 if last else 7 if t == closing else 3 if t >= closing - 2 else bar % 8
    c = chords[chord]
    for beat in [0, 1] if pickup else [0, 1, 2.5, 3.5] if not last else [0]:
        note(t + 0.5 * beat, 0.45, c[0] - 12 + (7 if beat in (2.5,) else 0), 0.14, 1)
    for frac in [0.25, 1] if pickup else [0.25, 1, 1.75, 2.5, 3.25] if not last else [0]:
        for j, key in enumerate(c[1:]):
            note(
                t + frac * 0.5 + 0.009 * j,
                0.32 if not last else 1.9,
                key,
                0.039,
                0,
                (j - 1.5) * 0.2,
            )
    if not last:
        for b in range(2 if pickup else 4):
            if bar >= 2 or b % 2 == 0:
                note(t + b * 0.5, 0.25, 0, 0.15 if b % 2 == 0 else 0.07, 3)
            if b % 2:
                note(t + b * 0.5, 0.14, 0, 0.065, 4, 0.18)
            note(t + b * 0.5 + 0.25, 0.11, 0, 0.037, 4, -0.28)
        for beat, key in zip([0, 0.75, 1, 1.5, 2.5, 3], mel[chord]):
            if pickup and beat >= 1.5:
                continue
            if key and (bar < 8 or bar % 3 or beat not in (0.75, 2.5)):
                note(t + beat * 0.5, 0.5, key, 0.093, 2 if bar < 8 else 0, 0.15 * np.sin(bar))
                note(t + beat * 0.5 + 0.37, 0.38, key, 0.023, 0, -0.32)
    else:
        for j, k in enumerate([62, 69, 74, 78, 81, 86]):
            note(t + 0.079 * j, 1.7, k, 0.09, 5, 0.2 * j / 6)
for i in range(shots + 1):
    for j, interval in enumerate([0, 7, 12]):
        note(4 + i * 3 + 0.05 * j, 0.37, 74 + interval, 0.052, 5, 0.25 * (-1) ** i)
# Paired, quiet bell answers under the featured heart and key.
for t, notes, pan in [(4.44, [78, 81, 86], -0.3), (7.44, [76, 79, 83], 0.3)]:
    for j, key in enumerate(notes):
        note(t + j * 0.12, 0.62, key, 0.047, 5, pan)
mix[:1440] *= np.linspace(0, 1, 1440)[:, None]
mix[-20000:] *= np.linspace(1, 0, 20000)[:, None]
mix = 0.81 * mix / np.max(np.abs(mix))
with wave.open(sys.argv[2], "wb") as f:
    f.setparams((2, 2, sr, 0, "NONE", "NONE"))
    f.writeframes((mix * 32767).astype("<i2").tobytes())
