"""Re-encodes ground.bin and map.bin so that gzip packs them well. src/data.js and src/ground.js undo it.
ground: triangles in neighbour order, vertices numbered by first use, positions as differences on a 2 mm grid, bytes split into planes.
map: material and planting stay exact (difference to the row above); tree and building shade at the half resolution the game uses. Run after 05_pack.sh."""
import numpy as np, struct
D = 'build-data/'
def planes(a): a = np.asarray(a, dtype='<u2'); b = a.view(np.uint8).reshape(-1, 2); return b[:, 0].tobytes() + b[:, 1].tobytes()
def zig(a): a = ((np.asarray(a, dtype=np.int64) + 32768) % 65536) - 32768; return ((a << 1) ^ (a >> 15)) & 65535
def delta(a): a = np.asarray(a, dtype=np.int64); return zig(np.diff(a, prepend=0))
def order(I, nv):
    edge = {}; T = I.tolist()
    for t, (a, b, c) in enumerate(T):
        for u, v in ((a, b), (b, c), (c, a)): edge.setdefault((u, v), []).append(t)
    done = bytearray(len(T)); out = []; stack = []
    for s in range(len(T)):
        if done[s]: continue
        stack.append((s, 0))
        while stack:
            t, r = stack.pop()
            if done[t]: continue
            done[t] = 1; q = T[t]; q = q[r:] + q[:r]; out.append(q); a, b, c = q
            for u, v in ((a, b), (c, a), (b, c)):
                for n in edge.get((v, u), ()):
                    if not done[n]: stack.append((n, T[n].index(v)))
    new = np.full(nv, -1); old = []; code = []; hi = 0
    for tri in out:
        for v in tri:
            if new[v] < 0: new[v] = hi; old.append(v); hi += 1; code.append(0)
            else: code.append(hi - new[v])
    return np.array(old), np.array(code)
def ground():
    b = open(D + 'ground.bin', 'rb').read(); n = struct.unpack_from('<I', b)[0]; o = 12; out = [struct.pack('<III', n, 2, 0)]; nvs = nts = 0
    def u2(k):
        nonlocal o; a = np.frombuffer(b, '<u2', k, o).astype(np.int64); o += k * 2; return a
    for _ in range(n):
        i, j, nv, nt, nw, nwi = struct.unpack_from('<iiIIII', b, o); o += 24; P = [u2(nv) for _ in range(3)]; A = [np.frombuffer(b, np.uint8, nv, o + k * nv) for k in range(5)]; o += nv * 5; o += o % 2
        if nv > 65535: I = np.frombuffer(b, '<u4', nt * 3, o).astype(np.int64); o += nt * 12
        else: I = u2(nt * 3)
        W = [u2(nw) for _ in range(3)]; wi = u2(nwi); I = I.reshape(-1, 3); old, code = order(I, nv); assert code.max(initial=0) < 65536; nvs += len(old); nts += nt
        out.append(struct.pack('<iiIIII', i, j, len(old), nt, nw, nwi)); out += [planes(delta(np.minimum((p[old] + 1) // 2, 32767))) for p in P]
        # attributes repeat for a whole surface: difference to the previous vertex
        out += [np.diff(a[old].astype(np.int64), prepend=0).astype(np.uint8).tobytes() for a in A]; out.append(planes(code)); out += [planes(delta(w)) for w in W[:2]]; out += [planes(W[2]), planes(delta(wi))]
    print('vertices', nvs, 'triangles', nts); return b''.join(out)
def maps():
    b = open(D + 'map.bin', 'rb').read(); w, h, s = struct.unpack_from('<IIf', b); n = w * h; c = [np.frombuffer(b, np.uint8, n, 12 + k * n).reshape(h, w) for k in range(4)]
    up = lambda a: np.diff(a.astype(np.int64), axis=0, prepend=0).astype(np.uint8).tobytes()
    lf = lambda a: np.diff(np.diff(a.astype(np.int64), axis=1, prepend=0), axis=0, prepend=0).astype(np.uint8).tobytes()
    half = [a[:h // 2 * 2:2, :w // 2 * 2:2] for a in c[2:]]; return struct.pack('<IIf', w, h, s) + up(c[0]) + up(c[1]) + b''.join(lf(a) for a in half)
import gzip, json
M = json.load(open('public/data/manifest.json'))
for name, data in (('ground.bin', ground()), ('map.bin', maps())):
    z = gzip.compress(data, 9, mtime=0); open('public/data/' + name + '.gz', 'wb').write(z); M[name] = len(z)
json.dump(M, open('public/data/manifest.json', 'w')); print(M, 'total MB', round(sum(M.values()) / 1e6, 2))
