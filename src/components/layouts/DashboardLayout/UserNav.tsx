'use client'

import * as React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useUserInfo } from '@/hooks/useUserInfo'
import { cn } from '@/lib/utils'

interface UserNavProps {
  className?: string
  isCollapsed?: boolean
  showDetails?: boolean
}

export const UserNav = React.memo(({ className, isCollapsed, showDetails }: UserNavProps) => {
  const { user } = useUserInfo()

  if (!user) return null

  return (
    <div className={cn('flex items-center gap-3 group cursor-pointer', className)}>
      <div className="relative">
        {/* Rotating Ring */}
        <div className="absolute -inset-1 border border-dashed border-primary/50 rounded-full animate-[spin_10s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <Avatar className="h-9 w-9 border-2 border-primary/20 bg-background/50 backdrop-blur-sm group-hover:border-primary transition-colors">
          <AvatarImage src="" />
          <AvatarFallback className="bg-transparent text-xs font-bold font-mono text-primary">
            {user.email?.[0]?.toUpperCase()}
          </AvatarFallback>
        </Avatar>
        
        {/* Status Dot */}
        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-background shadow-[0_0_5px_rgba(0,255,0,0.5)]" />
      </div>
      
      {showDetails && !isCollapsed && (
        <div className="flex flex-col overflow-hidden text-left">
          <span className="truncate text-xs font-bold font-tech tracking-wide text-foreground group-hover:text-primary transition-colors uppercase">
            {user.email?.split('@')[0]}
          </span>
          <span className="truncate text-[10px] font-mono text-muted-foreground group-hover:text-primary/70">
            LEVEL 1 ACCESS
          </span>
        </div>
      )}
    </div>
  )
})
UserNav.displayName = 'UserNav'
