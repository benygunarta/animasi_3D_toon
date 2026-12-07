# SFX EP03 narasi final — 71,21 detik, 48 kHz mono.
# Non-vokal: angin ladang, jangkrik tipis, resonansi bisikan tak berarah, deritan
# tiang tua, kertas buku nenek, degup, drone jejak di penutup. Event mengikuti beat
# narasi (lihat EP03-NARASI.md). Tidak ada suara/chanting manusia.
import numpy as np
import soundfile as sf
from scipy import signal
from pathlib import Path

SR = 48000
DUR = 71.21
N = int(DUR * SR)
OUT = Path(__file__).resolve().parents[1] / "public" / "ep03-sfx.wav"

rng = np.random.default_rng(707)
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


# ---------- angin ladang sepanjang episode ----------
wind = lp(rng.standard_normal(N), 420)
wind *= (0.55 + 0.45 * np.sin(2 * np.pi * t / 12.0) ** 2)
buf += wind * 0.07
buf += lp(rng.standard_normal(N), 90) * 0.03

# ---------- jangkrik tipis (hanya adegan masa kini) ----------
def cricket(dur_s=2.8):
    n = int(dur_s * SR)
    tt = np.arange(n) / SR
    chirp = np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 13 * tt) > 0.55)
    return chirp * env(n, 0.25, 0.4) * 0.012


for at in [1.0, 13.5, 56.5]:
    place(cricket(), at, 1.0)

# ---------- resonansi bisikan tak berarah (hook, 0,5–5,5) — bukan suara manusia ----------
def distant(dur=3.0, f=108.0):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 1.5 * tt + 0.8)
    x *= 0.7 + 0.3 * np.sin(2 * np.pi * 4.7 * tt)
    return x * env(n, 0.5, 0.8) * 0.045


place(distant(3.5, 112), 0.5, 0.8)

# ---------- deritan tiang tua ----------
def creak(dur=0.8):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * (55 + 150 * tt) * tt) * np.exp(-tt * 5) * 0.16
    x += lp(rng.standard_normal(n), 900) * np.exp(-tt * 9) * 0.10
    return x * env(n, 0.02, 0.3)


place(creak(), 21.6, 0.9)   # tanda serupa di tiang tua
place(creak(), 24.0, 0.7)   # tangan menyentuh tiang

# ---------- langkah di tanah kering (masuk ladang, 5,5–7,7) ----------
def step(dur=0.22):
    n = int(dur * SR)
    x = lp(rng.standard_normal(n), 700) * np.exp(-np.linspace(0, 5.0, n))
    return x * env(n, 0.01, 0.08) * 0.06


for at in [5.6, 6.15, 6.7, 7.25]:
    place(step(), at, 1.0)

# ---------- kertas buku nenek ----------
def paper(dur=1.3, gain=0.10):
    n = int(dur * SR)
    x = hp(rng.standard_normal(n), 1800) * np.exp(-np.linspace(0, 3.2, n))
    return x * env(n, 0.03, 0.5) * gain


place(paper(1.5, 0.13), 45.5, 1.0)    # buku dibuka (halaman kuning)
place(paper(1.0, 0.07), 50.2, 1.0)    # halaman menetap di frasa itu

# ---------- degup jantung ----------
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


for at in [53.2, 70.0]:
    place(heartbeat(), at, 0.85)

# ---------- drone penutup jejak (66,0–71,21) ----------
n = int(5.21 * SR)
tt = np.arange(n) / SR
drone = (np.sin(2 * np.pi * 58 * tt) + 0.5 * np.sin(2 * np.pi * 87 * tt + 0.7)) * 0.07
drone *= np.minimum(1, tt / 1.0) * env(n, 0.3, 1.6)
place(drone, 66.0, 1.0)

# ---------- whoosh halus di peralihan scene ----------
def whoosh(dur=0.55):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 1300) * np.sin(np.pi * tt / dur)
    return x * 0.055


for at in [12.14, 28.5, 42.54, 55.58, 62.68]:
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
