# 15 s sound for the 3D horror sample: last EP01 narration line + wind/drone + thud.
import numpy as np, soundfile as sf
from scipy import signal

SR = 44100
DUR = 15.6
N = int(DUR * SR)
rng = np.random.default_rng(5)


def lp(x, f):
    b, a = signal.butter(2, f / (SR / 2), "low")
    return signal.lfilter(b, a, x)


def place(buf, x, at, g=1.0):
    i = int(at * SR)
    j = min(len(buf), i + len(x))
    if 0 <= i < len(buf):
        buf[i:j] += x[:j - i] * g


vo, sr = sf.read("D:/tes animasi/ep01-voice/audio/line_07.wav")
if vo.ndim > 1:
    vo = vo.mean(1)
vo = signal.resample_poly(vo, SR, sr)
vo = vo / (np.max(np.abs(vo)) + 1e-9) * 0.9
VO = np.zeros(N)
place(VO, vo, 0.4, 0.95)

t = np.arange(N) / SR
amb = lp(rng.standard_normal(N), 420) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 4) ** 2) * 0.12
drone = (np.sin(2 * np.pi * 58 * t) + 0.5 * np.sin(2 * np.pi * 87 * t)) * 0.1 * np.minimum(1, t / 1.2)
n = int(0.6 * SR)
tt = np.arange(n) / SR
thud = np.sin(2 * np.pi * np.cumsum(70 * (1 + 1.5 * np.exp(-tt * 30)) / SR)) * np.exp(-tt * 12)

sfx = np.zeros(N)
place(sfx, thud, 12.8, 0.8)

venv = lp(np.abs(VO), 6)
duck = 1 - 0.6 * np.clip(venv / 0.05, 0, 1)
mix = VO + (amb + drone) * 0.4 * duck + sfx * 0.5
out = np.stack([mix, mix], 1)
fl = int(0.5 * SR)
out[-fl:] *= np.linspace(1, 0, fl)[:, None]
out = out / (np.max(np.abs(out)) + 1e-9) * 0.89
sf.write("output/pesugihan-3d-mix.wav", out, SR)
print("mix", out.shape)
