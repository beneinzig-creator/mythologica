#!/usr/bin/env python3
"""Write composition plans (key, chords, cadences per section) into cues.json for music cues.

Every track uses the same tonal form so it resolves like real music:
  Theme      i  VI iv V        (half cadence: ends on V, wants to go home)
  Answer     i  VI iv V7 i     (perfect authentic cadence: V7 -> i, leading tone resolves up)
  Contrast   relative key colour, ending on V (half cadence)
  Return     theme + answer again, perfect cadence
  Coda       iv V7 i, then a long held tonic chord; stops cleanly
(major keys: I vi IV V / I vi IV V7 I / vi IV I V / IV V7 I)
Minor keys use harmonic minor for V (major, with the raised leading tone).
After generating, run keycheck.py: the key must match and the final chord must be the tonic.

Usage: python3 plans.py   (rewrites the music cues listed in SPECS; then gen.py --only ... --force)
"""
import json, os, sys

NOTES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']
SHARP_KEYS = {'E', 'B', 'F#', 'A', 'D', 'G'}


def nm(i, sharp):
    n = NOTES[i % 12]
    if sharp:
        n = {'Eb': 'D#', 'Ab': 'G#', 'Bb': 'A#'}.get(n, n)
    return n


def chords(root, minor):
    r = NOTES.index(root)
    s = root in ('E', 'B', 'F#', 'C#') if minor else root in SHARP_KEYS
    if minor:
        deg = {'i': (0, 'm'), 'III': (3, ''), 'iv': (5, 'm'), 'V': (7, ''), 'V7': (7, '7'), 'VI': (8, ''), 'VII': (10, '')}
    else:
        deg = {'I': (0, ''), 'ii': (2, 'm'), 'IV': (5, ''), 'V': (7, ''), 'V7': (7, '7'), 'vi': (9, 'm'), 'iii': (4, 'm')}
    return {k: nm(r + o, s) + q for k, (o, q) in deg.items()}, nm(r + 11, s)


def sec(name, ms, pos, neg=()):
    return {'section_name': name, 'positive_local_styles': pos, 'negative_local_styles': list(neg), 'duration_ms': int(ms), 'lines': []}


BASE_NEG = ['atonal', 'dissonant clusters', 'unresolved ending', 'fade-out ending', 'random noodling',
            'modulating away from the home key', 'synthesizer', 'lyrics', 'English words']


def plan(s):
    key, minor = s['key'], s['minor']
    C, lt = chords(key, minor)
    home = C['i' if minor else 'I']
    kname = f"{key} {'minor' if minor else 'major'}"
    total = s['seconds'] * 1000
    quiet = s.get('quiet')
    glob = [s['genre'], f"key of {kname}" + (f" (harmonic minor: the V chord is {C['V']} major with {lt} as leading tone)" if minor else ''),
            f"{s['meter']} time, {s['bpm']} BPM, steady tempo throughout",
            f"lead: {s['lead']} playing a clear, singable, memorable melody",
            *[f"supporting: {x}" for x in s['support']],
            'functional tonal harmony: clear 4- and 8-bar phrases, strong cadences, melody phrases end on chord tones',
            s['mood']]
    neg = BASE_NEG + s.get('neg', [])
    if minor:
        th = f"{C['i']} | {C['VI']} | {C['iv']} | {C['V']}"
        an = f"{C['i']} | {C['VI']} | {C['iv']} {C['V7']} | {C['i']}"
        co = f"{C['III']} | {C['VII']} | {C['VI']} | {C['V']}"
        cd = f"{C['iv']} | {C['V7']} | {C['i']}"
    else:
        th = f"{C['I']} | {C['vi']} | {C['IV']} | {C['V']}"
        an = f"{C['I']} | {C['vi']} | {C['IV']} {C['V7']} | {C['I']}"
        co = f"{C['vi']} | {C['IV']} | {C['I']} | {C['V']}"
        cd = f"{C['IV']} | {C['V7']} | {C['I']}"
    end_neg = ['fade-out', 'new material', f'ending on any chord other than {home}']
    if quiet:
        parts = [(.27, 'Quiet theme', [f"{s['lead']} plays the main theme softly", f"Chords: {th} (half cadence on {C['V']}, the melody waits on the leading tone {lt})"]),
                 (.27, 'Quiet answer', [f"theme answers and resolves: {an}", f"perfect authentic cadence {C['V7']} to {home}, melody {lt} resolving up to {key}"]),
                 (.22, 'Quiet middle', [s['contrast'], f"Chords: {co} (half cadence)"]),
                 (.24, 'Quiet close', [f"final cadence: {cd}", f"melody ends on {key}; ends on a long sustained {home} chord, then stops cleanly"], end_neg)]
    else:
        parts = [(.18, 'Theme', [f"main theme stated by {s['lead']}", f"Chords: {th} (half cadence on {C['V']}, the melody waits on the leading tone {lt})"]),
                 (.18, 'Theme answer', [f"theme repeats and resolves: {an}", f"perfect authentic cadence {C['V7']} to {home}: melody {lt} resolves up to {key}, a clear feeling of arriving home"]),
                 (.22, 'Contrast', [s['contrast'], f"Chords: {co}, ending on a half cadence that leads back to the theme"]),
                 (.22, 'Theme return', [f"main theme returns, fuller: {th}, then {an}", 'clear perfect authentic cadence at the end']),
                 (.20, 'Final cadence', [f"closing phrase: {cd}, a strong final perfect cadence", f"melody ends on the tonic {key}; ends on a long, sustained {home} chord ringing out, then stops cleanly"], end_neg)]
    secs = [sec(n, total * f, p, *x) for f, n, p, *x in parts]
    secs[-1]['duration_ms'] += int(total) - sum(x['duration_ms'] for x in secs)
    return {'positive_global_styles': glob, 'negative_global_styles': neg, 'sections': secs}, \
        f"{kname}, {s['meter']} {s['bpm']} BPM, {s['lead']}; {th} -> {an}; coda {cd}, ends on {home}"


NORDIC_NEG = ['choir', 'electric guitar', 'orchestral strings section']
GREEK_NEG = ['electric guitar', 'modern drum kit', 'orchestral strings section']
DRUMS_LIGHT = ['drums louder than the melody', 'percussion-only sections']

SPECS = {
 # --- Odin ---
 'music/foe-fenrir-b': dict(seconds=75, quiet=1, key='D', minor=1, meter='4/4', bpm=84, genre='dark Nordic folk, instrumental',
    lead='a soft, singing bowed tagelharpa (Nordic bowed lyre)', support=['a faint low drone on D and A'], contrast='the melody moves to the relative major F, wolves circling',
    mood='cold and watchful, calm', neg=NORDIC_NEG + ['drums', 'percussion']),
 'music/foe-jotnar': dict(seconds=90, key='C', minor=1, meter='4/4', bpm=66, genre='slow, majestic Nordic folk, instrumental',
    lead='a deep wooden lur horn (long Viking horn)', support=['a cold, breathy bone flute answering the horn', 'a low bowed tagelharpa holding the bass line', 'slow, soft frame drum only on the first beat of each bar, like a giant step'],
    contrast='the bone flute takes the melody over the lur, icy and wide, in the relative major E flat',
    mood='huge, cold, ancient and menacing, glacial', neg=NORDIC_NEG + DRUMS_LIGHT),
 'music/foe-forge': dict(seconds=90, key='A', minor=1, meter='4/4', bpm=104, genre='rowdy Nordic dwarven work song, sung by a gang of deep male voices on wordless syllables (hey, ho, hum, dum)',
    lead='a gang of deep, gruff dwarf voices singing the tune together in unison and rough harmony', support=['a low bowed tagelharpa doubling the bass line', 'muffled hammer strikes on an anvil on beats 2 and 4, warm, not shrill', 'tankards thumping on a wooden table at the end of each phrase'],
    contrast='a call-and-response middle: one dwarf sings a line, the gang answers, in the relative major C',
    mood='proud, stubborn, hearty and full of life, the singing loud and up front the whole way through', neg=['shrill ringing metal', 'female voices', 'operatic choir', 'electric guitar']),
 'music/foe-forge-b': dict(seconds=75, quiet=1, key='A', minor=1, meter='4/4', bpm=84, genre='quiet Nordic dwarven work song, hummed by a few deep male voices on wordless syllables',
    lead='a few deep, gruff dwarf voices humming the tune together', support=['a soft bowed tagelharpa bass line', 'a crackling forge fire'],
    contrast='one dwarf hums a gentle line in the relative major C, the others answer', mood='late night in the forge, tired and warm, calm', neg=['shrill ringing metal', 'female voices', 'operatic choir']),
 'music/foe-muspelheim-b': dict(seconds=75, quiet=1, key='E', minor=1, meter='4/4', bpm=66, genre='slow, smouldering Nordic folk metal, instrumental',
    lead='a crunchy, slow electric guitar', support=['a deep bass guitar rumbling on the root notes like magma', 'a bowed tagelharpa answering the guitar', 'very soft drums only on the downbeat'],
    contrast='the guitar moves to the relative major G, rumbling low', mood='lava glowing under cracked rock, heavy but calm', neg=['choir', 'vocals', 'cheesy guitar solo', 'shredding'] + DRUMS_LIGHT),
 # --- Odysseus ---
 'music/greek-fight': dict(seconds=150, key='D', minor=1, meter='7/8', bpm=120, genre='ancient Greek battle music, small live ensemble, instrumental',
    lead='a fierce aulos (double reed pipe)', support=['a plucked lyre playing a driving ostinato on chord tones', 'frame drums in the 7/8 dance rhythm, under the melody', 'small bronze cymbal hits only at phrase ends'],
    contrast='the lyre takes the melody in the relative major F, the aulos answers', mood='tense, heroic but dangerous, Odysseus\'s crew fighting by their black ships', neg=GREEK_NEG + DRUMS_LIGHT + ['vocals']),
 'music/foe-poly': dict(seconds=90, key='C', minor=1, meter='4/4', bpm=70, genre='heavy, lumbering ancient Greek folk, instrumental',
    lead='a low, rough double reed pipe (aulos) playing a heavy, slow, stomping giant\'s tune', support=['a low bowed lyre doubling the bass line', 'a deep frame drum only on beats 1 and 3 like a giant\'s footsteps, quieter than the melody', 'a few hollow wooden knocks echoing in a cave'],
    contrast='the bowed lyre takes a slow, menacing line in the relative major E flat', mood='lumbering, primitive and menacing, a one-eyed giant in his cave', neg=GREEK_NEG + DRUMS_LIGHT + ['vocals']),
 'music/foe-poly-b': dict(seconds=90, quiet=1, key='C', minor=1, meter='4/4', bpm=60, genre='quiet, heavy ancient Greek folk, instrumental',
    lead='a low, breathy aulos pipe', support=['a low bowed lyre bass line', 'distant hollow wooden knocks in a cave'], contrast='the bowed lyre plays a slow line in E flat major',
    mood='the giant sleeping in his dark cave, calm but menacing', neg=GREEK_NEG + ['drums', 'vocals']),
 'music/foe-sirens': dict(seconds=90, key='D', minor=0, meter='6/8', bpm=66, genre='enchanting ancient Greek music, instrumental',
    lead='a solo harp playing a beautiful, alluring, slowly rising melody', support=['a soft wordless female hum doubling the melody an octave up, far in the background', 'gentle low drone on D', 'soft brushed frame drum like sea waves on the first beat'],
    contrast='the melody drifts to B minor, more sinister, then turns back', mood='hypnotic and gently swaying, beauty with danger underneath', neg=GREEK_NEG + DRUMS_LIGHT),
 'music/foe-sirens-b': dict(seconds=75, quiet=1, key='D', minor=0, meter='6/8', bpm=60, genre='quiet, enchanting ancient Greek music, instrumental',
    lead='a solo harp', support=['a soft low drone on D'], contrast='the harp drifts to B minor, distant and hypnotic', mood='calm, distant and hypnotic', neg=GREEK_NEG + ['drums']),
 'music/foe-shades': dict(seconds=90, key='A', minor=1, meter='3/4', bpm=72, genre='melancholy ancient Greek lament, instrumental',
    lead='a warm, breathy low aulos pipe', support=['a softly plucked lyre playing gentle arpeggios of each chord', 'a quiet frame drum only on beat 1'],
    contrast='the lyre takes the melody in the relative major C, the aulos answers', mood='melancholy, beautiful and eerie, a sad folk lament from the underworld', neg=GREEK_NEG + DRUMS_LIGHT + ['vocals', 'drone']),
 'music/foe-shades-b': dict(seconds=75, quiet=1, key='A', minor=1, meter='3/4', bpm=63, genre='quiet ancient Greek lament, instrumental',
    lead='a soft, breathy low aulos pipe', support=['a softly plucked lyre arpeggiating each chord'], contrast='the lyre plays a gentle line in C major', mood='calm, distant, sad and beautiful', neg=GREEK_NEG + ['drums', 'vocals']),
 'music/foe-phaeacians': dict(seconds=90, key='G', minor=0, meter='4/4', bpm=116, genre='festive ancient Greek folk dance, instrumental',
    lead='a bright plucked lyre playing a cheerful, bouncy, very catchy dance tune', support=['a playful double pipe answering the lyre', 'light hand claps on beats 2 and 4'],
    contrast='a playful middle in E minor, then back to the sunny tune', mood='festive, sunny, sporty and friendly, athletic games by the sea', neg=GREEK_NEG + DRUMS_LIGHT + ['vocals']),
 'music/foe-phaeacians-b': dict(seconds=75, quiet=1, key='G', minor=0, meter='4/4', bpm=96, genre='relaxed ancient Greek folk dance, instrumental',
    lead='a bright plucked lyre', support=['soft hand claps on beats 2 and 4'], contrast='a gentle line in E minor', mood='warm and friendly, an evening feast by the sea', neg=GREEK_NEG + ['vocals']),
 'music/foe-cicones': dict(seconds=90, key='E', minor=1, meter='4/4', bpm=132, genre='martial ancient Thracian war music, instrumental',
    lead='a fierce, gritty low reed pipe (zurna-like aulos) playing a short, aggressive, memorable war motif', support=['a second reed pipe answering in fourths', 'pounding frame drums and stamping feet under the melody, never louder than it'],
    contrast='the pipes move to the relative major G, a war cry', mood='wild, urgent and relentless, warriors charging at dawn', neg=GREEK_NEG + DRUMS_LIGHT + ['vocals']),
 'music/foe-cicones-b': dict(seconds=75, quiet=1, key='E', minor=1, meter='4/4', bpm=88, genre='tense ancient Thracian music, instrumental',
    lead='a low reed pipe playing the war motif slowly', support=['soft, distant frame drum on beat 1'], contrast='a brooding line in G major', mood='tense and brooding, warriors gathering in the hills before dawn', neg=GREEK_NEG + DRUMS_LIGHT + ['vocals']),
 'music/foe-circe-b': dict(seconds=75, quiet=1, key='A', minor=1, meter='4/4', bpm=72, genre='mysterious ancient Greek music, instrumental',
    lead='a softly plucked lyre playing a winding melody', support=['a faint, breathy wordless female hum'], contrast='the lyre winds into C major, like a spell turning',
    mood='mysterious and hushed, a quiet spell in a candle-lit hall', neg=GREEK_NEG + ['drums']),
 'music/foe-cattle': dict(seconds=90, key='A', minor=0, meter='4/4', bpm=92, genre='sacred, pastoral ancient Greek music, instrumental',
    lead='a warm double reed pipe playing a bright, majestic, catchy pastoral melody', support=['a warm low horn holding the bass line', 'a plucked lyre strumming each chord', 'a soft frame drum like a slow hoof step on beat 1'],
    contrast='a darker turn to F sharp minor, a warning that a god is watching', mood='golden, sacred and proud, sunlit, with a hint of warning', neg=GREEK_NEG + DRUMS_LIGHT + ['vocals']),
 'music/foe-hector': dict(seconds=120, key='G', minor=1, meter='4/4', bpm=104, genre='epic cinematic boss battle music, ancient Greek, full ensemble, instrumental with wordless male choir',
    lead='a noble horn section stating a heroic, tragic theme', support=['a wordless male choir answering the horns', 'lyres and low strings playing a galloping rhythm like chariot horses', 'war drums under the ensemble, never covering the theme'],
    contrast='the choir sings the theme in the relative major B flat, proud and tragic', mood='epic, heroic, tragic and grand, the last defender before the walls of Troy', neg=['electric guitar', 'synthesizer', 'lyrics'] + DRUMS_LIGHT),
 'music/foe-scylla-b': dict(seconds=90, quiet=1, key='D', minor=1, meter='4/4', bpm=76, genre='suspenseful cinematic boss music, ancient Greek, instrumental',
    lead='low strings playing a creeping six-note motif', support=['a distant, harsh reed pipe answering', 'very soft low drum on beat 1'], contrast='the motif rises into F major, then sinks back',
    mood='suspenseful and dark, sailing silently past the monster\'s cave', neg=['electric guitar', 'lyrics'] + DRUMS_LIGHT),
}


def main():
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cues.json')
    d = json.load(open(p))
    I = {it['path']: it for it in d['items']}
    only = set(sys.argv[1:])
    for k, s in SPECS.items():
        if only and k not in only:
            continue
        pl, summ = plan(s)
        it = I[k]
        old = {f: it[f] for f in ('note',) if f in it}
        it.clear()
        it.update(path=k, template='plan', variants=1, seconds=s['seconds'], key=f"{s['key']} {'minor' if s['minor'] else 'major'}", plan=pl, plan_summary=summ, **old)
        print(k, '|', summ)
    json.dump(d, open(p, 'w'), indent=1, ensure_ascii=False)


if __name__ == '__main__':
    main()
