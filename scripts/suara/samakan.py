"""Satu Wizlet di semua rekaman: tinggi nada, ayunan nada, warna suara, dan volumenya disamakan, di bahasa Indonesia maupun Inggris.

Mesinnya memberi nada yang berbeda setiap kali merekam (kalimat yang sama bisa 170 Hz, bisa 230 Hz), jadi tanpa ini Wizlet terdengar seperti beberapa orang.
Waktu bicaranya tidak berubah: jeda, irama, dan kalimat yang menyala di layar tetap pas. rekam.py sudah memanggil ini untuk setiap rekaman baru.
suara.json: spektrum rata-rata yang dituju, dan sidik suara Wizlet di tiap bahasa (untuk memilih rekaman yang suaranya paling sama).

Untuk rekaman yang sudah ada (jangan dijalankan dua kali pada folder yang sama):
  venv/bin/python scripts/suara/samakan.py <folder asal> <folder hasil> [id/kunci en/kunci ...]
"""
import json, os, subprocess, sys
from multiprocessing import Pool
from pathlib import Path
import numpy as np, parselmouth
from parselmouth.praat import call

SR, NADA, SISA = 44100, 200, .25      # nada yang dituju (Hz), dan seberapa banyak beda nada antar rekaman yang dibiarkan supaya tetap hidup
AYUN = {"id": 3.7, "en": 3.9}      # ayunan nada (semitone) yang lebih lebar dari ini dirapatkan sedikit
PITA = np.array([200, 315, 500, 800, 1250, 2000, 3150, 5000, 8000, 12500]); KUAT, MAKS = .75, 6      # pita yang disamakan (Hz), sekuat apa, dan paling banyak berapa dB
N = 2048; W = np.hanning(N); FR = np.fft.rfftfreq(N, 1 / SR); TEPI = np.r_[PITA[0] / 1.25, np.sqrt(PITA[:-1] * PITA[1:]), PITA[-1] * 1.25]
DATA = json.loads((Path(__file__).resolve().parent / "suara.json").read_text())

def baca(p, sr=SR): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout, dtype="<f4").astype(float)
def ke(x, a, b): return x.astype(float) if a == b else np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(a), "-ac", "1", "-i", "-", "-ar", str(b), "-f", "f32le", "-"], input=x.astype("<f4").tobytes(), capture_output=True, check=True).stdout, dtype="<f4").astype(float)
def spektrum(y):
    X = np.array([np.abs(np.fft.rfft(y[i:i + N] * W)) ** 2 for i in range(0, len(y) - N, N // 2)]); e = X.sum(1); X = X[e > np.percentile(e, 95) * .01].mean(0)
    b = np.array([10 * np.log10(X[(FR >= TEPI[i]) & (FR < TEPI[i + 1])].mean() + 1e-12) for i in range(len(PITA))]); return b - b[:6].mean()
def nada(y, lang):
    s = parselmouth.Sound(y, SR); v = s.to_pitch_ac(time_step=.01, pitch_floor=75, pitch_ceiling=600).selected_array["frequency"]; v = v[v > 0]
    if len(v) < 15: return y
    m = np.median(v); sd = np.std(12 * np.log2(v / m)); ayun = np.clip((AYUN[lang] / sd) ** .6 if sd > AYUN[lang] else 1, .7, 1)
    z = call(s, "Change gender", 75, 600, 1.0, NADA * (m / NADA) ** SISA, ayun, 1).values[0]; return z[:len(y)] if len(z) >= len(y) else np.r_[z, np.zeros(len(y) - len(z))]
def warna(y):
    k = np.interp(np.log(np.maximum(FR, 20)), np.log(PITA), np.clip((np.array(DATA["spektrum"]) - spektrum(y)) * KUAT, -MAKS, MAKS)); h = np.roll(np.fft.irfft(10 ** (k / 20)), N // 2) * np.hanning(N)
    F = 1 << int(np.ceil(np.log2(len(y) + N))); return np.fft.irfft(np.fft.rfft(y, F) * np.fft.rfft(h, F), F)[N // 2:N // 2 + len(y)]
def samakan(y0, lang):
    if len(y0) < 2 * N: return y0
    y = warna(nada(y0, lang)); return y * np.sqrt(np.mean(y0 ** 2) / max(np.mean(y ** 2), 1e-12))
def simpan(y, path):
    # kompresi yang lebih kecil dari ini melubangi bunyi S, jadi terdengar berdering dan seperti robot; puncak sesaat ditahan, bukan seluruh klip dipelankan
    path = Path(path); path.parent.mkdir(parents=True, exist_ok=True); tmp = path.with_suffix(".tmp"); tahan = ["-af", "alimiter=limit=.93:attack=3:release=40:level=0:latency=1"] if np.abs(y).max() > .93 else []
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", *tahan, "-q:a", "2", "-map_metadata", "-1", "-f", "mp3", str(tmp)], input=y.astype("<f4").tobytes(), check=True); os.replace(tmp, path)

class Sidik:
    """Seberapa mirip sebuah rekaman dengan suara Wizlet (0 sampai 1), memakai model pengenal suara CAM++ (3D-Speaker, Apache 2.0)."""
    BATAS = {"id": .7, "en": .62}      # di bawah ini terdengar seperti orang lain; klip di bawah 2,5 detik lebih sulit dikenali, jadi batasnya dikurangi
    def __init__(s, model):
        import sherpa_onnx; s.x = sherpa_onnx.SpeakerEmbeddingExtractor(sherpa_onnx.SpeakerEmbeddingExtractorConfig(model=model, num_threads=2))
    def mirip(s, y16, lang):
        a = s.x.create_stream(); a.accept_waveform(16000, y16.astype("f4")); a.input_finished(); e = np.array(s.x.compute(a)); return float(e / np.linalg.norm(e) @ np.array(DATA["sidik"][lang]))
    def batas(s, y16, lang): return s.BATAS[lang] - (.08 if len(y16) < 40000 else 0)

def _satu(a): k, A, H = a; simpan(samakan(baca(f"{A}/{k}.mp3"), k[:2]), f"{H}/{k}.mp3")
if __name__ == "__main__":
    if len(sys.argv) < 3 or os.path.realpath(sys.argv[1]) == os.path.realpath(sys.argv[2]): sys.exit(__doc__)
    A, H = sys.argv[1:3]; K = sys.argv[3:] or [f"{l}/{x[:-4]}" for l in ("id", "en") for x in sorted(os.listdir(f"{A}/{l}")) if x.endswith(".mp3")]
    with Pool(4) as P: P.map(_satu, [(k, A, H) for k in K], chunksize=4)
    print(len(K), "rekaman disamakan")
