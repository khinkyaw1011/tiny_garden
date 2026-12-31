import { bake, BALL, box, CONE, LONG_LEAF, MEDIUM_BALL, pick, PILL, place, range, seededRandom, SMALL_BALL, STICK, type Piece } from './bake'
import { jetty, PANEL_LENGTH, rocks } from './common'
import { door, flowerRing, IslandScene } from './islandKit'
import { onCircle, type Point } from './layout'
import { bend, leaf, limb } from './plantParts'
import { baobabTree } from './savannaPlants'
import { alongShore, stonePath } from './scenery'

/** Level 13: golden grass, flat trees, a round straw house and a water hole. */
export default function Savanna() {
  return (
    <IslandScene lawn={['#d8c25e', '#e8d47a', '#c9b550', '#b9c060', '#f0df94']} bare={BARE} blades={16000} house={hut} still={still} post={post} panel={panel} trees={[[umbrella, [-3.75, 0, -2.6]], [baobab, [3.8, 0, -2.75]], [youngUmbrella, [4.85, 0, -0.35]]]} floating={[[log, 4.9, 8.1], [log, -7.9, 5.4]]}
      drift={{ count: 90, colors: ['#ffe08a', '#fff0c0', '#ffd070'], size: 75, speed: 0.1, sway: 0.9, shape: 'light', area: [16, 4.5, 16], floor: 0.2 }} />
  )
}

/** The water hole and the camp fire. */
const BARE: [number, number, number][] = [[4.05, 1.2, 0.98], [-4.1, 1.15, 0.4]]
const THATCH = ['#e3b964', '#d3a552', '#f0cd80', '#c99a4a']
const CLAY = '#d98f63'
const DARK = '#7d4a38'

const strawRoof = (at: Point, radius: number, height: number): Piece[] => {
  const random = seededRandom(Math.round(radius * 90))
  return place([
    { shape: CONE, color: '#b98a45', size: [radius * 0.93, height, radius * 0.93], at: [0, height / 2, 0] },
    ...range(8).flatMap((row) => { const t = row / 8; const r = radius * (1 - t * 0.93); const count = Math.max(7, Math.round(r * 40)); return range(count).map((i): Piece => { const angle = (i / count) * 6.283 + random() * 0.1; return { shape: MEDIUM_BALL, color: pick(THATCH, random() * 4), size: [0.055, 0.03, 0.2 + random() * 0.05], at: [Math.sin(angle) * r * 0.95, t * height + 0.05, Math.cos(angle) * r * 0.95], turn: [Math.atan2(height, radius), angle, 0], shade: 0.35 } }) }),
    ...range(9).map((i) => ({ ...leaf(LONG_LEAF, pick(THATCH, i), 0, i * 0.7, 0.9, 0.3), at: [0, height * 0.93, 0] as Point })), { shape: STICK, color: DARK, size: [0.09, 0.05, 0.09], at: [0, height * 0.97, 0] },
  ], { at })
}
/** Triangles and dots painted around a round wall. */
const painted = (radius: number, y: number, colors: string[], from = 0.42): Piece[] => range(16).flatMap((i): Piece[] => { const angle = from + (i / 15) * (6.283 - from * 2); const at = (r: number, h: number): Point => [Math.sin(angle) * r, h, Math.cos(angle) * r]; return [{ shape: CONE, color: pick(colors, i), size: [0.085, 0.15, 0.02], at: at(radius, y), turn: [0, angle, 0] }, { shape: SMALL_BALL, color: '#fff3dc', size: [0.024, 0.024, 0.012], at: at(radius, y - 0.13), turn: [0, angle, 0] }] })
const hut = bake([
  { shape: STICK, color: '#c9a078', size: [1.08, 0.1, 1.0], at: [0, 0.04, 0] }, { shape: STICK, color: CLAY, size: [0.86, 0.9, 0.82], at: [0, 0.53, 0] }, { shape: STICK, color: '#b8683f', size: [0.875, 0.16, 0.835], at: [0, 0.17, 0] },
  ...painted(0.855, 0.7, ['#fff3dc', '#4fa8a0', '#fff3dc', '#e8553f']), ...door([0, 0.09, 0.81], [0.42, 0.52], '#7d4a38', '#fff3dc', true), ...strawRoof([0, 0.94, 0], 1.18, 1.1),
  ...[-1, 1].flatMap((s) => [{ shape: BALL, color: '#5f3a30', size: [0.1, 0.12, 0.03], at: [s * 0.56, 0.6, 0.645], turn: [0, s * 0.72, 0] } satisfies Piece]),
  // A shield with two spears beside the door.
  ...place([{ shape: BALL, color: '#e8553f', size: [0.13, 0.23, 0.03] }, { shape: BALL, color: '#fff3dc', size: [0.06, 0.18, 0.036] }, { shape: BALL, color: '#4a3530', size: [0.03, 0.08, 0.044] }], { at: [0.42, 0.42, 0.76], turn: [0, 0.5, 0.1] }),
])

/** A tree with a flat crown, like an umbrella. */
const acacia = (size: number, seed: number): Piece[] => {
  const random = seededRandom(seed)
  const crowns: [Point, number][] = [[[0, 1.98, 0], 0.98], [[0.72, 1.72, 0.2], 0.62], [[-0.75, 1.76, -0.1], 0.66], [[0.05, 1.66, 0.66], 0.5]]
  return place([
    ...bend([[0, 0, 0], [0.1, 0.55, 0], [-0.02, 1.0, 0]], 0.13, '#96694f'), ...[[-0.72, 1.7, -0.1], [0.68, 1.66, 0.18], [0.02, 1.9, 0], [0.05, 1.6, 0.6]].map((to) => limb([-0.01, 0.92, 0], to as Point, 0.07, '#96694f')), ...range(5).map((i) => limb([0, 0.13, 0], [Math.cos(i * 1.256) * 0.3, 0, Math.sin(i * 1.256) * 0.3], 0.06, '#85593f')),
    ...crowns.flatMap(([at, r]): Piece[] => [{ shape: BALL, color: '#7f9f45', size: [r, r * 0.2, r * 0.85], at, shade: 0.5 }, ...range(Math.round(r * 210)).map((): Piece => { const angle = random() * 6.283; const out = Math.sqrt(random()); return { shape: MEDIUM_BALL, color: pick(['#98b850', '#aac95f', '#bcd876', '#86a846'], random() * 4), size: [0.1, 0.055, 0.09], at: [at[0] + Math.cos(angle) * out * r, at[1] + r * 0.2 * Math.sqrt(1 - out * out) + 0.02, at[2] + Math.sin(angle) * out * r * 0.85], turn: [random() * 0.5, angle, 0], shade: 0.3 } })]),
  ], { size, turn: [0, seed, 0] })
}
const umbrella = bake(acacia(1.12, 3))
const youngUmbrella = bake(acacia(0.72, 5))
const baobab = bake(place(baobabTree(['#7fb35a', '#98c46c', '#6ca34e'], '#ffffff', 23), { size: 1.75 }))

const tuft = (at: Point, size: number, i: number): Piece[] => range(13).map((n) => ({ ...leaf(LONG_LEAF, pick(['#e8cf6a', '#d8b84f', '#f4e08f', '#c9b050'], n + i), 0, n * 2.4, 0.95 + (n % 4) * 0.13, size), at }))
const termites = (at: Point, size: number): Piece[] => place(([[0, 0.42, 0, 0.24, 0.62], [0.2, 0.25, 0.06, 0.16, 0.42], [-0.19, 0.29, 0.02, 0.17, 0.46], [0.03, 0.18, 0.2, 0.15, 0.32]] as const).flatMap(([x, y, z, r, h]): Piece[] => [{ shape: MEDIUM_BALL, color: '#c4714a', size: [r, h, r], at: [x, y, z], shade: 0.5 }, ...range(3).map((i): Piece => ({ shape: SMALL_BALL, color: '#7d4030', size: [0.026, 0.034, 0.014], at: [x + (i - 1) * r * 0.4, y + 0.02 + i * h * 0.22, z + r * 0.88] }))]), { at, size })
const pool: Piece[] = place([
  { shape: STICK, color: '#c9a068', size: [1.0, 0.03, 0.76], at: [0, 0.008, 0] }, { shape: STICK, color: '#54b8cc', size: [0.84, 0.034, 0.62], at: [0, 0.012, 0], glow: 1.05 }, { shape: STICK, color: '#86d8dd', size: [0.58, 0.04, 0.4], at: [0.05, 0.012, 0], glow: 1.05 },
  ...range(9).map((i): Piece => ({ shape: BALL, color: pick(['#d8a47c', '#c08a66', '#e6bd98'], i), size: [0.11 + (i % 3) * 0.03, 0.08, 0.1], at: [Math.cos(i * 0.62 + 2.4) * 0.92, 0.03, Math.sin(i * 0.62 + 2.4) * 0.7] })), ...[0.1, 0.75, 5.6].flatMap((angle, i) => tuft([Math.cos(angle) * 0.93, 0, Math.sin(angle) * 0.7], 0.42, i)),
], { at: [4.05, 0, 1.2], turn: [0, 0.4, 0] })
const drum = (at: Point, size: number, color: string): Piece[] => place([{ shape: CONE, color: '#9c5f42', size: [0.2, 0.5, 0.2], at: [0, 0.25, 0], turn: [Math.PI, 0, 0] }, { shape: STICK, color: '#9c5f42', size: [0.115, 0.2, 0.115], at: [0, 0.1, 0] }, { shape: STICK, color, size: [0.198, 0.1, 0.198], at: [0, 0.45, 0] }, { shape: STICK, color: '#fff0d8', size: [0.19, 0.025, 0.19], at: [0, 0.51, 0] }, ...range(9).map((i) => limb([Math.cos(i * 0.698) * 0.2, 0.46, Math.sin(i * 0.698) * 0.2], [Math.cos(i * 0.698 + 0.25) * 0.125, 0.2, Math.sin(i * 0.698 + 0.25) * 0.125], 0.008, '#fff0d8'))], { at, size })
const camp: Piece[] = place([...range(9).map((i): Piece => ({ shape: BALL, color: pick(['#b8a598', '#9c8a80'], i), size: [0.085, 0.06, 0.07], at: [Math.cos(i * 0.698) * 0.26, 0.03, Math.sin(i * 0.698) * 0.26] })), ...range(4).map((i) => limb([Math.cos(i * 1.571) * 0.18, 0.02, Math.sin(i * 1.571) * 0.18], [Math.cos(i * 1.571 + 3.1) * 0.03, 0.22, Math.sin(i * 1.571 + 3.1) * 0.03], 0.035, '#8a5a42')), ...[['#ff7a3d', 0.12, 0.36], ['#ffb03d', 0.085, 0.28], ['#ffe27a', 0.045, 0.18]].map(([color, r, h]): Piece => ({ shape: CONE, color: color as string, size: [r as number, h as number, r as number], at: [0, 0.12 + (h as number) / 2, 0.01], glow: 1.35 }))], { at: [-4.1, 0, 1.15] })
const seat = (at: Point, turn: number): Piece[] => place([{ shape: STICK, color: '#a5735a', size: [0.12, 0.62, 0.12], at: [0, 0.11, 0], turn: [0, 0, Math.PI / 2] }, ...[-1, 1].map((s): Piece => ({ shape: STICK, color: '#e6c29a', size: [0.1, 0.02, 0.1], at: [s * 0.31, 0.11, 0], turn: [0, 0, Math.PI / 2] }))], { at, turn: [0, turn, 0] })
const aloe = (at: Point, size: number): Piece[] => [...range(14).map((n) => ({ ...leaf(LONG_LEAF, pick(['#6fa88a', '#86bd9c', '#9cd0ae'], n), 0, n * 2.4, 0.5 + (n % 3) * 0.25, size * 0.5), at })), limb(at, [at[0], size * 0.75, at[2]], 0.016, '#a87a5a'), ...range(10).map((n): Piece => ({ shape: PILL, color: pick(['#ff7a4a', '#ff9a5a'], n), size: [0.016 * size, 0.024 * size, 0.016 * size], at: [at[0] + Math.cos(n * 2.4) * 0.035 * size, size * (0.5 + n * 0.028), at[2] + Math.sin(n * 2.4) * 0.035 * size], turn: [0, 0, Math.PI] }))]

const still = bake([
  ...jetty({ planks: ['#d9ac74', '#cc9e66', '#e6bd88'], beam: '#a5744f', post: '#96694f', cap: '#fff0d8' }), ...stonePath(['#e6c29a', '#d8ae84', '#f0d2b0']), ...pool, ...camp, ...seat([-4.2, 0, 1.72], 0.15), ...seat([-4.62, 0, 0.95], 1.4),
  ...drum([-1.48, 0, -2.65], 0.95, '#e8553f'), ...drum([-1.88, 0, -2.85], 0.75, '#4fa8a0'), ...termites([-2.35, 0, -4.35], 1.15), ...termites([-4.95, 0, -0.75], 0.8), ...termites([3.6, 0, 2.95], 0.62),
  ...rocks([2.2, 0, -4.45], 1.25, 3, ['#d8a47c', '#c08a66', '#e6bd98']), ...rocks([1.6, 0, -2.65], 0.6, 6, ['#d8a47c', '#c08a66', '#e6bd98']), ...aloe([-3.45, 0, 2.65], 0.8), ...aloe([-3.95, 0, 2.25], 0.65), ...aloe([4.55, 0, 2.2], 0.7), ...aloe([2.65, 0, -4.2], 0.8),
  ...range(34).flatMap((i) => tuft(onCircle(0.42 + i * 0.17, 4.75 + ((i * 0.37) % 1) * 0.65), 0.3 + ((i * 0.61) % 1) * 0.17, i)), ...flowerRing(['#ff8f4a', '#fff3dc', '#ffc93d'], '#a8a84a', { count: 24, seed: 33 }),
  ...alongShore(13, (at, i) => (i % 2 ? rocks(at, 0.85, i + 2, ['#d8a47c', '#c08a66', '#e6bd98']) : tuft(at, 0.5, i))),
])
const post = bake([{ shape: STICK, color: '#96694f', size: [0.055, 0.66, 0.055], at: [0, 0.33, 0], turn: [0, 0, 0.03] }, { shape: STICK, color: '#f0cd80', size: [0.066, 0.09, 0.066], at: [0, 0.45, 0] }, { shape: CONE, color: '#85593f', size: [0.055, 0.12, 0.055], at: [0, 0.71, 0] }])
const panel = bake([...[0.16, 0.45].map((y) => limb([-PANEL_LENGTH / 2, y, 0], [PANEL_LENGTH / 2, y + 0.02, 0], 0.028, '#a5735a')), ...range(8).map((i) => limb([(i - 3.5) * (PANEL_LENGTH / 8.3), 0.02, 0.03], [(i - 3.5) * (PANEL_LENGTH / 8.3) + ((i % 3) - 1) * 0.04, 0.55 + (i % 3) * 0.05, 0.03], 0.02, pick(['#b98263', '#a5735a', '#c9967a'], i)))])
const log = bake([{ shape: STICK, color: '#a5735a', size: [0.16, 1.1, 0.16], turn: [Math.PI / 2, 0, 0], at: [0, 0, 0] }, ...[-1, 1].map((s): Piece => ({ shape: STICK, color: '#e6c29a', size: [0.135, 0.02, 0.135], at: [0, 0, s * 0.55], turn: [Math.PI / 2, 0, 0] })), limb([0, 0.1, 0.1], [0.16, 0.34, 0.16], 0.03, '#a5735a'), ...range(4).map((i) => ({ ...leaf(LONG_LEAF, '#aac95f', 0, i * 1.57, 0.4, 0.16), at: [0.16, 0.33, 0.16] as Point })), box([0.1, 0.05, 0.1], '#aac95f', [0, 0.16, -0.25], undefined, 0.02)])
