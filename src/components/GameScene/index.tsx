import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGameStore } from '../../store/gameStore';
import { useProgressStore } from '../../store/progressStore';
import { chapters, getLevel } from '../../data/levels';
import useGameControls from '../../hooks/useGameControls';
import GameBoard from './GameBoard';
import GameControls from './GameControls';
import VictoryModal from './VictoryModal';
import Button from '../ui/Button';
import { ArrowLeft } from 'lucide-react';

const GameScene: React.FC = () => {
  const { chapterId, levelId } = useParams<{ chapterId: string; levelId: string }>();
  const navigate = useNavigate();

  const level = useGameStore((s) => s.level);
  const entities = useGameStore((s) => s.entities);
  const steps = useGameStore((s) => s.steps);
  const doorsOpen = useGameStore((s) => s.doorsOpen);
  const isVictory = useGameStore((s) => s.isVictory);
  const loadLevel = useGameStore((s) => s.loadLevel);
  const move = useGameStore((s) => s.move);
  const undo = useGameStore((s) => s.undo);
  const redo = useGameStore((s) => s.redo);
  const reset = useGameStore((s) => s.reset);
  const canUndo = useGameStore((s) => s.canUndo());
  const canRedo = useGameStore((s) => s.canRedo());

  const recordVictory = useProgressStore((s) => s.recordVictory);
  const hydrate = useProgressStore((s) => s.hydrate);

  useGameControls(move, undo, reset, !isVictory);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!chapterId || !levelId) return;
    const foundLevel = getLevel(chapterId, levelId);
    if (foundLevel) {
      loadLevel(foundLevel);
    }
  }, [chapterId, levelId, loadLevel]);

  useEffect(() => {
    if (isVictory && level && chapterId && levelId) {
      recordVictory(chapterId, levelId, steps, level.starThresholds);
    }
  }, [isVictory, level, chapterId, levelId, steps, recordVictory]);

  let hasNextLevel = false;
  if (level && chapterId) {
    const chapter = chapters.find((c) => c.id === chapterId);
    if (chapter) {
      const idx = chapter.levels.findIndex((l) => l.id === level.id);
      hasNextLevel = idx >= 0 && idx < chapter.levels.length - 1;
    }
  }

  const handleNextLevel = () => {
    if (!level || !chapterId) return;
    const chapter = chapters.find((c) => c.id === chapterId);
    if (!chapter) return;
    const idx = chapter.levels.findIndex((l) => l.id === level.id);
    if (idx >= 0 && idx < chapter.levels.length - 1) {
      const nextLevel = chapter.levels[idx + 1];
      navigate(`/game/${chapterId}/${nextLevel.id}`);
    }
  };

  if (!level) {
    return (
      <div className="min-h-screen bg-[#1a1a2e] flex flex-col items-center justify-center p-4">
        <p className="text-white text-xl mb-4">关卡不存在</p>
        <Button variant="secondary" icon={ArrowLeft} onClick={() => navigate('/levels')}>
          返回关卡列表
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex flex-col items-center justify-center p-4">
      <GameControls
        steps={steps}
        optimalSteps={level.optimalSteps}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        onReset={reset}
        levelName={level.name}
      />

      <GameBoard
        level={level}
        entities={entities}
        doorsOpen={doorsOpen}
      />

      <VictoryModal
        open={isVictory}
        level={level}
        steps={steps}
        hasNextLevel={hasNextLevel}
        onReplay={reset}
        onNextLevel={handleNextLevel}
      />
    </div>
  );
};

export default GameScene;
