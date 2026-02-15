'use client'

import * as React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useUserInfo } from '@/hooks/useUserInfo'
import { cn } from '@/lib/utils'
import { ShieldCheck } from 'lucide-react'

interface UserNavProps {
  className?: string
  isCollapsed?: boolean
  showDetails?: boolean
}

export const UserNav = React.memo(({ className, isCollapsed, showDetails }: UserNavProps) => {
  const { user } = useUserInfo()

  if (!user) return null

  return (
    <div className={cn('flex items-center gap-3 group', className)}>
      <div className="relative">
        <Avatar className="h-9 w-9 border border-primary/50 bg-primary/10 rounded-none clip-path-avatar">
          <AvatarImage src="" />
          <AvatarFallback className="bg-transparent text-xs font-bold font-mono text-primary">
            {user.email?.[0]?.toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-primary rotate-45 border border-background" />
      </div>
      
      {showDetails && !isCollapsed && (
        <div className="flex flex-col overflow-hidden text-left">
          <span className="truncate text-xs font-bold font-mono text-primary group-hover:animate-glitch">
            {user.email?.split('@')[0]}
          </span>
          <div className="flex items-center gap-1">
            <ShieldCheck className="h-3 w-3 text-primary/70" />
            <span className="truncate text-[10px] text-primary/70 font-mono tracking-wider uppercase">
              LORD
            </span>
          </div>
        </div>
      )}
    </div>
  )
})
UserNav.displayName = 'UserNav'
