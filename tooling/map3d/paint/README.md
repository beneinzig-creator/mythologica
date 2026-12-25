How the moving drawings on the map are made (paths inside the scripts point at a scratch folder: change S and W first).

1. `sheet.py NAME…` paints 8 key poses of a foe (words in `acts.py`, ACTS); `mid.py NAME…` paints the 8 drawings between them (MID).
   `psheet.py REALM_PLACE…` paints 8 drawings of a quiet place (words in `places_acts.py`).
2. `act.c` cleans the sheets, lines the drawings up with the still picture and measures where the paint goes from one drawing to the next.
   Foes: `clang -O3 -ffast-math act.c -o act`; places: add `-DNF=8 -o act8`.
3. `act.sh REALM NAME…` / `pact.sh REALM PLACE…` pack `art/game/map3d/REALM/act_*.webp` and `way_*.webp`.
4. `python3 tooling/map3d/acts.py` puts the measurements in sprites.json. Run it again after every `places.py`.

The painted sheets are kept in `art/map3d/REALM/acts` (`_a` key poses, `_b` between), with their prompts.
