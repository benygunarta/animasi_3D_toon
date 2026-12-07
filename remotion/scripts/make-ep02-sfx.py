# SFX EP02 narasi final — 106,3 detik, 48 kHz mono.
# Non-vokal: angin malam, jangkrik, deritan kayu/pintu gubuk, hum hijau samar,
# kertas buku tua (buka/balik), degup, drone penutup. Event mengikuti beat narasi
# (lihat EP02-NARASI.md). Tidak ada suara/chanting manusia.
import numpy as np
import soundfile as sf
from scipy import signal
from pathlib import Path

SR = 48000
DUR = 106.3
N = int(DUR * SR)
OUT = Path(__file__).resolve().parents[1] / "public" / "ep02-sfx.wav"

rng = np.random.default_rng(2026)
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


# ---------- ambience angin malam, sepanjang episode ----------
wind = lp(rng.standard_normal(N), 420)
wind *= (0.55 + 0.45 * np.sin(2 * np.pi * t / 11.0) ** 2)
buf += wind * 0.065
buf += lp(rng.standard_normal(N), 90) * 0.03

# ---------- jangkrik malam (eksterior & sela interior, sangat tipis) ----------
def cricket(dur_s=2.8):
    n = int(dur_s * SR)
    tt = np.arange(n) / SR
    chirp = np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 13 * tt) > 0.55)
    return chirp * env(n, 0.25, 0.4) * 0.012


for at in [16.2, 21.0, 26.5, 33.0, 42.5, 77.0]:
    place(cricket(), at, 1.0)

# ---------- deritan kayu / pintu gubuk ----------
def creak(dur=0.8):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * (55 + 150 * tt) * tt) * np.exp(-tt * 5) * 0.16
    x += lp(rng.standard_normal(n), 900) * np.exp(-tt * 9) * 0.10
    return x * env(n, 0.02, 0.3)


# 15,9 pintu gubuk tak berkunci; 41,0 memori interior; 64,1 Yuda masuk; 74,0; 85,3 flip
for at in [15.96, 42.06, 65.7, 76.46]:
    place(creak(), at, 0.8)
place(creak(1.1), 88.8, 1.0)

# ---------- hum hijau samar dari balik pintu (20,5–41,0) ----------
n = int(20.5 * SR)
tt = np.arange(n) / SR
hum = (np.sin(2 * np.pi * 196 * tt) + 0.35 * np.sin(2 * np.pi * 294 * tt + 0.6)) * 0.028
hum *= env(n, 1.2, 1.6) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.7 * tt))
place(hum, 20.32, 1.0)

# ---------- kertas buku tua ----------
def paper(dur=1.3, gain=0.10):
    n = int(dur * SR)
    x = hp(rng.standard_normal(n), 1800) * np.exp(-np.linspace(0, 3.2, n))
    return x * env(n, 0.03, 0.5) * gain


place(paper(1.6, 0.13), 55.04, 1.0)    # buku dibuka
place(paper(1.2, 0.09), 58.0, 1.0)    # kalimat menekan
place(paper(1.8, 0.16), 88.8, 1.0)   # lembar dibalik — momen kunci
place(paper(1.0, 0.07), 92.0, 1.0)    # halaman menetap

# ---------- degup jantung di momen kunci ----------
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


for at in [64.2, 99.8, 100.6]:
    place(heartbeat(), at, 0.85)

# ---------- drone rendah penutup (97,7–101,6) ----------
n = int(4.36 * SR)
tt = np.arange(n) / SR
drone = (np.sin(2 * np.pi * 58 * tt) + 0.5 * np.sin(2 * np.pi * 87 * tt + 0.7)) * 0.07
drone *= np.minimum(1, tt / 0.8) * env(n, 0.3, 1.4)
place(drone, 101.94, 1.0)

# ---------- whoosh halus di peralihan scene ----------
def whoosh(dur=0.55):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 1300) * np.sin(np.pi * tt / dur)
    return x * 0.055


for at in [15.96, 24.8, 42.06, 55.04, 65.7, 76.46, 88.8]:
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
