import type { LevelData } from '../game/types';

export function downloadLevelJSON(level: LevelData, filename?: string): void {
  const json = JSON.stringify(level, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename || `${level.name || 'level'}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}
