import React from 'react';
import { CellType } from '../../game/types';

interface ElementPanelProps {
  selected: CellType | 'player' | 'box' | 'eraser' | null;
  onSelect: (el: CellType | 'player' | 'box' | 'eraser') => void;
}

const elements = [
  { label: '玩家', value: 'player' as const, symbol: '🧑', color: 'bg-blue-500' },
  { label: '箱子', value: 'box' as const, symbol: '📦', color: 'bg-orange-500' },
  { label: '地板', value: CellType.FLOOR, symbol: '·', color: 'bg-[#2a2a4a]' },
  { label: '墙', value: CellType.WALL, symbol: '#', color: 'bg-[#0f3460]' },
  { label: '目标点', value: CellType.TARGET, symbol: '◎', color: 'bg-yellow-900/50 border-yellow-500' },
  { label: '冰面', value: CellType.ICE, symbol: '❄', color: 'bg-[#a8d8ea]/50' },
  { label: '传送A', value: CellType.TELEPORT_A, symbol: 'A', color: 'bg-purple-500/50' },
  { label: '传送B', value: CellType.TELEPORT_B, symbol: 'B', color: 'bg-purple-500/50' },
  { label: '按钮', value: CellType.BUTTON, symbol: '◉', color: 'bg-pink-500/50' },
  { label: '门', value: CellType.DOOR, symbol: '🚪', color: 'bg-red-900/50' },
  { label: '橡皮擦', value: 'eraser' as const, symbol: '🧽', color: 'bg-gray-500/50' },
];

const ElementPanel: React.FC<ElementPanelProps> = ({ selected, onSelect }) => {
  return (
    <div className="flex flex-col gap-2 p-4 bg-[#16213e] rounded-xl border border-white/10 w-48">
      <h3 className="text-white font-bold text-lg mb-2">元素</h3>
      {elements.map((el) => (
        <button
          key={el.label}
          onClick={() => onSelect(el.value)}
          className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
            selected === el.value
              ? 'bg-[#e94560] scale-105 shadow-lg'
              : 'bg-white/5 hover:bg-white/10'
          }`}
        >
          <div
            className={`w-8 h-8 rounded flex items-center justify-center text-white text-sm ${el.color}`}
          >
            {el.symbol}
          </div>
          <span className="text-white text-sm">{el.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ElementPanel;
