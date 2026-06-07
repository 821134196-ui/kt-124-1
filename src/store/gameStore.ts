import { create } from 'zustand';
import { LevelData, Entity, Direction, GameSnapshot } from '../game/types';
import { RuleEngine } from '../game/RuleEngine';
import { HistoryManager } from '../game/HistoryManager';

interface GameState {
  level: LevelData | null;
  entities: Entity[];
  steps: number;
  doorsOpen: boolean;
  isVictory: boolean;
  historyManager: HistoryManager;
  ruleEngine: RuleEngine | null;
  loadLevel: (level: LevelData) => void;
  move: (direction: Direction) => void;
  undo: () => void;
  redo: () => void;
  reset: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

export const useGameStore = create<GameState>((set, get) => ({
  level: null,
  entities: [],
  steps: 0,
  doorsOpen: true,
  isVictory: false,
  historyManager: new HistoryManager(),
  ruleEngine: null,

  loadLevel: (level: LevelData) => {
    const ruleEngine = new RuleEngine(level);
    const entities = level.entities.map(e => ({ ...e }));
    const doorsOpen = ruleEngine.checkDoorsOpen(entities);
    const isVictory = ruleEngine.checkVictory(entities);
    const historyManager = new HistoryManager();
    historyManager.push({ entities, steps: 0, doorsOpen });
    set({
      level,
      entities,
      steps: 0,
      doorsOpen,
      isVictory,
      historyManager,
      ruleEngine,
    });
  },

  move: (direction: Direction) => {
    const { entities, doorsOpen, ruleEngine, historyManager, steps, isVictory } = get();
    if (!ruleEngine || isVictory) return;

    const result = ruleEngine.move(entities, direction, doorsOpen);
    if (!result.moved) return;

    const newSteps = steps + 1;
    const newIsVictory = ruleEngine.checkVictory(result.entities);
    historyManager.push({
      entities: result.entities,
      steps: newSteps,
      doorsOpen: result.doorsOpen,
    });

    set({
      entities: result.entities,
      steps: newSteps,
      doorsOpen: result.doorsOpen,
      isVictory: newIsVictory,
    });
  },

  undo: () => {
    const { historyManager, ruleEngine } = get();
    if (!ruleEngine) return;
    const snapshot = historyManager.undo();
    if (!snapshot) return;
    const isVictory = ruleEngine.checkVictory(snapshot.entities);
    set({
      entities: snapshot.entities,
      steps: snapshot.steps,
      doorsOpen: snapshot.doorsOpen,
      isVictory,
    });
  },

  redo: () => {
    const { historyManager, ruleEngine } = get();
    if (!ruleEngine) return;
    const snapshot = historyManager.redo();
    if (!snapshot) return;
    const isVictory = ruleEngine.checkVictory(snapshot.entities);
    set({
      entities: snapshot.entities,
      steps: snapshot.steps,
      doorsOpen: snapshot.doorsOpen,
      isVictory,
    });
  },

  reset: () => {
    const { level } = get();
    if (level) {
      get().loadLevel(level);
    }
  },

  canUndo: () => {
    return get().historyManager.canUndo();
  },

  canRedo: () => {
    return get().historyManager.canRedo();
  },
}));
