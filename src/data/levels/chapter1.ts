import { CellType, ChapterData, LevelData, Entity } from '../../game/types';

const C = { E: 0, F: 1, W: 2, T: 3, I: 4, A: 5, B: 6, U: 7, D: 8 };

const ch1l1: LevelData = {
  id: 'ch1-l1',
  name: '热身',
  width: 5,
  height: 5,
  grid: [
    [C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.T, C.W],
    [C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 1 },
    { id: 'b1', type: 'box', x: 2, y: 2 },
  ],
  starThresholds: [3, 5, 8],
};

const ch1l2: LevelData = {
  id: 'ch1-l2',
  name: '双箱挑战',
  width: 6,
  height: 6,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.T, C.F, C.F, C.T, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 1 },
    { id: 'b1', type: 'box', x: 2, y: 2 },
    { id: 'b2', type: 'box', x: 3, y: 3 },
  ],
  starThresholds: [8, 12, 18],
};

const ch1l3: LevelData = {
  id: 'ch1-l3',
  name: '迷宫',
  width: 7,
  height: 7,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.F, C.W],
    [C.W, C.F, C.W, C.F, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.T, C.W, C.F, C.F, C.T, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 1 },
    { id: 'b1', type: 'box', x: 2, y: 3 },
    { id: 'b2', type: 'box', x: 4, y: 4 },
  ],
  starThresholds: [12, 18, 25],
};

export const chapter1: ChapterData = {
  id: 'ch1',
  name: '第一章 · 初入江湖',
  description: '掌握基础推箱子玩法',
  levels: [ch1l1, ch1l2, ch1l3],
};
