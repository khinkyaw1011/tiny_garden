import { LEAF, leafShape, leafyBall, LONG_LEAF, MEDIUM_BALL, pick, PILL, place, range, seededRandom, SMALL_BALL, STICK, type Piece } from './bake'
import { CROWN, ON_CROWN, youngTree } from './farmPlants'
import { directions, FUR_BALL } from './fur'
import type { Point } from './layout'
import { bend, leaf, limb } from './plantParts'

/** The plants of the koala woods. `open` is full bloom, otherwise the bud. */

export const GUMS = ['#7fae98', '#93c0a6', '#6a9c88', '#a9cfb4']

/** A spray of fluffy yellow balls. */
const pompoms = (from: Point, angle: number, count: number, open: boolean): Piece[] => range(count).flatMap((i): Piece[] => {
  const t = (i + 1) / count
  const at: Point = [from[0] + Math.cos(angle) * 0.24 * t + (i % 2 ? 0.035 : -0.035) * Math.sin(angle), from[1] + 0.1 * t - 0.16 * t * t + (i % 2) * 0.03, from[2] + Math.sin(angle) * 0.24 * t + (i % 2 ? 0.035 : -0.035) * Math.cos(angle)]
  const size = open ? 0.047 : 0.022
  return [{ shape: FUR_BALL, color: open ? '#ffd02e' : '#c4d46a', size, at }, ...(open ? directions(14).map((out, n): Piece => ({ shape: SMALL_BALL, color: pick(['#ffe27a', '#ffc21f'], n), size: 0.013, at: [at[0] + out.x * size, at[1] + out.y * size, at[2] + out.z * size] })) : [])]
})
export const wattle = (open: boolean): Piece[] => {
  const top = open ? 0.78 : 0.52
  return [
    ...bend([[0, 0, 0], [0.03, top * 0.5, 0], [0, top, 0]], 0.03, '#9a7a5a'), ...range(open ? 17 : 10).map((i) => leaf(LONG_LEAF, pick(GUMS, i), 0.16 + (i / 17) * top * (open ? 0.9 : 1.2), i * 2.4, 0.5, 0.37, 0.02)),
    ...range(open ? 10 : 5).flatMap((i) => { const a = i * 2.4; const y = top * (0.42 + (i / 10) * (open ? 0.66 : 0.9)); return [limb([0, y - 0.04, 0], [Math.cos(a) * 0.1, y, Math.sin(a) * 0.1], 0.01, '#9a7a5a'), ...pompoms([Math.cos(a) * 0.08, y, Math.sin(a) * 0.08], a, open ? 6 : 4, open)] }),
  ]
}

const brush = (at: Point, size: number, turn: Point): Piece[] => place([
  { shape: STICK, color: '#8a6a4a', size: [0.03, 1, 0.03], at: [0, 0.5, 0] },
  ...range(11).flatMap((row) => range(12).map((i): Piece => { const a = ((i + (row % 2) / 2) / 12) * Math.PI * 2; return { shape: PILL, color: pick(['#f0383f', '#ff5a52', '#d92c3c'], i + row), size: [0.0145, 0.062, 0.0145], at: [Math.cos(a) * 0.14, 0.1 + row * 0.075, Math.sin(a) * 0.14], turn: [Math.sin(a) * 1.35, 0, -Math.cos(a) * 1.35], shade: 0.12 } })),
  ...range(5).flatMap((row) => range(9).map((i): Piece => { const a = (i / 9 + row * 0.06) * Math.PI * 2; return { shape: SMALL_BALL, color: '#ffe27a', size: 0.019, at: [Math.cos(a) * 0.262, 0.16 + row * 0.15, Math.sin(a) * 0.262] } })),
  ...range(5).map((i) => leaf(LEAF, pick(['#8fc48f', '#7ab582'], i), 0.92, i * 1.256, 1.0, 0.3, 0.02)),
], { at, size, turn })
export const bottlebrush = (open: boolean): Piece[] => {
  const top = open ? 0.52 : 0.46
  return [
    ...bend([[0, 0, 0], [0.02, top * 0.6, 0], [0, top, 0]], 0.03, '#8a6a4a'), ...range(open ? 20 : 12).map((i) => leaf(LEAF, pick(['#6fa87a', '#86bb8a', '#5d9669'], i), 0.06 + i * 0.022, i * 2.4, 0.45, 0.33, 0.02)),
    ...(open
      ? [...brush([0, top - 0.06, 0], 0.6, [0.12, 0, 0]), limb([0, 0.24, 0], [0.22, 0.4, 0.08], 0.02, '#8a6a4a'), ...brush([0.2, 0.38, 0.08], 0.42, [0.3, 0, -0.6]), limb([0, 0.22, 0], [-0.22, 0.36, 0.1], 0.02, '#8a6a4a'), ...brush([-0.2, 0.34, 0.1], 0.4, [0.3, 0, 0.6])]
      : range(3).flatMap((n) => range(7).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#e0686a', '#c9d48a'], i), size: 0.028, at: [(n - 1) * 0.13 + Math.cos(i * 2.4) * 0.03, top - Math.abs(n - 1) * 0.08 + i * 0.024, 0.02 + Math.sin(i * 2.4) * 0.03] })))),
  ]
}

const BRACT = leafShape({ width: 0.42, droop: 0.4, fold: 0.14, steps: 5, point: 1 })
/** A red flower like a crown, built from small hooks. */
const crown = (at: Point, size: number, turn: Point): Piece[] => place([
  ...range(12).map((i) => leaf(BRACT, pick(['#d92f45', '#ee4a58'], i), 0, i * 0.524, 0.12 + (i % 2) * 0.2, 0.92 - (i % 2) * 0.12, 0.12)),
  { shape: MEDIUM_BALL, color: '#c4243c', size: [0.36, 0.4, 0.36], at: [0, 0.24, 0] },
  ...directions(95).filter((out) => out.y > -0.1).map((out, i): Piece => ({ shape: PILL, color: pick(['#ff5a62', '#e8364a', '#ff7f7a'], i), size: [0.032, 0.055, 0.032], at: [out.x * 0.38, 0.25 + out.y * 0.42, out.z * 0.38], turn: [out.z * 1.2, 0, -out.x * 1.2], shade: 0.2 })),
], { at, size, turn })
export const waratah = (open: boolean): Piece[] => {
  const top = open ? 0.62 : 0.48
  return [
    ...bend([[0, 0, 0], [-0.02, top * 0.5, 0], [0, top, 0.02]], 0.032, '#8f7a55'), ...range(open ? 16 : 10).map((i) => leaf(BRACT, pick(['#5f9a68', '#74ad78', '#4f8a5c'], i), 0.06 + i * 0.032, i * 2.4, 0.5, 0.36, 0.02)),
    ...(open ? [...crown([0, top - 0.02, 0.03], 0.36, [0.4, 0, 0]), limb([0, 0.24, 0], [0.27, 0.4, 0.12], 0.022, '#8f7a55'), ...crown([0.27, 0.39, 0.12], 0.23, [0.5, 0, -0.4])] : [{ shape: MEDIUM_BALL, color: '#d93a4c', size: [0.08, 0.11, 0.08], at: [0, top + 0.07, 0.02] } satisfies Piece, ...range(6).map((i) => leaf(BRACT, '#7ab37c', top - 0.02, i * 1.047, 1.15, 0.2, 0.04))]),
  ]
}

const GUM_LEAF = leafShape({ width: 0.24, droop: -0.5, fold: 0.08, steps: 5, point: 0.8 })
/** Hanging leaves on a pale trunk. Used big in the scenery too. */
export const gumTree = (leaves: string[], seed: number, flowers: boolean): Piece[] => {
  const random = seededRandom(seed)
  return [
    ...youngTree('#efe2d2', 0.68, 0.065), ...range(6).map((i): Piece => ({ shape: PILL, color: pick(['#c9ae96', '#d9b8a0', '#b5a59a'], i), size: [0.022, 0.05, 0.012], at: [Math.cos(i * 2.4) * 0.052, 0.12 + i * 0.075, Math.sin(i * 2.4) * 0.052], turn: [0, -i * 2.4 + 1.57, 0.2] })),
    ...CROWN.flatMap(([at, r]) => leafyBall(at, r * 0.88, leaves, Math.round(r * 130), random, 0.14)),
    ...range(60).map((i): Piece => { const [center, r] = pick(CROWN, i); const a = i * 2.4; const y = 0.8 - ((i * 0.31) % 1.4); const ring = Math.sqrt(Math.max(0, 1 - y * y)); return { ...leaf(GUM_LEAF, pick(leaves, i), 0, a, -0.55 + y * 0.4, 0.23), at: [center[0] + Math.cos(a) * ring * r * 0.92, center[1] + y * r, center[2] - Math.sin(a) * ring * r * 0.92], shade: 0.35 } }),
    ...(flowers ? ON_CROWN.flatMap((at, i): Piece[] => [...directions(16).filter((out) => out.y < 0.5).map((out): Piece => ({ shape: PILL, color: pick(['#fff0f4', '#ff9fb4'], i), size: [0.0055, 0.024, 0.0055], at: [at[0] + out.x * 0.035, at[1] - 0.03 + out.y * 0.035, at[2] + 0.03 + out.z * 0.035], turn: [out.z * 1.3, 0, -out.x * 1.3] })), { shape: MEDIUM_BALL, color: '#a9b87a', size: [0.027, 0.03, 0.027], at: [at[0], at[1] + 0.008, at[2] + 0.03] }]) : []),
  ]
}
export const eucalyptus = (open: boolean): Piece[] => place(gumTree(open ? GUMS : ['#a9d4b0', '#c0e0bf'], 95, open), { size: open ? 1.02 : 0.72 })
