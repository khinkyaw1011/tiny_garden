import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from toolkit import *

GREY = '#cbc3d9'
DEEP = '#b3a8c8'
LIGHT = '#f8f3fa'
SKIN = '#f7adb8'
HEAD = (0, 0.465, 0.03)

body = melt('body', [
    ((0.150, 0.150, 0.150), (0, 0.170, -0.015)),             # belly and back
    ((0.112, 0.120, 0.105), (0, 0.260, 0.020)),              # chest
    ((0.085, 0.060, 0.080), (0, 0.325, 0.020)),              # neck
    *pair(lambda s: [
        ((0.075, 0.092, 0.100), (s * 0.112, 0.100, 0.000)),  # thigh
        ((0.034, 0.058, 0.036), (s * 0.092, 0.240, 0.085), (0.5, 0, s * 0.3)),  # upper arm
        ((0.026, 0.026, 0.056), (s * 0.068, 0.204, 0.140), (0.1, -s * 0.5, 0)),  # lower arm
    ]),
], triangles=1900)

paws = melt('paws', [
    *pair(lambda s: [
        ((0.036, 0.019, 0.068), (s * 0.095, 0.022, 0.100), (0, s * 0.18, 0)),
        *[((0.0125, 0.012, 0.024), (s * 0.109 + toe * 0.024, 0.017, 0.166 - abs(toe) * 0.008), (0, toe * 0.25, 0)) for toe in (-1, 0, 1)],
        ((0.020, 0.018, 0.024), (s * 0.044, 0.200, 0.186)),
        *[((0.0075, 0.0075, 0.017), (s * 0.034 + toe * 0.011, 0.203 + toe * s * 0.007, 0.207), (0, -s * 0.5, 0)) for toe in (-1, 0, 1)],
    ]),
], triangles=700, voxel=0.0034, soften=3)

head = melt('head', [
    ((0.212, 0.198, 0.196), (0, 0.008, -0.010)),             # skull
    ((0.082, 0.074, 0.120), (0, -0.045, 0.145)),             # snout
    ((0.042, 0.038, 0.050), (0, -0.050, 0.236)),             # tip of the snout
    ((0.040, 0.026, 0.045), (0, -0.112, 0.165)),             # chin
    *pair(lambda s: [
        ((0.108, 0.090, 0.100), (s * 0.100, -0.070, 0.060)),  # cheek
        ((0.044, 0.038, 0.050), (s * 0.034, -0.076, 0.198)),  # whisker pad
    ]),
], triangles=1700, soften=8)

ear = dish('ear', lambda t: 0.142, 0.290, hollow=0.034, base=-0.030, depth=(0.026, 0.020), segments=(20, 16))


def paint_body(p, out):
    belly = smooth(out.z, -0.05, 0.55) * (1 - smooth(abs(p.x), 0.075, 0.125))
    back = smooth(-out.z, 0.1, 0.9)
    return mix(GREY, (DEEP, back * 0.55), (LIGHT, belly), (LIGHT, twice(p, (0.05, 0.2, 0.18), (0.05, 0.05, 0.05)) * 0.6))


def paint_head(p, out):
    muzzle = near(p, (0, -0.095, 0.2), (0.12, 0.062, 0.17), 0.5)
    crown = smooth(p.y, 0.08, 0.2) * (1 - smooth(p.z, 0.02, 0.17))
    return mix(GREY, (DEEP, max(crown, smooth(-out.z, 0.2, 0.9)) * 0.55), (LIGHT, muzzle),
               (LIGHT, twice(p, (0.105, -0.095, 0.1), (0.09, 0.075, 0.12), 0.2)),
               (LIGHT, twice(p, (0.1, 0.06, 0.18), (0.055, 0.06, 0.09), 0.3) * 0.45),
               (BLUSH, twice(p, (0.162, -0.045, 0.12), (0.065, 0.05, 0.085), 0.1) * 0.75))


def hair_head(p, out):
    length = 1 - 0.72 * smooth(out.z, 0.1, 0.7) - 0.25 * near(p, (0, -0.05, 0.25), (0.09, 0.08, 0.11), 0.4)
    length += 0.3 * twice(p, (0.18, -0.09, 0.02), (0.13, 0.11, 0.13), 0.2) + 0.55 * near(p, (0, 0.2, 0.05), (0.07, 0.07, 0.09), 0.2)
    return max(0.05, length) * (1 - 0.75 * twice(p, (0.096, 0.03, 0.18), (0.07, 0.074, 0.1), 0.55))


def inside_ear(p, out):
    return smooth(out.z, 0.0, 0.5) * (1 - smooth(math.hypot(p.x, p.y - 0.112) / 0.142, 0.72, 0.92))


groom(body, paint_body, lambda p, out: 0.35 + 0.6 * smooth(p.y, 0.02, 0.11) - 0.45 * twice(p, (0.055, 0.2, 0.17), (0.06, 0.05, 0.06)),
      lambda p, out: (p.x * 1.5, -0.8, -0.3 if p.z < 0.08 else 0.1))
groom(head, paint_head, hair_head, lambda p, out: Vector((p.x, p.y + 0.04, p.z - 0.29)).normalized() * 0.95)
groom(ear, lambda p, out: mix(GREY, (DEEP, smooth(p.y, 0.1, 0.25) * 0.4), (SKIN, inside_ear(p, out)), ('#ffcfd5', near(p, (0, 0.09, 0.0), (0.07, 0.08, 0.1), 0.1) * inside_ear(p, out) * 0.8)),
      lambda p, out: 0.5 * (1 - inside_ear(p, out)), lambda p, out: (p.x * 4, (p.y - 0.08) * 5, 0))
paws_paint = lambda p, out: mix(SKIN, ('#ffc9d0', smooth(out.y, 0.2, 0.9) * 0.5))
groom(paws, paws_paint, lambda p, out: 0, lambda p, out: (0, 0, 0))

skin = Skin(head)
eyes = Solids()
eyes.eyes(0.096, skin.front(0.096, 0.030), 0.038)

nose = Solids()
nose.bead(lambda p: mix('#f27f96', ('#ffb3c0', smooth(p.y, 0.0, 0.02) * 0.8)), (0.027, 0.022, 0.021), (0, 0, 0))

face = Solids()
face.smile(skin, -0.064, -0.084, 0.036, 0.013, over=0.008)
for s in SIDES:
    face.bead(WHITE, (0.0062, 0.012, 0.0035), (s * 0.0060, -0.101, skin.front(0, -0.101) + 0.009), detail=2)
face.whiskers(skin, 0.046, -0.078, 0.17, step=0.013)

tail = Solids()
curl = through([(0, 0, 0.03), (0.01, -0.03, -0.08), (0.09, -0.045, -0.18), (0.22, -0.035, -0.20), (0.31, 0.03, -0.12), (0.29, 0.10, -0.05), (0.235, 0.105, -0.075)], 30)
tail.cord(lambda p: mix('#f3a4b1', ('#ffc4cb', 0.4 * smooth(p.y, -0.02, 0.08))), curl, 0.0185, sides=8, tip=0.0065)

seed = Solids()


def pumpkin_seed(bm):
    for v in bmesh.ops.create_uvsphere(bm, u_segments=14, v_segments=10, radius=1)['verts']:
        x, z, y = v.co.x, -v.co.y, v.co.z
        v.co = to_blender((x * 0.030 * (1 - 0.35 * smooth(y, -0.2, 1)), y * 0.046, z * 0.012))


seed.add(lambda p: mix('#ffefc4', ('#e9c98d', smooth(math.hypot(p.x / 0.030, p.y / 0.046), 0.62, 0.95) * 0.7)), pumpkin_seed)

mouse = Animal('mouse')
on_head = (HEAD, (0, 0, 0))
mouse.add(body, soft=True)
mouse.add(paws, soft=True)
mouse.add(seed.done('seed'), (0, 0.222, 0.216), (0.15, 0, 0.2), casts=False)
mouse.add(tail.done('tail'), (0, 0.08, -0.13), soft=True)
mouse.add(head, on=on_head, soft=True)
mouse.add(ear, (-0.165, 0.10, -0.02), (0, 0, 0.62), on=on_head, mirror=True, soft=True)
mouse.add(face.done('face'), on=on_head, casts=False)
mouse.add(nose.done('nose'), (0, -0.046, skin.front(0, -0.046) + 0.003), on=on_head, casts=False)
print('NOSE', round(skin.front(0, -0.046) + 0.003, 4))
mouse.add(eyes.done('eyes'), (0, 0.030, 0), on=on_head, casts=False)
mouse.save()
