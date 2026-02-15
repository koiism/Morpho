'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { UserNav } from './UserNav'
import { ScanlineOverlay } from '@/components/ui/holographic/ScanlineOverlay'
import { GlitchText } from '@/components/ui/holographic/GlitchText'
import { usePathname } from '@/i18n/routing'
import { Wifi, SignalHigh, Globe, Cpu } from 'lucide-react'

interface SystemHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
}

export const SystemHeader = React.forwardRef<HTMLDivElement, SystemHeaderProps>(
  ({ className, ...props }, ref) => {
    const pathname = usePathname()
    
    // Simulate system metrics
    const [time, setTime] = React.useState<string>('')
    const [cpuLoad, setCpuLoad] = React.useState(12)
    
    React.useEffect(() => {
      const timer = setInterval(() => {
        const now = new Date()
        setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }))
        setCpuLoad(Math.floor(Math.random() * (45 - 10 + 1) + 10))
      }, 1000)
      return () => clearInterval(timer)
    }, [])

    return (
      <header
        ref={ref}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 flex h-14 items-center justify-between px-6 pointer-events-none select-none",
          className
        )}
        {...props}
      >
        {/* Top Decorative Bar */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[2px] bg-primary shadow-[0_0_10px_var(--primary)]" />
        
        {/* Left: System Identity */}
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md border border-primary/30 px-3 py-1 clip-path-slant-right">
             <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_5px_#22c55e]" />
             <span className="text-[10px] font-mono text-primary/80 uppercase tracking-widest">MORPHO SYS.OS v2.4</span>
          </div>
          
          <div className="hidden md:flex items-center gap-4 text-xs font-mono text-muted-foreground/60">
             <div className="flex items-center gap-1">
               <Cpu className="h-3 w-3" />
               <span>LOAD: {cpuLoad}%</span>
             </div>
             <div className="flex items-center gap-1">
               <Globe className="h-3 w-3" />
               <span>NET: SECURE</span>
             </div>
          </div>
        </div>

        {/* Center: Current Context (Breadcrumb-ish) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-4">
           <div className="flex flex-col items-center">
             <span className="text-[10px] text-primary/50 font-mono tracking-[0.3em] uppercase mb-1">CURRENT SECTOR</span>
             <GlitchText 
               text={pathname === '/' ? 'STRONGHOLD' : pathname?.split('/').pop()?.toUpperCase() || 'UNKNOWN'} 
               className="text-lg font-bold text-primary tracking-widest"
               hover={true}
             />
           </div>
        </div>

        {/* Right: User & Time */}
        <div className="flex items-center gap-4 pointer-events-auto">
           <div className="flex items-center gap-2 font-mono text-xs text-primary/80">
              <span>{time}</span>
              <div className="h-3 w-[1px] bg-primary/30" />
              <div className="flex gap-1">
                <Wifi className="h-3 w-3 text-primary" />
                <SignalHigh className="h-3 w-3 text-primary" />
              </div>
           </div>
           
           <UserNav showDetails={false} className="border-l border-primary/20 pl-4" />
        </div>
      </header>
    )
  }
)

SystemHeader.displayName = 'SystemHeader'
