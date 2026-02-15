'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { Link, usePathname } from '@/i18n/routing'
import { cn } from '@/lib/utils'
import { useNavItems } from './useNavItems'
import { GlitchText } from '@/components/ui/holographic/GlitchText'

interface CommandDockProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
}

export const CommandDock = React.forwardRef<HTMLDivElement, CommandDockProps>(
  ({ className, ...props }, ref) => {
    const pathname = usePathname()
    const items = useNavItems()
    
    // Filter out settings for the dock, keep only main items
    const dockItems = items.filter(item => item.id !== 'settings')
    const settingsItem = items.find(item => item.id === 'settings')

    return (
      <div 
        ref={ref}
        className={cn(
          "fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-end gap-2",
          className
        )}
        {...props}
      >
        {/* Dock Background - Holographic Plate */}
        <div className="absolute inset-0 -z-10 bg-black/40 backdrop-blur-xl border-t border-primary/30 rounded-t-3xl shadow-[0_-10px_40px_-10px_rgba(var(--primary-rgb),0.3)] clip-path-slant-top" />
        
        {/* Decorative lines */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        <div className="absolute -top-[1px] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        {/* Dock Items */}
        <div className="flex items-end gap-1 px-8 pb-4 pt-6">
          {dockItems.map((item, index) => {
            const isActive = item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href)
            
            return (
              <Link key={item.href} href={item.href} className="group relative flex flex-col items-center gap-1">
                {/* Connection Line (Holo effect) */}
                <div className={cn(
                  "absolute -top-12 w-[1px] h-8 bg-gradient-to-b from-transparent to-primary/50 transition-all duration-300",
                  isActive ? "h-12 opacity-100" : "h-0 opacity-0 group-hover:h-8 group-hover:opacity-50"
                )} />

                <motion.div
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={cn(
                    "relative flex h-14 w-14 items-center justify-center transition-all duration-300",
                    // Shape styling
                    "clip-path-hexagon bg-background/50 border border-primary/30",
                    isActive ? "bg-primary/20 border-primary shadow-[0_0_15px_rgba(var(--primary-rgb),0.5)]" : "hover:bg-primary/10 hover:border-primary/60"
                  )}
                  style={{
                    clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)"
                  }}
                >
                  <item.icon className={cn(
                    "h-6 w-6 transition-colors duration-300",
                    isActive ? "text-primary animate-pulse" : "text-muted-foreground group-hover:text-primary"
                  )} />
                  
                  {/* Inner ring for active state */}
                  {isActive && (
                    <div className="absolute inset-[2px] border border-primary/30" style={{
                      clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)"
                    }} />
                  )}
                </motion.div>
                
                {/* Label (Only visible on hover or active, floating below) */}
                <span className={cn(
                  "absolute -bottom-6 whitespace-nowrap text-[10px] font-mono font-bold uppercase tracking-wider text-primary transition-all duration-300",
                  isActive ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
                )}>
                  {item.title}
                </span>
              </Link>
            )
          })}
          
          {/* Separator */}
          <div className="h-10 w-[1px] bg-primary/20 mx-2" />
          
          {/* Settings Item (Special) */}
          {settingsItem && (
             <Link key={settingsItem.href} href={settingsItem.href} className="group relative flex flex-col items-center gap-1">
                <motion.div
                  whileHover={{ rotate: 90 }}
                  className={cn(
                    "relative flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-background/50 transition-all duration-300 hover:border-primary hover:bg-primary/10",
                    pathname?.startsWith(settingsItem.href) && "border-primary bg-primary/20"
                  )}
                >
                  <settingsItem.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </motion.div>
             </Link>
          )}
        </div>
      </div>
    )
  }
)

CommandDock.displayName = 'CommandDock'
