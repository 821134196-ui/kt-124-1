import React from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose?: () => void
  children: React.ReactNode
  title?: string
}

const Modal: React.FC<ModalProps> = ({ open, onClose, children, title }) => {
  if (!open) return null

  return (
    <>
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center">
        <div className="bg-[#1a1a2e] border-2 border-[#e94560]/50 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl relative" style={{ animation: 'slideUp 0.3s ease-out' }}>
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
          )}
          {title && (
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: '"Press Start 2P", monospace' }}>
              {title}
            </h2>
          )}
          {children}
        </div>
      </div>
    </>
  )
}

export { Modal }
export default Modal
