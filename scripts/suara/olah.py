"""Rekaman sekali tarikan -> dipotong per kalimat, jeda antar kalimat disamakan, napas panjang dipendekkan, volumenya disamakan."""
import subprocess, numpy as np
JEDA, NAPAS, KERAS = .55, .34, .11
def bunyi(x, sr, ambang=.03):
    n = sr // 100; e = np.array([np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, len(x) - n, n)]); r = np.sort(e)[-max(1, len(e) // 2):].mean(); return n, e, e > r * ambang, r
def potong(x, sr, kalimat):
    """Batas kalimat = pilihan n-1 jeda yang letaknya cocok dengan panjang kalimatnya; jeda yang lebih panjang lebih dipercaya."""
    n, e, b, r = bunyi(x, sr); on = np.where(b)[0]; a, z = on[0], on[-1] + 1; g = []; s = None
    for i in range(a, z):
        if not b[i]: s = i if s is None else s
        elif s is not None:
            if i - s >= 7: g.append((s, i))
            s = None
    N = len(kalimat); L = np.cumsum([len(k) + 3 for k in kalimat]); L = L[:-1] / L[-1]
    if N == 1: return [(a, z)], n, b, r
    if len(g) < N - 1: return None, n, b, r
    # program dinamis: urutan jeda dengan biaya terkecil
    pos = [((s + t) / 2 - a) / (z - a) for s, t in g]; biaya = lambda i, j: abs(pos[j] - L[i]) * 9 - min(.8, (g[j][1] - g[j][0]) / 100) * 3
    M = [[(biaya(0, j), [j]) for j in range(len(g))]]
    for i in range(1, N - 1): M.append([min(((M[-1][k][0] + biaya(i, j), M[-1][k][1] + [j]) for k in range(j)), default=(1e9, [])) for j in range(len(g))])
    p = min(M[-1])[1]
    if len(p) < N - 1: return None, n, b, r
    B = [a] + [v for j in p for v in g[j]] + [z]; return [(B[i], B[i + 1]) for i in range(0, 2 * N, 2)], n, b, r
def rapih(x, sr, kalimat, tempo=1.0):
    P, n, b, r = potong(x, sr, kalimat)
    if P is None: return None, None
    seg = []
    for a, z in P:
        s = np.zeros(len(x), bool); d = 0
        for i in range(max(0, a - 3), min(len(b), z + 8)):
            d = 0 if b[i] or i < a or i >= z else d + 1
            s[i * n:(i + 1) * n] = d <= NAPAS * 100 * tempo
        y = x[s].astype(np.float32) * (KERAS / r); k = sr // 50; y[:k // 2] *= np.linspace(0, 1, k // 2); y[-k:] *= np.linspace(1, 0, k)
        if abs(tempo - 1) > .01: y = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-af", f"rubberband=tempo={tempo}:formant=preserved:pitchq=quality", "-f", "f32le", "-"], input=y.tobytes(), capture_output=True, check=True).stdout, dtype="<f4").copy()
        seg.append(y)
    o = []
    for y in seg: o += ([np.zeros(int(sr * JEDA), np.float32)] if o else []) + [y]
    x = np.concatenate(o); p = np.abs(x).max(); return (x * (.95 / p) if p > .95 else x), seg
