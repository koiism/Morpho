'use client'

import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Search } from '@/payload-types'
import { cn } from '@/lib/utils'
import { motion } from 'motion/react'
import { Globe, ArrowRight, ShieldCheck, Database } from 'lucide-react'

interface WorldListItemProps {
  world: Search
  isSelected: boolean
  onClick: () => void
}

export const WorldListItem = React.memo(({ world, isSelected, onClick }: WorldListItemProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        className={cn(
          'group relative cursor-pointer overflow-hidden border-primary/20 bg-background/40 backdrop-blur-sm transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.2)]',
          isSelected && 'border-primary bg-primary/10 shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] ring-1 ring-primary'
        )}
        onClick={onClick}
      >
        {/* Holographic Scanline Effect on Hover */}
        <div className="absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-scanline h-[200%]" />
        </div>

        <CardHeader className="relative z-10 p-4 pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
               <div className={cn(
                 "flex h-8 w-8 items-center justify-center rounded-sm border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground",
                 isSelected && "border-primary bg-primary text-primary-foreground"
               )}>
                  <Globe className="h-4 w-4" />
               </div>
               <CardTitle className="font-mono text-base font-bold tracking-wide uppercase text-primary">
                 {world.name}
               </CardTitle>
            </div>
            {isSelected && (
              <div className="flex items-center gap-1 text-[10px] text-primary font-mono animate-pulse">
                <Database className="h-3 w-3" />
                <span>CONNECTED</span>
              </div>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="relative z-10 p-4 pt-2">
          {world.description ? (
            <p className="font-mono text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {world.description}
            </p>
          ) : (
            <p className="font-mono text-xs text-muted-foreground/50 italic">
              No data available.
            </p>
          )}
          
          {/* Footer Metadata */}
          <div className="mt-4 flex items-center justify-between border-t border-primary/10 pt-2">
             <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono">
               <ShieldCheck className="h-3 w-3" />
               <span>SECURE</span>
             </div>
             <ArrowRight className="h-3 w-3 text-primary/50 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
          </div>
        </CardContent>
        
        {/* Corner Accents */}
        <div className="absolute top-0 right-0 h-2 w-2 border-t border-r border-primary/50 transition-all group-hover:h-4 group-hover:w-4 group-hover:border-primary" />
        <div className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-primary/50 transition-all group-hover:h-4 group-hover:w-4 group-hover:border-primary" />
      </Card>
    </motion.div>
  )
})
WorldListItem.displayName = 'WorldListItem'
