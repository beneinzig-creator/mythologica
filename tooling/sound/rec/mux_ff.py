#!/usr/bin/env python3
"""Fast mux: screencast JPEG frames (with timestamps) + game audio -> mp4, using ffmpeg. Seconds, not real time.
Usage: python3 mux_ff.py <take dir> <out.mp4>"""
import json, os, subprocess, sys
take, out = sys.argv[1].rstrip('/') + '/', sys.argv[2]
J = json.load(open(take + 'frames.json'))
A, F = J['astart'], J['frames']
lst = take + 'frames.txt'
with open(lst, 'w') as f:
    # first frame shown from audio start (t=0) until the second frame
    for i, (t, p) in enumerate(F):
        t0 = max(t - A, 0) if i else 0
        t1 = F[i + 1][0] - A if i + 1 < len(F) else t - A + 1
        if t1 <= t0:
            continue
        f.write(f"file '{p}'\nduration {t1 - t0:.4f}\n")
    f.write(f"file '{F[-1][1]}'\n")
ff = os.path.expanduser('~/.local/bin/ffmpeg')
cmd = [ff, '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-i', take + 'audio.webm',
       '-vf', 'fps=30,scale=1280:-2', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p',
       '-af', 'loudnorm=I=-16:TP=-1.5', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out]
subprocess.run(cmd, check=True)
print('wrote', out, round(os.path.getsize(out) / 1e6, 1), 'MB')
