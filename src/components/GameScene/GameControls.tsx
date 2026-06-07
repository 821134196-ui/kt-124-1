import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { Undo2, Redo2, RotateCcw, ArrowLeft, Footprints } from 'lucide-react';

interface GameControlsProps {
  steps: number;
  optimalSteps?: number | null;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  levelName: string;
}

const GameControls: React.FC<GameControlsProps> = ({
  steps,
  optimalSteps,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onReset,
  levelName,
}) => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center w-full max-w-4xl mx-auto mb-4 px-4 py-3 bg-[#16213e]/80 backdrop-blur rounded-xl border border-white/10">
      <div className="flex items-center gap-3">
        <span className="text-white font-bold">{levelName}</span>
        <Button
          variant="ghost"
          size="sm"
          icon={ArrowLeft}
          onClick={() => navigate('/levels')}
        >
          返回
        </Button>
      </div>

      <div className="flex items-center gap-2 text-white/90">
        <Footprints size={20} />
        <span className="text-sm opacity-70">步数</span>
        <span className="text-2xl font-bold text-[#e94560]">{steps}</span>
        {optimalSteps !== undefined && optimalSteps !== null && (
          <span className="opacity-50">/ {optimalSteps}</span>
        )}
      </div>

      <div className="flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          icon={Undo2}
          disabled={!canUndo}
          onClick={onUndo}
        />
        <Button
          variant="secondary"
          size="sm"
          icon={Redo2}
          disabled={!canRedo}
          onClick={onRedo}
        />
        <Button
          variant="danger"
          size="sm"
          icon={RotateCcw}
          onClick={onReset}
        />
      </div>
    </div>
  );
};

export default GameControls;
