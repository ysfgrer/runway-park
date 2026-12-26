# How much every point follows the joints. Figures are stored with the arms hanging down.
import numpy as np
AL = .72; PV = np.array([.19, 1.40, 0])
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def rz(P, piv, a): c, s = np.cos(a), np.sin(a); x, y = P[:, 0] - piv[0], P[:, 1] - piv[1]; return np.stack([x * c - y * s + piv[0], x * s + y * c + piv[1], P[:, 2]], 1)
def shoulder(V): # weight of the arm in the outstretched pose
    x, y = np.abs(V[:, 0]) - PV[0], V[:, 1] - PV[1]; s = x * np.sin(AL) - y * np.cos(AL); e = x * np.cos(AL) + y * np.sin(AL); k = -.075 - .38 * (s - .08); h = .022 + .014 * ss(.09, .03, s); return ss(-.080, .070, s) * ss(k - h, k + h, e)
def rig(kind, V): # -> points in the hanging pose, weights (n,4)
    n = len(V); W = np.zeros((n, 4)); y = V[:, 1]
    if kind == 'top': w = shoulder(V); s = np.where(V[:, 0] >= 0, 1., -1.); Q = V * np.stack([s, s * 0 + 1, s * 0 + 1], 1); V = rz(Q, PV, -AL * w) * np.stack([s, s * 0 + 1, s * 0 + 1], 1); y = V[:, 1]; W[:, 1] = w; W[:, 0] = ss(1.185, 1.075, y) * w; W[:, 2] = ss(1.10, .90, y) * w
    elif kind == 'arm': W[:, 1] = 1; W[:, 0] = ss(1.185, 1.075, y); W[:, 2] = ss(1.10, .90, y); th = (V[:, 2] > .036) & (np.abs(V[:, 0]) < .207); W[:, 3] = ss(.812, .722, y) * ~th + ss(.845, .775, y) * .35 * th
    elif kind == 'leg': W[:, 0] = ss(.565, .435, y); W[:, 1] = ss(.985, .800, y); W[:, 2] = ss(.112, .072, y); W[:, 3] = np.where(y < .74, V[:, 0] > 0, ss(-.055, .055, V[:, 0]))
    elif kind == 'shoe': W[:, :3] = 1; W[:, 3] = V[:, 0] > 0
    elif kind == 'skirt': W[:, 0] = ss(.60, .40, y) * .7; W[:, 1] = ss(.985, .780, y); W[:, 3] = ss(-.13, .13, V[:, 0])
    elif kind == 'head': W[:, 2] = ss(1.435, 1.545, y)
    elif kind == 'hair': W[:, 2] = ss(1.34, 1.56, y)
    return V, W
