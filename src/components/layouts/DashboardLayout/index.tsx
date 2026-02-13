'use client'

import * as React from 'react'
import { OrbitalNav } from '@/components/ui/hud/OrbitalNav'
import { HUDBackground, HUDFrame } from '@/components/ui/hud'
import { cn } from '@/lib/utils'
import { LimelightNav } from '@/components/ui/shadcn-io/limelight-nav'
import { usePathname, useRouter } from '@/i18n/routing'
import { useNavItems } from './useNavItems'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu } from 'lucide-react'
import { UserNav } from './UserNav'
import { OverviewPanel, SearchListConfig } from './OverviewPanel'
import { motion } from 'motion/react'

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
  const pathname = usePathname()
  const router = useRouter()
  const items = useNavItems()

  const activeIndex = React.useMemo(() => {
    return items.findIndex((item) => {
      if (item.href === '/') return pathname === '/'
      return pathname?.startsWith(item.href)
    })
  }, [items, pathname])

  const showOverview = enableOverviewPanel && !!overviewConfig

  const mobileNavItems = React.useMemo(() => {
    return items.map((item) => ({
      id: item.id,
      icon: <item.icon />,
      label: item.title,
      onClick: () => router.push(item.href),
    }))
  }, [items, router])

  return (
    <div className="h-screen w-full overflow-hidden relative font-sans">
      {/* Global Background */}
      <HUDBackground />

      {/* Desktop Layout */}
      <div className="hidden md:block h-full w-full relative">
        {/* Orbital Navigation (Left) */}
        <OrbitalNav />

        {/* Content Area */}
        <div className="absolute inset-0 left-24 p-6 pl-12 flex gap-6">
          {showOverview && (
            <motion.div 
              className="w-1/3 min-w-[320px] max-w-[400px] h-full flex flex-col"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <HUDFrame 
                className="h-full w-full flex flex-col overflow-hidden" 
                title="ARCHIVE_LIST"
                corner="tl"
              >
                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  <OverviewPanel config={overviewConfig!} />
                </div>
              </HUDFrame>
            </motion.div>
          )}

          <motion.div 
            className="flex-1 h-full flex flex-col"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <HUDFrame 
              className="h-full w-full flex flex-col overflow-hidden" 
              title="MAIN_VIEWPORT"
              corner={showOverview ? "br" : "all"}
              glowing={true}
            >
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar relative">
                {children}
              </div>
            </HUDFrame>
          </motion.div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden flex-col h-full w-full relative z-10">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-primary/20 px-4 bg-background/50 backdrop-blur-sm">
          {showOverview ? (
            <>
              <Sheet>
                <SheetTrigger asChild>
                  <button className="flex h-10 w-10 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground text-primary">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Sidebar</span>
                  </button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0 w-[85%] max-w-[300px] border-r border-primary/20 bg-background/90 backdrop-blur-xl">
                  <div className="h-full p-4">
                     <OverviewPanel config={overviewConfig!} />
                  </div>
                </SheetContent>
              </Sheet>
            </>
          ) : (
            <div />
          )}

          <div className="text-lg font-bold text-primary tracking-widest uppercase">MORPHO</div>
          <UserNav />
        </header>

        <div className="flex-1 overflow-y-auto bg-transparent p-4">{children}</div>
        
        <div className="shrink-0 border-t border-primary/20 bg-background/80 backdrop-blur-md">
          <LimelightNav
            items={mobileNavItems}
            activeIndex={activeIndex === -1 ? 0 : activeIndex}
            className="w-full rounded-none border-none justify-between px-4 py-2"
            iconContainerClassName="flex-1"
          />
        </div>
      </div>
    </div>
  )
}
