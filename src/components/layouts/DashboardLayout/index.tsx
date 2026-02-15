'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { SystemHeader } from './SystemHeader'
import { CommandDock } from './CommandDock'
import { SearchListConfig } from './OverviewPanel'
import { motion, AnimatePresence } from 'motion/react'

export type { SearchListConfig }

interface DashboardLayoutProps<T = any> {
  children: React.ReactNode
  enableOverviewPanel?: boolean
  overviewConfig?: SearchListConfig<T>
}

export function DashboardLayout({
  children,
  enableOverviewPanel = false,
  overviewConfig,
}: DashboardLayoutProps) {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-background text-foreground selection:bg-primary/30 selection:text-primary font-sans">
      {/* 
        ========================================
        IMMERSIVE BACKGROUND LAYER 
        ========================================
      */}
      <div className="absolute inset-0 z-[-10] bg-black">
        {/* Starfield / Nebula Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(var(--primary-rgb),0.1),_transparent_70%)] opacity-50" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        
        {/* Moving Grid Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-[50vh] cyber-grid opacity-30 mask-image-gradient-to-t" 
             style={{ maskImage: 'linear-gradient(to top, black, transparent)' }} />
      </div>

      {/* 
        ========================================
        HUD LAYOUT (Heads-Up Display)
        ========================================
      */}
      
      {/* Top System Bar */}
      <SystemHeader />

      {/* Main Viewport (The Content Window) */}
      <main className="absolute inset-0 top-16 bottom-24 px-4 md:px-12 flex items-center justify-center z-10 perspective-1000">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full h-full max-w-7xl mx-auto"
        >
          {/* Holographic Window Frame */}
          <div className="absolute inset-0 border border-primary/20 bg-background/10 backdrop-blur-sm rounded-lg overflow-hidden shadow-2xl">
             {/* Window Decorations */}
             <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
             <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
             <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
             <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />
             
             {/* Content Scroll Area */}
             <div className="h-full w-full overflow-y-auto custom-scrollbar p-6">
               {children}
             </div>
          </div>
        </motion.div>
      </main>

      {/* Bottom Command Dock */}
      <CommandDock />

      {/* 
        ========================================
        AMBIENT OVERLAYS
        ========================================
      */}
      <div className="pointer-events-none absolute inset-0 z-50 holographic-overlay opacity-30" />
      <div className="pointer-events-none absolute inset-0 z-50 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />
    </div>
  )
}
