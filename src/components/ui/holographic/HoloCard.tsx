'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface HoloCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  variant?: 'default' | 'scanner' | 'alert'
}

export const HoloCard = React.forwardRef<HTMLDivElement, HoloCardProps>(
  ({ className, children, title, variant = 'default', ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={cn(
          'relative overflow-hidden rounded-none border border-primary/30 bg-background/80 backdrop-blur-md',
          'before:absolute before:inset-0 before:z-[-1] before:bg-linear-to-b before:from-primary/5 before:to-transparent',
          'after:absolute after:top-0 after:left-0 after:h-[1px] after:w-full after:bg-linear-to-r after:from-transparent after:via-primary/50 after:to-transparent',
          variant === 'scanner' && 'border-accent/50',
          variant === 'alert' && 'border-destructive/50 bg-destructive/5',
          className
        )}
        style={{
          clipPath:
            'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
        }}
        {...props}
      >
        {/* Corner Accents */}
        <div className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-primary/60" />
        <div className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-primary/60" />

        {/* Scanline Effect for Scanner Variant */}
        {variant === 'scanner' && (
          <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-20" />
        )}

        {title && (
          <div className="flex items-center justify-between border-b border-primary/20 bg-primary/5 px-4 py-2">
            <h3 className="font-mono text-sm font-bold uppercase tracking-widest text-primary">
              {title}
            </h3>
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-primary/50 animate-pulse" />
              <span className="h-1.5 w-1.5 rounded-full bg-primary/30" />
              <span className="h-1.5 w-1.5 rounded-full bg-primary/10" />
            </div>
          </div>
        )}

        <div className="relative z-10 p-4">{children}</div>
      </motion.div>
    )
  }
)

HoloCard.displayName = 'HoloCard'
