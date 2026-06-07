import React from 'react';
import { LevelData, Entity } from '../../game/types';
import { CELL_SIZE } from '../../game/constants';
import CellRenderer from './CellRenderer';

interface GameBoardProps {
  level: LevelData;
  entities: Entity[];
  doorsOpen: boolean;
  isEditor?: boolean;
  hoveredCell?: { x: number; y: number } | null;
  onCellClick?: (x: number, y: number) => void;
  onCellHover?: (x: number, y: number) => void;
}

const GameBoard: React.FC<GameBoardProps> = ({
  level,
  entities,
  doorsOpen,
  isEditor,
  hoveredCell,
  onCellClick,
  onCellHover,
}) => {
  const getEntityAt = (x: number, y: number): Entity | undefined => {
    return entities.find((e) => e.x === x && e.y === y);
  };

  return (
    <div className="relative inline-block bg-[#0d0d1a] p-2 rounded-lg border border-white/10 shadow-2xl">
      <div
        className="grid gap-0"
        style={{
          gridTemplateColumns: `repeat(${level.width}, ${CELL_SIZE}px)`,
        }}
      >
        {level.grid.map((row, y) =>
          row.map((cellType, x) => {
            const entity = getEntityAt(x, y);
            const isHovered = hoveredCell?.x === x && hoveredCell?.y === y;
            return (
              <div
                key={`${x}-${y}`}
                onMouseEnter={() => onCellHover?.(x, y)}
              >
                <CellRenderer
                  cellType={cellType}
                  entity={entity}
                  x={x}
                  y={y}
                  doorsOpen={doorsOpen}
                  isEditor={isEditor}
                  isHovered={isHovered}
                  onClick={onCellClick ? () => onCellClick(x, y) : undefined}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default GameBoard;
