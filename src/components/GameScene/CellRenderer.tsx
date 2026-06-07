import React from 'react';
import { CellType, Entity } from '../../game/types';
import { CELL_SIZE } from '../../game/constants';
import { cn } from '../../lib/utils';

interface CellRendererProps {
  cellType: CellType;
  entity?: Entity;
  x: number;
  y: number;
  doorsOpen: boolean;
  isEditor?: boolean;
  isHovered?: boolean;
  onClick?: () => void;
}

const CellRenderer: React.FC<CellRendererProps> = ({
  cellType,
  entity,
  x,
  y,
  doorsOpen,
  isEditor,
  isHovered,
  onClick,
}) => {
  void x;
  void y;
  void isEditor;
  const getCellStyles = () => {
    switch (cellType) {
      case CellType.EMPTY:
        return 'bg-transparent';
      case CellType.FLOOR:
        return 'bg-[#2a2a4a] border border-[#3a3a5a]';
      case CellType.WALL:
        return 'bg-[#0f3460] border-2 border-[#1a5490] shadow-inner';
      case CellType.TARGET:
        return 'bg-[#2a2a4a] border border-[#3a3a5a]';
      case CellType.ICE:
        return 'bg-[#a8d8ea]/30 border border-[#a8d8ea]/50 ice-shine';
      case CellType.TELEPORT_A:
      case CellType.TELEPORT_B:
        return 'bg-[#aa96da]/30 border border-[#aa96da]';
      case CellType.BUTTON:
        return 'bg-[#2a2a4a] border border-[#3a3a5a]';
      case CellType.DOOR:
        return doorsOpen
          ? 'bg-[#2a2a4a]/30 border border-dashed border-green-400/50'
          : 'bg-[#5a2a2a] border-2 border-[#8a3a3a]';
      default:
        return '';
    }
  };

  const isOnTarget = cellType === CellType.TARGET;

  return (
    <div
      className={cn(
        'relative flex items-center justify-center select-none',
        getCellStyles(),
        isHovered && 'ring-2 ring-white/40 ring-inset z-10',
        onClick && 'cursor-pointer'
      )}
      style={{ width: CELL_SIZE, height: CELL_SIZE }}
      onClick={onClick}
    >
      {cellType === CellType.TARGET && (
        <div className="w-3 h-3 rounded-full bg-[#fbbf24] shadow-[0_0_8px_rgba(251,191,36,0.6)]" />
      )}

      {cellType === CellType.TELEPORT_A && (
        <span className="text-[#aa96da] font-bold text-lg">A</span>
      )}

      {cellType === CellType.TELEPORT_B && (
        <span className="text-[#aa96da] font-bold text-lg">B</span>
      )}

      {cellType === CellType.BUTTON && (
        <div className="w-6 h-6 rounded-full bg-[#fcbad3] shadow-inner border-2 border-[#e8a5bd] flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-[#d899ad]" />
        </div>
      )}

      {cellType === CellType.DOOR && (
        <div
          className={cn(
            'w-1 rounded-full',
            doorsOpen ? 'bg-green-400/50 h-4' : 'bg-[#3a1a1a] h-8'
          )}
        />
      )}

      {entity && entity.type === 'player' && (
        <div className="absolute z-10 w-9 h-9 rounded-full bg-gradient-to-br from-[#4fc3f7] via-[#ff9800] to-[#ff9800] border-2 border-white shadow-lg shadow-black/30 transition-all duration-150 flex items-center justify-center text-base">
          🧑
        </div>
      )}

      {entity && entity.type === 'box' && (
        <div
          className={cn(
            'absolute z-10 w-9 h-9 rounded bg-gradient-to-br from-[#d97706] to-[#92400e] border-2 border-[#d97706] flex items-center justify-center text-white/80 font-bold shadow-md',
            isOnTarget && 'ring-2 ring-green-400 shadow-green-400/50 shadow-lg'
          )}
        >
          <span className="text-lg leading-none">×</span>
        </div>
      )}
    </div>
  );
};

export default CellRenderer;
