'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Link, usePathname } from '@/i18n/routing'
import { useNavItems } from './useNavItems'
import { UserNav } from './UserNav'

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  isCollapsed?: boolean
}

export const Sidebar = React.memo(({ className, isCollapsed }: SidebarProps) => {
  const pathname = usePathname()
  const items = useNavItems()

  const { mainNavItems, settingsItem } = React.useMemo(() => {
    return {
      mainNavItems: items.filter((item) => item.id !== 'settings'),
      settingsItem: items.find((item) => item.id === 'settings'),
    }
  }, [items])

  return (
    <div className={cn('flex h-full flex-col gap-2 glass-panel border-r-0 rounded-none', className)}>
      <div
        className={cn(
          'flex h-[60px] items-center px-4 border-b border-border/50',
          isCollapsed ? 'justify-center' : 'justify-start',
        )}
      >
        <div className="flex items-center gap-3 font-bold text-xl tracking-widest text-lore">
          <div className="h-9 w-9 rounded-md bg-primary/20 border border-primary/50 flex items-center justify-center text-primary shadow-[0_0_10px_rgba(0,212,255,0.3)]">
            M
          </div>
          {!isCollapsed && (
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(0,212,255,0.5)]">
              MORPHO
            </span>
          )}
        </div>
      </div>

      <div className="px-2 py-4 flex-1 overflow-y-auto">
        <div className="space-y-1">
          {mainNavItems.map((item) => {
            const isActive = item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-300 relative overflow-hidden group',
                  isActive 
                    ? 'bg-primary/10 text-primary shadow-[0_0_10px_rgba(0,212,255,0.1)] border border-primary/20' 
                    : 'text-muted-foreground hover:bg-accent/10 hover:text-accent hover:border-accent/20 hover:border hover:shadow-[0_0_5px_rgba(255,0,255,0.2)]',
                  isCollapsed && 'justify-center px-2',
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-[0_0_8px_var(--primary)]" />
                )}
                <item.icon className={cn("h-4 w-4 transition-transform group-hover:scale-110", isActive && "text-primary")} />
                {!isCollapsed && <span className="text-tech tracking-wide">{item.title}</span>}
              </Link>
            )
          })}
        </div>
      </div>

      <div className="mt-auto px-2 py-4 border-t border-border/50">
        <div className="space-y-1">
          {settingsItem && (
            <Link
              href={settingsItem.href}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent group',
                isCollapsed && 'justify-center px-2',
              )}
            >
              <settingsItem.icon className="h-4 w-4 group-hover:animate-spin-slow" />
              {!isCollapsed && <span className="text-tech">{settingsItem.title}</span>}
            </Link>
          )}

          <UserNav
            isCollapsed={isCollapsed}
            showDetails={true}
            className={cn(
              'mt-4 rounded-lg border border-border/50 bg-background/50 p-3 text-card-foreground shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_10px_rgba(0,212,255,0.1)]',
              isCollapsed && 'justify-center p-2',
            )}
          />
        </div>
      </div>
    </div>
  )
})
Sidebar.displayName = 'Sidebar'
