import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEditorStore } from '../../store/editorStore';
import { useGameStore } from '../../store/gameStore';
import { CellType } from '../../game/types';
import type { Direction } from '../../game/types';
import useGameControls from '../../hooks/useGameControls';
import { downloadLevelJSON } from '../../utils/exportLevel';
import { Solver } from '../../game/Solver';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import GameBoard from '../GameScene/GameBoard';
import ElementPanel from './ElementPanel';
import EditorToolbar from './EditorToolbar';
import { Home, AlertCircle, CheckCircle } from 'lucide-react';

const LevelEditor: React.FC = () => {
  const navigate = useNavigate();

  const {
    grid,
    entities,
    selectedElement,
    width,
    height,
    levelName,
    resize,
    setCell,
    setSelectedElement,
    setLevelName,
    placeEntity,
    clearAll,
    eraseCell,
    exportLevel,
  } = useEditorStore();

  const {
    level,
    entities: gameEntities,
    steps,
    doorsOpen,
    isVictory,
    loadLevel,
    move,
    undo,
    reset,
  } = useGameStore();

  const [isPlayMode, setIsPlayMode] = useState<boolean>(false);
  const [validationResult, setValidationResult] = useState<{ valid: boolean; errors: string[] } | null>(null);
  const [showValidationModal, setShowValidationModal] = useState<boolean>(false);

  const handleCellClick = useCallback(
    (x: number, y: number) => {
      if (isPlayMode) return;
      if (selectedElement === 'eraser') {
        eraseCell(x, y);
      } else if (selectedElement === 'player') {
        placeEntity(x, y, 'player');
      } else if (selectedElement === 'box') {
        placeEntity(x, y, 'box');
      } else if (selectedElement !== null && typeof selectedElement === 'number') {
        setCell(x, y, selectedElement as CellType);
      }
    },
    [selectedElement, isPlayMode, eraseCell, placeEntity, setCell]
  );

  const togglePlayMode = useCallback(() => {
    const next = !isPlayMode;
    setIsPlayMode(next);
    if (next) {
      const lvl = exportLevel();
      loadLevel(lvl);
    } else {
      reset();
    }
  }, [isPlayMode, exportLevel, loadLevel, reset]);

  useGameControls(move as (dir: Direction) => void, undo, reset, isPlayMode);

  const handleValidate = useCallback(() => {
    const lvl = exportLevel();
    const result = Solver.validateLevel(lvl);
    setValidationResult(result);
    setShowValidationModal(true);
  }, [exportLevel]);

  const handleExport = useCallback(() => {
    const lvl = exportLevel();
    downloadLevelJSON(lvl);
  }, [exportLevel]);

  const tempLevel = React.useMemo(
    () => ({
      id: 'editor-preview',
      name: levelName,
      width,
      height,
      grid,
      entities,
      starThresholds: [20, 30, 50] as [number, number, number],
    }),
    [width, height, grid, entities, levelName]
  );

  return (
    <div className="min-h-screen bg-[#1a1a2e] p-4 md:p-6">
      <div className="flex justify-between items-center mb-4">
        <Button variant="ghost" size="sm" icon={Home} onClick={() => navigate('/')} />
        <h1 className="text-2xl font-bold text-white">关卡编辑器</h1>
        <div className="w-[120px]" />
      </div>

      <EditorToolbar
        levelName={levelName}
        onNameChange={setLevelName}
        width={width}
        height={height}
        onResize={resize}
        isPlayMode={isPlayMode}
        onTogglePlayMode={togglePlayMode}
        onClear={clearAll}
        onValidate={handleValidate}
        onExport={handleExport}
      />

      <div className="flex gap-4">
        {!isPlayMode && (
          <ElementPanel selected={selectedElement} onSelect={setSelectedElement} />
        )}
        <div className="flex-1 flex flex-col items-start justify-center">
          {isPlayMode && level ? (
            <>
              <GameBoard level={level} entities={gameEntities} doorsOpen={doorsOpen} />
              <div className="flex justify-center gap-2 mt-4 w-full">
                <span className="text-white/80 self-center">步数: {steps}</span>
                <Button variant="secondary" size="sm" onClick={undo}>
                  撤销(Z)
                </Button>
                <Button variant="secondary" size="sm" onClick={reset}>
                  重置(R)
                </Button>
                <Button variant="primary" size="sm" onClick={togglePlayMode}>
                  停止试玩
                </Button>
              </div>
              {isVictory && (
                <div className="text-center text-green-400 text-lg mt-4 w-full">
                  🎉 恭喜通关！
                </div>
              )}
            </>
          ) : (
            <GameBoard
              level={tempLevel}
              entities={entities}
              doorsOpen={true}
              isEditor={true}
              onCellClick={handleCellClick}
            />
          )}
        </div>
      </div>

      <Modal open={showValidationModal} onClose={() => setShowValidationModal(false)} title="关卡验证结果">
        {validationResult?.valid ? (
          <>
            <div className="flex items-center gap-3 text-green-400 text-lg mb-2">
              <CheckCircle size={24} /> 关卡结构有效！
            </div>
            <p className="text-white/70 text-sm mb-4">求解功能为占位，默认返回可解。</p>
          </>
        ) : (
          <>
            <div className="flex items-center gap-3 text-red-400 text-lg mb-4">
              <AlertCircle size={24} /> 发现以下问题：
            </div>
            <ul className="list-disc list-inside text-white/80 space-y-1 mb-4">
              {validationResult?.errors.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </>
        )}
        <Button variant="primary" onClick={() => setShowValidationModal(false)}>
          关闭
        </Button>
      </Modal>
    </div>
  );
};

export default LevelEditor;
