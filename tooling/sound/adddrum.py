#!/usr/bin/env python3
"""Lay a recorded drum hit under an existing music file, locked to the music's own beat (no credits).

Usage: venv-python adddrum.py song.mp3 drum.wav out.mp3 [--every 2] [--gain-db -4]
Finds the tempo and a fixed beat grid that best matches the music's onsets,
puts the drum on every Nth beat starting from the strongest phase, swells it from soft to
full over the first ~30 s, and mixes it under the song.
"""
import subprocess, sys, os
import numpy as np

FF = os.path.expanduser('~/.local/bin/ffmpeg')
SR = 22050


def pcm(f, sr=SR, ch=1):
    raw = subprocess.run([FF, '-v', 'error', '-i', f, '-ac', str(ch), '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32)
    return x.reshape(-1, ch) if ch > 1 else x


def onset_env(x, hop=256, win=1024):
    w = np.hanning(win)
    frames = np.lib.stride_tricks.sliding_window_view(x, win)[::hop] * w
    S = np.log1p(np.abs(np.fft.rfft(frames, axis=1)))
    flux = np.maximum(0, np.diff(S, axis=0)).sum(1)
    flux = np.concatenate([[0], flux])
    flux -= np.convolve(flux, np.ones(16) / 16, 'same')
    return np.maximum(flux, 0), hop / SR


def tempo(o, dt, lo=70, hi=150):
    ac = np.correlate(o, o, 'full')[len(o) - 1:]
    lags = np.arange(len(ac)) * dt
    bpm = 60 / np.maximum(lags, 1e-9)
    ok = (bpm >= lo) & (bpm <= hi)
    wgt = np.exp(-0.5 * (np.log2(bpm[ok] / 110) / 0.9) ** 2)
    i = np.argmax(ac[ok] * wgt)
    return bpm[ok][i]


def grid(o, dt, bpm0):
    """Fixed tempo grid: refine BPM near the estimate and pick the phase that best hits the onsets."""
    best = None
    for bpm in np.arange(bpm0 - 2, bpm0 + 2.001, 0.02):
        p = 60 / bpm
        for ph in np.arange(0, p, 0.01):
            t = np.arange(ph, len(o) * dt, p); sc = o[(t / dt).astype(int)].sum()
            if best is None or sc > best[0]:
                best = (sc, bpm, ph)
    _, bpm, ph = best
    return bpm, np.arange(ph, len(o) * dt, 60 / bpm)


def beats(o, dt, bpm, tight=100):
    period = 60 / bpm / dt
    n = len(o); score = o.copy(); back = np.full(n, -1)
    lo, hi = int(period * .5), int(period * 2)
    for t in range(hi, n):
        prev = np.arange(t - hi, t - lo)
        pen = -tight * (np.log((t - prev) / period)) ** 2
        k = np.argmax(score[prev] + pen)
        score[t] = o[t] + score[prev][k] + pen[k]; back[t] = prev[k]
    t = int(np.argmax(score[-int(period):]) + n - int(period))
    out = []
    while t >= 0:
        out.append(t); t = back[t]
    return np.array(out[::-1]) * dt


def main():
    a = sys.argv[1:]
    song, drum, out = a[0], a[1], a[2]
    every = int(a[a.index('--every') + 1]) if '--every' in a else 2
    gdb = float(a[a.index('--gain-db') + 1]) if '--gain-db' in a else -4
    x = pcm(song)
    o, dt = onset_env(x)
    bpm, bt = grid(o, dt, tempo(o, dt))
    # pick the phase (every Nth beat) where the low end already hits hardest
    low = pcm(song)  # reuse mono; low band strength per beat
    lowb = np.convolve(low ** 2, np.ones(512) / 512, 'same')
    strength = [np.mean([lowb[int(t * SR)] for t in bt[p::every] if int(t * SR) < len(lowb)]) for p in range(every)]
    ph = int(np.argmax(strength))
    hits = bt[ph::every]
    print(f'tempo {bpm:.1f} BPM, {len(bt)} beats, drum on every {every} (phase {ph}): {len(hits)} hits, first at {hits[0]:.2f}s')
    S2 = 44100
    song2 = pcm(song, S2, 2); dr = pcm(drum, S2, 1)
    g = 10 ** (gdb / 20)
    mix = song2.copy()
    total = len(song2) / S2
    for t in hits:
        i = int(t * S2)
        if i >= len(mix):
            break
        swell = 0.45 + 0.55 * min(1, t / 30)          # soft at first, full from ~0:30
        tail = min(1, max(0, (total - 1.5 - t) / 2))  # no new hits in the last moments
        seg = dr[:len(mix) - i] * g * swell * tail
        mix[i:i + len(seg)] += seg[:, None]
    tmp = out + '.f32'
    mix.astype(np.float32).tofile(tmp)
    subprocess.run([FF, '-v', 'error', '-y', '-f', 'f32le', '-ar', str(S2), '-ac', '2', '-i', tmp, '-af', 'alimiter=limit=0.93:attack=2:release=60:level=disabled', '-c:a', 'libmp3lame', '-b:a', '96k', out], check=True)
    os.remove(tmp)


if __name__ == '__main__':
    main()
