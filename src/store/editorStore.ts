import { create } from 'zustand';
import { CellType, LevelData, Entity } from '../game/types';

function createInitialGrid(width: number, height: number): CellType[][] {
  const grid: CellType[][] = [];
  for (let y = 0; y < height; y++) {
    const row: CellType[] = [];
    for (let x = 0; x < width; x++) {
      if (x === 0 || x === width - 1 || y === 0 || y === height - 1) {
        row.push(CellType.WALL);
      } else {
        row.push(CellType.FLOOR);
      }
    }
    grid.push(row);
  }
  return grid;
}

type SelectedElement = CellType | 'player' | 'box' | 'eraser' | null;

interface EditorState {
  grid: CellType[][];
  entities: Entity[];
  selectedElement: SelectedElement;
  width: number;
  height: number;
  levelName: string;
  resize: (width: number, height: number) => void;
  setCell: (x: number, y: number, type: CellType) => void;
  setSelectedElement: (el: any) => void;
  setLevelName: (name: string) => void;
  placeEntity: (x: number, y: number, type: 'player' | 'box') => void;
  removeEntityAt: (x: number, y: number) => void;
  clearAll: () => void;
  eraseCell: (x: number, y: number) => void;
  exportLevel: () => LevelData;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  grid: createInitialGrid(10, 8),
  entities: [],
  selectedElement: 'box',
  width: 10,
  height: 8,
  levelName: '我的关卡',

  resize: (width: number, height: number) => {
    const { grid: oldGrid, entities: oldEntities, width: oldWidth, height: oldHeight } = get();
    const newGrid: CellType[][] = [];
    for (let y = 0; y < height; y++) {
      const row: CellType[] = [];
      for (let x = 0; x < width; x++) {
        if (x < oldWidth && y < oldHeight) {
          row.push(oldGrid[y][x]);
        } else {
          row.push(CellType.EMPTY);
        }
      }
      newGrid.push(row);
    }
    const newEntities = oldEntities.filter(e => e.x < width && e.y < height);
    set({ grid: newGrid, entities: newEntities, width, height });
  },

  setCell: (x: number, y: number, type: CellType) => {
    const { grid, width, height } = get();
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const newGrid = grid.map(row => [...row]);
    newGrid[y][x] = type;
    set({ grid: newGrid });
  },

  setSelectedElement: (el: any) => {
    set({ selectedElement: el });
  },

  setLevelName: (name: string) => {
    set({ levelName: name });
  },

  placeEntity: (x: number, y: number, type: 'player' | 'box') => {
    const { entities, width, height } = get();
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    let newEntities = entities.filter(e => !(e.x === x && e.y === y));
    if (type === 'player') {
      newEntities = newEntities.filter(e => e.type !== 'player');
    }
    const id = `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    newEntities.push({ id, type, x, y });
    set({ entities: newEntities });
  },

  removeEntityAt: (x: number, y: number) => {
    const { entities } = get();
    const newEntities = entities.filter(e => !(e.x === x && e.y === y));
    set({ entities: newEntities });
  },

  clearAll: () => {
    const newGrid: CellType[][] = [];
    for (let y = 0; y < 8; y++) {
      const row: CellType[] = [];
      for (let x = 0; x < 10; x++) {
        row.push(CellType.EMPTY);
      }
      newGrid.push(row);
    }
    set({ grid: newGrid, entities: [], width: 10, height: 8 });
  },

  eraseCell: (x: number, y: number) => {
    const { grid, entities, width, height } = get();
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const newGrid = grid.map(row => [...row]);
    newGrid[y][x] = CellType.FLOOR;
    const newEntities = entities.filter(e => !(e.x === x && e.y === y));
    set({ grid: newGrid, entities: newEntities });
  },

  exportLevel: (): LevelData => {
    const { grid, entities, width, height, levelName } = get();
    return {
      id: 'custom',
      name: levelName,
      width,
      height,
      grid: grid.map(row => [...row]),
      entities: entities.map(e => ({ ...e })),
      starThresholds: [20, 30, 50],
    };
  },
}));
