export enum CellType {
  EMPTY = 0,
  FLOOR = 1,
  WALL = 2,
  TARGET = 3,
  ICE = 4,
  TELEPORT_A = 5,
  TELEPORT_B = 6,
  BUTTON = 7,
  DOOR = 8,
}

export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Entity {
  id: string;
  type: 'player' | 'box';
  x: number;
  y: number;
}

export interface LevelData {
  id: string;
  name: string;
  width: number;
  height: number;
  grid: CellType[][];
  entities: Entity[];
  starThresholds: [number, number, number];
  optimalSteps?: number;
}

export interface ChapterData {
  id: string;
  name: string;
  description: string;
  levels: LevelData[];
}

export interface GameSnapshot {
  entities: Entity[];
  steps: number;
  doorsOpen: boolean;
}

export interface LevelProgress {
  completed: boolean;
  bestSteps: number | null;
  stars: 0 | 1 | 2 | 3;
}

export interface PlayerProgress {
  [chapterId: string]: {
    [levelId: string]: LevelProgress;
  };
}
