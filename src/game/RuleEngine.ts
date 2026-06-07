import { CellType, Direction, Entity, GameSnapshot, LevelData } from './types';
import { DIRECTIONS } from './constants';
import { LevelModel } from './LevelModel';

export class RuleEngine {
  private model: LevelModel;

  constructor(level: LevelData) {
    this.model = new LevelModel(level);
  }

  isPassable(x: number, y: number, doorsOpen: boolean): boolean {
    const cell = this.model.getCell(x, y);
    if (cell === CellType.WALL) return false;
    if (cell === CellType.DOOR) return doorsOpen;
    return true;
  }

  hasBoxAt(x: number, y: number, entities: Entity[]): boolean {
    return entities.some(e => e.type === 'box' && e.x === x && e.y === y);
  }

  slideOnIce(entity: Entity, direction: Direction, entities: Entity[], doorsOpen: boolean): Entity {
    const { dx, dy } = DIRECTIONS[direction];
    let x = entity.x;
    let y = entity.y;

    while (this.model.getCell(x, y) === CellType.ICE) {
      const nextX = x + dx;
      const nextY = y + dy;
      if (!this.isPassable(nextX, nextY, doorsOpen) || this.hasBoxAt(nextX, nextY, entities)) {
        break;
      }
      x = nextX;
      y = nextY;
    }

    return { ...entity, x, y };
  }

  handleTeleport(entity: Entity): Entity {
    const cell = this.model.getCell(entity.x, entity.y);
    if (cell !== CellType.TELEPORT_A && cell !== CellType.TELEPORT_B) {
      return entity;
    }

    const targetType = cell === CellType.TELEPORT_A ? CellType.TELEPORT_B : CellType.TELEPORT_A;
    const targets = this.model.findCells(targetType);
    if (targets.length === 0) {
      return entity;
    }

    const [target] = targets;
    return { ...entity, x: target.x, y: target.y };
  }

  checkDoorsOpen(entities: Entity[]): boolean {
    const buttons = this.model.findCells(CellType.BUTTON);
    if (buttons.length === 0) return true;
    return buttons.every(btn => this.hasBoxAt(btn.x, btn.y, entities));
  }

  checkVictory(entities: Entity[]): boolean {
    const targets = this.model.findCells(CellType.TARGET);
    const boxes = entities.filter(e => e.type === 'box');
    if (targets.length !== boxes.length) return false;
    return targets.every(t => boxes.some(b => b.x === t.x && b.y === t.y));
  }

  move(entities: Entity[], direction: Direction, doorsOpen: boolean): { entities: Entity[]; doorsOpen: boolean; moved: boolean } {
    const newEntities = entities.map(e => ({ ...e }));
    const player = newEntities.find(e => e.type === 'player');
    if (!player) return { entities, doorsOpen, moved: false };

    const { dx, dy } = DIRECTIONS[direction];
    const targetX = player.x + dx;
    const targetY = player.y + dy;

    if (!this.isPassable(targetX, targetY, doorsOpen)) {
      return { entities, doorsOpen, moved: false };
    }

    const boxIndex = newEntities.findIndex(e => e.type === 'box' && e.x === targetX && e.y === targetY);

    if (boxIndex !== -1) {
      const box = newEntities[boxIndex];
      const boxTargetX = box.x + dx;
      const boxTargetY = box.y + dy;

      if (!this.isPassable(boxTargetX, boxTargetY, doorsOpen) || this.hasBoxAt(boxTargetX, boxTargetY, newEntities)) {
        return { entities, doorsOpen, moved: false };
      }

      let movedBox: Entity = { ...box, x: boxTargetX, y: boxTargetY };
      movedBox = this.slideOnIce(movedBox, direction, newEntities, doorsOpen);
      movedBox = this.handleTeleport(movedBox);
      newEntities[boxIndex] = movedBox;

      let movedPlayer: Entity = { ...player, x: targetX, y: targetY };
      movedPlayer = this.slideOnIce(movedPlayer, direction, newEntities, doorsOpen);
      movedPlayer = this.handleTeleport(movedPlayer);
      const playerIdx = newEntities.findIndex(e => e.type === 'player');
      newEntities[playerIdx] = movedPlayer;
    } else {
      let movedPlayer: Entity = { ...player, x: targetX, y: targetY };
      movedPlayer = this.slideOnIce(movedPlayer, direction, newEntities, doorsOpen);
      movedPlayer = this.handleTeleport(movedPlayer);
      const playerIdx = newEntities.findIndex(e => e.type === 'player');
      newEntities[playerIdx] = movedPlayer;
    }

    const newDoorsOpen = this.checkDoorsOpen(newEntities);
    return { entities: newEntities, doorsOpen: newDoorsOpen, moved: true };
  }
}
