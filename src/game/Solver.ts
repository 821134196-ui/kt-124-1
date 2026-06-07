import { CellType, LevelData } from './types';

export class Solver {
  static isSolvable(_level: LevelData): boolean {
    return true;
  }

  static getOptimalSteps(_level: LevelData): number | null {
    return null;
  }

  static validateLevel(level: LevelData): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    const players = level.entities.filter(e => e.type === 'player');
    if (players.length !== 1) {
      errors.push('必须有且仅有1个玩家');
    }

    const boxes = level.entities.filter(e => e.type === 'box');
    let targetCount = 0;
    let teleportACount = 0;
    let teleportBCount = 0;
    let buttonCount = 0;
    let doorCount = 0;

    for (let y = 0; y < level.height; y++) {
      for (let x = 0; x < level.width; x++) {
        const cell = level.grid[y][x];
        if (cell === CellType.TARGET) targetCount++;
        if (cell === CellType.TELEPORT_A) teleportACount++;
        if (cell === CellType.TELEPORT_B) teleportBCount++;
        if (cell === CellType.BUTTON) buttonCount++;
        if (cell === CellType.DOOR) doorCount++;
      }
    }

    if (boxes.length !== targetCount) {
      errors.push('箱子数必须等于目标点数');
    }

    if (teleportACount > 0 && teleportBCount === 0) {
      errors.push('有传送A必须有传送B');
    }
    if (teleportBCount > 0 && teleportACount === 0) {
      errors.push('有传送B必须有传送A');
    }

    if (buttonCount > 0 && doorCount === 0) {
      errors.push('有按钮必须有门');
    }
    if (doorCount > 0 && buttonCount === 0) {
      errors.push('有门必须有按钮');
    }

    return { valid: errors.length === 0, errors };
  }
}
