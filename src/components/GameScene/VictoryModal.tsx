import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import StarRating from '../../components/ui/StarRating';
import { calculateStars } from '../../utils/starCalculator';
import { LevelData } from '../../game/types';
import { Trophy, RotateCcw, ArrowRight, Home } from 'lucide-react';

interface VictoryModalProps {
  open: boolean;
  level: LevelData;
  steps: number;
  hasNextLevel: boolean;
  onReplay: () => void;
  onNextLevel: () => void;
}

const VictoryModal: React.FC<VictoryModalProps> = ({
  open,
  level,
  steps,
  hasNextLevel,
  onReplay,
  onNextLevel,
}) => {
  const navigate = useNavigate();
  const stars = calculateStars(steps, level.starThresholds);

  return (
    <Modal open={open}>
      <div className="flex flex-col items-center">
        <div className="text-center mb-2">
          <Trophy className="inline-block text-yellow-400 w-10 h-10 mr-2" />
          <h2 className="text-3xl font-bold text-white inline">恭喜通关！</h2>
        </div>

        <StarRating stars={stars} size={48} animated />

        <p className="text-xl text-white/90 mt-4">{level.name}</p>
        <p className="text-lg text-[#e94560] font-bold mt-2">本次步数：{steps}</p>

        {level.optimalSteps !== undefined && (
          <p className="text-white/60 mt-1">最优步数：{level.optimalSteps}</p>
        )}

        <p className="text-sm text-white/50 mt-2">
          三星门槛：{level.starThresholds[0]} / {level.starThresholds[1]} / {level.starThresholds[2]}
        </p>

        <div className="flex gap-3 mt-8 justify-center flex-wrap">
          <Button
            variant="secondary"
            icon={RotateCcw}
            onClick={onReplay}
          >
            重玩
          </Button>
          {hasNextLevel && (
            <Button
              variant="primary"
              icon={ArrowRight}
              iconPosition="right"
              onClick={onNextLevel}
            >
              下一关
            </Button>
          )}
          <Button
            variant="ghost"
            icon={Home}
            onClick={() => navigate('/levels')}
          >
            关卡列表
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default VictoryModal;
