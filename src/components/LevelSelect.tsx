import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { chapters } from '../data/levels';
import useProgressStore from '../store/progressStore';
import Button from '../components/ui/Button';
import StarRating from '../components/ui/StarRating';
import { ChevronLeft, ChevronRight, Home, Lock, Star, Trophy } from 'lucide-react';
import { ChapterData } from '../game/types';

const LevelSelect: React.FC = () => {
  const [currentChapterIndex, setCurrentChapterIndex] = useState<number>(0);
  const navigate = useNavigate();

  const hydrate = useProgressStore((state) => state.hydrate);
  const getLevelProgress = useProgressStore((state) => state.getLevelProgress);
  const isUnlocked = useProgressStore((state) => state.isUnlocked);
  const getTotalStars = useProgressStore((state) => state.getTotalStars);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const currentChapter: ChapterData = chapters[currentChapterIndex];
  const totalLevels = currentChapter.levels.length;
  const completedLevels = currentChapter.levels.filter((level) =>
    getLevelProgress(currentChapter.id, level.id).completed
  ).length;
  const progressPercent = totalLevels > 0 ? (completedLevels / totalLevels) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#1a1a2e] p-6 md:p-10">
      <div className="flex justify-between items-center mb-8">
        <Button variant="ghost" size="sm" icon={Home} onClick={() => navigate('/')} />
        <h1 className="text-3xl font-bold text-white">关卡选择</h1>
        <div className="flex items-center gap-2 text-[#fbbf24] text-xl">
          <Trophy size={24} />
          <span>{getTotalStars()}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mb-10">
        <Button
          variant="ghost"
          size="sm"
          icon={ChevronLeft}
          disabled={currentChapterIndex <= 0}
          onClick={() => setCurrentChapterIndex((prev) => prev - 1)}
        />
        <div className="bg-[#16213e] border-2 border-[#e94560]/50 rounded-2xl px-10 py-6 text-center shadow-xl min-w-[280px]">
          <h2 className="text-2xl font-bold text-white mb-1">{currentChapter.name}</h2>
          <p className="text-white/60 text-sm">{currentChapter.description}</p>
          <div className="w-full h-2 bg-white/10 rounded-full mt-4">
            <div
              className="h-full bg-green-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          icon={ChevronRight}
          disabled={currentChapterIndex >= chapters.length - 1}
          onClick={() => setCurrentChapterIndex((prev) => prev + 1)}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
        {currentChapter.levels.map((level, idx) => {
          const unlocked = isUnlocked(currentChapter.id, level.id, chapters);
          const progress = getLevelProgress(currentChapter.id, level.id);

          return (
            <div
              key={level.id}
              className={`relative rounded-xl p-4 transition-all duration-200 ${
                unlocked
                  ? 'bg-[#16213e] hover:bg-[#1f2e52] hover:scale-105 cursor-pointer border border-white/10 hover:border-[#e94560]/50'
                  : 'bg-black/30 border border-white/5 cursor-not-allowed opacity-60'
              }`}
              onClick={() => {
                if (unlocked) {
                  navigate(`/play/${currentChapter.id}/${level.id}`);
                }
              }}
            >
              <div className="text-center">
                {!unlocked ? (
                  <Lock className="mx-auto text-white/40" size={32} />
                ) : (
                  <div className="text-4xl font-bold text-white mb-2">{idx + 1}</div>
                )}
              </div>
              <div className="text-white/80 text-sm text-center mb-3">{level.name}</div>
              <div className="flex justify-center">
                <StarRating stars={progress.stars} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LevelSelect;
