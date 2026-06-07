import { CellType, ChapterData, LevelData, Entity } from '../../game/types';

const C = { E: 0, F: 1, W: 2, T: 3, I: 4, A: 5, B: 6, U: 7, D: 8 };

const ch4l1: LevelData = {
  id: 'ch4-l1',
  name: '单按钮入门',
  width: 7,
  height: 7,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.F, C.F, C.F, C.W],
    [C.W, C.F, C.U, C.F, C.W, C.T, C.W],
    [C.W, C.F, C.F, C.F, C.D, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.T, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 1 },
    { id: 'b1', type: 'box', x: 2, y: 1 },
    { id: 'b2', type: 'box', x: 3, y: 3 },
  ],
  starThresholds: [10, 15, 22],
};

const ch4l2: LevelData = {
  id: 'ch4-l2',
  name: '双按钮挑战',
  width: 8,
  height: 8,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.T, C.T, C.W],
    [C.W, C.F, C.U, C.F, C.W, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.D, C.F, C.F, C.W],
    [C.W, C.F, C.U, C.F, C.W, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.F, C.F, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 6 },
    { id: 'b1', type: 'box', x: 2, y: 6 },
    { id: 'b2', type: 'box', x: 3, y: 6 },
  ],
  starThresholds: [15, 22, 32],
};

const ch4l3: LevelData = {
  id: 'ch4-l3',
  name: '综合考验',
  width: 9,
  height: 9,
  grid: [
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.T, C.F, C.T, C.W],
    [C.W, C.F, C.U, C.F, C.W, C.F, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.I, C.D, C.I, C.I, C.F, C.W],
    [C.W, C.F, C.F, C.I, C.W, C.I, C.F, C.F, C.W],
    [C.W, C.F, C.U, C.F, C.W, C.F, C.F, C.T, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.F, C.F, C.F, C.W],
    [C.W, C.F, C.F, C.F, C.W, C.F, C.F, C.F, C.W],
    [C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W, C.W],
  ],
  entities: [
    { id: 'p1', type: 'player', x: 1, y: 7 },
    { id: 'b1', type: 'box', x: 2, y: 7 },
    { id: 'b2', type: 'box', x: 3, y: 7 },
    { id: 'b3', type: 'box', x: 2, y: 3 },
  ],
  starThresholds: [20, 30, 42],
};

export const chapter4: ChapterData = {
  id: 'ch4',
  name: '第四章 · 机关重重',
  description: '压住所有按钮，门才会打开',
  levels: [ch4l1, ch4l2, ch4l3],
};
