import { ChapterData, LevelData } from '../../game/types';
import { chapter1 } from './chapter1';
import { chapter2 } from './chapter2';
import { chapter3 } from './chapter3';
import { chapter4 } from './chapter4';

export const chapters: ChapterData[] = [chapter1, chapter2, chapter3, chapter4];

export function getChapter(id: string): ChapterData | undefined {
  return chapters.find((ch) => ch.id === id);
}

export function getLevel(chapterId: string, levelId: string): LevelData | undefined {
  const chapter = getChapter(chapterId);
  if (!chapter) return undefined;
  return chapter.levels.find((lv) => lv.id === levelId);
}
