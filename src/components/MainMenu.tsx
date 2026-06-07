import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from './ui/Button'
import { Play, Edit3, Trophy, Box } from 'lucide-react'

const MainMenu: React.FC = () => {
  const navigate = useNavigate()

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
      <div
        className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden"
        style={{
          backgroundColor: '#1a1a2e',
          backgroundImage: 'radial-gradient(circle, #e94560 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          animation: 'fadeIn 0.5s ease-out',
        }}
      >
        <div className="absolute inset-0 bg-[#1a1a2e]/90 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <Box size={80} className="text-[#e94560] mb-6" strokeWidth={1.5} />

          <h1
            className="text-6xl md:text-7xl font-bold tracking-wider mb-2 drop-shadow-lg"
            style={{
              background: 'linear-gradient(to right, #e94560, #aa96da)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            推箱子
          </h1>

          <p className="text-[#a8d8ea] tracking-[0.3em] mt-2 mb-12 text-sm md:text-base">
            SOKOBAN MASTER
          </p>

          <div className="flex flex-col gap-4">
            <Button size="lg" className="w-64 flex items-center justify-center gap-2" onClick={() => navigate('/levels')}>
              <Play size={20} />
              开始游戏
            </Button>

            <Button variant="secondary" size="lg" className="w-64 flex items-center justify-center gap-2" onClick={() => navigate('/editor')}>
              <Edit3 size={20} />
              关卡编辑器
            </Button>

            <Button variant="ghost" size="lg" className="w-64 flex items-center justify-center gap-2" onClick={() => navigate('/levels')}>
              <Trophy size={20} />
              继续游戏
            </Button>
          </div>

          <p className="text-white/50 text-sm mt-12">
            方向键/WASD 移动 · Z 撤销 · R 重置
          </p>
        </div>
      </div>
    </>
  )
}

export default MainMenu
