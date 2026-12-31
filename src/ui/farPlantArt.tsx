import type { ReactNode } from 'react'

/** Pictures of the plants that grow from level 11 on, drawn on a square of 48 by 48. */

const LEAF = '#8cc98c'
const DARK = '#7dbb7f'
const times = (count: number, draw: (i: number) => ReactNode) => Array.from({ length: count }, (_, i) => draw(i))

const Stem = ({ d = 'M24 24v21', color = DARK, width = 3 }: { d?: string; color?: string; width?: number }) => <path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" fill="none" />
const Leaves = ({ color = LEAF }: { color?: string }) => <path d="M24 44c-8 0-12-5-13-11 8 0 12 4 13 11Zm0 0c8 0 12-5 13-11-8 0-12 4-13 11Z" fill={color} />
/** Petals around the point x, y. */
const Petals = ({ x = 24, y = 18, count, reach, rx, ry, colors, from = 0 }: { x?: number; y?: number; count: number; reach: number; rx: number; ry: number; colors: string[]; from?: number }) =>
  times(count, (i) => <ellipse key={i} cx={x} cy={y - reach} rx={rx} ry={ry} fill={colors[i % colors.length]} transform={`rotate(${from + (i * 360) / count} ${x} ${y})`} />)
const Dots = ({ at, r, color }: { at: [number, number][]; r: number; color: string }) => at.map(([x, y]) => <circle key={`${x}/${y}`} cx={x} cy={y} r={r} fill={color} />)
/** A round tree. */
const Tree = ({ leaves, light, trunk = '#b98a6a' }: { leaves: string; light: string; trunk?: string }) => (
  <>
    <path d="M21 28h6l2 17H19Z" fill={trunk} />
    <path d="M24 4c7 0 11 4 12 8 6 1 8 6 7 10-1 5-6 8-11 7-4 3-12 3-16 0-5 1-10-2-11-7-1-4 1-9 7-10 1-4 5-8 12-8Z" fill={leaves} />
    <path d="M15 14c2-5 8-7 12-5-4 1-6 3-7 6-3-1-4-1-5-1Zm17 3c4 0 6 2 6 5-2-1-4-1-6 0Z" fill={light} />
  </>
)
const Star = ({ x, y, r, color = '#ffe07a' }: { x: number; y: number; r: number; color?: string }) => (
  <path d={`M${Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; const d = i % 2 ? r * 0.48 : r; return `${(x + Math.sin(a) * d).toFixed(1)} ${(y - Math.cos(a) * d).toFixed(1)}` }).join('L')}Z`} fill={color} stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
)
const Pumpkin = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    <ellipse cx={x} cy={y} rx={r * 1.15} ry={r} fill="#ffa552" /><ellipse cx={x} cy={y} rx={r * 0.5} ry={r} fill="#ffb873" /><path d={`M${x} ${y - r}v${-r * 0.45}`} stroke="#8fae6a" strokeWidth="2" strokeLinecap="round" />
    <Dots at={[[x - r * 0.45, y - r * 0.15], [x + r * 0.45, y - r * 0.15]]} r={r * 0.17} color="#7a4a34" /><path d={`M${x - r * 0.45} ${y + r * 0.35}q${r * 0.45} ${r * 0.4} ${r * 0.9} 0`} stroke="#7a4a34" strokeWidth="1.3" strokeLinecap="round" fill="none" />
  </>
)

export const farPlantArt = {
  turnip: (
    <>
      <path d="M24 19c-4-7-9-9-14-8 1 6 7 9 14 8Zm0 0c-2-8 0-13 3-16 4 5 2 11-3 16Zm0 0c4-7 9-9 14-8-1 6-7 9-14 8Z" fill={LEAF} />
      <path d="M8 27c0-7 7-10 16-10s16 3 16 10c0 8-9 13-14 14l-2 5-2-5C17 40 8 35 8 27Z" fill="#fff6ee" /><path d="M8 27c0-7 7-10 16-10s16 3 16 10c-5 3-9 0-16 0s-11 3-16 0Z" fill="#c58fd9" /><path d="M14 23c2-2 5-3 8-3" stroke="#e0bdec" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  tomato: (
    <>
      <Stem d="M24 46C22 34 25 20 23 6M23 20c-5 0-8 1-10 4m10-9c5 0 8 1 11 4m-10 9c4 0 7 1 9 4" /><path d="M23 9C18 9 14 7 12 3c6-1 10 1 11 6Zm1 3c4 0 8-2 10-6-5-1-9 1-10 6Zm-1 24c-5 0-9-2-11-6 6-1 10 1 11 6Z" fill={LEAF} />
      <Dots at={[[13, 27], [35, 22], [33, 36]]} r={6.5} color="#f2726b" /><Dots at={[[11, 25], [33, 20], [31, 34]]} r={1.6} color="#ffc4bd" /><path d="M10 21.5 13 23l3-1.5m16-5.5 3 1.5 3-1.5m-8 14 3 1.5 3-1.5" stroke={DARK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </>
  ),
  wheat: (
    <>
      <Stem d="M24 45V16M21 45C19 34 15 27 12 23M27 45c2-11 6-18 9-22" color="#d9b45a" width={2.4} />
      {([[24, 12, 0], [12, 19, -25], [36, 19, 25]] as const).map(([x, y, turn]) => <g key={x} transform={`rotate(${turn} ${x} ${y})`}>{times(4, (i) => <g key={i}><ellipse cx={x - 2.8} cy={y - 5 + i * 4.3} rx="2.2" ry="3.6" fill="#f5cc66" transform={`rotate(-28 ${x - 2.8} ${y - 5 + i * 4.3})`} /><ellipse cx={x + 2.8} cy={y - 5 + i * 4.3} rx="2.2" ry="3.6" fill="#ffdd8a" transform={`rotate(28 ${x + 2.8} ${y - 5 + i * 4.3})`} /></g>)}<ellipse cx={x} cy={y - 8.5} rx="2.1" ry="3.8" fill="#f5cc66" /></g>)}
    </>
  ),
  peartree: (
    <>
      <Tree leaves="#97cf7c" light="#b9e29c" />
      {([[14, 21], [26, 15], [34, 23]] as const).map(([x, y]) => <path key={x} d={`M${x} ${y - 5}c2 0 2 3 3 5 2 4 0 7-3 7s-5-3-3-7c1-2 1-5 3-5Z`} fill="#ffd968" stroke="#efbf45" strokeWidth=".8" />)}
    </>
  ),
  bamboo: (
    <>
      {([[13, 10], [24, 3], [35, 13]] as const).map(([x, y]) => <g key={x}><path d={`M${x} 45V${y}`} stroke="#a4d47c" strokeWidth="6" strokeLinecap="round" /><path d={`M${x - 3} 35h6m-6-11h6${y < 10 ? 'm-6-11h6' : ''}`} stroke="#7fb55c" strokeWidth="1.8" /></g>)}
      <path d="M26 15c5-4 9-4 13-2-4 4-9 5-13 2ZM12 21C8 17 4 17 1 19c3 4 8 5 11 2Zm23 9c4-4 8-4 12-2-4 4-8 5-12 2ZM23 29c-4-4-8-4-11-2 3 4 8 5 11 2Z" fill="#7cc27a" />
    </>
  ),
  lotus: (
    <>
      <ellipse cx="24" cy="37" rx="21" ry="8" fill="#a9ddf0" /><path d="M4 36c0-4 6-6 12-6s11 2 11 6-5 6-11 6S4 40 4 36Zm24 3c1-3 6-4 10-3s6 3 5 5-6 3-10 2-6-2-5-4Z" fill="#7cc58c" />
      <path d="M24 34C12 34 6 28 5 20c8 0 15 4 19 14Zm0 0c12 0 18-6 19-14-8 0-15 4-19 14Z" fill="#ffb3cf" /><path d="M24 34C14 30 11 21 13 12c7 3 11 11 11 22Zm0 0c10-4 13-13 11-22-7 3-11 11-11 22Z" fill="#ff9fc2" /><path d="M24 34c-7-6-8-18 0-26 8 8 7 20 0 26Z" fill="#ffd0e0" /><circle cx="24" cy="31" r="3" fill="#ffe08a" />
    </>
  ),
  peony: (
    <>
      <Stem /><Leaves /><Petals count={8} reach={9} rx={6} ry={7} colors={['#ff8fb3', '#ff9fc0']} /><Petals count={7} reach={5} rx={5} ry={5.5} colors={['#ffb0ca', '#ffa3c2']} from={20} /><Petals count={5} reach={2} rx={3.5} ry={4} colors={['#ffd3e2', '#ffc4d8']} /><circle cx="24" cy="18" r="2.2" fill="#ffe08a" />
    </>
  ),
  cherrytree: (
    <>
      <Tree leaves="#ffb3cd" light="#ffd6e4" trunk="#a5786c" />{([[15, 21], [25, 14], [33, 22]] as const).map(([x, y]) => <g key={x}><Petals x={x} y={y} count={5} reach={2.4} rx={1.7} ry={2.2} colors={['#fff']} /><circle cx={x} cy={y} r="1.1" fill="#ff8fb3" /></g>)}
    </>
  ),
  daisy: (
    <>
      <Stem d="M24 24v21m0-6c5-2 9-6 10-9" /><Leaves /><Petals count={14} reach={9.5} rx={2.7} ry={6.5} colors={['#ff9f68', '#ffb98a']} /><circle cx="24" cy="18" r="5.5" fill="#8f5a46" /><circle cx="24" cy="18" r="2.6" fill="#c98a5c" />
      <Petals x={36} y={29} count={9} reach={4} rx={1.5} ry={3} colors={['#ffcf9a']} /><circle cx="36" cy="29" r="2.4" fill="#8f5a46" />
    </>
  ),
  protea: (
    <>
      <Stem /><Leaves color="#9cc8a0" /><path d="M24 33C12 32 6 22 8 10c5 2 7 5 9 9 1-6 3-11 7-15 4 4 6 9 7 15 2-4 4-7 9-9 2 12-4 22-16 23Z" fill="#f28fa8" /><path d="M24 33c-7-2-10-9-9-17l5 6 4-10 4 10 5-6c1 8-2 15-9 17Z" fill="#ffb9c6" /><path d="M18 24c0-5 3-8 6-8s6 3 6 8-3 8-6 8-6-3-6-8Z" fill="#fff3e4" /><path d="M21 21v7m3-9v10m3-8v7" stroke="#f0c9b4" strokeWidth="1.3" strokeLinecap="round" />
    </>
  ),
  mango: (
    <>
      <Tree leaves="#79bd7c" light="#a0d79a" />{([[13, 22, -15], [25, 17, 10], [35, 24, 15]] as const).map(([x, y, turn]) => <g key={x} transform={`rotate(${turn} ${x} ${y})`}><ellipse cx={x} cy={y} rx="4" ry="5.5" fill="#ffb04f" /><path d={`M${x - 3} ${y + 3}c2 4 6 3 6-2-1 2-4 3-6 2Z`} fill="#f77f5c" /></g>)}
    </>
  ),
  baobab: (
    <>
      <path d="M14 45c3-7 1-16 3-24l-7-8 3-2 8 7 1-9h4l1 9 8-7 3 2-7 8c2 8 0 17 3 24Z" fill="#c99a78" /><path d="M21 27v11m6-13v9" stroke="#b08262" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M4 12c0-4 4-6 8-5 2-3 7-3 9 0 5 1 5 8 0 9-6 2-17 2-17-4Zm23 1c-1-4 2-7 6-7 3-3 8-1 8 2 5 2 4 8 0 9-5 1-13 1-14-4Z" fill="#95c97a" /><path d="M16 6c2-4 13-4 15 1-1 4-13 4-15-1Z" fill="#aad98c" /><Dots at={[[10, 12], [18, 10], [33, 11], [39, 13]]} r={1.7} color="#fff" />
    </>
  ),
  fern: (
    <>
      {([[0, 1], [-38, 0.88], [38, 0.88], [-72, 0.55], [72, 0.55]] as const).map(([turn, size]) => <g key={turn} transform={`translate(24 45) rotate(${turn}) scale(${size})`}><path d="M0 0V-38" stroke="#6fb56a" strokeWidth="2.2" strokeLinecap="round" />{times(7, (i) => <path key={i} d={`M0 ${-7 - i * 4.6}q-${6.5 - i * 0.7}-1-${9 - i} -${5 - i * 0.3}q${6 - i * 0.5} -1 ${9 - i} ${5 - i * 0.3}q${3} -${5 - i * 0.3} ${9 - i} -${5 - i * 0.3}q-2.5 4-${9 - i} ${5 - i * 0.3}Z`} fill={i % 2 ? '#a3dc98' : '#86cb82'} />)}</g>)}
    </>
  ),
  pepper: (
    <>
      <Stem d="M24 46V18m0 10c-5-1-8-4-10-8m10 4c5-1 8-4 10-8" /><path d="M24 20c-7 1-13-2-16-9 8-2 14 1 16 9Zm0 0c-3-7 0-13 6-17 4 7 1 13-6 17Zm2 7c6 1 12-2 15-8-8-2-13 1-15 8Z" fill={LEAF} />
      {([[13, 25, 12], [25, 29, -4], [36, 26, -14]] as const).map(([x, y, turn]) => <g key={x} transform={`rotate(${turn} ${x} ${y})`}><path d={`M${x - 3.5} ${y}h7c1 8-2 13-3 17-4-3-5-10-4-17Z`} fill="#f2645c" /><path d={`M${x - 4} ${y + 1}c0-4 8-4 8 0Z`} fill={DARK} /></g>)}
    </>
  ),
  firelily: (
    <>
      <Stem d="M24 26v19" /><Leaves /><Petals count={6} reach={10} rx={4.4} ry={8.5} colors={['#ff8a4f', '#ff7a45']} y={19} /><Petals count={6} reach={8} rx={1.6} ry={5.5} colors={['#ffd76a']} y={19} />
      {times(6, (i) => { const a = i * 1.047 + 0.5; return <g key={i}><path d={`M24 19L${24 + Math.sin(a) * 8} ${19 - Math.cos(a) * 8}`} stroke="#fff0b8" strokeWidth="1.2" /><circle cx={24 + Math.sin(a) * 8} cy={19 - Math.cos(a) * 8} r="1.5" fill="#b84a4a" /></g> })}
    </>
  ),
  ginkgo: (
    <>
      <path d="M21 26h6l2 19H19Z" fill="#b98a6a" /><Dots at={[[13, 20], [24, 12], [35, 20], [24, 23]]} r={9.5} color="#ffd561" />
      {([[12, 21, -15], [24, 13, 0], [36, 21, 15], [24, 27, 8]] as const).map(([x, y, turn]) => <path key={`${x}/${y}`} d={`M${x} ${y + 5}c-3-3-6-5-7-9 2-3 5-3 7-1 2-2 5-2 7 1-1 4-4 6-7 9Zm0-10v5`} fill="#ffe89a" stroke="#efb93f" strokeWidth="1" transform={`rotate(${turn} ${x} ${y})`} />)}
    </>
  ),
  wattle: (
    <>
      <Stem d="M24 46C23 34 24 18 25 6M24 34c-6-1-10-4-12-9m12 0c6-1 10-4 12-9M24 20c-4-1-7-3-8-6" /><path d="M23 40C16 41 9 38 5 32c8-1 14 2 18 8Zm2-3c7 0 13-4 16-10-8 0-13 3-16 10Z" fill="#9cc8a0" />
      <Dots at={[[25, 7], [15, 13], [35, 15], [11, 24], [30, 22], [20, 27], [38, 23], [21, 17]]} r={4.5} color="#ffd34f" /><Dots at={[[24, 6], [14, 12], [34, 14], [10, 23], [29, 21], [19, 26], [37, 22], [20, 16]]} r={1.6} color="#fff0ac" />
    </>
  ),
  bottlebrush: (
    <>
      <Stem d="M24 46V4" /><path d="M24 44c-7 1-13-2-16-8 8-1 14 2 16 8Zm0-3c7 1 13-3 15-9-8 0-13 3-15 9ZM24 9c-3-2-3-6 0-8 3 2 3 6 0 8Z" fill={LEAF} />
      {times(7, (i) => <g key={i}><path d={`M24 ${11 + i * 3.5}L11 ${7.5 + i * 3.5}M24 ${11 + i * 3.5}l13-3.5`} stroke={i % 2 ? '#ff7a75' : '#ee5c60'} strokeWidth="2.6" strokeLinecap="round" /><Dots at={[[11, 7.5 + i * 3.5], [37, 7.5 + i * 3.5]]} r={1.3} color="#ffe08a" /></g>)}
    </>
  ),
  waratah: (
    <>
      <Stem /><Leaves /><Petals count={9} reach={10} rx={4} ry={8} colors={['#e64a5c', '#f06070']} y={20} /><circle cx="24" cy="18" r="9" fill="#d93c50" />{times(12, (i) => { const r = 2.1 * Math.sqrt(i); return <circle key={i} cx={24 + Math.cos(i * 2.4) * r} cy={17 + Math.sin(i * 2.4) * r} r="1.9" fill={i % 2 ? '#ff8a90' : '#f9707a'} /> })}
    </>
  ),
  eucalyptus: (
    <>
      <path d="M22 45c0-9-1-14 0-20l-7-7 2-2 7 5 6-6 2 2-6 9c-1 6 0 11 1 19Z" fill="#efe0d0" /><Dots at={[[13, 16], [24, 10], [36, 16]]} r={9} color="#92c4a8" />
      {([[9, 22, 12], [16, 25, 5], [24, 18, 0], [32, 25, -5], [39, 22, -12], [20, 9, 10], [30, 11, -8]] as const).map(([x, y, turn]) => <ellipse key={x} cx={x} cy={y} rx="2.2" ry="6.5" fill="#b5dcc0" transform={`rotate(${turn} ${x} ${y})`} />)}<Dots at={[[14, 15], [28, 6], [36, 14]]} r={2.2} color="#ffb0c0" />
    </>
  ),
  clover: (
    <>
      <Stem d="M24 45V18M23 45c-3-7-7-10-11-12m13 12c2-7 6-10 11-12" width={2.4} />{([[11, 32], [37, 32], [24, 38]] as const).map(([x, y]) => <g key={x}><Petals x={x} y={y} count={3} reach={4} rx={3.8} ry={4.3} colors={['#83c983', '#97d694']} /><circle cx={x} cy={y} r="1.5" fill="#c9efc0" /></g>)}
      <circle cx="24" cy="14" r="8.5" fill="#e58fc4" />{times(14, (i) => { const r = 2.1 * Math.sqrt(i); return <ellipse key={i} cx={24 + Math.cos(i * 2.4) * r} cy={13.5 + Math.sin(i * 2.4) * r} rx="1.7" ry="2.7" fill={i % 2 ? '#ffc4e2' : '#f7a9d4'} transform={`rotate(${i * 137 + 90} ${24 + Math.cos(i * 2.4) * r} ${13.5 + Math.sin(i * 2.4) * r})`} /> })}
    </>
  ),
  lavender: (
    <>
      <path d="M24 45C20 39 13 36 7 36m17 9c4-6 11-9 17-9M24 45c-2-6-6-11-10-13m10 13c2-6 6-11 10-13" stroke="#a3cfa0" strokeWidth="3" strokeLinecap="round" fill="none" />
      {([[24, 4, 0], [14, 9, -14], [34, 9, 14]] as const).map(([x, y, turn]) => <g key={x} transform={`rotate(${turn} ${x} 40)`}><Stem d={`M${x} 42V${y + 6}`} color="#8fbf90" width={2} />{times(5, (i) => <g key={i}><Dots at={[[x - 2.6, y + 4 + i * 4], [x + 2.6, y + 4 + i * 4]]} r={2.7} color={i % 2 ? '#b9a0f0' : '#a084e2'} /></g>)}<circle cx={x} cy={y + 0.5} r="2.5" fill="#c9b6f8" /></g>)}
    </>
  ),
  bluebell: (
    <>
      <path d="M20 45C16 38 11 34 6 33c1 7 6 12 14 12Zm3 0c3-8 9-12 17-13-1 8-8 13-17 13Z" fill={LEAF} /><Stem d="M21 45c-1-14 1-28 10-35 4-3 8-1 9 3M22 24c-3-3-7-3-9 0m13-9c-2-4-6-5-9-3" width={2.4} />
      {([[13, 24], [16, 11], [40, 13], [31, 19]] as const).map(([x, y]) => <g key={x}><path d={`M${x} ${y}c4 0 4 4 4.5 7l2 3-3.5-.5-3 2-3-2-3.5.5 2-3c.5-3 .5-7 4.5-7Z`} fill="#7f9ff0" /><path d={`M${x - 1.5} ${y + 2.5}c-1 1-1 3-1.5 4`} stroke="#b9cbff" strokeWidth="1.4" strokeLinecap="round" /></g>)}
    </>
  ),
  foxglove: (
    <>
      <Stem d="M24 46V5" /><Leaves />
      {([[17, 26, 6.5], [31, 23, 6], [17, 17, 5.2], [30, 14, 4.6], [19, 9.5, 3.6], [27, 6.5, 3]] as const).map(([x, y, r], i) => <g key={i}><path d={`M${x + (x < 24 ? r * 0.7 : -r * 0.7)} ${y - r * 0.8}q${x < 24 ? -r * 1.9 : r * 1.9} 0 ${x < 24 ? -r * 1.7 : r * 1.7} ${r * 1.7}q${x < 24 ? r : -r} ${r * 0.7} ${x < 24 ? r * 1.9 : -r * 1.9} -${r * 0.2}Z`} fill={i % 2 ? '#f09ad0' : '#e07fc4'} /><circle cx={x} cy={y + r * 0.4} r={r * 0.2} fill="#fff0fa" /></g>)}
    </>
  ),
  pinwheel: (
    <>
      <path d="M24 20v25" stroke="#d9a27c" strokeWidth="3.4" strokeLinecap="round" /><path d="M24 45c-7 0-11-4-12-9 7 0 11 3 12 9Zm0 0c7 0 11-4 12-9-7 0-11 3-12 9Z" fill="#86dba0" />
      {['#ff8278', '#ffd05a', '#6cc4f4', '#86d98f'].map((color, i) => <g key={color} transform={`rotate(${i * 90} 24 19)`}><path d="M24 19V2c8 1 12 7 11 11Z" fill={color} /><path d="M24 19V2l5 12Z" fill="#fff" opacity=".35" /></g>)}<circle cx="24" cy="19" r="3.3" fill="#fffaf0" /><circle cx="24" cy="19" r="1.5" fill="#ffc93d" />
    </>
  ),
  buttonflower: (
    <>
      <Stem color="#6fcf8a" /><Leaves color="#86dba0" /><Petals count={7} reach={10} rx={6} ry={6} colors={['#ffa39a', '#ffb7ae']} /><circle cx="24" cy="18" r="8" fill="#5fbcf2" /><circle cx="24" cy="18" r="6" fill="none" stroke="#a9dcfa" strokeWidth="1.5" /><Dots at={[[21.7, 15.7], [26.3, 15.7], [21.7, 20.3], [26.3, 20.3]]} r={1.3} color="#4c5a78" /><path d="m21.7 15.7 4.6 4.6m0-4.6-4.6 4.6" stroke="#fff" strokeWidth="1.3" />
    </>
  ),
  balloonplant: (
    <>
      <path d="M24 44C22 36 14 30 12 22m12 22c0-10-1-20 0-26m0 26c2-8 10-14 12-20" stroke="#d9c9b8" strokeWidth="1.3" fill="none" /><path d="M24 45c-8 1-13-3-15-9 8-1 13 2 15 9Zm0 0c8 1 13-3 15-9-8-1-13 2-15 9Z" fill="#86dba0" />
      {([[12, 16, '#6cc4f4'], [36, 17, '#ffd05a'], [24, 11, '#ff8278']] as const).map(([x, y, color]) => <g key={x}><path d={`m${x} ${y + 8} 2.5 4h-5Z`} fill={color} /><ellipse cx={x} cy={y} rx="7.5" ry="9" fill={color} /><ellipse cx={x - 3} cy={y - 3.5} rx="1.5" ry="2.6" fill="#fff" opacity=".75" transform={`rotate(20 ${x - 3} ${y - 3.5})`} /></g>)}
    </>
  ),
  blocktree: (
    <>
      <path d="M21 32h6v13h-6Z" fill="#c99a6a" />
      {([[6, 22, '#6cc4f4'], [18, 22, '#ff8278'], [30, 22, '#86d98f'], [12, 11, '#ffd05a'], [24, 11, '#c2a0f6']] as const).map(([x, y, color]) => <g key={color}><rect x={x} y={y} width="11.5" height="11" rx="2" fill={color} /><rect x={x + 2.3} y={y + 2.2} width="7" height="6.6" rx="1.2" fill="#fffaf0" /><circle cx={x + 5.8} cy={y + 5.5} r="1.8" fill={color} /></g>)}<Star x={24} y={6} r={4.8} />
    </>
  ),
  glowshroom: (
    <>
      <circle cx="24" cy="22" r="21" fill="#d9f7f4" opacity=".6" /><path d="M21 20h7l2 25H19Zm-10 8h4l1 17h-6Zm23 3h4l1 14h-6Z" fill="#eef6ff" /><path d="M8 22C9 11 16 5 24 5s16 6 17 17c-10 4-23 4-33 0Z" fill="#6fdcd2" /><path d="M4 32c1-6 4-8 9-8s8 2 9 8c-5 2-13 2-18 0Z" fill="#c79cf4" /><path d="M28 35c1-6 4-8 8-8s8 2 9 8c-5 2-12 2-17 0Z" fill="#8fa9f8" />
      <Dots at={[[17, 14], [26, 10], [33, 17], [10, 29], [38, 31]]} r={2.2} color="#fff" />
    </>
  ),
  gemflower: (
    <>
      <Stem color="#8fb8c9" /><Leaves color="#a0d9d0" />{times(6, (i) => <g key={i} transform={`rotate(${i * 60} 24 18)`}><path d="m24 16-5-7 5-8 5 8Z" fill={i % 2 ? '#a98cf0' : '#8fb4ff'} /><path d="m24 16-5-7 5-8Z" fill="#fff" opacity=".35" /></g>)}<path d="m24 12 5 4v5l-5 4-5-4v-5Z" fill="#ffb8e4" /><path d="m24 12 5 4-5 2-5-2Z" fill="#ffe3f4" />
    </>
  ),
  crystalfern: (
    <>
      {([0, -42, 42, -78, 78] as const).map((turn, n) => <g key={turn} transform={`translate(24 45) rotate(${turn}) scale(${n ? (n > 2 ? 0.55 : 0.8) : 1})`}><path d="M0 0v-40" stroke="#8fc4f0" strokeWidth="2" strokeLinecap="round" />{times(5, (i) => <path key={i} d={`M0 ${-9 - i * 6.5}l-${8 - i}-7 3 7Zm0 0 ${8 - i}-7-3 7Z`} fill={i % 2 ? '#cfe8ff' : '#a4d4fb'} stroke="#8fc4f0" strokeWidth=".9" strokeLinejoin="round" />)}</g>)}
    </>
  ),
  geodetree: (
    <>
      <path d="M21 26h6l3 19H18Z" fill="#a89cbc" />{([[12, 23, 9, '#ff9fd4'], [36, 23, 9, '#7fd0f0'], [24, 13, 11, '#b48cf0']] as const).map(([x, y, r, color]) => <g key={x}><circle cx={x} cy={y} r={r} fill="#9a90b0" /><circle cx={x} cy={y} r={r * 0.78} fill="#fff4fb" /><circle cx={x} cy={y} r={r * 0.64} fill={color} />{times(6, (i) => <path key={i} d={`m${x} ${y} -${r * 0.17} -${r * 0.38} ${r * 0.17} -${r * 0.2} ${r * 0.17} ${r * 0.2}Z`} fill="#fff" opacity={i % 2 ? 0.75 : 0.4} transform={`rotate(${i * 60} ${x} ${y})`} />)}</g>)}
    </>
  ),
  candleflower: (
    <>
      <circle cx="24" cy="10" r="10" fill="#fff0bf" opacity=".8" /><Stem d="M24 34v11" color="#74a082" /><Leaves color="#8fb89a" /><Petals count={9} reach={9} rx={3.7} ry={8} colors={['#b594ee', '#ff9f94']} y={28} /><rect x="19.5" y="15" width="9" height="16" rx="2.5" fill="#fff6e4" /><path d="M20 17c0 4 3 4 3 1 1 4 3 6 3 1 0 2 3 2 2.5-1V16h-8.5Z" fill="#ffe6bd" /><path d="M24 3c4 4 4 10 0 11-4-1-4-7 0-11Z" fill="#ffa94f" /><path d="M24 8c2 2 2 5 0 5.5-2-.5-2-3.5 0-5.5Z" fill="#fff0a8" />
    </>
  ),
  ghostbell: (
    <>
      <path d="M22 45C17 41 11 40 5 41c4-6 12-6 17 0m2 4c5-4 11-5 17-4-4-6-12-6-17 0" fill="#8fb89a" /><Stem d="M23 45V20m0 14c-5-3-9-5-11-8m11 2c5-2 9-5 12-8" color="#74a082" width={2.4} />
      {([[24, 4, 1], [11, 18, 0.78], [36, 14, 0.78]] as const).map(([x, y, size]) => <g key={x} transform={`translate(${x} ${y}) scale(${size})`}><path d="M0 0c7 0 8 7 9 17l-4-2-2.5 3L0 15l-2.5 3L-5 15l-4 2C-8 7-7 0 0 0Z" fill="#f4eeff" stroke="#cfc0ea" strokeWidth="1.2" strokeLinejoin="round" /><Dots at={[[-2.7, 7], [2.7, 7]]} r={1.3} color="#5a4a70" /><ellipse cx="0" cy="10.5" rx="1.2" ry="1.6" fill="#5a4a70" /></g>)}
    </>
  ),
  witchhat: (
    <>
      <Stem color="#74a082" /><Leaves color="#8fb89a" /><Petals count={9} reach={8} rx={4} ry={8} colors={['#ffe08f', '#ffd06a']} y={26} /><ellipse cx="24" cy="26" rx="15" ry="4.5" fill="#7f64c0" /><path d="M14 25c4-5 6-13 13-22 1 0 3 1 3 2 0 8 2 15 5 20-6 3-15 3-21 0Z" fill="#8f74d0" /><path d="M15.5 22.5c5 2.5 13 2.5 18 0l1.5 3c-6 3-15 3-21 0Z" fill="#ff9f4f" /><rect x="21.5" y="22.5" width="5" height="4.5" rx="1" fill="none" stroke="#ffe07a" strokeWidth="1.6" /><circle cx="28.5" cy="4" r="2" fill="#ffe07a" />
    </>
  ),
  spookytree: (
    <>
      <path d="M17 45c4-6 3-13 3-19-4-1-8-4-10-9m10 4c-2-6-1-11 3-16m0 14c4-3 8-4 9-11m-7 17c5 0 9-2 12-6M29 45c-4-6-3-13-3-20" stroke="#8a7398" strokeWidth="4" strokeLinecap="round" fill="none" /><path d="M20 24h6l3 21H17Z" fill="#8a7398" /><Dots at={[[21.5, 33], [25.5, 33]]} r={1.1} color="#4c3f58" /><circle cx="23.5" cy="37" r="1.3" fill="#4c3f58" /><Pumpkin x={9} y={20} r={5.5} /><Pumpkin x={38} y={22} r={5.5} /><Pumpkin x={33} y={8} r={4.6} />
    </>
  ),
  rocketbud: (
    <>
      <Stem d="M24 36v9" color="#74cfc6" /><Leaves color="#8fe0d4" /><path d="M16 29c-5 2-6 6-5 10 3-3 6-4 8-4Zm16 0c5 2 6 6 5 10-3-3-6-4-8-4Z" fill="#ff8278" /><path d="M19 34c0 5 3 7 5 9 2-2 5-4 5-9Z" fill="#ffb84f" /><path d="M24 2c8 6 11 18 7 32H17C13 20 16 8 24 2Z" fill="#fbf6ff" stroke="#ded4ee" strokeWidth="1" /><path d="M24 2c4 3 6.5 6.5 7.8 11H16.2C17.5 8.5 20 5 24 2Z" fill="#ff8278" /><circle cx="24" cy="20" r="4.3" fill="#7fd8f8" stroke="#b7a9dc" strokeWidth="1.8" />
    </>
  ),
  planetflower: (
    <>
      <Stem color="#74cfc6" /><Leaves color="#8fe0d4" /><Petals count={8} reach={11} rx={3.2} ry={5.5} colors={['#c9b4ff', '#b79cf6']} /><circle cx="24" cy="18" r="9" fill="#ffb37f" /><path d="M16 14.5c5 2 11 2 16 0m-17 5c6 2 12 2 18 0" stroke="#ffd0a8" strokeWidth="2.2" fill="none" /><ellipse cx="24" cy="18" rx="16" ry="4" fill="none" stroke="#fff0c0" strokeWidth="2.4" transform="rotate(-18 24 18)" /><path d="M15.3 16a9 9 0 0 1 17.4-1Z" fill="#ffb37f" /><path d="M17 13c4 1.5 10 1 14-.5" stroke="#ffd0a8" strokeWidth="2" fill="none" />
    </>
  ),
  cometbell: (
    <>
      <path d="M24 45C19 38 13 35 6 36m18 9c5-7 11-10 18-9M24 45c-2-7-5-12-10-15m10 15c2-7 5-12 10-15" stroke="#74cfd6" strokeWidth="3" strokeLinecap="round" fill="none" /><path d="M24 42C24 32 23 24 24 14M24 36c-3-6-7-10-12-13m12 10c3-6 7-9 12-11" stroke="#a9e4ea" strokeWidth="1.7" fill="none" />
      <path d="M24 12 14 2m22 18 9-8M12 23 3 15" stroke="#ffe9b0" strokeWidth="3.5" strokeLinecap="round" opacity=".75" /><Star x={24} y={13} r={8} /><Star x={36} y={22} r={6} color="#ffd0f0" /><Star x={12} y={24} r={6} color="#c4e8ff" />
    </>
  ),
  galaxytree: (
    <>
      <path d="M21 28h6l2 17H19Z" fill="#8f7fd0" /><circle cx="24" cy="18" r="15" fill="#5f52b0" /><path d="M12 22c0-9 8-14 15-11s6 12 0 13-8-5-4-7" stroke="#c9a4ff" strokeWidth="3" strokeLinecap="round" fill="none" /><path d="M35 13c2 8-3 14-10 16" stroke="#ff9fe0" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <Dots at={[[15, 11], [33, 9], [30, 27], [17, 28], [36, 20], [22, 6]]} r={1.2} color="#fff" /><ellipse cx="24" cy="20" rx="21" ry="5" fill="none" stroke="#a9ecff" strokeWidth="1.5" transform="rotate(-15 24 20)" /><Star x={24} y={3.5} r={3.5} />
    </>
  ),
} satisfies Record<string, ReactNode>
