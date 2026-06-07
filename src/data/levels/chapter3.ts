import { CellType, ChapterData, LevelData, Entity } from '../../game/types';

const C = { E: 0, F: 1, W: 2, T: 3, I: 4, A: 5, B: 6, U: 7, D: 8 };

const ch3l1: LevelData = {
  id: 'ch3-l1',
  name: '初次传送',
  width: 7,
  height: 7,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.W, C.F, C.F, C.W],
    [C.W, C.F, C.A, C.W, C.B, C.F, C.W],
    [C.W, C.F, C.F, C.W, C.F, C.T, C.W],
    [C.W, C.F, C.F, C.W, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.W, C.F, C.F, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 1 },
    { id: 'b1', type: 'box', x: 2, y: 4 },
  ],
  starThresholds: [6, 10, 15],
};

const ch3l2: LevelData = {
  id: 'ch3-l2',
  name: '双箱传送',
  width: 8,
  height: 8,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.T, C.F, C.W],
    [C.W, C.F, C.A, C.F, C.W, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.B, C.F, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.F, C.T, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 6 },
    { id: 'b1', type: 'box', x: 2, y: 6 },
    { id: 'b2', type: 'box', x: 3, y: 6 },
  ],
  starThresholds: [12, 18, 26],
};

const ch3l3: LevelData = {
  id: 'ch3-l3',
  name: '迷宫传送',
  width: 9,
  height: 9,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.W, C.F, C.F, C.F, C.T, C.W],
    [C.W, C.F, C.A, C.W, C.F, C.W, C.W, C.F, C.W],
    [C.W, C.F, C.F, C.W, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.W, C.F, C.W, C.W, C.W, C.F, C.W, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.F, C.F, C.B, C.W],
    [C.W, C.F, C.W, C.W, C.W, C.W, C.F, C.F, C.W],
    [C.W, C.T, C.F, C.F, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 1 },
    { id: 'b1', type: 'box', x: 2, y: 3 },
    { id: 'b2', type: 'box', x: 4, y: 5 },
  ],
  starThresholds: [18, 26, 36],
};

export const chapter3: ChapterData = {
  id: 'ch3',
  name: '第三章 · 时空穿梭',
  description: '利用传送门穿越障碍',
  levels: [ch3l1, ch3l2, ch3l3],
};
