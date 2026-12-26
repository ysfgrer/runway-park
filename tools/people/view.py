# blender -b -P view.py -- out.png WxH "yaw,pitch,dist,x,y,z;..." mesh.npz:color[:subsurf] ... : quick look at meshes
import bpy, sys, math, numpy as np
A = sys.argv[sys.argv.index('--') + 1:]; out, wh, cams, items = A[0], A[1], A[2], A[3:]; W, H = map(int, wh.split('x')); sc = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
def mesh(name, V, F):
    me = bpy.data.meshes.new(name); V = np.asarray(V, float)[:, [0, 2, 1]] * [1, -1, 1]; F = np.asarray(F); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); k = F.shape[1]; me.loops.add(len(F) * k); me.loops.foreach_set('vertex_index', F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(len(F)) * k); me.polygons.foreach_set('loop_total', np.full(len(F), k)); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); return me
for it in items:
    p = it.split(':'); d = np.load(p[0]); o = bpy.data.objects.new(p[0], mesh('m', d['V'], d['F'])); sc.collection.objects.link(o); m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; c = p[1]; b.inputs['Base Color'].default_value = [*(((int(c[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4)), 1]; b.inputs['Roughness'].default_value = .55
    if len(p) > 2 and 's' in p[2]: b.inputs['Subsurface Weight'].default_value = .25; b.inputs['Subsurface Radius'].default_value = (.01, .004, .002)
    o.data.materials.append(m)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 20; sc.cycles.use_denoising = True; sc.view_settings.view_transform = 'AgX'; sc.render.resolution_x, sc.render.resolution_y = W, H
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.55, .65, .8, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .55
s = bpy.data.lights.new('s', 'SUN'); s.energy = 3.2; s.angle = .03; so = bpy.data.objects.new('s', s); so.rotation_euler = (math.radians(48), 0, math.radians(-38)); sc.collection.objects.link(so)
cm = bpy.data.cameras.new('c'); cm.lens = 85; co = bpy.data.objects.new('c', cm); sc.collection.objects.link(co); sc.camera = co; ims = []
for i, c in enumerate(cams.split(';')):
    y, p, d, tx, ty, tz = map(float, c.split(',')); y, p = math.radians(y), math.radians(p); from mathutils import Vector; T = Vector((tx, -tz, ty)); D = Vector((math.sin(y) * math.cos(p), -math.cos(y) * math.cos(p), math.sin(p))); co.location = T + D * d; co.rotation_euler = (-D).to_track_quat('-Z', 'Y').to_euler(); f = f'{out}.{i}.png'; sc.render.filepath = f; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(f); ims.append(np.array(im.pixels[:]).reshape(H, W, 4))
a = np.concatenate(ims, 1); im = bpy.data.images.new('o', a.shape[1], a.shape[0]); im.pixels = a.astype(np.float32).ravel(); im.filepath_raw = out; im.file_format = 'PNG'; im.save()
