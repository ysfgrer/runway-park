# blender -b -P sim.py -- dir garment frames stretch : drapes a garment over the body with the cloth solver
import bpy, sys, numpy as np, time
d, name, N, st = sys.argv[sys.argv.index('--') + 1:][:4]; N = int(N); st = float(st); sc = bpy.context.scene; t = time.time()
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
def obj(n, V, F):
    me = bpy.data.meshes.new(n); V = np.asarray(V, float)[:, [0, 2, 1]] * [1, -1, 1]; me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); w = F.shape[1]; me.loops.add(len(F) * w); me.loops.foreach_set('vertex_index', F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(len(F)) * w); me.polygons.foreach_set('loop_total', np.full(len(F), w)); me.update(calc_edges=True); o = bpy.data.objects.new(n, me); sc.collection.objects.link(o); return o
c = np.load(f'{d}/collider' + ('_top' if name in ('tee', 'long') else '') + '.npz'); body = obj('body', c['V'], c['F']); body.modifiers.new('Collision', 'COLLISION'); body.collision.thickness_outer = .003; body.collision.thickness_inner = .02; body.collision.cloth_friction = 6; body.collision.damping = .6
g = np.load(f'{d}/{name}.npz'); V = g['V']; o = obj('cloth', V, g['F']); vg = o.vertex_groups.new(name='pin')
if name in ('tee', 'long'): k = np.sqrt((V[:, 0] / .080) ** 2 + ((V[:, 2] + .012) / .076) ** 2) - 1; w = np.clip(1 - (k * .078 - .006) / .022, 0, 1) * (V[:, 1] > 1.38)
else: w = np.clip((V[:, 1] - .972) / .026, 0, 1)
if name == 'long': import sys as _s; _s.path.insert(0, d_ := __file__.rsplit('/', 1)[0]); from body import hang, isarm; w = np.maximum(w, np.maximum(np.clip((.945 - V[:, 1]) / .012, 0, 1) * ~isarm(V), np.clip((.935 - hang(V)[:, 1]) / .012, 0, 1) * isarm(V)))
for lv in range(1, 11):
    i = np.where((np.ceil(w * 10) == lv))[0]
    if len(i): vg.add(i.tolist(), lv / 10, 'REPLACE')
m = o.modifiers.new('Cloth', 'CLOTH'); s = m.settings; s.quality = 7; s.mass = .22; s.tension_stiffness = s.compression_stiffness = 18; s.shear_stiffness = 6; s.bending_stiffness = {'long': .9, 'pants': 1.2, 'shorts': 1.0}.get(name, .35); s.tension_damping = s.compression_damping = s.shear_damping = 6; s.bending_damping = .6; s.air_damping = 2.5; s.vertex_group_mass = 'pin'; s.pin_stiffness = 1; s.shrink_min = -st
q = m.collision_settings; q.collision_quality = 3; q.distance_min = .003; q.use_self_collision = False; m.point_cache.frame_start = 1; m.point_cache.frame_end = N; sc.frame_start = 1; sc.frame_end = N
for f in range(1, N + 1): sc.frame_set(f)
e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.to_mesh(); P = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3)[:, [0, 2, 1]] * [1, 1, -1]
np.savez(f'{d}/{name}_sim.npz', V=P, F=g['F']); print('SIM', name, len(P), 'moved', round(float(np.abs(P - V).max()), 3), 'nan', int(np.isnan(P).sum()), round(time.time() - t, 1), 's')
