import React from 'react'
import { cn } from '@/utils/cn'

export default function Badge({
  children,
  variant = 'default', // 'default' | 'accent' | 'neutral' | 'outline'
  className = '',
}) {
  const variants = {
    default: 'bg-[#F4F2EC] text-[#57534E] border border-[#E8E5DE]',
    accent: 'bg-[#FDF4F0] text-[#C25E38] border border-[#F0D3C4]',
    neutral: 'bg-[#1C1917] text-[#FAF9F5]',
    outline: 'border border-[#D6D2C9] text-[#78716C]',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full font-sans tracking-wide',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
