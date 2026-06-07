import React from 'react'
import clsx from 'clsx'
import { LucideIcon } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
}

const variantStyles: Record<string, string> = {
  primary: 'bg-[#e94560] text-white hover:bg-[#ff5a75] shadow-lg hover:shadow-xl',
  secondary: 'bg-[#0f3460] text-white hover:bg-[#1a4a80]',
  ghost: 'bg-transparent text-white/80 hover:bg-white/10 border border-white/20',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

const sizeStyles: Record<string, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-8 py-4 text-lg',
}

const iconSizes: Record<string, number> = {
  sm: 16,
  md: 20,
  lg: 24,
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  className,
  children,
  ...props
}) => {
  return (
    <button
      className={clsx(
        variantStyles[variant],
        sizeStyles[size],
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#1a1a2e]',
        className
      )}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={iconSizes[size]} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={iconSizes[size]} />}
    </button>
  )
}

export { Button }
export default Button
