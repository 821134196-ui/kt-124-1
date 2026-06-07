import { CellType, LevelData, Entity } from './types';

export class LevelModel {
  private _level: LevelData;

  constructor(level: LevelData) {
    this._level = level;
  }

  getCell(x: number, y: number): CellType {
    if (!this.inBounds(x, y)) {
      return CellType.EMPTY;
    }
    return this._level.grid[y][x];
  }

  inBounds(x: number, y: number): boolean {
    return x >= 0 && x < this._level.width && y >= 0 && y < this._level.height;
  }

  getEntityAt(x: number, y: number, entities: Entity[]): Entity | undefined {
    return entities.find((e) => e.x === x && e.y === y);
  }

  getBoxes(entities: Entity[]): Entity[] {
    return entities.filter((e) => e.type === 'box');
  }

  getPlayer(entities: Entity[]): Entity | undefined {
    return entities.find((e) => e.type === 'player');
  }

  findTeleportPair(type: CellType.TELEPORT_A | CellType.TELEPORT_B): { x: number; y: number } | null {
    const pairType = type === CellType.TELEPORT_A ? CellType.TELEPORT_B : CellType.TELEPORT_A;
    for (let y = 0; y < this._level.height; y++) {
      for (let x = 0; x < this._level.width; x++) {
        if (this._level.grid[y][x] === pairType) {
          return { x, y };
        }
      }
    }
    return null;
  }

  getButtons(): { x: number; y: number }[] {
    const buttons: { x: number; y: number }[] = [];
    for (let y = 0; y < this._level.height; y++) {
      for (let x = 0; x < this._level.width; x++) {
        if (this._level.grid[y][x] === CellType.BUTTON) {
          buttons.push({ x, y });
        }
      }
    }
    return buttons;
  }

  getDoor(): { x: number; y: number } | null {
    for (let y = 0; y < this._level.height; y++) {
      for (let x = 0; x < this._level.width; x++) {
        if (this._level.grid[y][x] === CellType.DOOR) {
          return { x, y };
        }
      }
    }
    return null;
  }

  clone(): LevelModel {
    const clonedLevel: LevelData = {
      ...this._level,
      grid: this._level.grid.map((row) => [...row]),
      entities: this._level.entities.map((e) => ({ ...e })),
    };
    return new LevelModel(clonedLevel);
  }

  findCells(type: CellType): { x: number; y: number }[] {
    const cells: { x: number; y: number }[] = [];
    for (let y = 0; y < this._level.height; y++) {
      for (let x = 0; x < this._level.width; x++) {
        if (this._level.grid[y][x] === type) {
          cells.push({ x, y });
        }
      }
    }
    return cells;
  }

  get level(): LevelData {
    return this._level;
  }
}
