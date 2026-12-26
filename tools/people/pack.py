# Puts all pieces of a figure together, adds the female shape and writes people.bin: three levels of detail in one file
import numpy as np, sys, gzip
from sdf import pchip
from rig import ss
from body import ARM
from head import EY, eyes
d, out = sys.argv[1:3]; ld = lambda f: np.load(f'{d}/{f}.npz')
# name: slot, variant, chain (0 head and back, 1 legs, 2 arms and tops, 3 held in front), mirrored
T = {'head': (0, 0, 0, 0), 'hand': (0, 0, 2, 1), 'arm': (0, 12, 2, 1), 'leg': (9, 22, 1, 1), 'shoeU': (3, 0, 1, 1), 'shoeS': (10, 0, 1, 1), 'tee': (1, 12, 2, 0), 'long': (1, 20, 2, 0), 'pants': (2, 21, 1, 0), 'shorts': (2, 23, 1, 0), 'skirt': (2, 6, 1, 0),
     'short': (4, 1, 0, 0), 'longh': (4, 2, 0, 0), 'bun': (4, 3, 0, 0), 'scarf': (7, 4, 0, 0), 'cap': (7, 9, 0, 0), 'pack': (8, 5, 0, 0), 'strapT': (8, 24, 0, 1), 'strapL': (8, 25, 0, 1)}
def tri(F): F = np.asarray(F); return np.concatenate([F[:, [0, 1, 2]], F[:, [0, 2, 3]]]) if F.shape[1] == 4 else F
def vnorm(V, T): n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); N = np.stack([sum(np.bincount(T[:, k], n[:, c], len(V)) for k in range(3)) for c in range(3)], 1); return N / np.maximum(np.linalg.norm(N, axis=1), 1e-12)[:, None]
def weld(V, F): # flat shaded props keep crisp edges
    V = V[F].reshape(-1, 3); F = np.arange(len(V)).reshape(-1, 3); return V, F
def woman(name, ch, V, W, N):
    x, y, z = V.T; s = np.where(x >= 0, 1., -1.); X, Y, Z = x.copy(), y.copy(), z.copy(); G = lambda c, w: np.exp(-((y - c) / w) ** 2)
    if ch == 0 and name[:4] not in ('pack', 'stra'):
        w = W[:, 2]; j = ss(1.605, 1.530, y) * w; X = X * (1 - .085 * j); Z = Z - .0035 * j * (z > .03); b = lambda cx, cy, cz, r: np.exp(-(((np.abs(x) - cx) / r) ** 2 + ((y - EY - cy) / r) ** 2 + ((z - cz) / r) ** 2))
        if name == 'head': n = b(0, -.034, .098, .016); Z -= .0042 * n; X *= 1 - .14 * n; Z -= .0034 * b(.022, .018, .078, .016); Z += .0016 * b(0, -.069, .090, .014); Y += .0012 * b(0, -.060, .088, .010) - .0010 * b(0, -.079, .086, .010); Z += .0022 * b(.046, -.030, .058, .018); Z -= .003 * b(0, -.100, .078, .016)
        k = ss(1.565, 1.50, y) * ss(1.405, 1.455, y) * .13 * (name == 'head'); X = X * (1 - k); Z = -.024 + (Z + .024) * (1 - k); q = 1 - .040 * w; X *= q; Y = 1.53 + (Y - 1.53) * q; Z = -.010 + (Z + .010) * q
        if name == 'scarf': t = 1 - w; X = X * (1 - t * .055 * G(1.36, .10)); Z += t * .0300 * np.exp(-((np.abs(x) - .070) / .046) ** 2 - ((y - 1.262) / .050) ** 2) * ss(.03, .08, z)
        return np.stack([X, Y, Z], 1) - V
    if ch == 2:
        w = W[:, 1]; a = np.array(pchip(np.clip(y, .862, 1.42), np.array(ARM, float))); k = {'hand': .10, 'arm': .15}.get(name, .11) * w; cx, cz = a[3] * s, a[4]
        if name == 'hand': k = .10 + .05 * ss(.86, .90, y); Y = .885 + (y - .885) * .93
        X = cx + (x - cx) * (1 - k) - .017 * s * w; Z = cz + (z - cz) * (1 - k); t = 1 - w; X = X * (1 - t * (.125 * G(1.105, .115) + .055 * G(1.36, .10) - .050 * G(.885, .075))); Z = Z * (1 - t * (.07 * G(1.09, .11) + .03 * G(1.36, .10)))
        if name in ('tee', 'long', 'collar'): Z += t * .0300 * np.exp(-((np.abs(x) - .070) / .046) ** 2 - ((y - 1.262) / .050) ** 2) * ss(.03, .08, z); Z += t * .010 * np.exp(-(x / .045) ** 2 - ((y - 1.255) / .045) ** 2) * ss(.03, .08, z)
    elif ch == 1:
        X = X * (1 - .080 * G(1.03, .06) + .050 * G(.885, .085)); Z = Z * (1 - .05 * G(1.03, .06) + .030 * G(.88, .08))
        if name in ('pants', 'leg'): k = {'pants': .13, 'leg': .10}[name] * ss(.66, .44, y); c = np.where(np.abs(x) > .02, .085, np.abs(x)) * s; X = c + (X - c) * (1 - k); Z = Z * (1 - k)
        if name in ('shoeU', 'shoeS'): X = .083 * s + (x - .083 * s) * .90; Z = z * .915; Y = y * .97
    else: X = X * .95; Z = z + .008 * (z < 0) + (t_ := .026 * np.exp(-((np.abs(x) - .09) / .05) ** 2 - ((y - 1.262) / .06) ** 2) * (z > .05))
    return np.stack([X, Y, Z], 1) - V
def girth(name, ch, V, W):
    x, y, z = V.T; G = lambda c, w: np.exp(-((y - c) / w) ** 2)
    if name in ('tee', 'long', 'collar'): return (1 - W[:, 1]) * (.35 + .65 * G(1.03, .15) * (.55 + .45 * ss(-.05, .08, z))) + W[:, 1] * .28
    if name in ('pants', 'shorts', 'skirt'): return .35 + .5 * G(.95, .10)
    return {'arm': .28, 'leg': .22, 'head': .08}.get(name, 0) * np.ones(len(V))
def props(l):
    if l == 0: yield 'eyes', 11, 0, 0, *eyes_(14, 7)
    if l == 1: yield 'eyes', 11, 0, 0, *eyes_(9, 4)
    for n, sl, vr, ch, st in ((f'p_collarT{l}', 1, 12, 2, 0), (f'p_collarL{l}', 1, 20, 2, 0), (f'p_visor{l}', 7, 9, 0, 0), ('p_umb', 8, 7, 3, 0), ('p_umbS', 5, 7, 3, 0), ('p_cup', 6, 8, 3, 0), ('p_ctrl', 5, 10, 3, 1), ('p_ant', 5, 10, 3, 0), ('p_phone', 12, 13, 2, 1)):
        if l and n in ('p_ant',): continue
        z = ld(n); V, F = z['V'].astype(float), tri(z['F'])
        if st: # plain boxes instead of the sculpted ones
            a, b = V.min(0), V.max(0); C = np.array([[i, j, k] for i in (0, 1) for j in (0, 1) for k in (0, 1)]); V = a + C * (b - a); F = np.array([[0, 1, 3], [0, 3, 2], [4, 6, 7], [4, 7, 5], [0, 4, 5], [0, 5, 1], [2, 3, 7], [2, 7, 6], [0, 2, 6], [0, 6, 4], [1, 5, 7], [1, 7, 3]]); V, F = weld(V, F)
        if n == 'p_umb' and l: # fewer rings
            na, nr = 48, 9; st_ = (2, 3)[l - 1]; ks = 3 * l; ri = [r for r in range(1, nr + 1) if (nr - r) % ks == 0]; V2 = [V[0]] + [V[1 + (r - 1) * na + j] for r in ri for j in range(0, na, st_ * 2 if l > 1 else st_)]; m = len(range(0, na, st_ * 2 if l > 1 else st_)); F = [[0, 1 + j, 1 + (j + 1) % m] for j in range(m)]
            for i in range(len(ri) - 1):
                for j in range(m): q = [1 + i * m + j, 1 + (i + 1) * m + j, 1 + (i + 1) * m + (j + 1) % m, 1 + i * m + (j + 1) % m]; F += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
            V, F = np.array(V2), np.array(F)
        yield n, sl, vr, ch, V, F
def eyes_(n, m):
    V, F = [], []
    for s in (1, -1):
        o = len(V); V.append([s * .0315, EY + .0002, .0690 + .0124])
        for i in range(1, m + 1):
            for j in range(n): a = i / m * 1.35; b = j / n * 2 * np.pi; V.append([s * .0315 + np.sin(a) * np.cos(b) * .0124, EY + .0002 + np.sin(a) * np.sin(b) * .0124, .0690 + np.cos(a) * .0124])
        F += [[o, o + 1 + j, o + 1 + (j + 1) % n] for j in range(n)]
        for i in range(m - 1):
            for j in range(n): q = [o + 1 + i * n + j, o + 1 + (i + 1) * n + j, o + 1 + (i + 1) * n + (j + 1) % n, o + 1 + i * n + (j + 1) % n]; F += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
    return np.array(V), np.array(F)
blobs, info = [], []
for l in range(3):
    PV_, NN, PP, WW, MM, II = [], [], [], [], [], []; o = 0
    def add(name, sl, vr, ch, V, N, W, A, F):
        global o
        M = woman(name, ch, V, W, N) if name not in ('eyes',) and ch < 3 and sl != 12 else np.zeros_like(V)
        if name == 'eyes': q = .96; M = np.stack([V[:, 0] * q, 1.53 + (V[:, 1] - 1.53) * q, -.010 + (V[:, 2] + .010) * q], 1) - V
        PV_.append(V); NN.append(N); WW.append(W); MM.append(np.concatenate([M / .05, np.clip(A, 0, 1)[:, None]], 1)); PP.append(np.stack([np.full(len(V), sl), np.full(len(V), vr), np.full(len(V), ch), np.clip(girth(name, ch, V, W) * 255, 0, 255)], 1)); II.append(F + o); o += len(V); cnt[name] = cnt.get(name, 0) + len(V)
    cnt = {}
    for name, (sl, vr, ch, mi) in T.items():
        z = ld('L_' + name); V, N, W, A, F = z[f'P{l}'], z[f'N{l}'], z[f'W{l}'], z[f'A{l}'], z[f'T{l}'].astype(int); add(name, sl, vr, ch, V, N, W, A, F)
        if mi: W2 = W.copy(); W2[:, 3] = (0 if ch == 1 else W2[:, 3]); add(name, sl, vr, ch, V * [-1, 1, 1], N * [-1, 1, 1], W2, A, F[:, ::-1])
    for name, sl, vr, ch, V, F in props(l):
        W = np.zeros((len(V), 4)); W[:, 2] = name == 'eyes'
        if name == 'p_phone': W[:, :3] = 1
        if 'visor' in name: W[:, 2] = 1
        if 'collar' in name: name = 'collar'
        N = vnorm(V, F); c = V.mean(0)
        if name == 'eyes': N = V - np.where(V[:, :1] > 0, [[.0315, EY + .0002, .0690]], [[-.0315, EY + .0002, .0690]]); N /= np.linalg.norm(N, axis=1)[:, None]
        elif (N[:, 1].sum() if name == 'collar' else np.einsum('ij,ij->', N, V - c)) < 0: N = -N; F = F[:, ::-1]
        add(name, sl, vr, ch, V, N, W, np.ones(len(V)), F)
    V, N, PP, WW, MM, F = [np.concatenate(q) for q in (PV_, NN, PP, WW, MM, II)]
    c = V[F].mean(1); g = np.clip((c - V.min(0)) / (V.max(0) - V.min(0)) * 1023, 0, 1023).astype(np.int64); key = np.zeros(len(F), np.int64) # neighbours stay together: better for the cache and for the file size
    for b in range(10):
        for a in range(3): key |= ((g[:, a] >> b) & 1) << (3 * b + a)
    F = F[np.lexsort((key, PP[F[:, 0], 1], PP[F[:, 0], 0]))]; u, i = np.unique(F.ravel(), return_index=True); order = u[np.argsort(i)]; new = np.empty(len(V), int); new[order] = np.arange(len(order)); F = new[F]; V, N, PP, WW, MM = [q[order] for q in (V, N, PP, WW, MM)]
    n = len(V); assert n < 65536; pos = np.round(V / 2.4 * 32767).astype(np.int16); dp = np.diff(pos, axis=0, prepend=np.zeros((1, 3), np.int16)).astype(np.int16); ix = F.ravel().astype(np.uint16); di = np.diff(ix.astype(np.int32), prepend=0).astype(np.int16)
    raw = [dp.T.copy().view(np.uint8).reshape(3, n, 2).transpose(0, 2, 1).tobytes(), np.round(np.clip(N, -1, 1) * 127).astype(np.int8).T.tobytes(), PP.astype(np.uint8).T.tobytes(), np.round(np.clip(WW, 0, 1) * 255).astype(np.uint8).T.tobytes(), np.round(np.clip(MM, -1, 1) * 127).astype(np.int8).T.tobytes(), di.view(np.uint8).reshape(-1, 2).T.tobytes()]
    blobs.append(b''.join(raw)); info += [n, len(ix)]; print('LOD', l, 'vertices', n, 'triangles', len(F), {k: v for k, v in cnt.items() if v > (300, 80, 30)[l]} if l < 1 else '')
b = np.array(info, np.uint32).tobytes() + b''.join(blobs); z = gzip.compress(b, 9, mtime=0); open(out, 'wb').write(z); print(len(b), '->', len(z))
