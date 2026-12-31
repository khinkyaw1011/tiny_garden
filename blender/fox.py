import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from toolkit import *

ORANGE = '#ff9d57'
RUST = '#ee8038'
DARK = '#d96a2b'
SNOW = '#fff6ea'
COCOA = '#6d4537'
HEAD = ((-0.03, 0.33, 0.24), (0.1, 0, 0.09))

# Curled up asleep, so the left and the right side are different.
body = melt('body', [
    ((0.262, 0.195, 0.300), (0, 0.195, -0.17)),              # back
    ((0.150, 0.090, 0.230), (0, 0.300, -0.18)),              # spine
    ((0.165, 0.160, 0.185), (-0.175, 0.165, -0.24)),         # hip
    ((0.130, 0.140, 0.140), (0.135, 0.165, 0.02)),           # right shoulder
    ((0.130, 0.140, 0.140), (-0.135, 0.165, 0.02)),          # left shoulder
    ((0.165, 0.130, 0.125), (0, 0.150, 0.125)),              # chest
], triangles=1900, voxel=0.009, even=False)

paws = melt('paws', pair(lambda s: [
    ((0.050, 0.042, 0.125), (s * 0.105 - 0.03, 0.046, 0.290), (0, s * -0.25, 0)),
    *[((0.0215, 0.027, 0.032), (s * 0.090 - 0.03 + toe * 0.030, 0.032, 0.398 - abs(toe) * 0.012)) for toe in (-1, 0, 1)],
    ((0.056, 0.042, 0.095), (s * 0.240 - 0.02, 0.044, 0.010)),
    *[((0.0215, 0.026, 0.028), (s * 0.240 - 0.02 + toe * 0.030, 0.030, 0.092 - abs(toe) * 0.010)) for toe in (-1, 0, 1)],
]), triangles=1000, voxel=0.0055, soften=4, even=False)

curl = through([(0.12, 0.13, -0.40), (0.34, 0.135, -0.36), (0.45, 0.145, -0.10), (0.385, 0.135, 0.16), (0.215, 0.105, 0.335)], 40)


def thickness(t):
    return 0.044 + 0.098 * math.sin(math.pi * min(1, t * 0.90 + 0.05)) ** 0.9 * (1 - 0.25 * t)


tail = melt('tail', [(thickness(i / 40), p, (0, 0, 0), 3) for i, p in enumerate(curl)], triangles=1000, voxel=0.009, even=False)

head = melt('head', [
    ((0.248, 0.204, 0.200), (0, 0.010, -0.010)),             # skull
    ((0.070, 0.056, 0.150), (0, -0.066, 0.190)),             # snout
    ((0.040, 0.036, 0.046), (0, -0.064, 0.318)),             # tip of the snout
    ((0.060, 0.060, 0.120), (0, -0.010, 0.145)),             # bridge
    ((0.050, 0.026, 0.080), (0, -0.112, 0.200)),             # chin
    *pair(lambda s: [
        ((0.125, 0.092, 0.110), (s * 0.150, -0.080, 0.060), (0, s * 0.5, 0)),  # cheek
        ((0.060, 0.050, 0.050), (s * 0.245, -0.095, 0.015)),  # cheek tuft
        ((0.034, 0.030, 0.050), (s * 0.026, -0.086, 0.275)),  # whisker pad
    ]),
], triangles=1800, voxel=0.007, soften=8)

ear = dish('ear', lambda t: 0.168 * (1 - t) ** 0.92 + 0.012, 0.300, hollow=0.045, base=-0.035, depth=(0.034, 0.030), bend=0.03)


def tail_place(p):
    """How far along the tail this point is, from 0 to 1, and the direction of the tail there."""
    i = min(range(len(curl)), key=lambda k: (curl[k] - p).length_squared)
    return i / 40, (curl[min(i + 1, 40)] - curl[max(i - 1, 0)]).normalized()


def jagged(p, amount=0.03):
    return amount * (math.sin(p.x * 61 + p.z * 40) + math.sin(p.y * 83 - p.x * 37)) / 2


def paint_body(p, out):
    ridge = smooth(out.y, 0.55, 0.95) * smooth(p.y, 0.24, 0.34)
    chest = smooth(p.z + jagged(p), 0.05, 0.15) * (1 - smooth(p.y, 0.21, 0.29))
    low = 1 - smooth(p.y, 0.03, 0.10)
    return mix(ORANGE, (RUST, 0.45), (DARK, ridge * 0.7), (SNOW, chest), (SNOW, low * 0.5))


def paint_tail(p, out):
    t, _ = tail_place(p)
    return mix(ORANGE, (RUST, smooth(out.y, -0.2, 0.8) * 0.7), (DARK, smooth(t, 0.4, 0.68) * 0.6), (SNOW, smooth(t + jagged(p, 0.05), 0.69, 0.75)))


def paint_head(p, out):
    # White below a line that runs from the nose to the cheek tufts.
    line = -0.052 + 0.10 * abs(p.x) - 0.02 * smooth(p.z, 0.2, 0.33)
    white = 1 - smooth(p.y + jagged(p, 0.012), line - 0.012, line + 0.016)
    white *= smooth(p.z, -0.09, -0.01)
    crown = smooth(p.y, 0.08, 0.2) * (1 - smooth(p.z, 0.05, 0.17))
    return mix(ORANGE, (RUST, max(crown, smooth(-out.z, 0.2, 0.9)) * 0.8),
               (SNOW, twice(p, (0.095, 0.092, 0.17), (0.045, 0.026, 0.08), 0.2) * 0.75), (SNOW, white),
               (BLUSH, twice(p, (0.185, -0.045, 0.125), (0.055, 0.04, 0.08), 0.1) * 0.6))


def hair_head(p, out):
    length = 1.05 - 0.78 * smooth(out.z, 0.05, 0.6) - 0.3 * smooth(p.z, 0.14, 0.24)
    length += 0.75 * twice(p, (0.235, -0.09, 0.0), (0.12, 0.10, 0.12), 0.2)
    return max(0.06, length) * (1 - 0.7 * twice(p, (0.118, 0.015, 0.18), (0.075, 0.055, 0.1), 0.5))


def inside_ear(p, out):
    t = p.y / 0.265
    return smooth(out.z, 0.0, 0.5) * smooth(p.y, 0.0, 0.05) * (1 - smooth(t, 0.62, 0.85)) * (1 - smooth(abs(p.x) / (0.14 * (1 - t) + 0.01), 0.55, 0.85))


groom(body, paint_body, lambda p, out: 0.7 + 0.6 * smooth(p.y, 0.05, 0.2) + 0.5 * near(p, (0, 0.16, 0.2), (0.2, 0.15, 0.12), 0.2), lambda p, out: (p.x * 1.2, -0.35, -0.75 if p.z < 0.05 else -0.1))
groom(paws, lambda p, out: mix(COCOA, ('#8a5a47', smooth(out.y, 0.1, 0.9) * 0.5)), lambda p, out: 0.35, lambda p, out: (0, -0.1, 0.8))
groom(tail, paint_tail, lambda p, out: 1.0 + 0.9 * math.sin(math.pi * min(1, tail_place(p)[0] * 0.85 + 0.12)), lambda p, out: tail_place(p)[1] * 0.98)
groom(head, paint_head, hair_head, lambda p, out: Vector((p.x * 1.2, p.y + 0.02, p.z - 0.36)).normalized() * 0.96)
groom(ear, lambda p, out: mix(ORANGE, (RUST, 0.4), (COCOA, smooth(p.y + jagged(p, 0.02), 0.155, 0.20)), ('#ffe6d6', inside_ear(p, out))),
      lambda p, out: 0.62 - 0.42 * inside_ear(p, out), lambda p, out: (p.x * 1.5, 0.9, 0))

skin = Skin(head)
face = Solids()
for s in SIDES:
    # Closed, happy eyes: a curved line with two lashes at the end.
    lid = [(s * (0.118 + 0.044 * math.cos(a)), 0.030 - 0.036 * math.sin(a)) for a in (math.pi * k / 10 for k in range(11))]
    face.cord(INK, [(x, y, skin.front(x, y) + 0.013) for x, y in lid], 0.0082, sides=8, tip=0.0082)
    for x, y, dx, dy in ((0.160, 0.024, 0.030, -0.012), (0.152, 0.008, 0.024, -0.024)):
        z = skin.front(s * x, y) + 0.012
        face.cord(INK, [(s * x, y, z), (s * (x + dx * 0.5), y + dy * 0.6, z - 0.006), (s * (x + dx), y + dy * 0.8, z - 0.020)], 0.0052, tip=0.002)
face.smile(skin, -0.080, -0.098, 0.040, 0.012, over=0.008)
face.whiskers(skin, 0.048, -0.088, 0.15, step=0.012)

nose = Solids()
nose.bead(lambda p: mix(INK, ('#7a6570', near(p, (0, 0.017, 0.012), (0.022, 0.014, 0.02), 0.1) * 0.75)), (0.034, 0.026, 0.026), (0, 0, 0))
nose.bead(WHITE, 0.0065, (0.010, 0.017, 0.019), detail=2)
nose_z = skin.front(0, -0.048) + 0.004
print('NOSE', round(nose_z, 4))

fox = Animal('fox')
fox.add(body, soft=True)
fox.add(paws, soft=True)
fox.add(tail, soft=True)
fox.add(head, on=HEAD, soft=True)
fox.add(ear, (-0.15, 0.13, 0), (0, -0.15, 0.26), on=HEAD, mirror=True, soft=True)
fox.add(face.done('face'), on=HEAD, casts=False)
fox.add(nose.done('nose'), (0, -0.048, nose_z), on=HEAD, casts=False)
fox.save()
