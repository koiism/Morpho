'use client'

import * as React from 'react'
import { MainAttribute, StatusAttribute } from '@/payload-types'
import { cn } from '@/lib/utils'

interface AttributeListProps {
  title: string
  attributes: (MainAttribute | StatusAttribute | string)[] | null | undefined
  emptyText: string
  icon?: React.ReactNode
}

export function AttributeList({ title, attributes, emptyText, icon }: AttributeListProps) {
  const hasAttributes = attributes && attributes.length > 0

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold flex items-center gap-2 text-primary font-tech uppercase tracking-widest">
        {icon}
        {title}
      </h2>
      <div className="bg-card/20 backdrop-blur-md border border-border/50 p-4">
        {hasAttributes ? (
          <div className="grid gap-3">
            {attributes.map((attr, index) => {
              if (typeof attr === 'string') return null
              return (
                <div 
                  key={attr.id} 
                  className={cn(
                    "flex items-center justify-between p-3 border-l-2 border-r-2 border-transparent hover:border-primary/50 bg-background/40 hover:bg-primary/5 transition-all duration-300 group relative overflow-hidden",
                    index % 2 === 0 ? "translate-x-1" : "-translate-x-1"
                  )}
                >
                  {/* Hover Scan Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
                  
                  <div className="flex items-center gap-3 z-10">
                    <span className="text-xl filter drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">{attr.emoji}</span>
                    <span className="font-medium font-tech tracking-wide text-foreground group-hover:text-primary transition-colors">{attr.name}</span>
                  </div>
                  
                  <div className="h-1 w-1 bg-primary/30 rounded-full group-hover:bg-primary group-hover:shadow-[0_0_5px_var(--primary)] transition-all" />
                </div>
              )
            })}
          </div>
        ) : (
          <p className="text-muted-foreground italic text-sm font-mono text-center py-4 border border-dashed border-muted/20">{emptyText}</p>
        )}
      </div>
    </div>
  )
}
