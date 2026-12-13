#!/usr/bin/env python3
"""Show a track's energy curve and chords over time: loudness per 5 s, and chord roots per 2.5 s.
Usage: venv-python shape.py file.mp3   (checks early cadence + build/climax shape)"""
import sys, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from keycheck import pcm, chroma, key, chord, SR
for f in sys.argv[1:]:
    x = pcm(f); C, R, dt = chroma(x)
    k = key(C[R > R.max() * .05].mean(0))[1]
    n5 = int(5 / dt); n2 = int(2.5 / dt)
    db = [20 * np.log10(np.sqrt(np.mean(R[i:i + n5] ** 2)) + 1e-9) for i in range(0, len(R), n5)]
    ch = [chord(C[i:i + n2].mean(0)) for i in range(0, len(C), n2)]
    print(f'{os.path.basename(f)}  key {k}')
    print('  dB/5s :', ' '.join(f'{int(i*5):>3}:{v:5.1f}' for i, v in enumerate(db)))
    print('  chords:', ' '.join(f'{i*2.5:g}:{c}' for i, c in enumerate(ch)))
