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



# ---------- Dec 13 2026: Ben-approved redo plans: early cadence, build, climax, release ----------
def plan_build(s):
    """Intro 0-8s, theme with a full cadence by ~0:35, build to ~1:05, climax to ~1:30, release and final cadence."""
    key, minor = s['key'], s['minor']
    C, lt = chords(key, minor)
    home = C['i']
    V = s.get('V', C['V']); V7 = s.get('V7', C['V7'])
    th = s.get('theme', f"{C['i']} | {C['VI']} | {C['iv']} | {V}")
    an = s.get('answer', f"{C['i']} | {C['VI']} | {C['iv']} {V7} | {C['i']}")
    bu = s.get('buildprog', f"{C['III']} | {C['VII']} | {C['VI']} | {V}")
    cd = f"{C['iv']} | {V7} | {C['i']}"
    kname = s.get('keyname', f"{key} minor")
    glob = [s['genre'], f"key of {kname}; the V chord is {V} major with {lt} as the leading tone",
            f"{s['meter']} time, {s['bpm']} BPM, steady tempo throughout",
            f"lead: {s['lead']}", *[f"also: {x}" for x in s['support']],
            'functional tonal harmony, clear 4- and 8-bar phrases, strong V-i cadences, melody phrases end on chord tones',
            'exciting, characterful and cinematic, every instrument clearly audible, never generic', s['mood']]
    neg = BASE_NEG + s.get('neg', [])
    end_neg = ['fade-out', 'new material', f'ending on any chord other than {home}']
    secs = [
        sec('Intro', s.get('intro_ms', 8000), [s['intro'], f"over {C['i']}, quiet, setting the scene"]),
        sec('Theme and first cadence', 35000 - s.get('intro_ms', 8000), [f"main theme on {s['lead']}: {th} (half cadence on {V}), then {an}",
             f"full perfect cadence {V7} to {home} by the end of this section: the melody's {lt} resolves up to {key}, a clear arrival home"]),
        sec('Build', 30000, [s['build'], f"Chords: {bu}, repeated, ending on {V} for tension", 'energy and volume rise steadily' + ('; no new instruments enter, the same parts play harder, higher and denser' if s.get('sparse') else ', layers keep entering')]),
        sec('Climax', 25000, [s['climax'], f"theme at full power: {th}, then {an}", 'the loudest, most intense part of the track']),
        sec('Release and final cadence', 10000, [s['release'], f"drops back to quiet; final cadence {cd}", f"ends on a sustained {home} chord, then stops cleanly"], end_neg),
    ]
    return {'positive_global_styles': glob, 'negative_global_styles': neg, 'sections': secs}, \
        f"{kname}, {s['meter']} {s['bpm']} BPM; intro, theme + cadence by 0:35, build, climax 1:05-1:30, release; {th} -> {an}"


BUILD = {
 'music/foe-loki': dict(key='A', minor=1, meter='6/8', bpm=104, genre="sly, playful Nordic folk trickster tune with only three elements: plucked kantele, jaw harp and a frame drum",
    lead='plucked kantele (Finnish zither) playing a catchy, twisting, cheeky melody that sneaks up and down the scale',
    support=['a jaw harp (mouth harp) giving springy, laughing boing accents at the end of phrases, like a trickster snickering', 'a dry frame drum hitting off the beat, so the rhythm seems to dodge and skip'],
    intro='a lone jaw harp boing, then the kantele sneaks in on tiptoe, quiet and teasing', build='the same three parts get quicker and more tangled: the kantele runs faster in little scurrying figures, the jaw harp answers more often, the drum gets busier',
    climax='peak with still only the same three parts: the kantele melody high and fast, the jaw harp laughing on every phrase, the drum skipping hard, mischievous and dizzying but still catchy', release='slips back to the jaw harp and a quiet kantele phrase, as if the trickster tiptoes away',
    mood='mischievous, sly and playful, a trickster god grinning in a torchlit hall of shifting shapes; light-footed, more mischief than menace; three parts only',
    sparse=1, neg=['electric guitar', 'bagpipes', 'nyckelharpa', 'fiddle', 'violin', 'choir', 'singing', 'brass', 'orchestra', 'heavy metal', 'circus music', 'cartoon comedy', 'full band']),
 'music/foe-fenrir': dict(key='D', minor=1, meter='6/8', bpm=140, genre='dark Nordic folk metal hunting music with only three elements: a wordless female kulning voice, electric guitar and war drums',
    lead='kulning: a wordless Scandinavian female herding call that sounds like a wolf howl, singing a wild, catchy hunting melody',
    support=['one electric guitar playing a low riff: clean and palm-muted at first, more distorted as the energy rises', 'war drums in a galloping 6/8 rhythm like running wolves'],
    intro='a lone kulning howl call, then the guitar riff comes in quietly, clean and palm-muted', build='the same three parts get bigger: the guitar gets more distorted and heavier, the drums go from toms to the full gallop, the kulning climbs higher',
    climax='peak with still only the same three parts: fully distorted guitar riff, pounding galloping drums, the kulning voice soaring high like a howl', release='drops back to the kulning voice and soft clean guitar',
    mood='wild, hungry and thrilling, a wolf pack chasing prey through a moonlit snowy forest; sparse and focused, three parts only',
    sparse=1, neg=['bagpipes', 'nyckelharpa', 'fiddle', 'violin', 'tagelharpa', 'flute', 'choir', 'second voice', 'synthesizer', 'cheesy guitar solo', 'English lyrics', 'full band']),
 'music/foe-forge': dict(key='A', minor=1, meter='4/4', bpm=104, genre='rowdy Nordic dwarven work song sung by a gang of deep male voices on wordless syllables (hey, ho, hum, dum), with a huge drum',
    lead='a gang of deep, gruff dwarf voices singing a big, catchy chorus together in unison and rough harmony',
    support=['a huge, deep barrel drum booming on beats 1 and 3 like the forge\'s heartbeat, felt in the chest', 'warm, muffled hammer-on-anvil strikes on the offbeats', 'a low bowed tagelharpa bass line', 'tankards thumping on a table at phrase ends'],
    intro='the big deep drum alone, then one dwarf starts the song', build='more voices join, the big drum gets louder and adds a double hit, anvils join in rhythm',
    climax='every dwarf singing at full voice, the huge drum pounding, anvils ringing in rhythm, a mighty shout of "hey!" on the downbeats', release='the drum softens to a slow heartbeat, a few voices hum',
    mood='proud, stubborn, powerful and hearty, the singing and the big drum up front', neg=['shrill ringing metal', 'female voices', 'operatic choir', 'electric guitar', 'English lyrics']),
 'music/foe-poly': dict(key='D', minor=1, meter='4/4', bpm=76, genre='heavy, primal ancient Greek battle music, instrumental with a low male wordless chant',
    lead='a growling low aulos (double reed pipe) playing a heavy, menacing giant\'s theme',
    support=['deep stomping war drums like a giant\'s footsteps', 'a low male wordless grunting chant on the beat', 'sheep bells clinking now and then (his flock)', 'bronze salpinx trumpet blasts in the climax'],
    intro='water dripping in a cave, a heavy footstep drum, a few sheep bells', build='the stomping speeds up and gets louder, the chant grows into angry grunts, the aulos gets harsher',
    climax='the giant\'s rage: salpinx blasts, pounding drums, the chant roaring, the aulos theme at full force', release='everything collapses back to dripping cave quiet and a lone low aulos',
    mood='primal, heavy and frightening, a one-eyed giant growing furious in his cave', neg=['electric guitar', 'synthesizer', 'English lyrics']),
 'music/foe-shades': dict(key='A', minor=1, meter='3/4', bpm=72, genre='haunting ancient Greek underworld lament, instrumental with a low male wordless choir',
    lead='a warm, breathy low aulos playing a sad, beautiful lament',
    support=['a low male wordless choir of the dead that swells in', 'a kithara (large Greek lyre) playing rolling arpeggios', 'a slow heartbeat drum'],
    intro='a lone kithara arpeggio in the dark', build='the choir of the dead swells in under the aulos, the heartbeat drum grows',
    climax='a big, mournful peak: full choir, aulos soaring, kithara and drum strong', release='falls back to a lone lyre',
    mood='haunting, mournful and beautiful, the restless dead of Hades', neg=['electric guitar', 'synthesizer', 'English lyrics']),
 'music/foe-phaeacians': dict(key='D', minor=1, keyname='D Dorian (D minor with a raised sixth, B natural)', V='A', V7='A7', meter='7/8', bpm=132,
    theme='Dm | G | C | A', answer='Dm | G | C A7 | Dm', buildprog='F | C | G | A',
    genre='proud, competitive ancient Greek dance music for athletic games, instrumental',
    lead='a bright, strong kithara (large Greek lyre) playing a proud, catchy Dorian melody',
    support=['an aulos answering the kithara', 'frame drums in a driving 7/8 Greek dance rhythm', 'krotala (ancient wooden clappers) on the offbeats'],
    intro='the frame drum alone in 7/8, then the kithara enters', build='the contest heats up: the aulos and kithara trade phrases, drums get busier',
    climax='the final race: full ensemble, fast and fierce, the theme at full power', release='back to the kithara and a soft drum',
    mood='regal, athletic and competitive, noble sportsmen at the games; not goofy, not silly, not cartoonish', neg=['electric guitar', 'synthesizer', 'hand claps', 'silly', 'comedic', 'cartoon', 'vocals']),
 'music/foe-cattle': dict(key='D', minor=1, keyname='D minor', meter='4/4', bpm=96,
    genre='epic ancient Greek music, radiant then wrathful, instrumental with wordless choir',
    lead='bronze salpinx trumpets playing a radiant, golden fanfare theme like rays of sun',
    support=['a kithara strumming', 'soft cattle bells in the opening', 'a wordless choir that enters as the music turns ominous', 'thunderous drums in the climax'],
    intro='gentle cattle bells and a kithara in golden sunlight', build='the music turns ominous: the choir enters, drums rumble like distant thunder, a god\'s anger rising',
    climax='divine wrath: salpinx trumpets blaring, thunderous drums, choir at full force, like Zeus\'s thunderbolt', release='sunlit calm returns, kithara and a few cattle bells',
    mood='sacred and radiant turning to divine wrath, the sun god Helios\'s holy herd', neg=['electric guitar', 'synthesizer', 'English lyrics']),
 'music/foe-circe': dict(key='A', minor=1, meter='4/4', bpm=88,
    genre='mysterious, enchanting ancient Greek music, instrumental with a wordless female voice',
    lead='a solo harp playing a winding, spellbinding melody over a constantly moving arpeggio ostinato',
    support=['a breathy wordless female voice weaving around the harp like an incantation', 'a low aulos drone that rises and falls', 'soft frame drum that grows in the build', 'shimmering finger cymbals'],
    intro='the harp ostinato starts alone, like a spell being cast', build='the voice weaves in, the drum and aulos slowly swell, the spell tightens',
    climax='the spell at full strength: harp, voice, drums and aulos swirling together, moderate power, hypnotic', release='back to the lone harp ostinato',
    mood='enchanting and dangerous, a witch\'s spell in a candle-lit hall, always moving', neg=['electric guitar', 'synthesizer', 'English lyrics']),
 'music/foe-suitors': dict(key='G', minor=1, keyname='G minor', meter='6/8', bpm=88, intro_ms=4000,
    genre='authentic ancient Greek symposium (aristocratic drinking party) music from the age of Homer, around 1200 BC, as played live in a torchlit banquet hall by three musicians on period instruments only: a barbiton lyre, an aulos and a tympanon frame drum. Acoustic, raw, human, historically plausible; nothing from any later era',
    lead='a barbiton, the low-pitched ancient Greek lyre of drinking parties, plucked by hand with gut strings, warm, woody and slightly rough, playing a swaggering, catchy, cocky melody',
    support=['an aulos (ancient Greek double reed pipe, nasal and reedy, played by a hired pipe-girl at the feast) answering the lyre phrases with loose, tipsy slides and bends', 'a tympanon (hand-held ancient Greek frame drum) played softly with fingers and palm in a lilting, swaying, uneven 6/8 pattern; no kick, no steady thump on every beat; quieter than the lyre and the pipe', 'two clay wine cups knocked together now and then, exactly in time at the end of some phrases, like guests toasting'],
    intro='the barbiton alone, plucking the opening of the theme straight away; the aulos and frame drum join within a few seconds; no drum-only intro',
    build='the drinking party grows rowdier: the same three instruments play faster figures, higher and louder; the aulos bends wilder and tipsier, the frame drum busier with more hand strokes, cups clinking in time more often; no new instruments enter',
    climax='the feast at its most reckless: barbiton theme loud and high, aulos wailing above it, frame drum hit hard by hand, cups knocking in rhythm; drunk, arrogant and swaggering, still only these three instruments',
    release='everything suddenly drops away: the barbiton alone plays the theme low and slow-feeling, dark and threatening, the hush before a slaughter, then the quiet final cadence',
    mood='swaggering, drunken and arrogant young noblemen feasting in a stolen king\'s hall in Homeric Greece, with a cruel threat underneath: the feast will end in blood; sways like men rocking in their seats with cups in hand; purely instrumental, three ancient instruments only',
    sparse=1, neg=['disco', 'house music', 'EDM', 'pop', 'funk', 'modern dance beat', 'four-on-the-floor kick', 'kick drum', 'drum kit', 'snare drum', 'hi-hat', 'bass guitar', 'electric bass', 'synth bass', 'drum machine', 'modern production', 'bouzouki', 'sirtaki', 'Greek taverna music', 'accordion', 'clarinet', 'Balkan brass', 'brass', 'guitar', 'electric guitar', 'oud', 'violin', 'strings section', 'orchestra', 'vocals', 'singing', 'choir', 'chanting', 'shouting', 'hand claps', 'cartoon', 'comedy', 'Middle Eastern belly dance']),
}


def main_build(only):
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cues.json')
    d = json.load(open(p))
    I = {it['path']: it for it in d['items']}
    for k, s in BUILD.items():
        if only and k not in only:
            continue
        pl, summ = plan_build(s)
        it = I[k]
        it.clear()
        it.update(path=k, template='plan', variants=1, seconds=100, key=f"{s['key']} minor", plan=pl, plan_summary=summ,
                  note='Dec 13 2026 redo, plan approved by Ben (early cadence, build, climax, release)')
        print(k, '|', summ)
    json.dump(d, open(p, 'w'), indent=1, ensure_ascii=False)


if __name__ == '__main__':
    if '--build' in sys.argv:
        main_build(set(a for a in sys.argv[1:] if not a.startswith('--')))
    else:
        main()
