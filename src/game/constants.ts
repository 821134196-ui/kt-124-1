import { CellType, Direction } from './types';

export const CELL_SIZE = 48;

export const DIRECTIONS: Record<Direction, { dx: number; dy: number }> = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 },
};

export const PASSABLE_CELLS: Set<CellType> = new Set([
  CellType.FLOOR,
  CellType.TARGET,
  CellType.ICE,
  CellType.TELEPORT_A,
  CellType.TELEPORT_B,
  CellType.BUTTON,
]);
