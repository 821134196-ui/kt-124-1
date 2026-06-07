import React from 'react';
import { Button } from '../ui/Button';

interface EditorToolbarProps {
  levelName: string;
  onNameChange: (v: string) => void;
  width: number;
  height: number;
  onResize: (w: number, h: number) => void;
  isPlayMode: boolean;
  onTogglePlayMode: () => void;
  onClear: () => void;
  onValidate: () => void;
  onExport: () => void;
}

const EditorToolbar: React.FC<EditorToolbarProps> = ({
  levelName,
  onNameChange,
  width,
  height,
  onResize,
  isPlayMode,
  onTogglePlayMode,
  onClear,
  onValidate,
  onExport,
}) => {
  const [w, setW] = React.useState(width);
  const [h, setH] = React.useState(height);

  React.useEffect(() => {
    setW(width);
    setH(height);
  }, [width, height]);

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-[#16213e] rounded-xl border border-white/10 mb-4">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={levelName}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="关卡名称"
          className="bg-[#0d0d1a] text-white px-3 py-2 rounded-lg border border-white/10 focus:border-[#e94560] outline-none w-40"
        />
        <label className="text-white/70 text-sm mr-1">宽:</label>
        <input
          type="number"
          value={w}
          min={5}
          max={20}
          onChange={(e) => setW(Number(e.target.value))}
          className="bg-[#0d0d1a] text-white px-2 py-2 rounded-lg border border-white/10 focus:border-[#e94560] outline-none w-16"
        />
        <label className="text-white/70 text-sm mr-1">高:</label>
        <input
          type="number"
          value={h}
          min={5}
          max={20}
          onChange={(e) => setH(Number(e.target.value))}
          className="bg-[#0d0d1a] text-white px-2 py-2 rounded-lg border border-white/10 focus:border-[#e94560] outline-none w-16"
        />
        <Button size="sm" variant="secondary" onClick={() => onResize(w, h)}>
          应用
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button variant={isPlayMode ? 'primary' : 'secondary'} onClick={onTogglePlayMode}>
          ▶ 试玩模式
        </Button>
        <Button variant="secondary" size="sm" onClick={onClear}>
          🧹 清空
        </Button>
        <Button variant="secondary" size="sm" onClick={onValidate}>
          ✓ 验证
        </Button>
      </div>

      <div className="ml-auto">
        <Button variant="primary" onClick={onExport}>
          📥 导出 JSON
        </Button>
      </div>
    </div>
  );
};

export default EditorToolbar;
