"""Shared tools for sculpting the animals of Tiny Garden. See README.md for how to run it.

All numbers use the axes of the game: x to the side, y up, z to the front.
Blender has z up and looks along -y, so points are turned by `to_blender`.
"""
import json
import math
import struct
import sys

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector
from mathutils.bvhtree import BVHTree

BLEND_FOLDER, GLB_FOLDER = sys.argv[sys.argv.index('--') + 1:][:2]
for thing in list(bpy.data.objects):
    if thing.type == 'MESH':
        bpy.data.objects.remove(thing)

WHITE = '#ffffff'
INK = '#3b3038'
PINK = '#f7a8b4'
BLUSH = '#ffc2c4'
LIP = '#9a6a6c'
SIDES = (-1, 1)
TURN = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))


def to_blender(p):
    return Vector((p[0], -p[2], p[1]))


def to_game(p):
    return Vector((p[0], p[2], -p[1]))


# ---------- Colours and soft edges ----------

def linear(color):
    if not isinstance(color, str):
        return color

    def channel(v):
        v /= 255
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return Vector([channel(int(color[i:i + 2], 16)) for i in (1, 3, 5)])


def mix(base, *steps):
    """Starts with a colour and lays others over it: mix(base, (colour, amount), ...)."""
    tint = linear(base)
    for color, amount in steps:
        tint = tint.lerp(linear(color), min(1, max(0, amount)))
    return tint


def smooth(value, low, high):
    t = min(1, max(0, (value - low) / (high - low)))
    return t * t * (3 - 2 * t)


def near(p, center, radius, soft=0.6):
    """1 inside an oval spot, fading to 0 at its edge."""
    return 1 - smooth(math.sqrt(sum(((p[i] - center[i]) / radius[i]) ** 2 for i in range(3))), soft, 1)


def twice(p, center, radius, soft=0.6):
    """Like `near`, for a spot on the left and one on the right."""
    return near((abs(p[0]), p[1], p[2]), center, radius, soft)


# ---------- Sculpting ----------

def pair(make):
    return [one for side in SIDES for one in make(side)]


def through(points, steps):
    """A smooth line through the points."""
    points = [Vector(p) for p in points]
    line = []
    for i in range(steps + 1):
        at = i / steps * (len(points) - 1)
        k = min(int(at), len(points) - 2)
        t = at - k
        a, b = points[k], points[k + 1]
        before = points[k - 1] if k else a * 2 - b
        after = points[k + 2] if k + 2 < len(points) else b * 2 - a
        line.append(0.5 * (2 * a + (b - before) * t + (2 * before - 5 * a + 4 * b - after) * t ** 2 + (3 * a - before - 3 * b + after) * t ** 3))
    return line


def directions(count):
    """Evenly spread directions, like seeds on a sunflower."""
    for i in range(count):
        y = 1 - 2 * (i + 0.5) / count
        ring = math.sqrt(1 - y * y)
        yield Vector((math.cos(i * 2.39996) * ring, y, math.sin(i * 2.39996) * ring))


def lump(bm, size, at, turn=(0, 0, 0), detail=4):
    """An oval lump. Overlapping lumps melt into one body in `melt`."""
    if isinstance(size, (int, float)):
        size = (size,) * 3
    rotation = Matrix.Rotation(turn[2], 4, 'Z') @ Matrix.Rotation(turn[1], 4, 'Y') @ Matrix.Rotation(turn[0], 4, 'X')
    for v in bmesh.ops.create_icosphere(bm, subdivisions=detail, radius=1)['verts']:
        v.co = to_blender(rotation @ Vector([v.co[i] * size[i] for i in range(3)]) + Vector(at))


def new_object(name, bm, recalculate=True):
    mesh = bpy.data.meshes.new(name)
    if recalculate:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    mesh.shade_smooth()
    made = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(made)
    return made


def apply(target, kind, **settings):
    modifier = target.modifiers.new(kind, kind)
    for key, value in settings.items():
        setattr(modifier, key, value)
    bpy.context.view_layer.objects.active = target
    bpy.ops.object.modifier_apply(modifier=modifier.name)


def melt(name, lumps, triangles, voxel=0.0065, soften=8, even=True):
    """Joins the lumps into one skin, softens the seams, then keeps `triangles` faces."""
    bm = bmesh.new()
    for one in lumps:
        lump(bm, *one)
    made = new_object(name, bm)
    apply(made, 'REMESH', mode='VOXEL', voxel_size=voxel)
    apply(made, 'SMOOTH', factor=0.5, iterations=soften)
    apply(made, 'TRIANGULATE')
    apply(made, 'DECIMATE', ratio=min(1, triangles / len(made.data.polygons)), use_symmetry=even, symmetry_axis='X')
    made.data.shade_smooth()
    return made


def dish(name, width, height, hollow, base=-0.012, depth=(0.030, 0.022), bend=0.0, segments=(16, 14)):
    """An ear: hollow at the front, thin at the rim and bent back at the tip. `width(t)` goes from root to tip."""
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segments[0], v_segments=segments[1], radius=1)
    for v in bm.verts:
        x, z, y = v.co.x, -v.co.y, v.co.z
        t = (y + 1) / 2
        gz = (depth[0] if z < 0 else depth[1]) * z
        if z > 0:
            gz -= hollow * math.exp(-(x / 0.6) ** 2) * smooth(z, 0.1, 0.7) * smooth(t, 0.0, 0.25) * (1 - 0.5 * smooth(t, 0.8, 1))
        v.co = to_blender((x * width(t), base + height * t, gz - bend * t * t))
    return new_object(name, bm)


def groom(target, paint, hair, comb):
    """Stores a colour, a fur length (0 to 2) and a combing direction on every point of the skin."""
    mesh = target.data
    colors = mesh.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
    lengths = mesh.attributes.new('_HAIR', 'FLOAT', 'POINT')
    combing = mesh.attributes.new('_COMB', 'FLOAT_VECTOR', 'POINT')
    for v in mesh.vertices:
        p, out = to_game(v.co), to_game(v.normal)
        colors.data[v.index].color = (*paint(p, out), 1)
        lengths.data[v.index].value = min(1.99, max(0, hair(p, out)))
        along = Vector(comb(p, out))
        along -= out * along.dot(out)
        combing.data[v.index].vector = along if along.length < 1 else along.normalized()
    return target


class Skin:
    """Finds the surface of a finished shape, so small parts can sit on it."""

    def __init__(self, target):
        self.tree = BVHTree.FromObject(target, bpy.context.evaluated_depsgraph_get())

    def front(self, x, y):
        """How far the shape reaches to the front at this spot."""
        return to_game(self.tree.ray_cast(to_blender((x, y, 1)), to_blender((0, 0, -1)))[0]).z

    def outside(self, center, out):
        """The point and the direction of the surface, seen from `center`."""
        spot, normal = self.tree.ray_cast(to_blender(Vector(center) + out * 2), to_blender(-out))[:2]
        return to_game(spot), to_game(normal)


class Solids:
    """Small hard parts in one shape, each piece with its own colour or a function that paints it."""

    def __init__(self):
        self.bm = bmesh.new()
        # Every point remembers the number of its paint. Blender reuses the places of
        # deleted points, so the order of the points says nothing about their colour.
        self.number = self.bm.verts.layers.int.new('paint')
        self.paint = [None]

    def add(self, color, build):
        build(self.bm)
        self.paint.append(color)
        for v in self.bm.verts:
            if v[self.number] == 0:
                v[self.number] = len(self.paint) - 1

    def point(self, color, p):
        v = self.bm.verts.new(to_blender(p))
        self.paint.append(color)
        v[self.number] = len(self.paint) - 1
        return v

    def bead(self, color, size, at, turn=(0, 0, 0), detail=3):
        self.add(color, lambda bm: lump(bm, size, at, turn, detail))

    def cord(self, color, points, radius, sides=6, tip=None):
        """A round cord through the points. `tip` is the radius at the far end."""
        points = [Vector(p) for p in points]

        def build(bm):
            rings = []
            for i, point in enumerate(points):
                ahead = (points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]).normalized()
                side = ahead.cross(Vector((0, 0, 1)) if abs(ahead.z) < 0.9 else Vector((0, 1, 0))).normalized()
                up = side.cross(ahead)
                r = radius + ((radius if tip is None else tip) - radius) * i / (len(points) - 1)
                rings.append([bm.verts.new(to_blender(point + (side * math.cos(a) + up * math.sin(a)) * r))
                              for a in (math.tau * k / sides for k in range(sides))])
            for a, b in zip(rings, rings[1:]):
                for k in range(sides):
                    bm.faces.new((a[k], a[(k + 1) % sides], b[(k + 1) % sides], b[k]))
            bm.faces.new(rings[0])
            bm.faces.new(reversed(rings[-1]))
        self.add(color, build)

    def sheet(self, rows, tints):
        """A sheet of points in rows, with one colour for each point."""
        made = [[self.point(tint, p) for p, tint in zip(*both)] for both in zip(rows, tints)]
        for a, b in zip(made, made[1:]):
            for k in range(len(a) - 1):
                self.bm.faces.new((a[k], a[k + 1], b[k + 1], b[k]))

    def feather(self, root, ahead, up, length, width, color, light=WHITE, steps=5, droop=0.1, camber=0.14):
        """A long rounded feather with a dark shaft and a pale rim."""
        ahead, up = Vector(ahead).normalized(), Vector(up).normalized()
        side = ahead.cross(up).normalized()
        up = side.cross(ahead)
        rows, tints = [], []
        for i in range(steps + 1):
            t = i / steps
            half = width / 2 * max(0.05, math.sin(math.pi * min(1, t * 0.80 + 0.13))) ** 0.6 * (1 if i < steps else 0.35)
            middle = Vector(root) + ahead * (length * t) - up * (droop * length * t * t)
            across = (-1, -0.45, 0, 0.45, 1)
            rows.append([middle + side * (half * u) + up * (camber * width * (1 - u * u) - 0.02 * width * abs(u)) - ahead * (0.12 * width * u * u * t) for u in across])
            tints.append([mix(color, (INK, (0.16 if u == 0 else 0) + 0.10 * (1 - t)), (light, (0.34 if abs(u) == 1 else 0.05) * (0.4 + 0.6 * t) + 0.22 * smooth(t, 0.75, 1))) for u in across])
        self.sheet(rows, tints)

    def eyes(self, x, z, size):
        """Round wet eyes with a warm glow and two small lights. Built around y = 0, so they can blink."""
        for s in SIDES:
            def iris(p, s=s):
                dx, dy = (p.x - s * x) / size, p.y / size
                return mix(INK, ('#a8694a', smooth(-dy, 0.05, 0.75) * (1 - smooth(math.hypot(dx, dy), 0.75, 1.0)) * 0.8))
            self.bead(iris, (size, size * 1.16, size * 0.62), (s * x, 0, z - size * 0.15), (0, s * 0.35, 0))
            self.bead(WHITE, size * 0.30, (s * x + size * 0.26, size * 0.46, z + size * 0.47), detail=2)
            self.bead(WHITE, size * 0.15, (s * x - size * 0.32, -size * 0.36, z + size * 0.47), detail=2)

    def smile(self, skin, top, y, width, drop, over=0.010, radius=0.004):
        """A line down from the nose and a curl to each side, lying on the skin."""
        split = [(0, top + (y - top) * i / 3) for i in range(4)]
        self.cord(LIP, [(x, h, skin.front(x, h) + over) for x, h in split], radius * 0.9)
        for s in SIDES:
            curl = [(s * width * t, y - drop * math.sin(math.pi * min(1, t * 0.95)) + drop * 0.12 * t) for t in (0, 0.2, 0.45, 0.75, 1)]
            self.cord(LIP, [(x, h, skin.front(x, h) + over) for x, h in curl], radius, tip=radius * 0.7)

    def whiskers(self, skin, x, y, length, step=0.016):
        for s in SIDES:
            for i, tilt in enumerate((-0.30, -0.02, 0.26)):
                sx, sy = x + step * 0.4 * i, y + step * i
                z = skin.front(s * sx, sy)
                self.cord('#fffaf4', [(s * (sx + length * t), sy + length * t * (tilt - 0.2 * t), z + 0.02 * t - 0.055 * t * t)
                                      for t in (0, 0.25, 0.5, 0.75, 1)], 0.0026, sides=4, tip=0.0006)

    def done(self, name, recalculate=True):
        paints = [(v, self.paint[v[self.number]]) for v in self.bm.verts]
        tints = [c(to_game(v.co)) if callable(c) else linear(c) for v, c in paints]
        self.bm.verts.layers.int.remove(self.number)
        made = new_object(name, self.bm, recalculate)
        colors = made.data.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
        for i, tint in enumerate(tints):
            colors.data[i].color = (*tint, 1)
        return made


# ---------- Putting an animal together ----------

class Animal:
    def __init__(self, name):
        self.name = name
        self.parts = []

    def add(self, part, at=(0, 0, 0), turn=(0, 0, 0), on=None, mirror=False, soft=False, casts=True):
        """`on` is the place and turn of the part it hangs on. `mirror` shows it on the other side as well.
        `soft` parts get shadows in their folds. Parts that do not cast are left out of the shadow test."""
        def where(at, turn):
            return Matrix.Translation(at) @ Euler(turn, 'XYZ').to_matrix().to_4x4()
        base = where(*on) if on else Matrix()
        places = [base @ where(at, turn)]
        if mirror:
            places.append(base @ where((-at[0], at[1], at[2]), (turn[0], -turn[1], -turn[2])))
        self.parts.append((part, [TURN @ p @ TURN.inverted() for p in places], soft, casts))
        return part

    def shade(self, reach=0.22, rays=96):
        """Darkens folds, like the soft shadow where a leg meets the belly."""
        points, faces = [], []
        for part, places, _, casts in self.parts:
            for place in places if casts else []:
                start = len(points)
                points += [place @ v.co for v in part.data.vertices]
                faces += [[start + i for i in f.vertices] for f in part.data.polygons]
        tree = BVHTree.FromPolygons(points, faces)
        sphere = [to_blender(d) for d in directions(rays)]
        for part, places, soft, _ in self.parts:
            if not soft:
                continue
            place, mesh = places[0], part.data
            turn = place.to_3x3()
            light = []
            for v in mesh.vertices:
                normal = (turn @ v.normal).normalized()
                start = place @ v.co + normal * 0.006
                free = total = 0
                for ray in sphere:
                    facing = ray.dot(normal)
                    if facing > 0.05:
                        total += facing
                        distance = tree.ray_cast(start, ray, reach)[3]
                        free += facing * (1 if distance is None else min(1, distance / reach) ** 0.8)
                light.append(free / total)
            # Even out neighbours, so no single corner looks dirty.
            links = [[] for _ in light]
            for a, b in (edge.vertices for edge in mesh.edges):
                links[a].append(b)
                links[b].append(a)
            for _ in range(2):
                light = [0.5 * light[i] + 0.5 * sum(light[k] for k in near_by) / len(near_by) if near_by else light[i] for i, near_by in enumerate(links)]
            colors = mesh.color_attributes['Color']
            for v in mesh.vertices:
                shade = (1 - 0.14 * (0.5 - (turn @ v.normal).z * 0.5)) * (0.5 + 0.5 * light[v.index])
                r, g, b, _ = colors.data[v.index].color
                # The folds turn warm and not grey.
                colors.data[v.index].color = (r * shade ** 0.75, g * shade, b * shade ** 1.12, 1)

    def save(self):
        self.shade()
        material = bpy.data.materials.new('Painted')
        material.use_nodes = True
        nodes = material.node_tree
        paint = nodes.nodes.new('ShaderNodeVertexColor')
        paint.layer_name = 'Color'
        shader = next(n for n in nodes.nodes if n.type == 'BSDF_PRINCIPLED')
        shader.inputs['Roughness'].default_value = 0.8
        nodes.links.new(paint.outputs['Color'], shader.inputs['Base Color'])
        extra = []
        for part, places, _, _ in self.parts:
            part.data.materials.append(material)
            part.data.color_attributes.active_color_name = 'Color'
            part.matrix_world = places[0]
            for place in places[1:]:
                twin = bpy.data.objects.new(f'{part.name}_2', part.data)
                bpy.context.scene.collection.objects.link(twin)
                twin.matrix_world = place
                extra.append(twin)
        # Opens in colour and close to the animal.
        for screen in bpy.data.screens:
            for area in screen.areas:
                if area.type == 'VIEW_3D':
                    area.spaces[0].shading.type = 'MATERIAL'
                    area.spaces[0].region_3d.view_location = to_blender((0, 0.4, 0))
                    area.spaces[0].region_3d.view_distance = 2.2
        bpy.ops.wm.save_as_mainfile(filepath=f'{BLEND_FOLDER}/{self.name}.blend')

        # The game places the parts itself, so they are written at the origin.
        for thing in bpy.context.scene.objects:
            thing.select_set(thing.type == 'MESH' and thing not in extra)
        for part, *_ in self.parts:
            part.matrix_world = Matrix()
        path = f'{GLB_FOLDER}/{self.name}.glb'
        bpy.ops.export_scene.gltf(
            filepath=path, export_format='GLB', use_selection=True, export_yup=True,
            export_attributes=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False,
            export_texcoords=False, export_materials='NONE', export_animations=False,
        )
        size = pack(path)
        total = 0
        for part, *_ in self.parts:
            count = sum(len(f.vertices) - 2 for f in part.data.polygons)
            total += count
            print('PART', self.name, part.name, len(part.data.vertices), 'points', count, 'triangles')
        print('SAVED', self.name, total, 'triangles', size // 1024, 'kB')


def pack(path):
    """Rewrites a .glb with small whole numbers in place of long ones. three.js reads them directly."""
    data = open(path, 'rb').read()
    length = struct.unpack('<I', data[12:16])[0]
    model = json.loads(data[20:20 + length])
    binary = data[28 + length:]
    kinds = {5121: ('B', 1), 5123: ('H', 2), 5125: ('I', 4), 5126: ('f', 4)}
    widths = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}
    out, views, accessors = bytearray(), [], []

    def read(index):
        accessor = model['accessors'][index]
        view = model['bufferViews'][accessor['bufferView']]
        letter, size = kinds[accessor['componentType']]
        width = widths[accessor['type']]
        start = view.get('byteOffset', 0) + accessor.get('byteOffset', 0)
        values = struct.unpack_from(f"<{accessor['count'] * width}{letter}", binary, start)
        return [values[i:i + width] for i in range(0, len(values), width)], accessor

    def write(rows, letter, component, kind, padding, target, **more):
        while len(out) % 4:
            out.append(0)
        start = len(out)
        width = len(rows[0])
        for row in rows:
            out.extend(struct.pack(f'<{width}{letter}{padding}x', *row))
        view = {'buffer': 0, 'byteOffset': start, 'byteLength': len(out) - start, 'target': target}
        if target == 34962:
            view['byteStride'] = struct.calcsize(f'<{width}{letter}{padding}x')
        views.append(view)
        accessors.append({'bufferView': len(views) - 1, 'componentType': component, 'count': len(rows), 'type': kind, **more})
        return len(accessors) - 1

    def signed(rows, top):
        return [[round(max(-1, min(1, v)) * top) for v in row] for row in rows]

    for mesh in model['meshes']:
        for shape in mesh['primitives']:
            new = {}
            for name, index in shape['attributes'].items():
                rows, accessor = read(index)
                if name == 'POSITION':
                    assert max(abs(v) for row in rows for v in row) < 1, 'parts must be smaller than 1'
                    rows = signed(rows, 32767)
                    new[name] = write(rows, 'h', 5122, 'VEC3', 2, 34962, normalized=True,
                                      min=[min(r[i] for r in rows) for i in range(3)], max=[max(r[i] for r in rows) for i in range(3)])
                elif name in ('NORMAL', '_COMB'):
                    new[name] = write(signed(rows, 127), 'b', 5120, 'VEC3', 1, 34962, normalized=True)
                elif name == 'COLOR_0':
                    top = 1 if accessor['componentType'] == 5126 else 65535
                    new[name] = write([[round(min(1, v / top) * 255) for v in row[:3]] + [255] for row in rows], 'B', 5121, 'VEC4', 0, 34962, normalized=True)
                elif name == '_HAIR':
                    # Stored as half its length, because these numbers stop at 1.
                    new[name] = write([[round(min(1, row[0] / 2) * 255)] for row in rows], 'B', 5121, 'SCALAR', 3, 34962, normalized=True)
            shape['attributes'] = new
            rows, _ = read(shape['indices'])
            assert max(row[0] for row in rows) < 65535
            shape['indices'] = write(rows, 'H', 5123, 'SCALAR', 0, 34963)

    while len(out) % 4:
        out.append(0)
    model['bufferViews'], model['accessors'] = views, accessors
    model['buffers'] = [{'byteLength': len(out)}]
    model['extensionsUsed'] = model['extensionsRequired'] = ['KHR_mesh_quantization']
    text = json.dumps(model, separators=(',', ':')).encode()
    text += b' ' * (-len(text) % 4)
    whole = struct.pack('<4sII', b'glTF', 2, 28 + len(text) + len(out)) + struct.pack('<I4s', len(text), b'JSON') + text + struct.pack('<I4s', len(out), b'BIN\0') + out
    open(path, 'wb').write(whole)
    return len(whole)
