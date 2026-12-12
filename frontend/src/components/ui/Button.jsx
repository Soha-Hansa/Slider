import React from 'react'
import { cn } from '@/utils/cn'

/**
 * Editorial-inspired Button component.
 * Avoids aggressive neon gradients and maintains refined tactile feedback.
 */
export default function Button({
  children,
  className = '',
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent'
  size = 'md', // 'sm' | 'md' | 'lg'
  disabled = false,
  isLoading = false,
  type = 'button',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer select-none rounded-lg focus-ring disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none'

  const variants = {
    primary:
      'bg-[#1C1917] text-[#FAF9F5] hover:bg-[#2E2A27] active:scale-[0.98] shadow-sm',
    accent:
      'bg-[#C25E38] text-white hover:bg-[#A94E2C] active:scale-[0.98] shadow-sm shadow-[#C25E38]/20',
    secondary:
      'bg-[#F4F2EC] text-[#1C1917] hover:bg-[#EAE7DF] active:scale-[0.98] border border-[#E8E5DE]',
    outline:
      'bg-transparent text-[#1C1917] hover:bg-[#F4F2EC] border border-[#D6D2C9] active:scale-[0.98]',
    ghost:
      'bg-transparent text-[#57534E] hover:text-[#1C1917] hover:bg-[#F4F2EC] active:scale-[0.98]',
  }

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5 font-medium tracking-tight',
  }

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-1.5" />
      ) : (
        Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />
      )}
      {children}
      {!isLoading && Icon && iconPosition === 'right' && (
        <Icon className="w-4 h-4 shrink-0" />
      )}
    </button>
  )
}
