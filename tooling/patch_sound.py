# patch_sound: recorded sound effects and music from audio/ (sound lead, Dec 2026). Code lives in audio.js, spliced in
# after juice.js. AUDF (file -> loudness gain) is read from audio/levels.json at build time, so adding sound files only
# needs a rebuild. SFX gets two getters (its AudioContext and master gain) so recorded sounds share the mute button and
# the Volume setting. Today's generated sounds stay as the fallback whenever a recorded file isn't loaded.
import json as _json
_b3("get muted(){return muted},vol(){", "get muted(){return muted},get ctx(){return init()},get out(){return master},vol(){")
_lv = _json.load(open(S+'../audio/levels.json', encoding='utf-8'))
_b3("\n/* ===== combat feel + opponent portrait (juice.js) ===== */\n",
    "\n/* ===== recorded sound list (patch_sound) ===== */\nconst AUDF=" + _json.dumps(_lv, separators=(',', ':')) + ";\n/* ===== combat feel + opponent portrait (juice.js) ===== */\n")
_b3("\nshowChars();\n</script>", "\n" + open(S+'audio.js', encoding='utf-8').read() + "\nshowChars();\n</script>")
