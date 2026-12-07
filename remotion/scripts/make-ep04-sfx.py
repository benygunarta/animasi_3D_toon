# SFX EP04 narasi final — 75,30 detik, 48 kHz mono.
# Non-vokal: angin malam, jangkrik tipis (eksterior), deritan pintu gubuk,
# langkah di tanah, dengungan ruangan interior, gesekan tambang, degup,
# drone sumur di penutup. Event mengikuti beat narasi (lihat generate-ep04-narasi.mjs).
# Tidak ada suara/chanting manusia.
import numpy as np
import soundfile as sf
from scipy import signal
from pathlib import Path

SR = 48000
DUR = 75.3
N = int(DUR * SR)
OUT = Path(__file__).resolve().parents[1] / "public" / "ep04-sfx.wav"

rng = np.random.default_rng(404)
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
    return signal.highpass(b, a, x) if False else signal.lfilter(b, a, x)


def env(n, attack=0.05, release=None, curve=2.0):
    release = release or attack
    a = max(1, int(attack * SR))
    r = max(1, int(release * SR))
    e = np.ones(n)
    e[:a] = np.linspace(0, 1, a) ** curve
    e[-r:] = np.linspace(1, 0, r) ** curve
    return e


# ---------- angin malam sepanjang episode (lebih pelan di interior) ----------
wind = lp(rng.standard_normal(N), 380)
wind *= (0.55 + 0.45 * np.sin(2 * np.pi * t / 13.0) ** 2)
buf += wind * 0.055
buf += lp(rng.standard_normal(N), 90) * 0.022

# ---------- dengungan ruangan interior (13,06–58,15) ----------
n = int(45.09 * SR)
tt = np.arange(n) / SR
room = (np.sin(2 * np.pi * 55 * tt) + 0.4 * np.sin(2 * np.pi * 82 * tt + 0.6)) * 0.028
room *= np.minimum(1, tt / 0.8) * np.minimum(1, (45.09 - tt) / 0.8)
place(room, 13.06, 1.0)

# ---------- jangkrik tipis (eksterior: S01 & S08) ----------
def cricket(dur_s=2.8):
    n = int(dur_s * SR)
    tt = np.arange(n) / SR
    chirp = np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 13 * tt) > 0.55)
    return chirp * env(n, 0.25, 0.4) * 0.012


for at in [1.0, 9.5, 60.0, 70.5]:
    place(cricket(), at, 1.0)

# ---------- deritan kayu ----------
def creak(dur=0.8):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * (55 + 150 * tt) * tt) * np.exp(-tt * 5) * 0.16
    x += lp(rng.standard_normal(n), 900) * np.exp(-tt * 9) * 0.10
    return x * env(n, 0.02, 0.3)


def thud_soft(dur=0.35):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 16) * 0.30
    x += lp(rng.standard_normal(n), 500) * np.exp(-tt * 18) * 0.18
    return x * env(n, 0.01, 0.1)


place(creak(1.1), 13.25, 0.9)       # Mbok Rondo menutup pintu
place(thud_soft(), 14.35, 0.55)     # pintu rapat
place(creak(0.9), 31.6, 0.8)        # Yuda mendorong pintu ("lalu mendorong…")
place(thud_soft(), 32.6, 0.4)       # pintu tertahan
place(creak(0.7), 35.05, 0.7)       # Mbok melangkah menghalangi ("Terlambat…")

# ---------- langkah di tanah kering (membuntuti, 5,2–6,2) ----------
def step(dur=0.22):
    n = int(dur * SR)
    x = lp(rng.standard_normal(n), 700) * np.exp(-np.linspace(0, 5.0, n))
    return x * env(n, 0.01, 0.08) * 0.06


for at in [5.3, 5.75, 6.2]:
    place(step(), at, 1.0)
for at in [59.6, 60.05, 60.5, 60.95]:  # mengikuti ke Sumur Jago (audiens tidak: langkah Yuda jauh)
    place(step(), at, 0.6)

# ---------- gesekan tambang batu (62,38) ----------
def rope(dur=1.6):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 1200) * (0.5 + 0.5 * np.sin(2 * np.pi * 1.7 * tt)) ** 2
    return x * env(n, 0.25, 0.6) * 0.16


place(rope(), 62.3, 1.0)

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


for at in [53.6, 66.4, 73.8]:  # "tumbalnya bukan babi" · panggilan · penutup tanpa jawaban
    place(heartbeat(), at, 0.85)

# ---------- drone sumur penutup (68,5–75,30) ----------
n = int(6.8 * SR)
tt = np.arange(n) / SR
drone = (np.sin(2 * np.pi * 58 * tt) + 0.5 * np.sin(2 * np.pi * 87 * tt + 0.7)) * 0.07
drone *= np.minimum(1, tt / 1.2) * env(n, 0.4, 1.8)
place(drone, 68.5, 1.0)

# ---------- whoosh halus di peralihan scene ----------
def whoosh(dur=0.55):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 1300) * np.sin(np.pi * tt / dur)
    return x * 0.055


for at in [13.06, 22.18, 26.68, 34.18, 44.78, 52.1, 59.28]:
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
