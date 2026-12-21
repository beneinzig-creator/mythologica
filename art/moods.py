#!/usr/bin/env python3
"""Foe mood portraits: the same painted face, angry / happy / hurt / sad.

    python3 art/moods.py --ids poly,bulldemon,lucifer          # 4 moods each
    python3 art/moods.py --ids poly --moods angry --force      # redo one
    python3 art/moods.py --ids poly --dry-run

Each foe's painting (art/game/figures/<id>.webp) is cropped to a square around the
head (HEADS below, macOS `sips`), saved as moods/<id>_ref.png, and sent to the
OpenAI image *edits* endpoint as the reference, so every mood is the same
character in the same style. Output: art/game/figures/moods/<id>_<mood>.webp
(1024x1024) plus a .json note with prompt and token usage. Originals are untouched.
Key handling is generate.py's: env var or gitignored .env, never printed.
"""
import argparse, base64, json, os, subprocess, sys, time, uuid, urllib.error, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from generate import get_key, DEFAULT_MODEL, ROOT  # noqa: E402

FIG = os.path.join(ROOT, 'art', 'game', 'figures')
OUT = os.path.join(FIG, 'moods')
# Square head-and-shoulders crop in the 1536x1024 painting: (x, y, side).
HEADS = {
    'poly':      (520, 0, 380),
    'bulldemon': (645, 0, 390),
    'lucifer':   (590, 0, 390),
}
# Medallion head positions from juice.js FFH: [x%, y%, crop side as share of height].
# Widened 1.8x into a head-and-shoulders square, head in the upper part of the frame.
FFH = {
    'suitors': (33, 18, .22),
    'circe': (46, 10, .2), 'hector': (46, 18, .22), 'erlang': (47, 11, .2), 'ironfan': (45, 14, .22),
    'redboy': (45, 15, .22), 'macaque': (45, 15, .22), 'whitebone': (46, 13, .22), 'sekhmet': (45, 10, .2),
    'set': (43, 15, .22), 'sphinx': (57, 30, .35), 'fafnir': (46, 18, .3), 'hrungnir': (45, 9, .22),
    'jormungandr': (48, 18, .3), 'lilith': (42, 12, .22), 'ahriman': (50, 10, .22), 'asmodeus': (42, 13, .25),
    'azazel': (46, 11, .25), 'beelzebub': (47, 14, .25), 'abaddon': (44, 10, .22), 'apophis': (56, 18, .3),
    'ammit': (47, 30, .3), 'anubis': (48, 19, .25), 'baal': (44, 12, .22), 'babel': (41, 22, .22), 'beast': (52, 20, .35),
    'buddhapalm': (58, 13, .25), 'cattle': (52, 18, .25), 'charybdis': (50, 52, .5), 'cicones': (48, 18, .22),
    'fenrir': (45, 15, .3), 'forge': (47, 12, .22), 'heavenlyhost': (48, 22, .22), 'heka': (46, 12, .22),
    'hel': (50, 10, .22), 'hornkings': (50, 14, .32), 'jotnar': (50, 9, .25), 'legion': (43, 9, .22), 'loki': (42, 13, .22),
    'lotus': (41, 12, .25), 'mammon': (47, 15, .3), 'mastema': (50, 7, .2), 'muspelheim': (50, 8, .22),
    'nephilim': (47, 10, .22), 'norns': (55, 13, .22), 'paimon': (47, 15, .22), 'pairikas': (44, 8, .22),
    'phaeacians': (41, 10, .2), 'robbers': (48, 13, .22), 'scorpions': (44, 13, .22), 'scylla': (28, 25, .4),
    'servants': (43, 10, .2), 'shades': (55, 9, .2), 'sirens': (43, 11, .22), 'sobek': (42, 12, .25),
    'sons': (50, 15, .22), 'spider': (47, 12, .22), 'watchers': (49, 10, .2), 'wildhunt': (46, 15, .22),
    'yellowwind': (47, 10, .22),
}
for _id, (_x, _y, _s) in FFH.items():
    _side = min(1024, round(_s * 1024 * 1.8))
    _cx, _cy = _x / 100 * 1536, _y / 100 * 1024
    HEADS[_id] = (int(max(0, min(1536 - _side, _cx - _side / 2))),
                  int(max(0, min(1024 - _side, _cy - _side * .38))), _side)
# Hand fixes: Asmodeus has three heads (bull, man, ram), Jormungandr's head sits further right.
HEADS.update({'asmodeus': (430, 0, 620), 'jormungandr': (540, 0, 553), 'scylla': (150, 0, 880)})
NAMES = {'poly': 'Polyphemus the Cyclops', 'bulldemon': 'the Bull Demon King',
         'lucifer': 'Lucifer, the Morning Star', 'circe': 'Circe, Witch of Aeaea', 'hector': 'Hector, Tamer of Horses',
         'erlang': 'Erlang Shen, the Three-Eyed', 'ironfan': 'Princess Iron Fan', 'redboy': 'Red Boy',
         'macaque': 'the Six-Eared Macaque', 'whitebone': 'the White Bone Spirit', 'sekhmet': 'Sekhmet, the Eye of Ra',
         'set': 'Set, Lord of the Red Desert', 'sphinx': 'the Great Sphinx', 'fafnir': 'Fafnir, the Hoard-Dragon',
         'hrungnir': 'Hrungnir, the Stone-Hearted', 'jormungandr': 'Jormungandr, the World Serpent', 'lilith': 'Lilith',
         'ahriman': 'Ahriman, the Smiling Stranger', 'asmodeus': 'Asmodeus', 'azazel': 'Azazel, the Scapegoat',
         'beelzebub': 'Beelzebub, Lord of the Flies', 'abaddon': 'Abaddon, the Opened Abyss',
         'apophis': 'Apophis, the Serpent of Chaos',
         'lotus': 'the Lotus-Eaters', 'sirens': 'the Sirens', 'shades': 'the Shades of Hades',
         'phaeacians': 'the Phaeacians', 'suitors': 'Antinous, ringleader of the Suitors', 'cicones': 'the Cicones', 'cattle': 'the Cattle of the Sun',
         'charybdis': 'Charybdis, the whirlpool', 'jotnar': 'the Jotnar', 'fenrir': 'Fenrir the wolf',
         'forge': 'the Dwarven Forge', 'muspelheim': 'Muspelheim', 'hel': 'Hel', 'loki': 'Loki', 'norns': 'the Norns',
         'wildhunt': 'the Wild Hunt', 'heavenlyhost': 'the Heavenly Host', 'spider': 'the Spider Cave',
         'hornkings': 'the Gold and Silver Horn Kings', 'yellowwind': 'the Yellow Wind Ridge',
         'buddhapalm': "the Buddha", 'robbers': 'the Tomb Robbers', 'scorpions': 'the Scorpions of Serket',
         'servants': 'the Servants of the Tomb', 'sobek': 'the Crocodiles of Sobek', 'anubis': 'the Jackals of Anubis',
         'heka': 'the Priests of Heka', 'ammit': 'Ammit, the Devourer', 'legion': 'Legion', 'watchers': 'the Watchers',
         'nephilim': 'the Nephilim', 'baal': 'the Prophets of Baal', 'babel': 'the Builders of Babel',
         'pairikas': 'the Pairikas', 'sons': 'the Sons of Darkness', 'mammon': 'Mammon', 'mastema': 'Mastema',
         'paimon': 'King Paimon', 'beast': 'the Beast of the Sea', 'scylla': 'Scylla'}
# Who the portrait is of, where the painting shows a group, a scene or something unusual.
LEAD = {
    'suitors': 'the young man in the purple cloak with the gold wreath',
    'lotus': 'the reclining youth with the flower crown', 'sirens': 'the bird-bodied siren woman in front',
    'shades': 'the lead ghost warrior, a skull face under a crested helmet',
    'phaeacians': 'the man in the purple cloak on the ship prow', 'cicones': 'the warrior in the wolf-pelt hood',
    'cattle': 'the great golden bull of the Sun', 'charybdis': 'the whirlpool maw ringed with teeth (it has no face)',
    'jotnar': 'the white-bearded frost giant', 'forge': 'the red-bearded dwarf smith',
    'muspelheim': 'the crowned fire giant', 'hel': 'the corpse-pale warrior in the iron helmet',
    'norns': 'the middle Norn, the dark-haired one', 'wildhunt': 'the gaunt grey-bearded rider in the wide hat',
    'heavenlyhost': 'the armoured general with the pheasant-plume helmet', 'spider': 'the spider-woman',
    'hornkings': 'both horned kings side by side', 'yellowwind': 'the weasel demon in yellow armour',
    'buddhapalm': 'the giant serene Buddha', 'robbers': 'the masked tomb robber with the torch',
    'scorpions': 'the woman in white with the scorpion crown', 'servants': 'the shabti statue, a carved painted figure',
    'sobek': 'the crocodile-headed god', 'anubis': 'the jackal-headed god', 'heka': 'the snake-charmer priest',
    'legion': 'the chained wild-haired man', 'watchers': 'the dark-winged angel with the tablet',
    'nephilim': 'the bronze-armoured giant', 'baal': 'the red-robed priest in the bull-horn helmet',
    'babel': 'the crowned king', 'pairikas': 'the star-haired woman', 'sons': 'the black-armoured crowned king',
    'mammon': 'the fat horned demon king on his gold', 'mastema': 'the haloed angel with the scales',
    'paimon': 'the crowned king riding the camel', 'beast': 'the seven-headed crowned beast (keep all seven heads)',
    'scylla': 'the six-headed monster (keep all six heads)', 'fenrir': 'the great black wolf',
}
# Faces that cannot act normally get their own version of a mood.
SPECIAL = {
    'wildhunt': {
        'neutral': 'grim and still, his eyes glowing a cold pale blue under the hat brim',
        'angry': 'snarling with bared teeth and a hard frown, his eyes blazing fierce red',
        'happy': 'a wide cruel grin, head thrown back, his eyes glowing bright gold',
        'hurt': 'wincing and recoiling in fear, his eyes flickering a weak sickly green',
        'sad': 'head and hat bowed low in defeat, his eyes faded to a dim grey-violet'},
    'shades': {
        'neutral': 'the skull face calm, a faint pale glow deep in the eye sockets',
        'angry': 'the skull jaw gaping in a silent scream, the eye sockets blazing with cold white fire, head thrust forward',
        'happy': 'the skull jaw dropped open in a cackle, the eye sockets glowing warm gold, head tipped back',
        'hurt': 'the skull recoiling, the ghostly form flickering and fraying at the edges, the eye-sockets glow faint and wavering',
        'sad': 'the skull bowed low, the eye-sockets dark and empty, the ghostly form fading and translucent'},
    'buddhapalm': {
        'neutral': 'serene and still, eyes half closed, the faint calm smile of the reference',
        'angry': 'still serene but stern: brows drawn slightly together, eyes open and fixed on the viewer, no smile',
        'happy': 'a broad warm amused smile, eyes creased, gently laughing',
        'hurt': 'eyes opened wide in mild surprise, brows raised, the calm smile gone',
        'sad': 'eyes closed, head bowed slightly, a gentle sorrowful compassion, a single tear'},
    'charybdis': {
        'neutral': 'the whirlpool turning steadily, the ring of teeth half open',
        'angry': 'the whirlpool churning violently, the ring of teeth flared wide and jagged, spray flying',
        'happy': 'the maw gaping wide open as if roaring with laughter, the water swirling fast and bright',
        'hurt': 'the whirlpool faltering and lopsided, the ring of teeth clenching shut',
        'sad': 'the whirlpool slowing and sinking, the teeth drooping, the water calm and dark'},
}
MOODS = {
    'neutral': 'calm and composed, the same resting expression as in the reference, looking at the viewer',
    'angry': 'furious and snarling: brow drawn hard down, teeth bared, nostrils flared, glaring straight at the viewer',
    'happy': 'gloating with a cruel triumphant laugh: mouth wide open laughing, eyes creased with delight, head tipped back slightly',
    'hurt':  'wincing in pain and suddenly afraid: eyes wide and fearful, brow raised and knotted, mouth tight and pulled down. Pain and fear only: no blood, no wounds, no bruises',
    'sad':   'weeping and utterly defeated, about to fall: tears running down the face, eyes downcast, mouth trembling, head bowed and shoulders slumped',
}
PROMPT = ('Repaint this as a square head-and-shoulders portrait of {name}{lead}, exactly the same character: same face, '
          'same features, hair, horns, costume, colours and lighting. The face is centred and fills most of the frame. '
          'Keep the identical art style of the reference: rough pen-and-ink linework with flat watercolour washes and '
          'the same paper texture and palette; the background is the same backdrop, softly simplified. '
          'Change ONLY the facial expression and head pose to: {mood}. Do not add anything that is not in the reference: '
          'no new jewellery, piercings, nose rings, horns or other accessories. Keep the anatomy exact: the same number '
          'of eyes, heads, horns and limbs as the reference (a one-eyed creature stays one-eyed; a serpent or dragon keeps '
          'its number of heads and eyes). No text, no border.')


def crop_ref(fid):
    ref = os.path.join(OUT, f'{fid}_ref.png')
    if not os.path.exists(ref):
        x, y, s = HEADS[fid]
        os.makedirs(OUT, exist_ok=True)
        subprocess.run(['sips', '-s', 'format', 'png', '-c', str(s), str(s), '--cropOffset', str(y), str(x),
                        os.path.join(FIG, f'{fid}.webp'), '--out', ref], check=True, capture_output=True)
        subprocess.run(['sips', '-z', '1024', '1024', ref], check=True, capture_output=True)
    return ref


def edit(key, fields, image_path, timeout=360):
    b = uuid.uuid4().hex
    parts = []
    for k, v in fields.items():
        parts.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
    parts.append(f'--{b}\r\nContent-Disposition: form-data; name="image[]"; filename="ref.png"\r\n'
                 f'Content-Type: image/png\r\n\r\n'.encode() + open(image_path, 'rb').read() + b'\r\n')
    parts.append(f'--{b}--\r\n'.encode())
    req = urllib.request.Request('https://api.openai.com/v1/images/edits', data=b''.join(parts), method='POST',
                                 headers={'Authorization': 'Bearer ' + key,
                                          'Content-Type': f'multipart/form-data; boundary={b}'})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        try:
            msg = json.loads(e.read()).get('error', {}).get('message', '')
        except Exception:
            msg = ''
        raise RuntimeError(f'HTTP {e.code}: {msg or e.reason}') from None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--ids', required=True)
    ap.add_argument('--moods', default=','.join(MOODS))
    ap.add_argument('--model', default=os.environ.get('MYTHO_IMAGE_MODEL', DEFAULT_MODEL))
    ap.add_argument('--quality', default='high')
    ap.add_argument('--fidelity', default='high', help="input_fidelity ('' to omit)")
    ap.add_argument('--force', action='store_true')
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()
    ids = [i.strip() for i in a.ids.split(',') if i.strip()]
    moods = [m.strip() for m in a.moods.split(',') if m.strip()]
    bad = [i for i in ids if i not in HEADS] + [m for m in moods if m not in MOODS]
    if bad:
        sys.exit('Unknown: ' + ', '.join(bad) + '. Add head crops to HEADS / moods to MOODS.')
    jobs = [(i, m, os.path.join(OUT, f'{i}_{m}.webp')) for i in ids for m in moods]
    todo = [j for j in jobs if a.force or not os.path.exists(j[2])]
    print(f'{len(jobs)} selected, {len(todo)} to make with {a.model} ({a.quality}, 1024x1024, edits).')
    if a.dry_run or not todo:
        for i, m, out in todo:
            print(f'  {i}_{m}')
        return
    key = get_key()
    failed = []
    for n, (fid, mood, out) in enumerate(todo, 1):
        ref = crop_ref(fid)
        prompt = PROMPT.format(name=NAMES[fid], lead=f' ({LEAD[fid]})' if fid in LEAD else '',
                               mood=SPECIAL.get(fid, {}).get(mood, MOODS[mood]))
        fields = {'model': a.model, 'prompt': prompt, 'size': '1024x1024', 'quality': a.quality, 'n': '1',
                  'output_format': 'webp', 'output_compression': '85'}
        if a.fidelity:
            fields['input_fidelity'] = a.fidelity
        print(f'[{n}/{len(todo)}] {fid}_{mood} ...', end=' ', flush=True)
        t = time.time()
        r, err = None, ''
        for attempt in range(3):
            try:
                r = edit(key, fields, ref)
                break
            except RuntimeError as e:
                err = str(e)
                if 'input_fidelity' in err and 'input_fidelity' in fields:
                    fields.pop('input_fidelity'); a.fidelity = ''
                    continue
                if attempt < 2 and (err.startswith('HTTP 429') or err.startswith('HTTP 5')):
                    time.sleep(10 * (attempt + 1)); continue
                break
            except Exception as e:
                err = f'{type(e).__name__}: {e}'
                if attempt < 2:
                    time.sleep(10); continue
                break
        if not r or not r.get('data'):
            print('FAILED  ' + err)
            failed.append(f'{fid}_{mood}: {err}')
            if err.startswith(('HTTP 401', 'HTTP 403', 'HTTP 404')) and 'safety' not in err.lower():
                break
            continue
        open(out, 'wb').write(base64.b64decode(r['data'][0]['b64_json']))
        json.dump({'id': fid, 'mood': mood, 'model': a.model, 'quality': a.quality, 'fidelity': a.fidelity,
                   'created': time.strftime('%Y-%m-%d %H:%M:%S'), 'prompt': prompt, 'usage': r.get('usage')},
                  open(os.path.splitext(out)[0] + '.json', 'w', encoding='utf-8'), indent=2)
        print(f'ok ({time.time() - t:.0f}s)')
    print(f'\nDone. {len(todo) - len(failed)} made, {len(failed)} failed.')
    for f in failed:
        print('  ' + f)


if __name__ == '__main__':
    main()
