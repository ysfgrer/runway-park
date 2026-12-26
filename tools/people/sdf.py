# Small sculpting kit: shapes are blended as distance fields on a grid and turned into a mesh (surface nets).
import numpy as np
def smin(a, b, k):
    if k <= 0: return np.minimum(a, b)
    k = k * 1.5; h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * h * k / 6
def smax(a, b, k): return -smin(-a, -b, k)
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def rot(ax=0, ay=0, az=0):
    cx, sx, cy, sy, cz, sz = np.cos(ax), np.sin(ax), np.cos(ay), np.sin(ay), np.cos(az), np.sin(az)
    return np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]]) @ np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
class Shape:
    def __init__(s, f, lo, hi): s.f, s.lo, s.hi = f, np.array(lo, float), np.array(hi, float)
    def mir(s): f = s.f; return Shape(lambda x, y, z: f(-x, y, z), [-s.hi[0], s.lo[1], s.lo[2]], [-s.lo[0], s.hi[1], s.hi[2]])
def ell(c, r, R=None):
    c, r = np.array(c, float), np.array(r, float) * np.ones(3); M = np.eye(3) if R is None else R.T; e = r.max() if R is not None else r
    def f(x, y, z):
        X, Y, Z = x - c[0], y - c[1], z - c[2]
        if R is not None: X, Y, Z = M[0, 0] * X + M[0, 1] * Y + M[0, 2] * Z, M[1, 0] * X + M[1, 1] * Y + M[1, 2] * Z, M[2, 0] * X + M[2, 1] * Y + M[2, 2] * Z
        k0 = np.sqrt((X / r[0]) ** 2 + (Y / r[1]) ** 2 + (Z / r[2]) ** 2); k1 = np.sqrt((X / r[0] ** 2) ** 2 + (Y / r[1] ** 2) ** 2 + (Z / r[2] ** 2) ** 2); return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
    return Shape(f, c - e, c + e)
def cone(a, b, r1, r2=None):
    a, b = np.array(a, float), np.array(b, float); r2 = r1 if r2 is None else r2; ba = b - a; l2 = ba @ ba; rr = r1 - r2; a2 = l2 - rr * rr; il = 1 / l2
    def f(x, y, z):
        X, Y_, Z_ = x - a[0], y - a[1], z - a[2]; Y = X * ba[0] + Y_ * ba[1] + Z_ * ba[2]; Z = Y - l2
        x2 = (X * l2 - ba[0] * Y) ** 2 + (Y_ * l2 - ba[1] * Y) ** 2 + (Z_ * l2 - ba[2] * Y) ** 2; y2, z2 = Y * Y * l2, Z * Z * l2; k = np.sign(rr) * rr * rr * x2
        return np.where(np.sign(Z) * a2 * z2 > k, np.sqrt(x2 + z2) * il - r2, np.where(np.sign(Y) * a2 * y2 < k, np.sqrt(x2 + y2) * il - r1, (np.sqrt(np.maximum(x2 * a2 * il, 0)) + Y * rr) * il - r1))
    r = max(r1, r2); return Shape(f, np.minimum(a, b) - r, np.maximum(a, b) + r)
def rbox(c, r, e, R=None):
    c, r = np.array(c, float), np.array(r, float); M = np.eye(3) if R is None else R.T; q = np.linalg.norm(r) if R is not None else r
    def f(x, y, z):
        X, Y, Z = x - c[0], y - c[1], z - c[2]; X, Y, Z = M[0, 0] * X + M[0, 1] * Y + M[0, 2] * Z, M[1, 0] * X + M[1, 1] * Y + M[1, 2] * Z, M[2, 0] * X + M[2, 1] * Y + M[2, 2] * Z
        a, b, d = np.abs(X) - r[0] + e, np.abs(Y) - r[1] + e, np.abs(Z) - r[2] + e
        return np.sqrt(np.maximum(a, 0) ** 2 + np.maximum(b, 0) ** 2 + np.maximum(d, 0) ** 2) + np.minimum(np.maximum(a, np.maximum(b, d)), 0) - e
    return Shape(f, c - q, c + q)
def torus(c, R_, r, R=None, sx=1, sy=1): # ring in the local xy plane, stretched by sx, sy
    c = np.array(c, float); M = np.eye(3) if R is None else R.T; q = R_ * max(sx, sy) + r
    def f(x, y, z):
        X, Y, Z = x - c[0], y - c[1], z - c[2]; X, Y, Z = M[0, 0] * X + M[0, 1] * Y + M[0, 2] * Z, M[1, 0] * X + M[1, 1] * Y + M[1, 2] * Z, M[2, 0] * X + M[2, 1] * Y + M[2, 2] * Z
        l = np.sqrt((X / sx) ** 2 + (Y / sy) ** 2); g = np.sqrt((X / sx ** 2) ** 2 + (Y / sy ** 2) ** 2); u = (l - R_) * l / np.maximum(g, 1e-6); return np.sqrt(u * u + Z * Z) - r
    return Shape(f, c - q, c + q)
def pchip(t, k): # smooth interpolation of the rows of k over the first column
    k = np.array(k, float); X = k[:, 0]; h = np.diff(X); out = []
    for c in range(1, k.shape[1]):
        Y = k[:, c]; d = np.diff(Y) / h; m = np.zeros_like(Y); s = d[:-1] * d[1:] > 0; w1, w2 = 2 * h[1:] + h[:-1], h[1:] + 2 * h[:-1]
        with np.errstate(divide='ignore', invalid='ignore'): m[1:-1] = np.where(s, (w1 + w2) / (w1 / d[:-1] + w2 / d[1:]), 0)
        m[0], m[-1] = d[0], d[-1]; i = np.clip(np.searchsorted(X, t) - 1, 0, len(h) - 1); u = np.clip((t - X[i]) / h[i], 0, 1); H = h[i]
        out.append((2 * u ** 3 - 3 * u ** 2 + 1) * Y[i] + (u ** 3 - 2 * u ** 2 + u) * H * m[i] + (-2 * u ** 3 + 3 * u ** 2) * Y[i + 1] + (u ** 3 - u ** 2) * H * m[i + 1])
    return out
def loft(keys, O=(0, 0, 0), R=None, cap=.01): # keys: along, half width, front, back, centre x, centre z, squareness
    k = np.array([list(q) + [0, 0, 2][len(q) - 4:] for q in keys], float); k = k[np.argsort(k[:, 0])]; O = np.array(O, float); M = np.eye(3) if R is None else R.T
    def f(x, y, z):
        X, Y, Z = x - O[0], y - O[1], z - O[2]
        if R is not None: X, Y, Z = M[0, 0] * X + M[0, 1] * Y + M[0, 2] * Z, M[1, 0] * X + M[1, 1] * Y + M[1, 2] * Z, M[2, 0] * X + M[2, 1] * Y + M[2, 2] * Z
        a, bf, bb, cx, cz, n = pchip(Y, k); X, Z = X - cx, Z - cz; b = np.where(Z > 0, bf, bb); q = np.maximum(((np.abs(X) / a) ** n + (np.abs(Z) / b) ** n) ** (1 / n), .02); r = np.sqrt(X * X + Z * Z) + 1e-5
        return smax(r - r / q, np.maximum(Y - k[-1, 0], k[0, 0] - Y), cap)
    w = k[:, 1:4].max() + np.abs(k[:, 4:6]).max(); P = np.array([[sx * w, y, sz * w] for y in (k[0, 0], k[-1, 0]) for sx in (-1, 1) for sz in (-1, 1)]); P = (P if R is None else P @ R.T) + O; return Shape(f, P.min(0), P.max(0))
class Grid:
    def __init__(s, lo, hi, h, pad=.045): s.pad = pad; s.lo = np.array(lo, float); s.h = h; s.n = np.ceil((np.array(hi, float) - s.lo) / h).astype(int) + 1; s.ax = [(s.lo[i] + np.arange(s.n[i]) * h).astype(np.float32) for i in range(3)]; s.d = np.full(s.n, .3, np.float32)
    def op(s, q, k=0., mode='u', sym=False):
        for g in ([q, q.mir()] if sym else [q]):
            m = max(1.6 * k, s.pad if mode == 'u' else 0) + 3 * s.h; a = np.clip(np.floor((g.lo - m - s.lo) / s.h).astype(int), 0, s.n); b = np.clip(np.ceil((g.hi + m - s.lo) / s.h).astype(int) + 1, 0, s.n)
            if (b <= a).any(): continue
            w = tuple(slice(a[i], b[i]) for i in range(3)); p = g.f(s.ax[0][w[0]][:, None, None], s.ax[1][w[1]][None, :, None], s.ax[2][w[2]][None, None, :]); d = s.d[w]; s.d[w] = smin(d, p, k) if mode == 'u' else smax(d, -p, k) if mode == 's' else smax(d, p, k)
        return s
    def add(s, q, k=0., sym=False): return s.op(q, k, 'u', sym)
    def cut(s, q, k=0., sym=False): return s.op(q, k, 's', sym)
    def xyz(s): return s.ax[0][:, None, None], s.ax[1][None, :, None], s.ax[2][None, None, :]
    def mesh(s): return nets(s.d, s.lo, s.h)
def nets(d, lo, h):
    s = d < 0; c = np.zeros(np.array(d.shape) - 1, np.int8); C = [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]; sl = lambda o, n: slice(o, n - 1 + o); n = d.shape
    for o in C: c += s[sl(o[0], n[0]), sl(o[1], n[1]), sl(o[2], n[2])]
    I = np.argwhere((c > 0) & (c < 8)); idx = np.full(c.shape, -1, np.int32); idx[I[:, 0], I[:, 1], I[:, 2]] = np.arange(len(I)); acc = np.zeros((len(I), 3)); num = np.zeros(len(I))
    for a in C:
        for x in range(3):
            if a[x]: continue
            b = list(a); b[x] = 1; da = d[I[:, 0] + a[0], I[:, 1] + a[1], I[:, 2] + a[2]]; db = d[I[:, 0] + b[0], I[:, 1] + b[1], I[:, 2] + b[2]]; m = (da < 0) != (db < 0); t = da[m] / (da[m] - db[m]); p = np.tile(np.array(a, float), (m.sum(), 1)); p[:, x] = t; acc[m] += p; num[m] += 1
    V = (I + acc / num[:, None]) * h + lo; Q = []
    for x in range(3):
        u, v = (x + 1) % 3, (x + 2) % 3; A = [slice(None)] * 3; B = [slice(None)] * 3; A[x] = slice(0, -1); B[x] = slice(1, None); e = s[tuple(A)] != s[tuple(B)]; E = np.argwhere(e); E = E[(E[:, u] > 0) & (E[:, v] > 0) & (E[:, u] < n[u] - 1) & (E[:, v] < n[v] - 1)]
        def at(du, dv): F = E.copy(); F[:, u] -= du; F[:, v] -= dv; return idx[F[:, 0], F[:, 1], F[:, 2]]
        q = np.stack([at(1, 1), at(0, 1), at(0, 0), at(1, 0)], 1); fl = ~s[E[:, 0], E[:, 1], E[:, 2]]; q[fl] = q[fl][:, ::-1]; Q.append(q)
    return V, np.concatenate(Q)
