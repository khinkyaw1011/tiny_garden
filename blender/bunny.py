import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from toolkit import *

CREAM = '#fff4e6'
TAN = '#e8c19b'
WARM = '#f3d9bd'
HEAD = (0, 0.545, 0.03)

body = melt('body', [
    ((0.172, 0.160, 0.165), (0, 0.180, -0.035)),             # belly and back
    ((0.138, 0.135, 0.128), (0, 0.285, 0.010)),              # chest
    ((0.105, 0.080, 0.095), (0, 0.375, 0.015)),              # neck
    ((0.108, 0.100, 0.062), (0, 0.262, 0.094)),              # chest fluff
    *pair(lambda s: [
        ((0.088, 0.112, 0.125), (s * 0.125, 0.122, -0.040), (0.25, 0, 0)),   # thigh
        ((0.052, 0.036, 0.112), (s * 0.140, 0.037, 0.080), (0, s * 0.16, 0)),  # hind foot
        *[((0.022, 0.026, 0.028), (s * 0.156 + toe * 0.030, 0.035, 0.182 - abs(toe) * 0.010)) for toe in (-1, 0, 1)],
        ((0.046, 0.100, 0.046), (s * 0.058, 0.135, 0.130), (0.10, 0, s * 0.04)),  # front leg
        ((0.041, 0.032, 0.050), (s * 0.055, 0.036, 0.160)),  # front paw
        *[((0.0165, 0.021, 0.021), (s * 0.055 + toe * 0.024, 0.030, 0.202 - abs(toe) * 0.006)) for toe in (-1, 0, 1)],
    ]),
], triangles=2300, soften=7)

head = melt('head', [
    ((0.232, 0.218, 0.220), (0, 0.012, -0.012)),             # skull
    ((0.085, 0.100, 0.110), (0, 0.010, 0.135)),              # bridge of the nose
    ((0.050, 0.036, 0.050), (0, -0.140, 0.160)),             # chin
    *pair(lambda s: [
        ((0.128, 0.108, 0.120), (s * 0.115, -0.072, 0.065)),  # cheek
        ((0.068, 0.056, 0.066), (s * 0.044, -0.082, 0.185)),  # whisker pad
    ]),
], triangles=1700, soften=10)

tail = melt('tail', [
    (0.062, (0, 0, 0)), (0.044, (0, 0.034, -0.020)), (0.040, (0.022, -0.010, -0.030)), (0.040, (-0.022, -0.010, -0.030)),
], triangles=220, soften=14)

ear = dish('ear', lambda t: 0.074 * (0.62 + 0.42 * math.sin(math.pi * min(1, t * 0.8 + 0.12))), 0.345, hollow=0.036, bend=0.05)


def paint_body(p, out):
    belly = smooth(out.z, 0.0, 0.7) * (1 - smooth(abs(p.x), 0.06, 0.13)) * smooth(p.y, 0.05, 0.12)
    feet = (1 - smooth(p.y, 0.055, 0.085)) * smooth(p.z, -0.05, 0.05)
    back = smooth(-out.z, 0.1, 0.9) * smooth(p.y, 0.1, 0.25)
    return mix(CREAM, (WARM, back * 0.65), (WHITE, belly), (TAN, feet * 0.85),
               (WHITE, twice(p, (0.156, 0.03, 0.190), (0.065, 0.05, 0.05)) * 0.8), (WHITE, twice(p, (0.055, 0.045, 0.165), (0.055, 0.12, 0.09))))


def hair_body(p, out):
    chest = near(p, (0, 0.28, 0.13), (0.14, 0.13, 0.12), 0.2)
    return (0.32 + 0.6 * smooth(p.y, 0.03, 0.12) + 0.45 * chest) * (1 - 0.6 * twice(p, (0.055, 0.035, 0.175), (0.06, 0.06, 0.08)))


def paint_head(p, out):
    crown = smooth(p.y, 0.09, 0.22) * (1 - smooth(p.z, 0.02, 0.18))
    return mix(CREAM, (WARM, max(crown, smooth(-out.z, 0.2, 0.9)) * 0.7),
               (WHITE, near(p, (0, 0.06, 0.2), (0.05, 0.15, 0.12), 0.2) * 0.7),
               (WHITE, near(p, (0, -0.105, 0.21), (0.145, 0.085, 0.14), 0.45)),
               (WHITE, twice(p, (0.115, 0.04, 0.2), (0.066, 0.072, 0.09), 0.5) * 0.55),
               (BLUSH, twice(p, (0.185, -0.055, 0.135), (0.075, 0.055, 0.09), 0.1) * 0.75))


def hair_head(p, out):
    length = 1 - 0.7 * smooth(out.z, 0.15, 0.75) - 0.25 * near(p, (0, -0.05, 0.25), (0.09, 0.08, 0.09), 0.4)
    length += 0.35 * twice(p, (0.2, -0.1, 0.02), (0.13, 0.12, 0.14), 0.2) + 0.4 * near(p, (0, 0.22, 0.03), (0.09, 0.07, 0.11), 0.2)
    return max(0.05, length) * (1 - 0.75 * twice(p, (0.112, 0.035, 0.2), (0.075, 0.08, 0.1), 0.55))


def paint_ear(p, out):
    inside = smooth(out.z, 0.05, 0.6) * smooth(p.y, 0.03, 0.09) * (1 - smooth(p.y, 0.25, 0.31)) * (1 - smooth(abs(p.x), 0.036, 0.054))
    return mix(CREAM, (TAN, smooth(p.y / 0.33, 0.5, 0.9)), (PINK, inside))


groom(body, paint_body, hair_body, lambda p, out: (p.x * 1.5, -0.8, -0.35 if p.z < 0.08 else 0.1))
# Away from the nose, over the cheeks and the top of the head.
groom(head, paint_head, hair_head, lambda p, out: Vector((p.x, p.y + 0.05, p.z - 0.27)).normalized() * 0.95)
groom(tail, lambda p, out: mix(WHITE, (CREAM, smooth(p.y, -0.02, 0.05) * 0.6)), lambda p, out: 1.35, lambda p, out: (p.x * 3, 0.45, -0.3))
groom(ear, paint_ear, lambda p, out: 0.55 - 0.5 * smooth(out.z, 0.05, 0.6) * (1 - smooth(abs(p.x), 0.03, 0.056)), lambda p, out: (p.x * 2, 0.9, 0))

skin = Skin(head)
eyes = Solids()
eyes.eyes(0.112, skin.front(0.112, 0.035), 0.041)


def heart(bm):
    # Wide at the top and pointed at the bottom, with a small dip in the middle.
    for v in bmesh.ops.create_uvsphere(bm, u_segments=18, v_segments=12, radius=1)['verts']:
        x, z, y = v.co.x, -v.co.y, v.co.z
        dip = 0.006 * math.exp(-(x / 0.3) ** 2) * smooth(y, 0, 1)
        v.co = to_blender((x * 0.036 * (0.62 + 0.38 * smooth(y, -1, 0.5)), y * 0.023 - dip, z * 0.020))


nose = Solids()
nose.add(lambda p: mix('#f58a9e', ('#ffb6c1', smooth(p.y, 0.0, 0.02) * 0.7)), heart)

face = Solids()
face.smile(skin, -0.062, -0.090, 0.052, 0.016)
for s in SIDES:
    face.bead(WHITE, (0.0078, 0.015, 0.004), (s * 0.0074, -0.112, skin.front(0, -0.112) + 0.012), detail=2)
face.whiskers(skin, 0.066, -0.092, 0.165)

bunny = Animal('bunny')
on_head = (HEAD, (0, 0, 0))
bunny.add(body, soft=True)
bunny.add(tail, (0, 0.17, -0.20), soft=True)
bunny.add(head, on=on_head, soft=True)
bunny.add(ear, (-0.098, 0.18, -0.015), (0, 0, 0.17), on=on_head, mirror=True, soft=True)
bunny.add(face.done('face'), on=on_head, casts=False)
bunny.add(nose.done('nose'), (0, -0.043, 0.2324), on=on_head, casts=False)
bunny.add(eyes.done('eyes'), (0, 0.035, 0), on=on_head, casts=False)
bunny.save()
