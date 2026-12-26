"""Project sheets, step 2: the pictures from tools/sheets.swift as pieces for the sheet viewer of the main menu.
python tools/08_sheets.py <folder with 1.jpg ...> [folder for check pictures]
The student number in the title block is taken out (the site is public), the name stays. Writes public/sheets/<n>s (strip), <n>m (whole sheet), <n>-<row>-<column> (full size)."""
import sys, glob, os
from multiprocessing import Pool
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None; TILE, MID, THUMB, OUT = 1024, 2560, 400, 'public/sheets'
# where the line "name / number" is: left, top, right, bottom as parts of the sheet, and the side the line is set to
BOX = {6: (.004, .8585, .10, .8662, 'l')}; TOP = (.86, .0025, .999, .0125, 'r')

def runs(v, gap):
    i = np.where(v)[0]
    return [(q[0], q[-1] + 1) for q in np.split(i, np.where(np.diff(i) > gap)[0] + 1)] if len(i) else []

def mask(a, n):
    H, W, _ = a.shape; l, t, r, b, side = BOX.get(n, TOP); x0, y0, x1, y1 = int(W * l), int(H * t), int(W * r), int(H * b)
    p = a[y0:y1, x0:x1]; bg = np.median(p.reshape(-1, 3), 0); ink = np.abs(p.astype(int) - bg).sum(2) > 60
    row = max(runs(ink.any(1), 6), key=lambda q: ink[q[0]:q[1]].sum()); cols = runs(ink[row[0]:row[1]].any(0), 12)
    # words: ..., name, slash, number. The number is the last one, the slash the narrow one before it
    assert len(cols) >= 3, (n, 'title block not found', cols); num, sl, name = cols[-1], cols[-2], (cols[0][0], cols[-3][1])
    assert sl[1] - sl[0] < 16 and 60 < num[1] - num[0] < 190, (n, 'unexpected title block', cols)
    y2, y3 = max(0, row[0] - 4), row[1] + 4; line = p[y2:y3].copy(); p[y2:y3, sl[0] - 5:num[1] + 5] = bg
    if side == 'r': # the name moves to where the number ended, so the line still closes at the right
        w = name[1] - name[0] + 10; p[y2:y3, name[0] - 5:name[1] + 5] = bg; p[y2:y3, num[1] - w + 5:num[1] + 5] = line[:, name[0] - 5:name[1] + 5]
    return a

def one(f):
    n = int(os.path.basename(f)[:-4]); im = Image.fromarray(mask(np.asarray(Image.open(f).convert('RGB')).copy(), n)); W, H = im.size
    if len(sys.argv) > 2: im.save(f'{sys.argv[2]}/masked{n}.png')
    o = dict(method=6, use_sharp_yuv=True); im.resize((THUMB, round(H * THUMB / W)), Image.LANCZOS).save(f'{OUT}/{n}s.webp', quality=80, **o); im.resize((MID, round(H * MID / W)), Image.LANCZOS).save(f'{OUT}/{n}m.webp', quality=84, **o)
    for r in range(0, H, TILE):
        for c in range(0, W, TILE): im.crop((c, r, min(W, c + TILE), min(H, r + TILE))).save(f'{OUT}/{n}-{r // TILE}-{c // TILE}.webp', quality=84, **o)
    z = [os.path.getsize(q) for q in glob.glob(f'{OUT}/{n}-*.webp')]; return n, W, H, len(z), f'{sum(z) / 1e6:.1f} MB full size, {os.path.getsize(f"{OUT}/{n}m.webp") / 1e3:.0f} kB whole, {os.path.getsize(f"{OUT}/{n}s.webp") / 1e3:.0f} kB small'

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for q in glob.glob(OUT + '/*.webp'): os.remove(q)
    with Pool(7) as p:
        for q in p.imap(one, sorted(glob.glob(sys.argv[1] + '/*.jpg'))): print(*q)
