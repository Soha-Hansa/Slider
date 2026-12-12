import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Utility for combining Tailwind classes safely with clsx and twMerge
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
