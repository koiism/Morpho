'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface ScanlineOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  active?: boolean
}

export const ScanlineOverlay = React.forwardRef<HTMLDivElement, ScanlineOverlayProps>(
  ({ className, active = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'pointer-events-none absolute inset-0 z-50 overflow-hidden mix-blend-overlay',
          !active && 'hidden',
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-20" />
        <div className="absolute top-0 left-0 h-[2px] w-full bg-primary/30 shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)] animate-scanline" />
      </div>
    )
  }
)

ScanlineOverlay.displayName = 'ScanlineOverlay'
