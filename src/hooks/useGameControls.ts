import { useEffect } from 'react';
import type { Direction } from '../game/types';

function useGameControls(
  onMove: (dir: Direction) => void,
  onUndo: () => void,
  onReset: () => void,
  enabled: boolean = true,
): void {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'ArrowUp':
        case 'KeyW':
          e.preventDefault();
          onMove('up');
          break;
        case 'ArrowDown':
        case 'KeyS':
          e.preventDefault();
          onMove('down');
          break;
        case 'ArrowLeft':
        case 'KeyA':
          e.preventDefault();
          onMove('left');
          break;
        case 'ArrowRight':
        case 'KeyD':
          e.preventDefault();
          onMove('right');
          break;
        case 'KeyZ':
          e.preventDefault();
          onUndo();
          break;
        case 'KeyR':
          e.preventDefault();
          onReset();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onMove, onUndo, onReset, enabled]);
}

export default useGameControls;
