'use client'

import * as React from 'react'
import { Search } from '@/payload-types'
import { cn } from '@/lib/utils'

interface WorldListItemProps {
  world: Search
  isSelected: boolean
  onClick: () => void
}

export const WorldListItem = React.memo(({ world, isSelected, onClick }: WorldListItemProps) => {
  return (
    <div
      className={cn(
        'relative cursor-pointer group mb-3 transition-all duration-300',
        'border border-transparent hover:border-primary/30',
        isSelected ? 'bg-primary/10 border-primary/60' : 'bg-background/20 hover:bg-primary/5'
      )}
      style={{
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)'
      }}
      onClick={onClick}
    >
      {/* Active Indicator Line */}
      <div className={cn(
        "absolute left-0 top-0 bottom-0 w-1 transition-all duration-300",
        isSelected ? "bg-primary shadow-[0_0_10px_var(--primary)]" : "bg-transparent group-hover:bg-primary/30"
      )} />

      <div className="p-4 pl-6">
        <h3 className={cn(
          "text-base font-bold leading-none mb-2 font-tech tracking-wide transition-colors",
          isSelected ? "text-primary" : "text-foreground group-hover:text-primary/80"
        )}>
          {world.name}
        </h3>
        
        {world.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 font-mono opacity-70 group-hover:opacity-100 transition-opacity">
            {world.description}
          </p>
        )}
      </div>

      {/* Decorative Corner */}
      <div className={cn(
        "absolute bottom-0 right-0 w-3 h-3 border-t border-l transition-colors",
        isSelected ? "border-primary bg-primary/20" : "border-muted bg-transparent group-hover:border-primary/30"
      )} />
    </div>
  )
})
WorldListItem.displayName = 'WorldListItem'
