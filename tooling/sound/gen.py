#!/usr/bin/env python3
"""Make sound effects and music with ElevenLabs from a JSON list of prompts.

Usage:  python3 gen.py board.json [--only id1,id2] [--force]

The key is read from ELEVENLABS_API_KEY, or from the .env file in the main checkout
(/Users/beneinzig/Desktop/Mythologica/.env, git-ignored). It is never printed.
Each list item: {"id", "kind": "sfx"|"music", "prompt", "seconds", "variants"?, "influence"?, "loop"?}
Files land in <out>/<id>-<n>.mp3; existing files are skipped unless --force, so re-runs cost nothing.
"""
import json, os, sys, time, urllib.request, urllib.error

ENV_FILES = [os.path.join(os.path.dirname(__file__), '..', '..', '.env'), '/Users/beneinzig/Desktop/Mythologica/.env']
API = 'https://api.elevenlabs.io'


def key():
    k = os.environ.get('ELEVENLABS_API_KEY', '').strip()
    for f in ENV_FILES:
        if k:
            break
        if os.path.exists(f):
            for line in open(f):
                if line.startswith('ELEVENLABS_API_KEY='):
                    k = line.split('=', 1)[1].strip().strip('"\'')
    if not k:
        sys.exit('No ElevenLabs key: paste it after ELEVENLABS_API_KEY= in the .env file.')
    return k


def post(path, body, k):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode(), method='POST',
                                 headers={'xi-api-key': k, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=600) as r:
                cost = {h: v for h, v in r.headers.items() if 'cost' in h.lower() or 'character' in h.lower() or 'credit' in h.lower()}
                if cost:
                    print('  cost:', cost, flush=True)
                return r.read()
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors='replace')[:400]
            if e.code in (429, 500, 502, 503) and attempt < 2:
                time.sleep(5 * (attempt + 1)); continue
            raise SystemExit(f'ElevenLabs said {e.code} for {path}: {msg}')


class _D(dict):
    def __missing__(self, k):
        return ''


def compose(spec, it):
    """Build the prompt from the style template, the realm block and the item's fields (cues.json)."""
    if it['template'] == 'plan':
        return dict(it, id=it['path'], kind='music', prompt=it['plan_summary'])
    f = _D(spec.get('realms', {}).get(it.get('realm', ''), {}))
    f.update(it)
    f['avoid'] = (' Avoid: ' + it['avoid'] + '.') if it.get('avoid') else ''
    prompt = spec['style'][it['template']].format_map(f)
    kind = 'music' if it['template'] in ('music', 'sting', 'foemusic', 'bossmusic', 'fanfare', 'foesong', 'foeheavy') else 'sfx'
    return dict(it, id=it['path'], kind=kind, prompt=prompt)


def main():
    a = sys.argv[1:]
    spec = json.load(open(a[0]))
    only = set(a[a.index('--only') + 1].split(',')) if '--only' in a else None
    force = '--force' in a
    out = os.path.join(os.path.dirname(os.path.abspath(a[0])), spec.get('out', '../../audio'))
    os.makedirs(out, exist_ok=True)
    mf = os.path.join(out, 'manifest.json')
    man = json.load(open(mf)) if 'template' in json.dumps(spec['items'][:1]) and os.path.exists(mf) else {}
    k = key() if '--dry-run' not in a else ''
    for it in spec['items']:
        if 'template' in it:
            it = compose(spec, it)
        if only and it['id'] not in only and ('--exact' in a or not any(it['id'].startswith(o) for o in only)):
            continue
        for n in range(1, it.get('variants', 1) + 1):
            f = os.path.join(out, f"{it['id']}-{n}.mp3")
            if '--dry-run' in a:
                print(it['id'], '|', it['prompt']); break
            if os.path.exists(f) and not force:
                continue
            os.makedirs(os.path.dirname(f), exist_ok=True)
            if it['kind'] == 'sfx':
                body = {'text': it['prompt'], 'duration_seconds': it['seconds'],
                        'prompt_influence': it.get('influence', 0.5), 'model_id': 'eleven_text_to_sound_v2'}
                if it.get('loop'):
                    body['loop'] = True
                audio = post('/v1/sound-generation?output_format=mp3_44100_64', body, k)
            else:
                if it.get('plan'):   # a composition plan: key, chords and cadences written per section
                    body = {'composition_plan': it['plan']}
                else:
                    body = {'prompt': it['prompt'], 'music_length_ms': int(it['seconds'] * 1000)}
                audio = post('/v1/music?output_format=mp3_44100_96', body, k)
            open(f, 'wb').write(audio)
            if 'template' in it:
                man[f"{it['id']}-{n}.mp3"] = {'prompt': it['prompt'], 'seconds': it['seconds'], 'kind': it['kind'], **({'plan': it['plan']} if it.get('plan') else {})}
                json.dump(man, open(mf, 'w'), indent=1, ensure_ascii=False)
            print(f'{it["id"]}-{n}.mp3  {len(audio) // 1024} KB', flush=True)


if __name__ == '__main__':
    main()
