# blender -b -P lod.py -- dir group : three levels of detail for every piece, with normals and ambient occlusion from the dense model
import bpy, sys, numpy as np, time, os
from mathutils.bvhtree import BVHTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from rig import rig, ss
d, grp = sys.argv[sys.argv.index('--') + 1:][:2]; t0 = time.time()
# name: (file, kind, near, mid, far (triangles), smoothing, what throws the shade)
P = {'head': ('head', 'head', 10400, 2700, 460, 0, 'head tee'), 'hand': ('p_hand', 'arm', 1900, 440, 70, 0, 'p_hand'), 'arm': ('p_arm', 'arm', 460, 150, 44, 0, 'p_arm tee pants'), 'leg': ('p_leg', 'leg', 760, 240, 60, 0, 'p_leg shorts'), 'shoeU': ('shoe_upper', 'shoe', 1500, 340, 64, 0, 'shoe_upper shoe_sole'), 'shoeS': ('shoe_sole', 'shoe', 520, 150, 36, 0, 'shoe_upper shoe_sole'),
     'tee': ('tee_sim', 'top', 5200, 1500, 330, 2, 'tee head pants'), 'long': ('long_sim', 'top', 7000, 1900, 420, 2, 'long head pants'), 'pants': ('pants_sim', 'leg', 5800, 1600, 330, 2, 'pants long shoe_upper'), 'shorts': ('shorts_sim', 'leg', 2800, 840, 190, 2, 'shorts tee'), 'skirt': ('skirt_sim', 'skirt', 3600, 1000, 190, 2, 'skirt long'),
     'short': ('short', 'hair', 6400, 1300, 170, 0, 'short'), 'longh': ('long_h', 'hair', 7000, 1500, 210, 0, 'long_h'), 'bun': ('bun', 'hair', 6400, 1300, 180, 0, 'bun'), 'scarf': ('scarf', 'hair', 5400, 1300, 240, 0, 'scarf'), 'cap': ('cap', 'hair', 2000, 560, 100, 0, 'cap'), 'pack': ('pack', '', 2400, 640, 90, 0, 'pack long'), 'strapT': ('p_strapT', '', 560, 240, 60, 0, 'p_strapT'), 'strapL': ('p_strapL', '', 560, 240, 60, 0, 'p_strapL')}
G = {'a': ['head', 'cap'], 'b': ['short', 'bun', 'hand', 'arm', 'leg'], 'c': ['longh', 'shoeU', 'shoeS', 'pack', 'strapT', 'strapL'], 'd': ['scarf', 'tee', 'shorts'], 'e': ['long', 'pants', 'skirt']}
SIM = {'tee': 'tee_sim', 'long': 'long_sim', 'pants': 'pants_sim', 'shorts': 'shorts_sim', 'skirt': 'skirt_sim'}; KIND = {'tee': 'top', 'long': 'top', 'p_arm': 'arm', 'p_hand': 'arm'}
def load(f): z = np.load(f'{d}/{f}.npz'); V, F = z['V'].astype(float), z['F']; return V, (np.concatenate([F[:, [0, 1, 2]], F[:, [0, 2, 3]]]) if F.shape[1] == 4 else F)
def vnorm(V, T): n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); N = np.stack([sum(np.bincount(T[:, k], n[:, c], len(V)) for k in range(3)) for c in range(3)], 1); return N / np.maximum(np.linalg.norm(N, axis=1), 1e-12)[:, None]
def smooth(V, T, it): # a light volume keeping smoothing against solver noise, borders stay
    E = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); k = np.sort(E, 1); u, c = np.unique(k, axis=0, return_counts=True); b = np.zeros(len(V), bool); b[u[c == 1].ravel()] = 1; A = np.concatenate([u, u[:, ::-1]]); deg = np.bincount(A[:, 0], minlength=len(V)).clip(1)
    for i in range(it * 2): L = np.stack([np.bincount(A[:, 0], V[A[:, 1], c], len(V)) for c in range(3)], 1) / deg[:, None] - V; V = V + L * (np.where(b, 0, .50 if i % 2 == 0 else -.52))[:, None]
    return V
def mesh(V, T): me = bpy.data.meshes.new('m'); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(len(T) * 3); me.loops.foreach_set('vertex_index', T.ravel()); me.polygons.add(len(T)); me.polygons.foreach_set('loop_start', np.arange(len(T)) * 3); me.polygons.foreach_set('loop_total', np.full(len(T), 3)); me.update(calc_edges=True); return me
def decimate(V, T, n):
    if len(T) <= n: return V, T
    o = bpy.data.objects.new('o', mesh(V * 10, T)); bpy.context.scene.collection.objects.link(o); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = n / len(T); m.use_collapse_triangulate = True; me = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); me.calc_loop_triangles(); A = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', A); B = np.zeros(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get('vertices', B); bpy.data.objects.remove(o); return A.reshape(-1, 3) / 10, B.reshape(-1, 3)
def pose(f, V): k = KIND.get(f); return rig(k, V)[0] if k else V
rg = np.random.default_rng(3); occ = {}
def shade(f): # coarse copy used only to throw shade
    if f not in occ:
        V, T = load(SIM.get(f, f)); V = pose(f, V); V, T = decimate(V, T, 9000)
        if f in ('p_arm', 'p_leg', 'p_hand', 'shoe_upper', 'shoe_sole', 'p_strapT', 'p_strapL'): T = np.concatenate([T, T[:, ::-1] + len(V)]); V = np.concatenate([V, V * [-1, 1, 1]])
        occ[f] = (V, T)
    return occ[f]
u = (np.arange(36) + .5) / 36; ph = np.arange(36) * 2.39996; DIR = np.stack([np.sqrt(u) * np.cos(ph), np.sqrt(u) * np.sin(ph), np.sqrt(1 - u)], 1)
for name in G[grp]:
    f, kind, *n, sm, sh = P[name]; V, T = load(f)
    if sm: V = smooth(V, T, sm)
    if name in ('tee', 'long'): from body import openings, neck; V, T = openings(V, T, [lambda P: neck(P) - .0055], .0085)
    if name == 'scarf': # a cape over the shirt hangs from the wrap round the neck
        LV, LT = load('long_sim'); LV = pose('long_sim', smooth(LV, LT, 3)); tr = BVHTree.FromPolygons(LV.tolist(), LT.tolist()); na, nt = 160, 36; o_ = np.array([0, 1.360, -.012]); an = np.arange(na) / na * 2 * np.pi; ca = np.cos(an); u_ = np.linspace(0, 1, nt)[:, None]
        p1 = 1.13 + np.where(ca > 0, .86, .66) * np.abs(ca) ** 1.3 + .05 * np.sin(an + .6); ph_ = .50 + (p1 - .50) * u_; Dr = np.stack([np.sin(ph_) * np.sin(an), np.cos(ph_), np.sin(ph_) * ca], 2); H = np.zeros((nt, na))
        for i in range(nt):
            for j in range(na): h = tr.ray_cast(o_.tolist(), Dr[i, j].tolist(), .4)[3]; H[i, j] = h if h is not None else .074 / np.sin(ph_[i, j])
        def soft(A, k):
            for _ in range(k): A = (np.roll(A, 1, 1) + 2 * A + np.roll(A, -1, 1)) / 4; B = np.concatenate([A[:1], A, A[-1:]]); A = (B[:-2] + 2 * B[1:-1] + B[2:]) / 4
            return A
        fo = .5 + .5 * np.sin(8 * an + 2.2 * np.sin(an + .4) + 3.2 * u_ + 1.3 * np.sin(3 * an + 4 * u_)); cw = np.sin(24 * u_ + 2.6 * ca + .8 * np.sin(2 * an)) * np.maximum(ca, 0) * (1 - u_) * .0028; R_ = soft(H, 10) + .0075 + (.0015 + .0105 * u_) * fo ** 1.6 + cw; R_ = soft(np.maximum(R_, H + .0050), 1); R_ = np.maximum(R_, H + .0042)
        G_ = o_ + Dr * R_[:, :, None]; lip = G_[-1] - Dr[-1] * .0035 + np.array([0, .0012, 0]); G_ = np.concatenate([G_, lip[None]]); I_ = np.arange((nt + 1) * na).reshape(nt + 1, na); a, b, c, e = I_[:-1], np.roll(I_[:-1], -1, 1), np.roll(I_[1:], -1, 1), I_[1:]; Q_ = np.stack([a, e, c, a, c, b], 2).reshape(-1, 3); V2 = G_.reshape(-1, 3); nn = np.cross(V2[Q_[:, 1]] - V2[Q_[:, 0]], V2[Q_[:, 2]] - V2[Q_[:, 0]]); Q_ = Q_ if (nn * (V2[Q_[:, 0]] - o_)).sum() > 0 else Q_[:, ::-1]
        T = np.concatenate([T, Q_ + len(V)]); V = np.concatenate([V, V2])
    if name in ('pants', 'shorts', 'skirt'): # stays inside the shirt
        x_, y_, z_ = V.T; k = ss(.79, .865, y_) * (1 - ss(1.0, 1.03, y_)); b_ = np.where(z_ > 0, .1055, .1210); q = np.sqrt((x_ / .1745) ** 2 + (z_ / b_) ** 2) + 1e-9; f_ = 1 + k * (np.minimum(1, (.93 + .07 * np.minimum(q, 1)) / q) - 1); V = V * np.stack([f_, f_ * 0 + 1, f_], 1)
    V0 = V; V, W = rig(kind, V); N = vnorm(V, T); vol = np.einsum('ij,ij->', V[T[:, 0]] - V.mean(0), np.cross(V[T[:, 1]] - V.mean(0), V[T[:, 2]] - V.mean(0)))
    if vol < 0: T = T[:, ::-1]; N = -N
    dense = BVHTree.FromPolygons(V0.tolist(), T.tolist()); S = [shade(q) for q in sh.split()]; o = 0; SV, ST = [], []
    for a, b in S: SV.append(a); ST.append(b + o); o += len(a)
    SV.append(np.array([[-3, 0, -3], [3, 0, -3], [3, 0, 3], [-3, 0, 3.]])); ST.append(np.array([[0, 1, 2], [0, 2, 3]]) + o); tree = BVHTree.FromPolygons(np.concatenate(SV).tolist(), np.concatenate(ST).tolist()); out = {}
    cur = (V0, T)
    for l, k in enumerate(n):
        if l == 2 and os.path.exists(f'{d}/{f}_far.npz'): cur = load(f'{f}_far')
        cur = decimate(*cur, k); A0, B = cur; A = rig(kind, A0)[0]; NN = np.zeros((len(A), 3)); WW = np.zeros((len(A), 4)); ao = np.zeros(len(A)); R = .30
        for i, p in enumerate(A.tolist()):
            q, _, t, _ = dense.find_nearest(A0[i].tolist()); a, b, c = T[t]; e0, e1, e2 = V0[b] - V0[a], V0[c] - V0[a], np.array(q) - V0[a]; d00, d01, d11, d20, d21 = e0 @ e0, e0 @ e1, e1 @ e1, e2 @ e0, e2 @ e1; dn = d00 * d11 - d01 * d01 + 1e-20; v = min(max((d11 * d20 - d01 * d21) / dn, 0), 1); w = min(max((d00 * d21 - d01 * d20) / dn, 0), 1 - v); nn = N[a] * (1 - v - w) + N[b] * v + N[c] * w; nn = nn / (np.linalg.norm(nn) + 1e-12); NN[i] = nn; WW[i] = W[a] * (1 - v - w) + W[b] * v + W[c] * w
            x = np.cross(nn, [0, 1, 0] if abs(nn[1]) < .9 else [1, 0, 0]); x /= np.linalg.norm(x); y = np.cross(nn, x); r = rg.random() * 6.283; cr, sr = np.cos(r), np.sin(r); D = (DIR[:, 0] * cr - DIR[:, 1] * sr)[:, None] * x + (DIR[:, 0] * sr + DIR[:, 1] * cr)[:, None] * y + DIR[:, 2][:, None] * nn; og = (np.array(p) + nn * .0025).tolist(); s = 0.
            for z in (D[(l * 7 + i) % 2::2] if l else D).tolist():
                h = tree.ray_cast(og, z, R)[3]
                if h is not None: s += (1 - h / R) ** .7
            ao[i] = 1 - s / (18 if l else 36)
        ao = np.maximum(ao, np.where(A[:, 1] > .80, .62, .34) if name in ('pants', 'shorts', 'skirt') else .30)
        out |= {f'P{l}': A, f'T{l}': B, f'N{l}': NN, f'W{l}': WW, f'A{l}': ao}
    np.savez(f'{d}/L_{name}.npz', **out); print('LOD', name, [len(out[f'P{l}']) for l in range(3)], 'ao', round(float(out['A0'].mean()), 2), round(time.time() - t0, 1), 's', flush=True)
