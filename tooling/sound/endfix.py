#!/usr/bin/env python3
"""Give an existing music file a resolved ending without regenerating it (costs no credits).

Finds the track's key, then the latest authentic cadence (a V chord followed by the tonic
chord) in the back half of the track, keeps the music up to that tonic arrival plus a short
hold, and lets the tonic ring out over a short fade. The loop restarts from the top, which
starts on the tonic too.

Usage: venv-python endfix.py file.mp3 [...]   (needs numpy; rewrites the file, keeps <file>.orig.mp3 next to it unless --dry)
"""
import subprocess, sys, os, shutil
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from keycheck import pcm, chroma, key, N, SR, FF

HOLD, FADE = 3.0, 2.4


def root_of(c):
    best = None
    for t in range(12):
        for iv, q in (((0, 4, 7), ''), ((0, 3, 7), 'm'), ((0, 4, 7, 10), '7'), ((0, 7), '5')):
            tpl = np.zeros(12); tpl[[(t + i) % 12 for i in iv]] = 1
            s = c @ tpl / np.sqrt(len(iv))
            if best is None or s > best[0]:
                best = (s, t)
    return best[1]


def find_end(f):
    x = pcm(f)
    C, R, dt = chroma(x)
    loud = R > R.max() * 0.05
    k = key(C[loud].mean(0))[1]
    tonic = N.index(k.split()[0])
    dom, sub = (tonic + 7) % 12, (tonic + 5) % 12
    w = max(1, int(1.0 / dt))
    roots = np.array([root_of(C[max(0, j - w):j + 1].mean(0)) for j in range(len(C))])
    lastloud = np.where(loud)[0][-1]
    lo, hi = int(len(C) * .45), lastloud - int((HOLD + FADE) / dt)
    best = None
    for j in range(hi, lo, -1):
        if roots[j] != tonic or roots[j - 1] == tonic or not loud[j]:
            continue
        hold = C[j:j + int(3.2 / dt)]
        if len(hold) < 2 or root_of(hold.mean(0)) != tonic or root_of(C[j + int(1.5 / dt):j + int(3.2 / dt)].mean(0)) != tonic:
            continue   # the tonic has to hold for ~3 s, not just pass through
        prev = roots[max(0, j - int(3 / dt)):j]
        if dom in prev:
            best = (j, 'V-I'); break
        if best is None and sub in prev:
            best = (j, 'IV-I')
    return x, dt, k, best


def apply(f, t_end):
    tmp = f + '.tmp.mp3'
    st = t_end - FADE
    subprocess.run([FF, '-v', 'error', '-y', '-i', f, '-t', f'{t_end:.2f}', '-af', f'afade=t=out:st={st:.2f}:d={FADE}',
                    '-c:a', 'libmp3lame', '-b:a', '96k', '-ar', '44100', tmp], check=True)
    os.replace(tmp, f)


if __name__ == '__main__':
    dry = '--dry' in sys.argv
    for f in [a for a in sys.argv[1:] if not a.startswith('--')]:
        x, dt, k, best = find_end(f)
        if not best:
            print(f'{os.path.basename(f)}: key {k}: no cadence found in the back half, left alone'); continue
        t = best[0] * dt + HOLD + FADE
        print(f'{os.path.basename(f)}: key {k}: {best[1]} cadence at {best[0] * dt:.1f}s -> ends {t:.1f}s (was {len(x) / SR:.1f}s)')
        if not dry:
            o = f[:-4] + '.orig.mp3'
            if not os.path.exists(o):
                shutil.copy(f, o)
            apply(f, t)
