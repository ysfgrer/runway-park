# Face detail as a texture seen from the front: left half normal x, normal y, cavity; right half brows, lips, beard. Lashes darken the cavity channel.
import numpy as np, sys
from PIL import Image, ImageDraw, ImageFilter
from sdf import *
from head import head, almond, EY
N = 512; X0, Y0, S = -.085, EY - .118, .170; R = np.random.default_rng(4)
g = head(.0010); d = g.d; px = (np.arange(N) + .5) / N * S; xs, ys = X0 + px, Y0 + px; fx, fy = (xs - g.lo[0]) / g.h, (ys - g.lo[1]) / g.h; ix, iy = fx.astype(int), fy.astype(int); ax, ay = (fx - ix)[:, None, None], (fy - iy)[None, :, None]
def bil(A): return A[ix][:, iy] * (1 - ax) * (1 - ay) + A[ix + 1][:, iy] * ax * (1 - ay) + A[ix][:, iy + 1] * (1 - ax) * ay + A[ix + 1][:, iy + 1] * ax * ay
C = bil(d); nz = C.shape[2]; neg = C < 0; hit = neg.any(2); k = nz - 1 - np.argmax(neg[:, :, ::-1], axis=2); k = np.clip(k, 1, nz - 2); I, J = np.indices(k.shape); a, b = C[I, J, k], C[I, J, k + 1]; t = np.clip(a / (a - b - 1e-9), 0, 1); z = np.where(hit, g.lo[2] + (k + t) * g.h, np.nan)
G = [bil(q) for q in np.gradient(d)]; n = np.stack([q[I, J, k] * (1 - t) + q[I, J, k + 1] * t for q in G], 2); n /= np.linalg.norm(n, axis=2)[:, :, None] + 1e-9; n[~hit] = [0, 0, 1]
def blur(A, s): # gaussian, sigma in metres
    s = s / S * N; r = int(3 * s) + 1; w = np.exp(-(np.arange(-r, r + 1) / s) ** 2 / 2); w /= w.sum(); B = np.pad(A, r, mode='edge'); B = np.apply_along_axis(lambda q: np.convolve(q, w, 'valid'), 0, B); return np.apply_along_axis(lambda q: np.convolve(q, w, 'valid'), 1, B)
XX, YY = np.meshgrid(xs, ys - EY, indexing='ij'); ball = (.0124 ** 2 - (np.abs(XX) - .0315) ** 2 - (YY - .0002) ** 2); eye = almond(np.abs(XX), YY)
zz = np.where(hit, z, .02); zz = np.where((eye < 0) & (ball > 0), np.maximum(zz, .0690 + np.sqrt(np.maximum(ball, 0))), zz)
nose = ss(.0040, .0085, np.abs(XX)) * ss(.0300, .0200, np.abs(XX)) * ss(-.0520, -.0440, YY) * ss(.0100, .0000, YY); m_ = (nose * .85)[:, :, None]; n = n * (1 - m_) + np.stack([blur(n[:, :, c], .0026) for c in range(3)], 2) * m_; n /= np.linalg.norm(n, axis=2)[:, :, None] # soft fold beside the nose
cc = lambda s, o, m: np.clip(blur(zz, s) - zz - o, 0, m); cav = np.exp(-(cc(.0012, .00010, .0016) * 560 + cc(.0035, .0010, .0050) * 60 + cc(.009, .004, .009) * 18)); cav = blur(np.clip(cav, .16, 1), .0004); cav = 1 - (1 - cav) * ss(.0085, .0035, np.maximum(blur(zz, .006) - zz, 0)) * ss(-.112, -.098, YY); cav = cav * (1 - nose * .7) + (nose * .7) * np.maximum(blur(cav, .0022), .70)
up = np.clip((YY + .0006) / .0030, 0, 1); outer = ss(.024, .044, np.abs(XX)); lash = np.maximum(ss(.0014 + .0007 * outer, .0002, np.abs(eye - .0003)) * up, ss(.0010, .0001, np.abs(eye - .0002)) * .45 * (1 - up)); near = np.abs(np.abs(XX) - .0312) < .0185
K = 4; im = Image.new('L', (N * K, N * K), 0); dr = ImageDraw.Draw(im); P2 = lambda x, y: ((x - X0) / S * N * K, (1 - (y - (Y0 - EY)) / S) * N * K)
for s in (1, -1): # upper lashes
    for i in range(34): u = i / 33; x = .0178 + .0275 * u; yy = np.linspace(-.004, .010, 200); e = almond(np.full(200, x), yy); up_ = np.where(e < 0)[0]; y = yy[up_[-1]] if len(up_) else .0008; L = .0016 + .0028 * u; dr.line([P2(s * x, y), P2(s * (x + L * (.15 + .75 * u)), y + L * .75)], fill=150, width=2)
lashes = np.asarray(im.resize((N, N), Image.LANCZOS)).astype(float)[::-1].T / 255; cav = cav * (1 - .86 * lash * near) * (1 - .55 * lashes)
# brows
im = Image.new('L', (N * K, N * K), 0); dr = ImageDraw.Draw(im); acc = np.zeros((N, N)); bx = [.0105, .018, .027, .035, .042, .0495]; by = [.0194, .0209, .0224, .0230, .0214, .0178]; bw = [.0040, .0042, .0036, .0030, .0022, .0008]
for s in (1, -1):
    for i in range(420): u = R.random(); x = .0105 + .039 * u; c, w = np.interp(x, bx, by), np.interp(x, bx, bw); o = np.clip(R.normal(0, .42), -1, 1); a = np.interp(u, [0, .15, .5, 1], [1.25, .75, .30, -.45]) - o * .35 + R.normal(0, .10); L = np.interp(u, [0, .5, 1], [.0050, .0062, .0040]) * R.uniform(.7, 1.1); y = c + o * w; p = [P2(s * (x + L * q * np.cos(a)), y + L * q * np.sin(a) - .0006 * q * q) for q in (-.4, 0, .4)]; dr.line(p, fill=int(250 - 110 * abs(o)), width=2)
brow = np.asarray(im.resize((N, N), Image.LANCZOS)).astype(float)[::-1].T / 255; dist = np.min([np.abs(YY - np.interp(np.abs(XX), bx, by)) / np.interp(np.abs(XX), bx, bw)], axis=0); base = np.exp(-dist ** 2 * 1.1) * ss(.0080, .0125, np.abs(XX)) * ss(.0515, .046, np.abs(XX)); brow = np.clip(brow * .85 + base * .42, 0, 1)
# lips
xx = np.abs(XX); top_ = np.interp(xx, [0, .0035, .0070, .013, .020, .0262], [-.0606, -.0594, -.0588, -.0611, -.0649, -.0680]); bot = np.interp(xx, [0, .006, .013, .020, .0262], [-.0796, -.0793, -.0769, -.0725, -.0682]); lips = blur((ss(-.0006, .0006, top_ - YY) * ss(-.0006, .0006, YY - bot) * ss(.0270, .0245, xx)), .0006); line = np.interp(xx, [0, .011, .0195, .025], [-.0684, -.0680, -.0682, -.0676]); lips *= 1 - .30 * np.exp(-((YY - line) / .0011) ** 2)
# beard: jaw, chin and moustache with single hairs
edge = np.interp(xx, [0, .024, .034, .050, .066, .085], [-.050, -.052, -.058, -.042, -.004, .02]); m = blur(ss(.004, -.004, YY - edge) * (1 - ss(-.001, .001, top_ + .0012 - YY) * ss(-.001, .001, YY - bot + .0010) * ss(.0285, .0245, xx)) * ss(-.1135, -.099, YY), .0016); m *= 1 - .75 * np.exp(-((xx - .0) / .004) ** 2 - ((YY + .054) / .005) ** 2) * 1 - .55 * np.exp(-((xx - .010) / .006) ** 2 - ((YY + .0855) / .0035) ** 2)
im = Image.new('L', (N * K, N * K), 0); dr = ImageDraw.Draw(im)
for i in range(15000): x, y = R.uniform(-.085, .085), R.uniform(-.118, .02); a = -1.57 + x * 9 + R.normal(0, .35); L = R.uniform(.0012, .0030); dr.line([P2(x, y), P2(x + L * np.cos(a), y + L * np.sin(a))], fill=int(R.uniform(120, 255)), width=2)
hair = np.asarray(im.resize((N, N), Image.LANCZOS)).astype(float)[::-1].T / 255; beard = np.clip(m, 0, 1) * (.42 + .58 * hair)
A = np.stack([n[:, :, 0] * .5 + .5, n[:, :, 1] * .5 + .5, cav], 2); B = np.stack([brow, lips, beard], 2); T = np.concatenate([A, B], 0).transpose(1, 0, 2)[::-1]
im = Image.fromarray((np.clip(T, 0, 1) * 255 + .5).astype(np.uint8)); im.save(sys.argv[1], lossless=True, method=6); im.save(sys.argv[2]); print(im.size)
