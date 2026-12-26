# Hair is built from locks that follow the skull; scarf, cap and rucksack are shapes of their own.
import numpy as np, sys
from sdf import *
from head import EY
R_ = np.random.default_rng(5); C0 = np.array([0, .033, -.012]); RS = np.array([.0735, .0780, .0930])
def skull(d, off=0.): # point on the skull in direction d, lifted by off
    d = np.array(d, float); t = 1 / np.sqrt(((d / RS) ** 2).sum()); p = C0 + d * t; n = (p - C0) / RS ** 2; return p + n / np.linalg.norm(n) * off
def lock(g, pts, r, k, flat=1.):
    pts = np.array(pts, float); pts[:, 1] += EY
    for i in range(len(pts) - 1): g.add(cone(pts[i], pts[i + 1], r[i], r[i + 1]), k)
def smoothpath(p, r, n): # rounded curve through the points
    p = np.array(p, float); m = len(p); t = np.linspace(0, m - 1, n); i = np.minimum(t.astype(int), m - 2); u = (t - i)[:, None]; g = lambda k: p[np.clip(i + k, 0, m - 1)]; a, b, c, d = g(-1), g(0), g(1), g(2); return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3), np.interp(t, np.arange(m), r)
def hairline(g, side=.018, nape=-.060, soft=.004, rec=1.6, dn=0.): # keep the face, the ears and the neck free
    x, y, z = g.xyz(); Y = y - EY; zf = np.interp(Y.ravel(), [-.03, -.005, .015, .034, .050, .060, .067, .075], [side - .006, side, side + .010, .036, .056, .074, .093, .13]).reshape(Y.shape)
    f = z - zf - dn - rec * np.maximum(np.abs(x) - .046, 0) * (Y > .03) + .0025 * np.sin(x * 420) * np.sin(x * 173 + 1); lo = np.interp(z.ravel(), [-.10, -.085, -.055, -.040, -.028, .004, .012, .03], [nape, nape, -.040, -.016, .020, .022, -.010, -.014]).reshape(z.shape); g.d = smax(smax(g.d, f, soft), lo - Y, soft); return g
def grid(lo=(-.13, 1.36, -.19), hi=(.13, 1.80, .13), h=.0016): return Grid(lo, hi, h, .02)
def short():
    g = grid((-.105, 1.54, -.13), (.105, 1.79, .125), .0014); g.add(ell(C0 + [0, EY + .003, -.001], RS + [.0050, .0075, .0055])); n = 560; crown = np.array([.018, .104, -.050])
    for i in range(n): # swept over from the crown, longer on top
        a = i * 2.39996; e = 1 - (i + .5) / n * 1.20; w = np.sqrt(max(1 - e * e, 0)); p = skull([np.cos(a) * w, e, np.sin(a) * w]); top = ss(.036, .092, p[1]); fr = ss(.0, .075, p[2]); fl = p - crown; fl[1] *= .3; fl /= np.linalg.norm(fl) + 1e-6; fl = fl * (.9 - .55 * top) + np.array([-.62 * top, -.35 * (1 - top), .42 * top]) + R_.normal(0, .07, 3); L = .016 + .036 * top * (.8 + .4 * R_.random()); q = p.copy(); pts = [p]; lift = .0050 + .0110 * top + .0060 * top * fr
        for s in range(4):
            nrm = (q - C0) / RS ** 2; nrm /= np.linalg.norm(nrm); t = fl - nrm * (fl @ nrm); t /= np.linalg.norm(t) + 1e-6; q = q + t * L / 4; q = skull(q - C0, lift * (.55, 1., .92, .55)[s] + .0016 * R_.random()); pts.append(q.copy())
        lock(g, pts, [.0030, .0044, .0042, .0032, .0010], .0026)
    return hairline(g, rec=1.2, dn=-.002)
def strand(th, s, ln): # one long lock: over the skull from the parting, then down. th 0 front .. 1 back
    pts = [skull([.10 * s, 1, .95 - 1.75 * th], .007)]; j = R_.normal(0, .07)
    for u in (.33 + j, .66 + j, .95 + j * .5): a = u * 1.42; f = .84 - 1.66 * th; pts.append(skull([s * np.sin(a) * (1 - .62 * max(th - .55, 0)), np.cos(a) + .02, f * (1 - .12 * u)], .0095 + .0045 * R_.random()))
    th = max(th, 0); x1 = s * np.interp(th, [0, .35, .7, 1], [.074, .084, .064, .022]); z1 = np.interp(th, [0, .35, .7, 1], [.022, -.028, -.080, -.098]); ph = R_.random() * 6.3
    for yy, fx, dz in ((-.060, .97, 0), (-.110, .90, -.003), (-.165, .96, -.010), (-.210, 1.04, -.012), (ln, .98, -.014)): yy += R_.normal(0, .006); w = .0035 * np.sin(ph + yy * 55); pts.append(np.array([x1 * fx + w * s, yy, z1 + dz + .0035 * np.cos(ph + yy * 55)]))
    return pts
def long():
    g = grid((-.135, 1.33, -.185), (.135, 1.79, .125)); g.add(ell(C0 + [0, EY + .003, -.002], RS + [.0060, .0080, .0070])); g.add(loft([(1.37, .046, .010, .016, 0, -.100, 2.4), (1.44, .058, .012, .018, 0, -.092, 2.4), (1.54, .064, .018, .022, 0, -.078, 2.4), (1.62, .070, .046, .034, 0, -.060, 2.2)]), .014)
    for i in range(124): th = ((i // 2) + .5) / 62 * 1.17 - .17; s = 1 if i % 2 else -1; pp, rr = smoothpath(strand(th, s, -.245 - .030 * th + .020 * R_.random()), [.0050, .0072, .0078, .0080, .0084, .0082, .0080, .0072, .0014], 26); lock(g, pp, rr * (.8 + .35 * R_.random()), .0036)
    x, y, z = g.xyz(); Y = y - EY; zf = np.interp(Y.ravel(), [-.30, -.05, .0, .030, .046, .058, .066, .076], [.050, .046, .042, .050, .066, .082, .100, .13]).reshape(Y.shape); g.d = smax(g.d, z - zf, .004); g.d = smax(g.d, .0540 + .010 * ss(-.03, -.14, Y) - np.abs(x) - 3. * np.maximum(-.030 - z, 0) - 3. * np.maximum(Y - .048, 0), .004); return g
def bun():
    g = grid((-.105, 1.53, -.20), (.105, 1.80, .125)); g.add(ell(C0 + [0, EY + .003, -.001], RS + [.0056, .0085, .0085])); B = np.array([0, .058, -.128])
    for i in range(150): # combed back to the knot
        a = (i + .5) / 150 * 2 * np.pi; d0 = np.array([np.sin(a), .42 + .55 * np.cos(a), .72 - .30 * np.cos(a) - .35 * (np.cos(a) < 0)]); p = skull(d0, .0062); q = [p]
        for u in (.25, .5, .75, .93): m = (p - C0) * (1 - u) + (B - C0) * u; q.append(skull(m, .0070 + .0026 * R_.random()))
        pp, rr = smoothpath(q, [.0040, .0056, .0056, .0052, .0040], 12); lock(g, pp, rr, .0026)
    for i in range(9): R = rot(R_.normal(0, .5), R_.normal(0, .5), 0); g.add(torus(B + [0, EY, -.012 * R_.random()], .0205 + .0045 * R_.random(), .0092, R), .0036)
    x, y, z = g.xyz(); Y = y - EY; zs = .018 + .8 * Y; yh = .0675 - 2.6 * x * x - .55 * np.maximum(np.abs(x) - .038, 0); g.d = smax(g.d, -smax(zs - z, Y - yh, .016), .0045) # arched hairline from the forehead down to the ear
    lo = np.interp(z.ravel(), [-.10, -.085, -.055, -.040, -.028, .004, .012, .03], [-.050, -.050, -.040, -.016, .020, .022, -.010, -.014]).reshape(z.shape); g.d = smax(g.d, lo - Y, .004); return g
def scarf():
    g = grid((-.20, 1.30, -.19), (.20, 1.79, .17), .002); g.add(ell([0, EY + .030, -.014], (.0930, .0940, .1090))); g.add(loft([(1.325, .176, .128, .136, 0, -.006, 2.3), (1.385, .160, .108, .128, 0, -.010, 2.2), (1.430, .118, .088, .108, 0, -.014), (1.475, .086, .078, .092, 0, -.012), (1.500, .078, .088, .092, 0, -.011), (1.530, .080, .097, .092, 0, -.010), (1.560, .086, .092, .097, 0, -.011), (1.600, .092, .080, .102, 0, -.012)], cap=.01), .030)
    x, y, z = g.xyz(); Y = y - EY; low = ss(-.02, -.12, Y); a = np.arctan2(x, z); f = np.sin(a * 5 + Y * 62 + 1.6 * np.sin(a * 2 + Y * 21)) * .0048 * low + np.sin(a * 9 - Y * 90 + 2 * np.sin(Y * 30)) * .0016 * low + np.sin((Y - z * .8) * 150 + 3 * a) * .0010 * (1 - low); g.d = g.d - f
    face = np.sqrt((x / .0590) ** 2 + ((Y + .0145) / .0895) ** 2) - 1; g.d = smax(g.d, -np.where(z > .0, face * .059, .1), .006); inner = np.where(z < .0, .1, .1); hem = 1.474 + .006 * np.sin(a * 2 + .6)
    g.d = smax(g.d, -(ell([0, EY + .028, -.010], (.0790, .0850, .0990)).f(x, y, z)), .002); g.d = smax(g.d, -(loft([(1.30, .160, .112, .120, 0, -.006, 2.3), (1.385, .145, .093, .113, 0, -.010, 2.2), (1.430, .108, .078, .098, 0, -.014), (1.475, .076, .068, .082, 0, -.012), (1.500, .069, .078, .082, 0, -.011), (1.530, .071, .087, .082, 0, -.010), (1.560, .077, .082, .087, 0, -.011), (1.600, .075, .070, .092, 0, -.012)]).f(x, y, z)), .002); g.d = smax(g.d, hem - y, .009); return g
def cap():
    g = grid((-.11, 1.64, -.135), (.11, 1.785, .20), .0016); x, y, z = g.xyz(); Y = y - EY; a = ell([0, EY + .042, -.010], (.0835, .0880, .1040)).f(x, y, z); b = ell([0, EY + .040, -.010], (.0805, .0850, .1010)).f(x, y, z); rim = .046 + .10 * z; g.d = smax(smax(a, -b, .001), rim - Y, .0015).astype(np.float32)
    for i in range(6): t = i / 6 * 2 * np.pi; pl = np.abs(np.cos(t) * x + np.sin(t) * (z + .010)); g.d = np.where((a > -.0012) & (Y > .05), np.maximum(g.d, .0009 - pl), g.d)
    g.add(ell([0, EY + .1300, -.010], (.0060, .0032, .0060)), .001); return g
def pack():
    g = Grid([-.19, .93, -.34], [.19, 1.52, -.10], .0034, .03); g.add(rbox((0, 1.215, -.205), (.142, .215, .070), .050)); g.add(rbox((0, 1.135, -.268), (.108, .105, .034), .024), .006); g.cut(torus((0, 1.215, -.212), .128, .0028, None, 1.10, 1.66), .003); g.cut(cone((-.09, 1.225, -.304), (.09, 1.225, -.304), .0028), .002); g.add(torus((0, 1.435, -.160), .028, .0055, None, 1.3, .8), .003); return g
def simple(kind): # plain shapes for figures far away
    if kind == 'short_far': g = grid((-.105, 1.54, -.13), (.105, 1.79, .125), .0045); g.add(ell(C0 + [0, EY + .008, .001], RS + [.0110, .0170, .0130])); return hairline(g, rec=1.2, dn=-.002)
    if kind == 'cap_far': g = grid((-.11, 1.64, -.135), (.11, 1.785, .20), .0040); g.add(ell([0, EY + .042, -.010], (.0850, .0890, .1050))); x, y, z = g.xyz(); Y = y - EY; g.d = smax(g.d, .046 + .10 * z - Y, .002); return g
    g = Grid([-.19, .93, -.34], [.19, 1.52, -.10], .012, .03); g.add(rbox((0, 1.215, -.205), (.142, .215, .070), .050)); g.add(rbox((0, 1.135, -.268), (.108, .105, .034), .024), .006); return g
if __name__ == '__main__':
    o, what = sys.argv[1:3]
    for k in what.split(','): V, F = (simple(k) if k.endswith('_far') else globals()[k]()).mesh(); np.savez(f'{o}/{k}_h' if k == 'long' else f'{o}/{k}', V=V, F=F); print(k, len(V))
