import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from toolkit import *

LILAC = '#cbb8f6'
VIOLET = '#a98ae0'
BUTTER = '#fff0b8'
RIM = '#5f4390'
CREAM = '#fff8df'
HEAD = ((0, 0.26, 0.02), (0, 0, 0))

body = melt('body', [
    ((0.066, 0.070, 0.064), (0, 0.070, 0)),                  # chest
    *[((0.053 - i * 0.0065, 0.030, 0.053 - i * 0.0065), (0, 0.010 - i * 0.040, -0.004 - i * 0.009)) for i in range(5)],
    ((0.036, 0.040, 0.036), (0, 0.125, 0.006)),              # neck
], triangles=900, voxel=0.005, soften=4)

head = melt('head', [
    ((0.165, 0.152, 0.148), (0, 0.002, -0.004)),
    ((0.045, 0.034, 0.040), (0, -0.042, 0.118)),
    *pair(lambda s: [((0.080, 0.064, 0.070), (s * 0.075, -0.052, 0.055))]),
], triangles=1200, voxel=0.006)


def paint_body(p, out):
    stripe = smooth(math.sin((p.y - 0.03) * 78.5), -0.25, 0.25) * (1 - smooth(p.y, 0.0, 0.03))
    return mix(BUTTER, (VIOLET, stripe * 0.9), ('#ffdf8f', smooth(-out.z, 0, 0.9) * 0.4 * smooth(p.y, 0.02, 0.05)))


def paint_head(p, out):
    return mix(LILAC, (VIOLET, max(smooth(p.y, 0.06, 0.14) * (1 - smooth(p.z, 0.03, 0.12)), smooth(-out.z, 0.2, 0.9)) * 0.55),
               ('#f3ebff', near(p, (0, -0.05, 0.13), (0.10, 0.055, 0.09), 0.2)),
               (WHITE, twice(p, (0.07, 0.045, 0.12), (0.045, 0.04, 0.07), 0.3) * 0.4),
               (BLUSH, twice(p, (0.118, -0.034, 0.088), (0.05, 0.036, 0.065), 0.1)))


groom(body, paint_body, lambda p, out: 0.5 + 0.75 * near(p, (0, 0.10, 0.02), (0.08, 0.06, 0.08), 0.3), lambda p, out: (p.x * 2, -0.7, 0.2))
groom(head, paint_head, lambda p, out: max(0.05, 0.75 - 0.5 * smooth(out.z, 0.1, 0.7) + 0.6 * near(p, (0, 0.15, 0.02), (0.06, 0.05, 0.07), 0.2)) * (1 - 0.75 * twice(p, (0.070, 0.015, 0.13), (0.055, 0.058, 0.08), 0.55)),
      lambda p, out: Vector((p.x, p.y + 0.02, p.z - 0.19)).normalized() * 0.95)

skin = Skin(head)
eyes = Solids()
eyes.eyes(0.070, skin.front(0.070, 0.015), 0.032)
face = Solids()
face.smile(skin, -0.040, -0.046, 0.028, 0.013, over=0.008, radius=0.0034)
for s in SIDES:
    feeler = through([(s * 0.045, 0.125, 0.03), (s * 0.060, 0.205, 0.055), (s * 0.105, 0.270, 0.070), (s * 0.158, 0.272, 0.066), (s * 0.166, 0.232, 0.062)], 18)
    face.cord(RIM, feeler, 0.0064, tip=0.0050)
    face.bead(lambda p: mix('#ff9cc2', ('#ffd0e0', smooth(p.y, 0.225, 0.245) * 0.8)), 0.022, feeler[-1])

legs = Solids()
for s in SIDES:
    for i in range(3):
        y = 0.075 - i * 0.034
        legs.cord(RIM, through([(s * 0.035, y, 0.035), (s * 0.085, y + 0.006, 0.075), (s * 0.072, y - 0.050, 0.105), (s * 0.082, y - 0.060, 0.118)], 9), 0.0052, sides=5, tip=0.003)

FORE = [(0.0, 0.015), (0.055, 0.130), (0.140, 0.265), (0.245, 0.362), (0.330, 0.392), (0.378, 0.350), (0.374, 0.262), (0.350, 0.172), (0.300, 0.086), (0.215, 0.026), (0.100, -0.004), (0.0, -0.010)]
HIND = [(0.0, 0.0), (0.110, 0.012), (0.215, 0.004), (0.282, -0.044), (0.296, -0.118), (0.262, -0.190), (0.216, -0.236), (0.186, -0.300), (0.150, -0.262), (0.110, -0.215), (0.052, -0.120), (0.0, -0.022)]


def wing(part, s, outline, root, z, inner, main, outer, spot):
    """One wing: a soft middle, thin veins, a dark rim with pearls, and an eye spot."""
    slices, rings = 66, 20
    edge = [Vector(p) for p in ((q.x, q.y) for q in through([(x, y, 0) for x, y in outline], slices))]
    root = Vector(root)
    rows, tints = [], []
    for r in range(rings + 1):
        t = 1 - (1 - r / rings) ** 1.25
        row, colors = [], []
        for k, e in enumerate(edge):
            u = k / slices
            scallop = 1 + 0.018 * math.cos(u * math.pi * 16) * smooth(t, 0.7, 1) * smooth(math.sin(u * math.pi), 0.3, 0.7)
            p = root + (e - root) * (t * scallop)
            vein = 1 - smooth(abs((u * 8) % 1 - 0.5) * 2, 0.0, 0.16)
            row.append((s * p.x, p.y, z + math.sin(t * math.pi) * 0.020 + vein * 0.003 * smooth(t, 0.05, 0.3)))
            # The rim is a dark band along the far edge that gets thin near the body.
            far = smooth(math.sin(u * math.pi), 0.12, 0.55)
            rim = smooth(t, 0.80 - 0.02 * vein, 0.845) * far + smooth(t, 0.955, 0.985) * (1 - far)
            away = (p - Vector(spot)).length
            pearl = (1 - smooth(math.hypot(((u * 16) % 1 - 0.5) * 0.105, t - 0.915), 0.020, 0.030)) * far
            colors.append(mix(inner, (main, smooth(t, 0.05, 0.55)), (outer, smooth(t, 0.45, 0.85)), (RIM, vein * 0.34 * smooth(t, 0.08, 0.2)),
                              (CREAM, 1 - smooth(away, 0.036, 0.042)), ('#7fb4ee', 1 - smooth(away, 0.025, 0.030)), (RIM, 1 - smooth(away, 0.013, 0.018)),
                              (RIM, rim), (CREAM, pearl)))
        rows.append(row)
        tints.append(colors)
    part.sheet(rows, tints)


def wings(s):
    part = Solids()
    wing(part, s, HIND, (0.012, -0.012), -0.014, '#fffbe0', '#ffe08f', '#ffb163', (0.205, -0.115))
    wing(part, s, FORE, (0.012, 0.004), 0.0, '#fff0f5', '#ffb3d1', '#ff86b8', (0.262, 0.262))
    return part.done('wingRight' if s > 0 else 'wingLeft', recalculate=False)


butterfly = Animal('butterfly')
butterfly.add(body, soft=True)
butterfly.add(legs.done('legs'), casts=False)
for s in SIDES:
    butterfly.add(wings(s), (0, 0.07, -0.045), (0, -s * 0.3, 0), casts=False)
butterfly.add(head, on=HEAD, soft=True)
butterfly.add(face.done('face'), on=HEAD, casts=False)
butterfly.add(eyes.done('eyes'), (0, 0.015, 0), on=HEAD, casts=False)
butterfly.save()
