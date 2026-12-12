#!/usr/bin/env python3
"""Check that a music file is in the key we asked for and ends on its tonic chord.

Usage: venv-python keycheck.py file.mp3 [...]   (needs numpy; ffmpeg decodes)
Prints the overall key (Krumhansl-Schmuckler), the chord on each 2 s slice of the
last 16 s of sound, and the final chord.
"""
import subprocess, sys, os
import numpy as np

FF = os.path.expanduser('~/.local/bin/ffmpeg')
SR = 22050
N = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']
MAJ = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
MIN = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])


def pcm(f):
    raw = subprocess.run([FF, '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def chroma(x, hop=4096, win=8192):
    w = np.hanning(win)
    fr = np.fft.rfftfreq(win, 1 / SR)
    ok = (fr > 55) & (fr < 2000)
    pc = (np.round(12 * np.log2(fr[ok] / 261.63)) % 12).astype(int)
    out, rms = [], []
    for i in range(0, len(x) - win, hop):
        seg = x[i:i + win]
        m = np.abs(np.fft.rfft(seg * w))[ok]
        c = np.bincount(pc, weights=m ** 2, minlength=12)
        out.append(c / (c.sum() + 1e-9)); rms.append(np.sqrt(np.mean(seg ** 2)))
    return np.array(out), np.array(rms), hop / SR


def key(c):
    best = None
    for t in range(12):
        for prof, q in ((MAJ, 'major'), (MIN, 'minor')):
            r = np.corrcoef(c, np.roll(prof, t))[0, 1]
            if best is None or r > best[0]:
                best = (r, N[t] + ' ' + q)
    return best


def chord(c):
    best = None
    for t in range(12):
        for iv, q in (((0, 4, 7), ''), ((0, 3, 7), 'm'), ((0, 4, 7, 10), '7'), ((0, 7), '5')):
            tpl = np.zeros(12); tpl[[(t + i) % 12 for i in iv]] = 1
            s = c @ tpl / np.sqrt(len(iv))
            if best is None or s > best[0]:
                best = (s, N[t] + q)
    return best[1]


if __name__ == '__main__':
 for f in sys.argv[1:]:
     x = pcm(f)
     C, R, dt = chroma(x)
     loud = R > R.max() * 0.05
     k = key(C[loud].mean(0))
     last = np.where(loud)[0][-1]
     tail = [chord(C[max(0, j - int(2 / dt)):j + 1].mean(0)) for j in range(last - int(16 / dt), last + 1, int(2 / dt))]
     fin = chord(C[max(0, last - int(3 / dt)):last + 1].mean(0))
     print(f'{os.path.basename(f)}: key {k[1]} (r={k[0]:.2f}) | last 16 s: {" ".join(tail)} | final chord {fin} | sound ends {last * dt:.1f}s of {len(x) / SR:.1f}s')
