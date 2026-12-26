"""Cover the student number in the title block of the sheet images used in the game (the name stays)."""
import sys, glob, os
import numpy as np
from PIL import Image
out = sys.argv[1] if len(sys.argv) > 1 else None
crops = []
for f in sorted(glob.glob('public/boards/*.webp')):
    if f.endswith('map.webp'): continue
    im = Image.open(f).convert('RGB'); a = np.asarray(im).astype(int).copy(); H, W, _ = a.shape
    y0, x0 = int(H * (.972 if 'campus' in f else .955)), int(W * .86); r = a[y0:, x0:]; bg = np.median(r.reshape(-1, 3), 0); ink = (np.abs(r - bg).sum(2) > 60)
    rows = np.where(ink.any(1))[0]; cols = np.where(ink.any(0))[0]
    if not len(cols): print(f, 'no text'); continue
    if (len(np.split(cols, np.where(np.diff(cols) > 4)[0] + 1)) < 3): print(f, 'already masked'); continue
    # split words at gaps, the number is the last run of nine digits
    runs = np.split(cols, np.where(np.diff(cols) > 4)[0] + 1); last = runs[-1]
    x1, x2 = x0 + last[0] - 2, x0 + last[-1] + 3; sl = runs[-2] if len(runs) > 1 and len(runs[-2]) < 6 else None
    if sl is not None: x1 = x0 + sl[0] - 2
    a[y0 + rows[0] - 2:y0 + rows[-1] + 3, x1:x2] = bg; im2 = Image.fromarray(a.astype('uint8')); im2.save(f, quality=88, method=6)
    print(f, 'masked', x1, x2, [len(q) for q in runs]); crops.append(Image.open(f).convert('RGB').crop((x0, y0, W, H)).resize((900, 210)))
if out and crops:
    o = Image.new('RGB', (900, 215 * len(crops)))
    for k, c in enumerate(crops): o.paste(c, (0, k * 215))
    o.save(out)
