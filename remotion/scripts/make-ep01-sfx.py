# SFX EP01 narasi final — 134,2 detik, 48 kHz mono.
# Non-vokal: angin, motor, kertas, deritan kayu, hum lampu, degup, drone sumur.
# Semua event mengikuti beat narasi (lihat EP01-NARASI.md). Tidak ada suara/chanting manusia.
import numpy as np
import soundfile as sf
from scipy import signal
from pathlib import Path

SR = 48000
DUR = 134.2
N = int(DUR * SR)
OUT = Path(__file__).resolve().parents[1] / "public" / "ep01-sfx.wav"

rng = np.random.default_rng(1106)
buf = np.zeros(N, dtype=np.float64)
t = np.arange(N) / SR


def place(x, at, gain=1.0):
    i = int(at * SR)
    j = min(N, i + len(x))
    if 0 <= i < N:
        buf[i:j] += x[: j - i] * gain


def lp(x, f):
    b, a = signal.butter(2, f / (SR / 2), "low")
    return signal.lfilter(b, a, x)


def hp(x, f):
    b, a = signal.butter(2, f / (SR / 2), "high")
    return signal.lfilter(b, a, x)


def env(n, attack=0.05, release=None, curve=2.0):
    release = release or attack
    a = max(1, int(attack * SR))
    r = max(1, int(release * SR))
    e = np.ones(n)
    e[:a] = np.linspace(0, 1, a) ** curve
    e[-r:] = np.linspace(1, 0, r) ** curve
    return e


# ---------- ambience angin, sepanjang episode ----------
wind = lp(rng.standard_normal(N), 420)
wind *= (0.55 + 0.45 * np.sin(2 * np.pi * t / 13.0) ** 2)
buf += wind * 0.075
buf += lp(rng.standard_normal(N), 90) * 0.03

# ---------- motor berhenti (0–4,3 s) ----------
n = int(4.3 * SR)
tt = np.arange(n) / SR
motor = (np.sin(2 * np.pi * 46 * tt) + 0.45 * np.sin(2 * np.pi * 92 * tt + 0.4)) * 0.16
motor += lp(rng.standard_normal(n), 700) * 0.10
motor *= np.minimum(1, tt / 0.35) * np.clip((4.3 - tt) / 0.9, 0, 1)
place(motor, 0.0, 1.0)

# ---------- deritan kayu / rumah ----------
def creak(dur=0.7):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * (60 + 170 * tt) * tt) * np.exp(-tt * 5) * 0.16
    x += lp(rng.standard_normal(n), 900) * np.exp(-tt * 9) * 0.10
    return x * env(n, 0.02, 0.25)


for at in [16.6, 30.4, 37.4, 53.9, 60.9, 75.4, 91.3, 116.7]:
    place(creak(), at, 0.7)

# ---------- kertas / catatan hutang ----------
def paper(dur=1.4):
    n = int(dur * SR)
    x = hp(rng.standard_normal(n), 1800) * np.exp(-np.linspace(0, 3.2, n))
    return x * env(n, 0.03, 0.5) * 0.10


for at in [36.3, 40.1, 48.2, 51.4]:
    place(paper(), at, 1.0)

# ---------- hum lampu di rumah tua ----------
n = int(6.4 * SR)
tt = np.arange(n) / SR
lamp = (np.sin(2 * np.pi * 100 * tt) + 0.35 * np.sin(2 * np.pi * 200 * tt)) * 0.035
lamp *= 0.7 + 0.3 * (np.sin(2 * np.pi * 7.3 * tt) > 0.8)
lamp *= env(n, 0.4, 0.6)
place(lamp, 53.6, 1.0)

# ---------- degup jantung di momen horor ----------
def thud(f0, dur, g):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    f = f0 * (1 + 1.6 * np.exp(-tt * 28))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 13) * g


def heartbeat():
    n = int(1.05 * SR)
    o = np.zeros(n)
    a = thud(56, 0.32, 0.30)
    o[: len(a)] += a
    b = thud(49, 0.32, 0.22)
    o[int(0.25 * SR): int(0.25 * SR) + len(b)] += b
    return o


for at in [58.4, 73.8, 117.0, 129.6]:
    place(heartbeat(), at, 0.85)

# ---------- resonansi jauh (bukan suara manusia) ----------
def distant(dur=3.0, f=108.0):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 1.5 * tt + 0.8)
    x *= 0.7 + 0.3 * np.sin(2 * np.pi * 4.7 * tt)
    return x * env(n, 0.5, 0.8) * 0.045


place(distant(3.0, 112), 11.9, 1.0)
place(distant(7.5, 96), 126.2, 1.0)

# ---------- drone sumur saat panggilan ----------
n = int(8.0 * SR)
tt = np.arange(n) / SR
drone = (np.sin(2 * np.pi * 58 * tt) + 0.5 * np.sin(2 * np.pi * 87 * tt + 0.7)) * 0.075
drone *= np.minimum(1, tt / 1.4) * env(n, 0.2, 1.6)
place(drone, 126.2, 1.0)

# ---------- whoosh halus di peralihan scene ----------
def whoosh(dur=0.55):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 1300) * np.sin(np.pi * tt / dur)
    return x * 0.055


for at in [15.6, 35.9, 53.6, 60.0, 66.0, 74.3, 90.4, 115.5]:
    place(whoosh(), at - 0.2, 0.65)

# ---------- finishing ----------
fi = int(0.25 * SR)
fo = int(0.6 * SR)
buf[:fi] *= np.linspace(0, 1, fi)
buf[-fo:] *= np.linspace(1, 0, fo)
buf = buf / (np.max(np.abs(buf)) + 1e-9) * 0.9

OUT.parent.mkdir(parents=True, exist_ok=True)
sf.write(str(OUT), buf.astype(np.float32), SR)
print(f"written {OUT}  dur={DUR}s  sr={SR}")
