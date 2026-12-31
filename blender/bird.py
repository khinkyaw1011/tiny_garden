import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from toolkit import *

BLUE = '#86c6ec'
SKY = '#b5e0f8'
DEEP = '#4f9bd0'
NAVY = '#3f83b8'
BELLY = '#fff4dc'
PEACH = '#ffd3a8'
BEAK = '#ffb347'
LEG = '#f0993f'
HEAD = ((0, 0.525, 0.025), (0, 0, 0))

body = melt('body', [
    ((0.158, 0.150, 0.165), (0, 0.225, -0.010)),             # round belly
    ((0.128, 0.120, 0.120), (0, 0.300, 0.010)),              # breast
    ((0.095, 0.075, 0.095), (0, 0.385, 0.015)),              # neck
    ((0.092, 0.080, 0.120), (0, 0.235, -0.130)),             # rump
    *pair(lambda s: [((0.048, 0.050, 0.050), (s * 0.066, 0.110, 0.010))]),  # feathered legs
], triangles=1700)

head = melt('head', [
    ((0.212, 0.200, 0.200), (0, 0.004, -0.006)),
    ((0.070, 0.060, 0.070), (0, -0.030, 0.165)),
    *pair(lambda s: [((0.105, 0.088, 0.095), (s * 0.095, -0.065, 0.070))]),
], triangles=1500)


def paint_body(p, out):
    belly = smooth(out.z + 0.25 * out.y * -1, 0.0, 0.5) * (1 - smooth(abs(p.x), 0.09, 0.145))
    low = (1 - smooth(p.y, 0.10, 0.17)) * smooth(p.z, -0.12, -0.02)
    return mix(BLUE, (DEEP, smooth(-out.z, 0.1, 0.9) * 0.65), (BELLY, max(belly, low)), (PEACH, near(p, (0, 0.335, 0.13), (0.13, 0.085, 0.11), 0.1) * 0.75))


def paint_head(p, out):
    mask = smooth(p.z, 0.0, 0.09) * (1 - smooth(p.y - 0.30 * max(0, abs(p.x) - 0.05), -0.035, 0.015))
    cap = smooth(p.y - 0.25 * p.z, 0.06, 0.15)
    return mix(BLUE, (DEEP, cap * 0.85), (DEEP, smooth(-out.z, 0.2, 0.9) * 0.45), (BELLY, mask),
               (BELLY, twice(p, (0.105, 0.095, 0.16), (0.055, 0.026, 0.09), 0.2) * 0.7),
               (BLUSH, twice(p, (0.160, -0.052, 0.125), (0.06, 0.045, 0.08), 0.1)))


groom(body, paint_body, lambda p, out: 0.45 + 0.35 * near(p, (0, 0.28, 0.13), (0.15, 0.14, 0.12), 0.2), lambda p, out: (p.x, -0.75, -0.65))
groom(head, paint_head, lambda p, out: max(0.05, 0.8 - 0.5 * smooth(out.z, 0.1, 0.7)) * (1 - 0.75 * twice(p, (0.098, 0.025, 0.18), (0.07, 0.074, 0.1), 0.55)) * (1 - 0.8 * near(p, (0, -0.03, 0.22), (0.07, 0.05, 0.07), 0.5)),
      lambda p, out: Vector((p.x, p.y + 0.03, p.z - 0.27)).normalized() * 0.96)

skin = Skin(head)
eyes = Solids()
eyes.eyes(0.098, skin.front(0.098, 0.025), 0.039)

face = Solids()
beak_z = skin.front(0, -0.030) - 0.012


def upper(bm):
    # A short round beak with a small ridge, pointing a little down.
    for v in bmesh.ops.create_uvsphere(bm, u_segments=18, v_segments=12, radius=1)['verts']:
        x, z, y = v.co.x, -v.co.y, v.co.z
        t = max(0, z)
        v.co = to_blender((x * 0.044 * (1 - 0.72 * t ** 1.3), -0.026 + (y * 0.030 if y > 0 else y * 0.010) * (1 - 0.62 * t) - 0.012 * t * t, beak_z + z * 0.078))


def lower(bm):
    for v in bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=10, radius=1)['verts']:
        x, z, y = v.co.x, -v.co.y, v.co.z
        t = max(0, z)
        v.co = to_blender((x * 0.034 * (1 - 0.6 * t), -0.040 + y * 0.014 * (1 - 0.5 * t), beak_z + z * 0.056))


face.add(lambda p: mix(BEAK, ('#ffd27a', smooth(p.y, -0.02, 0.004) * 0.7), ('#e88f2e', smooth(p.z, beak_z + 0.045, beak_z + 0.08) * 0.5)), upper)
face.add('#e58a2f', lower)

crest = Solids()
for i in range(4):
    crest.feather((0, 0.186, 0.035 - i * 0.022), (0, 0.95 - i * 0.12, -0.18 - i * 0.24), (0, 0.3, 1), 0.125 - i * 0.012, 0.050, NAVY if i % 2 else DEEP, light=SKY, droop=0.35)

tail = Solids()
for layer, (count, long, tone) in enumerate(((7, 0.265, NAVY), (6, 0.185, DEEP), (5, 0.110, BLUE))):
    for i in range(count):
        u = i - (count - 1) / 2
        tail.feather((u * 0.013, layer * 0.010 - abs(u) * 0.003, 0.02), (u * 0.115, 0.10 + layer * 0.05, -1), (u * 0.06, 1, 0.1), long - abs(u) * 0.010, 0.056, tone, light=SKY, droop=0.06)

legs = Solids()
for s in SIDES:
    x = s * 0.066
    legs.cord(LEG, [(x, 0.095, 0.010), (x, 0.055, 0.004), (x, 0.016, 0.012)], 0.0115, tip=0.0100)
    for a, long in ((-0.55, 0.056), (0, 0.064), (0.55, 0.056), (math.pi, 0.040)):
        dx, dz = math.sin(a), math.cos(a)
        legs.cord(LEG, [(x, 0.016, 0.012), (x + dx * long * 0.55, 0.016, 0.012 + dz * long * 0.55), (x + dx * long, 0.007, 0.012 + dz * long)], 0.0100, tip=0.0062)
        legs.bead('#8d5a2a', (0.004, 0.004, 0.007), (x + dx * long, 0.007, 0.012 + dz * (long + 0.003)), detail=1)


def wing(s):
    """Feathers fan out from the shoulder: outward at the tip, backward near the body."""
    part = Solids()

    def row(count, long, tones, lift, reach, spread, width):
        for i in range(count):
            t = i / (count - 1)
            a = 1.45 - t * spread
            part.feather((s * (0.012 + t * reach), lift, 0.035 - t * 0.020), (s * math.cos(a), 0, -math.sin(a)), (0, 1, 0),
                         long * (0.72 + t * 0.38), width, tones[i % len(tones)], light=SKY, droop=0.05)
    row(9, 0.250, (NAVY, DEEP), 0.000, 0.100, 1.2, 0.060)
    for layer in SIDES:
        row(8, 0.170, (DEEP, '#62abdb'), layer * 0.009, 0.095, 1.2, 0.052)
        row(7, 0.100, (BLUE, '#98d0f0'), layer * 0.017, 0.090, 1.2, 0.046)
    part.cord(BLUE, [(s * 0.004, 0, 0.022), (s * 0.05, 0, 0.040), (s * 0.115, 0, 0.022)], 0.022, sides=8, tip=0.012)
    return part.done('wingRight' if s > 0 else 'wingLeft')


bird = Animal('bird')
bird.add(body, soft=True)
bird.add(tail.done('tail'), (0, 0.255, -0.185), soft=True)
bird.add(legs.done('legs'), casts=False)
for s in SIDES:
    bird.add(wing(s), (s * 0.145, 0.27, 0.03), (-1.3, s * 1.32, -s * 0.1), casts=False)
bird.add(head, on=HEAD, soft=True)
bird.add(crest.done('crest'), on=HEAD, casts=False)
bird.add(face.done('face'), on=HEAD, casts=False)
bird.add(eyes.done('eyes'), (0, 0.025, 0), on=HEAD, casts=False)
bird.save()
