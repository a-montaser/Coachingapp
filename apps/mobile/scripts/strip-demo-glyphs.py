"""Make the All Round Gothic trial (Fontspring DEMO) files usable in the app (DECISIONS D82).

The trial files draw a "DEMO" stamp for every character except letters, the digits 0-3 and 5-9,
and , . : ; ?  This removes those stamped characters from the font's character map, so iOS and
Android draw them with the system font instead. Not needed once the licensed files arrive.

  pip install fonttools
  python3 apps/mobile/scripts/strip-demo-glyphs.py "Branding files/Fonts/All Round Gothic"
writes apps/mobile/assets/fonts/AllRoundGothic-Book.otf and -Demi.otf (git-ignored: the repo is public).
"""
import os
import sys

from fontTools.pens.recordingPen import RecordingPen
from fontTools.ttLib import TTFont

src_dir = sys.argv[1]
out_dir = os.path.join(os.path.dirname(__file__), '..', 'assets', 'fonts')
for weight, name in (('book', 'Book'), ('demi', 'Demi')):
    f = TTFont(os.path.join(src_dir, f'Fontspring-DEMO-allroundgothic-{weight}.otf'))
    glyphs = f.getGlyphSet()

    def shape(g):
        pen = RecordingPen()
        glyphs[g].draw(pen)
        return repr(pen.value)

    cmap = f.getBestCmap()
    stamp = shape(cmap[ord('!')])  # "!" is one of the stamped characters
    stamped = [cp for cp, g in cmap.items() if shape(g) == stamp]
    assert ord('A') not in stamped and ord('a') not in stamped, 'letters must be real'
    for table in f['cmap'].tables:
        for cp in stamped:
            table.cmap.pop(cp, None)
    f.save(os.path.join(out_dir, f'AllRoundGothic-{name}.otf'))
    print(name, 'removed', ''.join(chr(c) for c in stamped))
