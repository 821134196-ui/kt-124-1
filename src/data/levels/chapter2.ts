import { CellType, ChapterData, LevelData, Entity } from '../../game/types';

const C = { E: 0, F: 1, W: 2, T: 3, I: 4, A: 5, B: 6, U: 7, D: 8 };

const ch2l1: LevelData = {
  id: 'ch2-l1',
  name: '初识冰面',
  width: 6,
  height: 6,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.F, C.I, C.I, C.I, C.T],
    [C.W, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 2 },
    { id: 'b1', type: 'box', x: 2, y: 2 },
  ],
  starThresholds: [4, 6, 10],
};

const ch2l2: LevelData = {
  id: 'ch2-l2',
  name: '冰面迷宫',
  width: 7,
  height: 7,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.I, C.I, C.T, C.W],
    [C.W, C.F, C.I, C.I, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.I, C.F, C.W],
    [C.W, C.T, C.I, C.I, C.I, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 1 },
    { id: 'b1', type: 'box', x: 2, y: 2 },
    { id: 'b2', type: 'box', x: 4, y: 3 },
  ],
  starThresholds: [10, 15, 22],
};

const ch2l3: LevelData = {
  id: 'ch2-l3',
  name: '滑冰大师',
  width: 8,
  height: 8,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.I, C.I, C.I, C.T, C.W],
    [C.W, C.F, C.I, C.I, C.F, C.I, C.F, C.W],
    [C.W, C.I, C.I, C.F, C.I, C.I, C.I, C.W],
    [C.W, C.T, C.I, C.I, C.I, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.I, C.F, C.I, C.T, C.W],
    [C.W, C.F, C.I, C.I, C.I, C.F, C.F, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 1 },
    { id: 'b1', type: 'box', x: 3, y: 2 },
    { id: 'b2', type: 'box', x: 4, y: 3 },
    { id: 'b3', type: 'box', x: 2, y: 6 },
  ],
  starThresholds: [15, 22, 30],
};

export const chapter2: ChapterData = {
  id: 'ch2',
  name: '第二章 · 冰面滑行',
  description: '小心脚下，箱子会滑个不停',
  levels: [ch2l1, ch2l2, ch2l3],
};
