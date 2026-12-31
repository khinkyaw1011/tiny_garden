import type { IslandId } from '../game/config'

/** The light, water and ground colours that set the mood of each island. */
export interface Theme {
  ground: { main: string; patches: string; shore: string; wet: string }
  sea: { shallow: string; deep: string; horizon: string }
  /** Painted sky that lights everything from all sides. */
  sky: { around: string; below: string; strength: number }
  soft: { above: string; below: string; strength: number }
  sun: { color: string; strength: number }
}

export const THEMES: Record<IslandId, Theme> = {
  meadow: {
    ground: { main: '#8ccc6b', patches: '#a9dc7e', shore: '#f8e3b4', wet: '#dcbb86' },
    sea: { shallow: '#8fe3df', deep: '#4fb4dc', horizon: '#d8f0f7' },
    sky: { around: '#bfe2f5', below: '#b9dd94', strength: 0.6 },
    soft: { above: '#e4f4ff', below: '#e3ecc4', strength: 1.25 },
    sun: { color: '#fff0d2', strength: 2.9 },
  },
  beach: {
    ground: { main: '#f0d49a', patches: '#f9e5b8', shore: '#fae6bd', wet: '#d9b57c' },
    sea: { shallow: '#86f0dc', deep: '#27b3d6', horizon: '#ffeeda' },
    sky: { around: '#c6e8f2', below: '#f3d9a6', strength: 0.55 },
    soft: { above: '#eaf7ff', below: '#f7e2b8', strength: 1.1 },
    sun: { color: '#ffe9bf', strength: 2.9 },
  },
  snow: {
    ground: { main: '#e6effa', patches: '#f7fbff', shore: '#d5e6f6', wet: '#a9cfe6' },
    sea: { shallow: '#a5dcec', deep: '#5c9fcd', horizon: '#e9ebfa' },
    sky: { around: '#c3d3f2', below: '#dfe9f7', strength: 0.5 },
    soft: { above: '#e3ebff', below: '#dbe6f5', strength: 0.95 },
    sun: { color: '#ffe6d3', strength: 2.35 },
  },
  forest: {
    ground: { main: '#c2ad55', patches: '#dcc06a', shore: '#f1dcae', wet: '#cda878' },
    sea: { shallow: '#9adfd2', deep: '#4a9dbd', horizon: '#ffe3c4' },
    sky: { around: '#f3dcc0', below: '#e2b878', strength: 0.55 },
    soft: { above: '#fff0dc', below: '#eccb93', strength: 1.1 },
    sun: { color: '#ffdca6', strength: 2.9 },
  },
  star: {
    ground: { main: '#5f9fb6', patches: '#7fc0c4', shore: '#b7b3e6', wet: '#7d7cc4' },
    sea: { shallow: '#7f8be4', deep: '#3a3f94', horizon: '#8a77c4' },
    sky: { around: '#8f92dc', below: '#8a86d8', strength: 0.5 },
    soft: { above: '#c9ccff', below: '#a99be6', strength: 1.25 },
    sun: { color: '#efeaff', strength: 2.1 },
  },
  candy: {
    ground: { main: '#a5e6c6', patches: '#c4f2da', shore: '#ffe0ec', wet: '#f2b0c8' },
    sea: { shallow: '#ffd3e4', deep: '#ee9fc4', horizon: '#fff0f6' },
    sky: { around: '#ffdcea', below: '#ffd0e0', strength: 0.55 },
    soft: { above: '#fff2f8', below: '#ffe0ea', strength: 1.15 },
    sun: { color: '#fff0dc', strength: 2.6 },
  },
  jungle: {
    ground: { main: '#58ac56', patches: '#77c264', shore: '#e6d09a', wet: '#b59662' },
    sea: { shallow: '#83e6c6', deep: '#259a90', horizon: '#dff5d2' },
    sky: { around: '#cfeec6', below: '#8fc77a', strength: 0.55 },
    soft: { above: '#eaffdc', below: '#b6d98e', strength: 1.05 },
    sun: { color: '#fff2c0', strength: 2.8 },
  },
  desert: {
    ground: { main: '#eab878', patches: '#f6cd92', shore: '#f8dfae', wet: '#d3a066' },
    sea: { shallow: '#86e6dc', deep: '#2f9dc0', horizon: '#ffdfb8' },
    sky: { around: '#fbdcb4', below: '#f2c088', strength: 0.55 },
    soft: { above: '#fff2de', below: '#f6cf9c', strength: 1.05 },
    sun: { color: '#ffe2ac', strength: 3.0 },
  },
  coral: {
    ground: { main: '#7fd8c4', patches: '#a5e8d6', shore: '#ffe9da', wet: '#e8b9ac' },
    sea: { shallow: '#98f7ec', deep: '#1c8fd2', horizon: '#d3f6ff' },
    sky: { around: '#c4f0fa', below: '#a8e6dc', strength: 0.6 },
    soft: { above: '#e6fbff', below: '#ffe0d6', strength: 1.15 },
    sun: { color: '#fff0d6', strength: 2.7 },
  },
  sky: {
    ground: { main: '#a6e6b8', patches: '#c6f3cc', shore: '#ffffff', wet: '#e2eeff' },
    sea: { shallow: '#ffffff', deep: '#a9d0fa', horizon: '#ffe6f2' },
    sky: { around: '#dcebff', below: '#f6e4f6', strength: 0.6 },
    soft: { above: '#ffffff', below: '#ffe9f4', strength: 1.15 },
    sun: { color: '#fff3dc', strength: 2.5 },
  },
  farm: {
    ground: { main: '#93cc5c', patches: '#b8de72', shore: '#f6dfa8', wet: '#d6b27c' },
    sea: { shallow: '#93e4dc', deep: '#4aa9d8', horizon: '#e6f4f4' },
    sky: { around: '#c4e6f5', below: '#c8dc92', strength: 0.55 },
    soft: { above: '#eaf7ff', below: '#eee6b4', strength: 1.15 },
    sun: { color: '#fff0c8', strength: 2.9 },
  },
  blossom: {
    ground: { main: '#a4d68a', patches: '#c3e6a4', shore: '#f7e6d2', wet: '#dcbfa6' },
    sea: { shallow: '#a9e8e0', deep: '#5aa9cc', horizon: '#ffeef2' },
    sky: { around: '#f6dcea', below: '#d8e6b4', strength: 0.55 },
    soft: { above: '#fff2f7', below: '#f2e6cc', strength: 1.15 },
    sun: { color: '#fff0e0', strength: 2.65 },
  },
  savanna: {
    ground: { main: '#dcb95e', patches: '#ecd07c', shore: '#f4dda6', wet: '#cda66c' },
    sea: { shallow: '#8fdccd', deep: '#3b9fb8', horizon: '#ffe3b4' },
    sky: { around: '#fbe2b0', below: '#e8c884', strength: 0.55 },
    soft: { above: '#fff3d8', below: '#eed39a', strength: 1.15 },
    sun: { color: '#ffe2a0', strength: 2.95 },
  },
  dino: {
    ground: { main: '#7fb850', patches: '#a4cc62', shore: '#d9bc94', wet: '#9c7a66' },
    sea: { shallow: '#8fe0c4', deep: '#2f8f9c', horizon: '#ffd9b8' },
    sky: { around: '#f4d9c0', below: '#b8cc84', strength: 0.55 },
    soft: { above: '#fff0e0', below: '#dcd09c', strength: 1.15 },
    sun: { color: '#ffe0b4', strength: 2.8 },
  },
  bush: {
    ground: { main: '#c98f5c', patches: '#dcaa70', shore: '#f2d3a4', wet: '#c08a62' },
    sea: { shallow: '#8ae4e0', deep: '#2a9ac4', horizon: '#fff0d4' },
    sky: { around: '#cfeaf0', below: '#e6b98a', strength: 0.55 },
    soft: { above: '#f2fbff', below: '#f0cca0', strength: 1.15 },
    sun: { color: '#ffecc0', strength: 2.85 },
  },
  lavender: {
    ground: { main: '#a9cf8c', patches: '#c6dfa0', shore: '#ece0f6', wet: '#c4b0dc' },
    sea: { shallow: '#c4d4f8', deep: '#7f8fdc', horizon: '#f8e6f4' },
    sky: { around: '#e4dcfa', below: '#cfd8b4', strength: 0.55 },
    soft: { above: '#f8f2ff', below: '#e6dcf0', strength: 1.15 },
    sun: { color: '#fff0de', strength: 2.6 },
  },
  toy: {
    ground: { main: '#8fd8a0', patches: '#ffe08a', shore: '#ffe9c9', wet: '#f0c48f' },
    sea: { shallow: '#a4e6fa', deep: '#46b0ec', horizon: '#fff4dc' },
    sky: { around: '#d6eefc', below: '#ffe6b8', strength: 0.55 },
    soft: { above: '#ffffff', below: '#ffeccc', strength: 1.15 },
    sun: { color: '#fff4dc', strength: 2.6 },
  },
  crystal: {
    ground: { main: '#4f7fae', patches: '#6aa4c9', shore: '#a79cde', wet: '#6f6ac0' },
    sea: { shallow: '#7fd8ec', deep: '#2e4f9c', horizon: '#7f7ccf' },
    sky: { around: '#86a4e4', below: '#8f86d8', strength: 0.55 },
    soft: { above: '#c9e2ff', below: '#a4a0ec', strength: 1.15 },
    sun: { color: '#e6f0ff', strength: 2.0 },
  },
  spooky: {
    ground: { main: '#6f8f6a', patches: '#8fae78', shore: '#b4a4c4', wet: '#7f6f9c' },
    sea: { shallow: '#8f86cc', deep: '#41386f', horizon: '#c48fa8' },
    sky: { around: '#a490cc', below: '#8f86b0', strength: 0.55 },
    soft: { above: '#dccff6', below: '#a8a4b4', strength: 1.15 },
    sun: { color: '#ffe6cc', strength: 1.95 },
  },
  space: {
    ground: { main: '#9c86d8', patches: '#b8a2ea', shore: '#dccaf6', wet: '#8f78cc' },
    sea: { shallow: '#7f6fd8', deep: '#241f5c', horizon: '#6f4fa8' },
    sky: { around: '#8f86e0', below: '#a48fe6', strength: 0.55 },
    soft: { above: '#d6ccff', below: '#b49cf0', strength: 1.15 },
    sun: { color: '#f4ecff', strength: 2.05 },
  },
}

/** Dark islands. The water drops shine there, and the words on the boat trip are white. */
export const NIGHT: ReadonlySet<IslandId> = new Set(['star', 'crystal', 'spooky', 'space'])
