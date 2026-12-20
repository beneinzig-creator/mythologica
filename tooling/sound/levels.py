"""Loudness pass for audio/: writes audio/levels.json (file -> playback gain) used by audio.js.
Gain brings each file's loud part to a common level (-18 dBFS RMS for effects, -22 for music),
never past 4x and never so far that the peak clips. Needs macOS afconvert (no ffmpeg here).
Run: python3 tooling/sound/levels.py"""
import array, glob, json, math, os, subprocess, tempfile, wave

A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'audio')
tmp = tempfile.mkdtemp()
out = {}
SOFT = {'foe/loki/angry-2': .6}   # deliberately quieter than the common level (Ben: "too much")
for f in sorted(glob.glob(A + '/**/*.mp3', recursive=True)):
    key = os.path.relpath(f, A)[:-4]
    w = os.path.join(tmp, 'x.wav')
    subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16', f, w], check=True, capture_output=True)
    r = wave.open(w); d = array.array('h', r.readframes(r.getnframes())); r.close()
    if not d:
        continue
    peak = max(abs(x) for x in d) / 32768 or 1e-6
    blk = 2048; rms = []
    for i in range(0, len(d), blk):
        s = d[i:i + blk]; rms.append(math.sqrt(sum(x * x for x in s) / len(s)) / 32768)
    loud = [x for x in rms if x > peak * 0.1] or rms
    act = math.sqrt(sum(x * x for x in loud) / len(loud)) or 1e-6
    target = -22 if key.startswith('music/') and not key.endswith(('won-1', 'won-2', 'lost-1', 'lost-2')) else -18
    g = min(4.0, 0.95 / peak, 10 ** ((target - 20 * math.log10(act)) / 20))
    out[key] = round(g * SOFT.get(key, 1), 2)
json.dump(out, open(os.path.join(A, 'levels.json'), 'w'), indent=0, sort_keys=True)
print(len(out), 'files')
