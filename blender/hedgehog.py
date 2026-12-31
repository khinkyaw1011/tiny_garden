import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(__file__))
from toolkit import *

SAND = '#fbe3c8'
PALE = '#fff3e2'
FAWN = '#ecc49d'
ROOT = '#5f4334'
BROWN = '#8d6750'
HEAD = ((0, 0.30, 0.12), (0, 0, 0))
random.seed(7)

body = melt('body', [
    ((0.205, 0.145, 0.190), (0, 0.170, 0.015)),              # belly
    *pair(lambda s: [
        ((0.050, 0.036, 0.078), (s * 0.112, 0.038, 0.165)),   # front foot
        *[((0.0185, 0.021, 0.026), (s * 0.112 + toe * 0.028, 0.026, 0.232 - abs(toe) * 0.008)) for toe in (-1, 0, 1)],
        ((0.050, 0.036, 0.074), (s * 0.140, 0.038, -0.115)),  # back foot
    ]),
], triangles=1300)

back = melt('hump', [
    ((0.262, 0.245, 0.250), (0, 0.290, -0.090)),
    ((0.200, 0.180, 0.160), (0, 0.250, -0.190)),
], triangles=700, voxel=0.01)

head = melt('head', [
    ((0.202, 0.188, 0.180), (0, 0.005, -0.008)),             # skull
    ((0.080, 0.066, 0.110), (0, -0.038, 0.160)),             # snout
    ((0.040, 0.036, 0.055), (0, -0.026, 0.258)),             # turned up tip
    ((0.044, 0.026, 0.050), (0, -0.108, 0.150)),             # chin
    *pair(lambda s: [
        ((0.105, 0.088, 0.095), (s * 0.095, -0.066, 0.065)),  # cheek
        ((0.040, 0.036, 0.050), (s * 0.032, -0.066, 0.195)),  # whisker pad
    ]),
], triangles=1600)

ear = dish('ear', lambda t: 0.066 * (1 - 0.15 * t), 0.125, hollow=0.022, base=-0.030, depth=(0.024, 0.018), segments=(14, 10))


def paint_head(p, out):
    return mix(SAND, (PALE, near(p, (0, -0.08, 0.19), (0.13, 0.075, 0.17), 0.4)),
               (PALE, twice(p, (0.095, -0.085, 0.1), (0.095, 0.075, 0.12), 0.2)),
               (FAWN, near(p, (0, 0.05, 0.19), (0.05, 0.12, 0.13), 0.2) * 0.55),
               (FAWN, smooth(p.y, 0.09, 0.17) * 0.7),
               (BLUSH, twice(p, (0.150, -0.045, 0.125), (0.065, 0.05, 0.085), 0.1) * 0.85))


def hair_head(p, out):
    length = 1 - 0.72 * smooth(out.z, 0.1, 0.7) - 0.2 * near(p, (0, -0.03, 0.26), (0.08, 0.08, 0.09), 0.4)
    length += 0.35 * twice(p, (0.17, -0.09, 0.04), (0.12, 0.10, 0.13), 0.2)
    return max(0.05, length) * (1 - 0.75 * twice(p, (0.094, 0.03, 0.17), (0.07, 0.072, 0.1), 0.55))


def inside_ear(p, out):
    return smooth(out.z, 0.0, 0.5) * (1 - smooth(math.hypot(p.x / 0.062, (p.y - 0.032) / 0.062), 0.62, 0.9))


groom(body, lambda p, out: mix(SAND, (PALE, smooth(out.z, 0.1, 0.8) * smooth(p.y, 0.06, 0.12)), (FAWN, 1 - smooth(p.y, 0.05, 0.09))),
      lambda p, out: 0.35 + 0.65 * smooth(p.y, 0.05, 0.13), lambda p, out: (p.x * 1.5, -0.8, 0))
groom(head, paint_head, hair_head, lambda p, out: Vector((p.x, p.y + 0.02, p.z - 0.30)).normalized() * 0.95)
groom(ear, lambda p, out: mix(FAWN, (PINK, inside_ear(p, out))), lambda p, out: 0.5 * (1 - inside_ear(p, out)), lambda p, out: (p.x * 5, (p.y - 0.02) * 6, 0))


def spines(solids, target, center, count, length, allowed, lean):
    """Bent spines that grow from the skin: dark at the root, brown in the middle and pale at the tip."""
    skin = Skin(target)
    for out in directions(count):
        if not allowed(out):
            continue
        spot, normal = skin.outside(center, out)
        grow = (normal + Vector(lean) + Vector([random.uniform(-0.16, 0.16) for _ in range(3)])).normalized()
        long = length * random.uniform(0.8, 1.2)
        side = grow.cross(Vector((0, 1, 0.01))).normalized()
        up = side.cross(grow)
        bend = Vector((0, -0.25, -0.18)) * long
        tone = mix(BROWN, ('#a57c60', random.random() * 0.6))
        rings = ((0.0, 0.0115, mix(ROOT)), (0.42, 0.0125, tone), (0.72, 0.0085, mix('#dcb891')))

        start = spot - normal * 0.012
        rows = [[solids.point(tint, start + grow * (long * t) + bend * t * t + (side * math.cos(a) + up * math.sin(a)) * r)
                 for a in (math.tau * k / 3 for k in range(3))] for t, r, tint in rings]
        tip = solids.point('#fff0d8', start + grow * long + bend)
        for a, b in zip(rows, rows[1:]):
            for k in range(3):
                solids.bm.faces.new((a[k], a[(k + 1) % 3], b[(k + 1) % 3], b[k]))
        for k in range(3):
            solids.bm.faces.new((rows[-1][k], rows[-1][(k + 1) % 3], tip))


coat = Solids()
coat.add(ROOT, lambda bm: bm.from_mesh(back.data))
spines(coat, back, (0, 0.27, -0.11), 760, 0.150, lambda out: out.z < 0.55 and out.y > -0.62, (0, 0.10, -0.55))

fringe = Solids()
spines(fringe, head, (0, 0, 0), 440, 0.115, lambda out: out.y > 0.44 + out.z * 0.38 and out.z < 0.5, (0, 0.20, -0.60))

treats = Solids()


def strawberry(bm):
    for v in bmesh.ops.create_uvsphere(bm, u_segments=18, v_segments=14, radius=1)['verts']:
        x, z, y = v.co.x, -v.co.y, v.co.z
        wide = 0.054 * (0.72 + 0.28 * smooth(y, -1, 0.35))
        v.co = to_blender((x * wide, y * 0.060, z * wide))


treats.add(lambda p: mix('#f0424e', ('#ff7f80', smooth(p.y, 0.0, 0.06) * 0.6)), strawberry)
for out in directions(34):
    if -0.8 < out.y < 0.75:
        wide = 0.054 * (0.72 + 0.28 * smooth(out.y, -1, 0.35))
        treats.bead('#ffe39a', (0.0038, 0.0058, 0.0038), (out.x * wide * 1.01, out.y * 0.060, out.z * wide * 1.01), detail=1)
for i in range(6):
    a = i * math.tau / 6
    treats.feather((0, 0.054, 0), (math.cos(a), 0.12, math.sin(a)), (0, 1, 0), 0.055, 0.030, '#62b552', light='#b7e29a', droop=0.5)
treats.cord('#6fae55', [(0, 0.052, 0), (0.004, 0.075, 0), (0.014, 0.090, 0.002)], 0.0045, tip=0.0035)

leaf = Solids()
leaf.feather((0, 0, 0), (1, 0, 0), (0, 1, 0), 0.17, 0.085, '#58a84c', light='#a9d98a', droop=0.25, steps=7)

claws = Solids()
for s in SIDES:
    for toe in (-1, 0, 1):
        x = s * 0.112 + toe * 0.028
        claws.cord('#7a5a4d', [(x, 0.030, 0.250 - abs(toe) * 0.008), (x, 0.027, 0.266 - abs(toe) * 0.008), (x, 0.016, 0.276 - abs(toe) * 0.008)], 0.0075, tip=0.002)

skin = Skin(head)
eyes = Solids()
eyes.eyes(0.094, skin.front(0.094, 0.030), 0.037)
face = Solids()
face.smile(skin, -0.052, -0.076, 0.040, 0.014, over=0.009)
face.whiskers(skin, 0.046, -0.066, 0.11, step=0.012)
nose = Solids()
nose.bead(lambda p: mix(INK, ('#7a6570', near(p, (0, 0.019, 0.014), (0.024, 0.015, 0.022), 0.1) * 0.75)), (0.037, 0.031, 0.030), (0, 0, 0))
nose.bead(WHITE, 0.0072, (0.011, 0.019, 0.022), detail=2)
nose_z = skin.front(0, -0.020) + 0.006
print('NOSE', round(nose_z, 4))

hedgehog = Animal('hedgehog')
hedgehog.add(coat.done('coat'), soft=True)
hedgehog.add(body, soft=True)
hedgehog.add(claws.done('claws'), casts=False)
hedgehog.add(treats.done('strawberry'), (0.07, 0.625, -0.13), (0.2, 0, -0.4), casts=False)
hedgehog.add(leaf.done('leaf'), (-0.13, 0.575, -0.16), (0.3, 2.2, 0.4), casts=False)
hedgehog.add(head, on=HEAD, soft=True)
hedgehog.add(fringe.done('fringe'), on=HEAD, soft=True)
hedgehog.add(ear, (-0.155, 0.115, 0.05), (0, -0.35, 0.6), on=HEAD, mirror=True, soft=True)
hedgehog.add(face.done('face'), on=HEAD, casts=False)
hedgehog.add(nose.done('nose'), (0, -0.020, nose_z), on=HEAD, casts=False)
hedgehog.add(eyes.done('eyes'), (0, 0.030, 0), on=HEAD, casts=False)
bpy.data.objects.remove(back)
hedgehog.save()
