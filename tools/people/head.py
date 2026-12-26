# The head: skull, face, ears and neck. Y is measured from the eye line, z points forward.
import numpy as np
from sdf import *
EY = 1.6245
def almond(x, Y): # opening between the eyelids of the eye at +x: signed distance, negative inside
    cx, w = .0312, .0148; t = (x - cx); lift = .0010 * t / w
    def arc(s): R = (w * w + s * s) / (2 * s); return R, R - s
    Ru, ou = arc(.0053); Rl, ol = arc(.0040); return np.maximum(np.sqrt(t * t + (Y - lift + ou) ** 2) - Ru, np.sqrt(t * t + (Y - lift - ol) ** 2) - Rl)
def head(h=.0012):
    g = Grid([-.100, 1.395, -.120], [.100, 1.750, .122], h); E = lambda c, r, R=None: ell([c[0], c[1] + EY, c[2]], r, R); K = lambda a, b, r1, r2=None: cone([a[0], a[1] + EY, a[2]], [b[0], b[1] + EY, b[2]], r1, r2)
    g.add(E((0, .033, -.012), (.0735, .0780, .0930))); g.add(E((0, .034, .026), (.0600, .0540, .0560)), .03); g.add(E((0, -.026, .020), (.0585, .0700, .0580)), .03) # skull, forehead, face
    g.add(E((.0440, -.0230, .0470), (.0190, .0130, .0235)), .020, True); g.add(K((.0550, -.0190, .038), (.0670, -.0110, .004), .0060), .020, True); g.add(E((.0405, -.0500, .0400), (.0190, .0270, .0270)), .020, True); g.add(E((.0500, -.0420, .0080), (.0135, .0330, .0270)), .018, True) # cheekbones, cheeks, jaw muscle
    g.add(E((0, -.060, .0620), (.0270, .0240, .0220)), .018) # upper jaw
    g.add(E((0, -.0985, .0655), (.0150, .0120, .0150)), .014); g.add(K((.0430, -.0660, .000), (.0130, -.0985, .0590), .0115, .0115), .020, True); g.add(E((0, -.0660, .0270), (.0420, .0360, .0430)), .022); g.add(K((.0470, -.0620, -.004), (.0600, -.0120, -.006), .0090, .0080), .022, True)
    g.add(K((.0110, .0190, .0790), (.0400, .0180, .0605), .0060, .0045), .014, True) # brow
    g.cut(E((.0320, .0015, .0930), (.0185, .0120, .0150)), .014, True) # sockets
    g.add(K((0, .0130, .0790), (0, -.0280, .0965), .0056, .0072), .012); g.add(E((0, -.0335, .0980), (.0088, .0082, .0092)), .007); g.add(E((.0112, -.0378, .0880), (.0054, .0060, .0086)), .0075, True); g.add(K((0, -.0400, .0960), (0, -.0450, .0870), .0042), .005) # nose
    g.cut(E((.0064, -.0458, .0920), (.0030, .0036, .0050)), .0020, True)
    g.add(E((.0078, -.0634, .0826), (.0122, .0038, .0072)), .006, True); g.add(E((0, -.0645, .0850), (.0060, .0033, .0058)), .005); g.add(E((0, -.0736, .0818), (.0160, .0046, .0072)), .006) # lips
    for a, b in (((0, -.0684, .0922), (.0110, -.0680, .0898)), ((.0110, -.0680, .0898), (.0195, -.0682, .0828)), ((.0195, -.0682, .0828), (.0250, -.0676, .0755))): g.cut(K(a, b, .0009, .0007), .0032, True)
    g.cut(K((0, -.0490, .0915), (0, -.0565, .0925), .0014), .005)
    x, y, z = g.xyz(); Y = y - EY
    for s in (1, -1): # eyelids: a shell round the eyeball with an almond opening
        X = x * s; r = np.sqrt((X - .0315) ** 2 + (Y - .0002) ** 2 + (z - .0690) ** 2); al = almond(X, Y); f = z > .066; g.d = smin(g.d, np.where(f, np.maximum(r - .0142, .0100 - r), 1).astype(np.float32), .0040); g.d = smax(g.d, -np.where(f, np.maximum(al, r - .0185), 1).astype(np.float32), .0012)
    R = rot(0, -.50, 0) @ rot(-.20, 0, 0); c = np.array([.0735, -.0090, -.0150]) # ear
    g.add(E(c, (.0040, .0270, .0160), R), .005, True); g.add(torus([c[0] + .0030, c[1] + .002 + EY, c[2]], .0155, .0026, R @ rot(0, np.pi / 2, 0), 1.0, 1.62), .0025, True); g.add(E((.0705, -.0340, -.0090), (.0045, .0070, .0060)), .005, True)
    g.cut(E((.0800, -.0110, -.0110), (.0050, .0120, .0072), R), .003, True); g.cut(torus([c[0] + .0048, c[1] + .004 + EY, c[2]], .0112, .0013, R @ rot(0, np.pi / 2, 0), 1.0, 1.62), .0022, True)
    g.add(K((0, -.070, -.0220), (0, -.180, -.0300), .0465, .0510), .024); g.add(K((.0490, -.0550, -.0280), (.0150, -.1850, .0160), .0085, .0075), .022, True); g.add(K((.0300, -.1500, -.0480), (.0900, -.2230, -.0360), .0200, .0260), .040, True); g.add(E((0, -.1280, .0260), (.0080, .0130, .0070)), .018) # neck
    return g
def eyes(): # two balls, a little flattened at the back
    V, F = [], []; n, m = 20, 12
    for s in (1, -1):
        o = len(V)
        for i in range(m + 1):
            for j in range(n):
                a = i / m * 1.75; b = j / n * 2 * np.pi; V.append([s * .0315 + np.sin(a) * np.cos(b) * .0124, EY + .0002 + np.sin(a) * np.sin(b) * .0124, .0690 + np.cos(a) * .0124])
        for i in range(m):
            for j in range(n): q = [o + i * n + j, o + (i + 1) * n + j, o + (i + 1) * n + (j + 1) % n, o + i * n + (j + 1) % n]; F.append(q)
    return np.array(V), np.array(F)
if __name__ == '__main__':
    import sys, time; t = time.time(); V, F = head().mesh(); print(len(V), len(F), round(time.time() - t, 2)); np.savez(sys.argv[1], V=V, F=F); V, F = eyes(); np.savez(sys.argv[1] + '_eyes', V=V, F=F)
