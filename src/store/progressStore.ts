import { create } from 'zustand';
import { PlayerProgress, LevelProgress } from '../game/types';

const STORAGE_KEY = 'sokoban-progress';

interface ProgressState {
  progress: PlayerProgress;
  hydrate: () => void;
  persist: () => void;
  recordVictory: (chapterId: string, levelId: string, steps: number, starThresholds: [number, number, number]) => void;
  getLevelProgress: (chapterId: string, levelId: string) => LevelProgress;
  isUnlocked: (chapterId: string, levelId: string, chaptersArray: any[]) => boolean;
  getTotalStars: () => number;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  progress: {},

  hydrate: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        set({ progress: parsed });
      }
    } catch (e) {
      set({ progress: {} });
    }
  },

  persist: () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(get().progress));
    } catch (e) {
    }
  },

  recordVictory: (chapterId: string, levelId: string, steps: number, starThresholds: [number, number, number]) => {
    let stars: 0 | 1 | 2 | 3 = 0;
    if (steps <= starThresholds[0]) stars = 3;
    else if (steps <= starThresholds[1]) stars = 2;
    else if (steps <= starThresholds[2]) stars = 1;

    const current = get().progress;
    const chapter = current[chapterId] || {};
    const level = chapter[levelId] || { completed: false, bestSteps: null, stars: 0 as 0 | 1 | 2 | 3 };

    const bestSteps = level.bestSteps === null ? steps : Math.min(level.bestSteps, steps);
    const bestStars = Math.max(level.stars, stars) as 0 | 1 | 2 | 3;

    const updated = {
      ...current,
      [chapterId]: {
        ...chapter,
        [levelId]: {
          completed: true,
          bestSteps,
          stars: bestStars,
        },
      },
    };

    set({ progress: updated });
    get().persist();
  },

  getLevelProgress: (chapterId: string, levelId: string): LevelProgress => {
    const current = get().progress;
    const chapter = current[chapterId];
    if (!chapter) {
      return { completed: false, bestSteps: null, stars: 0 };
    }
    const level = chapter[levelId];
    if (!level) {
      return { completed: false, bestSteps: null, stars: 0 };
    }
    return level;
  },

  isUnlocked: (chapterId: string, levelId: string, chaptersArray: any[]): boolean => {
    if (chaptersArray.length === 0) return false;
    const firstChapter = chaptersArray[0];
    if (!firstChapter || firstChapter.levels.length === 0) return false;
    const firstLevel = firstChapter.levels[0];
    if (firstChapter.id === chapterId && firstLevel.id === levelId) {
      return true;
    }

    for (let ci = 0; ci < chaptersArray.length; ci++) {
      const chapter = chaptersArray[ci];
      for (let li = 0; li < chapter.levels.length; li++) {
        const level = chapter.levels[li];
        if (level.id === levelId && chapter.id === chapterId) {
          if (li > 0) {
            const prevLevel = chapter.levels[li - 1];
            const prevProgress = get().getLevelProgress(chapter.id, prevLevel.id);
            return prevProgress.completed;
          } else if (ci > 0) {
            const prevChapter = chaptersArray[ci - 1];
            const prevLevels = prevChapter.levels;
            if (prevLevels.length === 0) return false;
            const lastPrevLevel = prevLevels[prevLevels.length - 1];
            const prevProgress = get().getLevelProgress(prevChapter.id, lastPrevLevel.id);
            return prevProgress.completed;
          }
          return false;
        }
      }
    }
    return false;
  },

  getTotalStars: (): number => {
    const progress = get().progress;
    let total = 0;
    for (const chapterId in progress) {
      const chapter = progress[chapterId];
      for (const levelId in chapter) {
        total += chapter[levelId].stars;
      }
    }
    return total;
  },
}));

export default useProgressStore;
