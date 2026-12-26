# Bare arms and legs, rucksack straps, umbrella, cup, phone and remote control
import numpy as np, sys
from sdf import *
from body import *
from hair import smoothpath
from rig import rig
o = sys.argv[1]; sv = lambda n, m: np.savez(f'{o}/{n}', V=np.asarray(m[0], float), F=np.asarray(m[1], int))
g = Grid([.12, .870, -.075], [.29, 1.34, .075], .004, .03); g.add(loft(ARM, cap=.01)); sv('p_arm', openings(*g.mesh(), [lambda P: P[:, 1] - .8930, lambda P: 1.300 - P[:, 1]], .004))
h = np.load(f'{o}/hand.npz'); sv('p_hand', openings(h['V'], h['F'], [lambda P: .9010 - P[:, 1]], .0014))
g = Grid([-.005, .045, -.13], [.18, .80, .13], .004, .03); g.add(loft(LEG)); sv('p_leg', openings(*g.mesh(), [lambda P: P[:, 1] - .070, lambda P: .770 - P[:, 1]], .004))
def tubes(paths): # list of (points, half widths, half thickness, normals)
    V, F = [], []
    for pts, w, t, N in paths:
        T = np.gradient(pts, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; B = np.cross(T, N); B /= np.linalg.norm(B, axis=1)[:, None]; st = sum(len(v) for v in V); k = 8; a = np.arange(k) / k * 2 * np.pi + np.pi / 8; ca, sa = np.sign(np.cos(a)) * np.abs(np.cos(a)) ** .6, np.sign(np.sin(a)) * np.abs(np.sin(a)) ** .6
        R = pts[:, None] + B[:, None] * (ca[None, :, None] * np.asarray(w)[:, None, None]) + N[:, None] * (sa[None, :, None] * np.asarray(t)[:, None, None]); V.append(R.reshape(-1, 3)); m = len(pts)
        for i in range(m - 1):
            for j in range(k): q = [st + i * k + j, st + i * k + (j + 1) % k, st + (i + 1) * k + (j + 1) % k, st + (i + 1) * k + j]; F += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
        for e in (0, m - 1):
            for j in range(1, k - 1): F.append([st + e * k, st + e * k + j, st + e * k + j + 1][::1 if e else -1])
    return np.concatenate(V), np.array(F)
for top_ in ('tee', 'long'): # straps lie on the shirt that is worn
    S = np.load(f'{o}/{top_}_sim.npz')['V']; S = rig('top', S)[0]; c, r = smoothpath([(.058, 1.385, -.150), (.083, 1.450, -.090), (.096, 1.480, -.025), (.104, 1.460, .045), (.110, 1.385, .100), (.120, 1.290, .122), (.140, 1.200, .112), (.166, 1.130, .060), (.170, 1.085, -.030), (.135, 1.055, -.150)], [.019, .020, .021, .021, .020, .018, .012, .010, .010, .010], 40)
    for it in range(3):
        T = np.gradient(c, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; N = np.zeros_like(c)
        for i in range(len(c)): # outward direction and height of the cloth right here
            q = np.linalg.norm(S - c[i], axis=1); m = np.argsort(q)[:14]; a = S[m] - S[m].mean(0); n = np.linalg.svd(a)[2][2]; ref = c[i] - [c[i][0] * .5, min(c[i][1], 1.36), -.01]; n = n * np.sign(n @ ref); N[i] = n; c[i] += n * (((S[m] - c[i]) * n).sum(1).max() + .0015)
        for _ in range(3): c[1:-1] = (c[:-2] + 2 * c[1:-1] + c[2:]) / 4; N[1:-1] = (N[:-2] + 2 * N[1:-1] + N[2:]) / 4
        N /= np.linalg.norm(N, axis=1)[:, None]
    c += N * .0062; sv('p_strap' + ('T' if top_ == 'tee' else 'L'), tubes([(c, r, np.linspace(.0046, .0028, 40), N)]))
nk = lambda Q: (np.sqrt((Q[:, 0] / .080) ** 2 + ((Q[:, 2] + .012 + (Q[:, 1] - 1.45) * .15) / .076) ** 2) - 1) * .078
for top_ in ('tee', 'long'): # ribbed collar over the cut edge, one ring of points per row
    S = np.load(f'{o}/{top_}_sim.npz')['V']; S = S[S[:, 1] > 1.39]; k = nk(S); th = np.arctan2(S[:, 0] / .080, (S[:, 2] + .012) / .076)
    for l, (n, rows) in enumerate(((72, (0, .005, .010, .0150, .0180, .0186)), (30, (0, .009, .0175, .0186)), (14, (0, .0180)))):
        A = np.arange(n) / n * 2 * np.pi; R = []
        for r_ in rows:
            row = []
            for a in A: d_ = ((np.angle(np.exp(1j * (th - a))) * .078 / 1.6) ** 2 + (k - max(r_, .003)) ** 2); w_ = np.exp(-d_ / (2 * .0050 ** 2)) + 1e-9; row.append((S * w_[:, None]).sum(0) / w_.sum() + np.array([np.sin(a) * .080, 0, np.cos(a) * .076]) / .078 * (r_ - (k * w_).sum() / w_.sum()))
            row = np.array(row)
            for _ in range(max(1, n // 9)): row = (np.roll(row, 1, 0) + 2 * row + np.roll(row, -1, 0)) / 4
            R.append(row)
        R = np.array(R); u_ = np.gradient(R, axis=0); v_ = (np.roll(R, -1, 1) - np.roll(R, 1, 1)); N = np.cross(v_, u_); N /= np.linalg.norm(N, axis=2)[:, :, None]; N *= np.sign(N[:, :, 1].mean()); hgt = np.interp(rows, [0, .005, .015, .0180, .0186], [.0032, .0048, .0046, .0036, -.004]); Q = R + N * hgt[:, None, None]; inner = Q[0] - np.stack([np.sin(A) * .0016, 0 * A + .0075, np.cos(A) * .0016], 1); Q = np.concatenate([inner[None], Q]); m = len(Q); F = []
        for i in range(m - 1):
            for j in range(n): q = [i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j]; F += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
        sv(f'p_collar{"T" if top_ == "tee" else "L"}{l}', (Q.reshape(-1, 3), F))
from head import EY
for l, (n, m) in enumerate(((17, 6), (9, 3), (5, 2))): # curved cap visor
    V = []
    for side in (1, -1):
        for i in range(m):
            for a in np.linspace(-1, 1, n): t = i / (m - 1); f = np.radians(60) * a; x0, z0 = .0828 * np.sin(f), -.010 + .1034 * np.cos(f); y0 = EY + .0475 + .10 * z0; L = .068 * max(np.cos(a * 1.5708), 0) ** .75; x = x0 * (1 - .10 * t * abs(a)); z = z0 + L * t; V.append([x, y0 - 1.9 * x * x * t - .014 * t * t * (1 - abs(a)) + side * .0013 * (1 - .4 * t), z])
    F = []; K_ = n * m
    for i in range(m - 1):
        for j in range(n - 1): q = [i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j]; F += [[q[0], q[2], q[1]], [q[0], q[3], q[2]], [q[0] + K_, q[1] + K_, q[2] + K_], [q[0] + K_, q[2] + K_, q[3] + K_]]
    for j in range(n - 1): a, b = (m - 1) * n + j, (m - 1) * n + j + 1; F += [[a, a + K_, b + K_], [a, b + K_, b]]
    sv(f'p_visor{l}', (V, F))
# umbrella, held upright in the right hand
A = np.array([-.094, 1.165, .318]); B_ = np.array([-.050, 2.235, .105]); ax = (B_ - A) / np.linalg.norm(B_ - A); u = np.cross(ax, [0, 0, 1.]); u /= np.linalg.norm(u); w = np.cross(ax, u); st = np.linspace(A, B_ + ax * .035, 6); sv('p_umbS', tubes([(st, [.0110, .0110, .0048, .0045, .0045, .003], [.0110, .0110, .0048, .0045, .0045, .003], np.tile(u, (6, 1)))]))
nr, na = 9, 48; V = [B_.copy()]; F = []
for i in range(1, nr + 1):
    for j in range(na): t = i / nr; a = j / na * 2 * np.pi; f = (a / (np.pi / 4)) % 1 - .5; sag = 1 - (2 * f) ** 2; rr = .575 * np.sin(t * 1.18) / np.sin(1.18) * (1 - .075 * sag * t); hh = -.285 * (1 - np.cos(t * 1.18)) / (1 - np.cos(1.18)) - .012 * sag * np.sin(t * np.pi) + .020 * sag * t ** 4; V.append(B_ + ax * hh + (u * np.cos(a) + w * np.sin(a)) * rr)
for j in range(na): F.append([0, 1 + j, 1 + (j + 1) % na])
for i in range(nr - 1):
    for j in range(na): q = [1 + i * na + j, 1 + (i + 1) * na + j, 1 + (i + 1) * na + (j + 1) % na, 1 + i * na + (j + 1) % na]; F += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
sv('p_umb', (V, F))
def ring(prof, n, c): # turned body
    V, F = [], []; m = len(prof)
    for r_, y in prof: V += [[c[0] + r_ * np.cos(a), c[1] + y, c[2] + r_ * np.sin(a)] for a in np.arange(n) / n * 2 * np.pi]
    for i in range(m - 1):
        for j in range(n): q = [i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n]; F += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
    return V, F
sv('p_cup', ring([(.001, 0), (.0265, 0), (.0275, .004), (.0345, .088), (.0368, .088), (.0368, .094), (.0350, .100), (.0300, .101), (.001, .101)], 16, (-.0930, 1.040, .312)))
def box(c, r, e, n=3): g = Grid(np.array(c) - r - .004, np.array(c) + r + .004, min(r) / n, .02); g.add(rbox(c, r, e)); V, Q = g.mesh(); return V, np.concatenate([Q[:, [0, 1, 2]], Q[:, [0, 2, 3]]])
sv('p_phone', box((-.1845, .806, .004), (.0042, .0730, .0355), .003, 2)); sv('p_ctrl', box((0, 1.072, .335), (.085, .018, .045), .012, 5)); sv('p_ant', tubes([(np.linspace([.05, 1.08, .360], [.06, 1.19, .405], 4), [.003] * 4, [.003] * 4, np.tile([0, -.3, .95], (4, 1)))]))
print({k: len(np.load(f'{o}/{k}.npz')['V']) for k in ('p_arm', 'p_hand', 'p_leg', 'p_strapT', 'p_umb', 'p_umbS', 'p_cup', 'p_phone', 'p_ctrl')})
