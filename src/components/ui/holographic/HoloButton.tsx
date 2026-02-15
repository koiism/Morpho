'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

interface HoloButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg' | 'icon'
  isLoading?: boolean
}

export const HoloButton = React.forwardRef<HTMLButtonElement, HoloButtonProps>(
  ({ className, children, variant = 'primary', size = 'md', isLoading, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02, x: 2 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'relative isolate inline-flex items-center justify-center gap-2 overflow-hidden border font-mono text-sm font-bold uppercase tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
          // Variants
          variant === 'primary' &&
            'border-primary bg-primary/10 text-primary hover:bg-primary/20 hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.4)]',
          variant === 'secondary' &&
            'border-secondary bg-secondary/10 text-secondary hover:bg-secondary/20',
          variant === 'ghost' &&
            'border-transparent bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground',
          variant === 'destructive' &&
            'border-destructive bg-destructive/10 text-destructive hover:bg-destructive/20',
          // Sizes
          size === 'sm' && 'h-8 px-3 text-xs',
          size === 'md' && 'h-10 px-4',
          size === 'lg' && 'h-12 px-6 text-base',
          size === 'icon' && 'h-10 w-10',
          className
        )}
        {...props}
      >
        {/* Background Scan Effect */}
        <div className="absolute inset-0 -z-10 translate-y-full bg-linear-to-b from-transparent via-primary/10 to-transparent transition-transform duration-500 group-hover:translate-y-[-100%]" />

        {/* Loading Spinner */}
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}

        {/* Content */}
        <span className={cn('relative z-10 flex items-center gap-2', isLoading && 'opacity-0')}>
          {children}
        </span>

        {/* Corner Accents */}
        <span className="absolute top-0 left-0 h-2 w-2 border-t border-l border-current opacity-50" />
        <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-current opacity-50" />
      </motion.button>
    )
  }
)

HoloButton.displayName = 'HoloButton'
