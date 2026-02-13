'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Link, usePathname } from '@/i18n/routing'
import { cn } from '@/lib/utils'
import { useNavItems } from '@/components/layouts/DashboardLayout/useNavItems'
import { UserNav } from '@/components/layouts/DashboardLayout/UserNav'

export const OrbitalNav = () => {
  const items = useNavItems()
  const pathname = usePathname()
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const mainNavItems = items.filter(item => item.id !== 'settings')
  const settingsItem = items.find(item => item.id === 'settings')

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-6 pointer-events-none">
      {/* Main Navigation Cluster */}
      <div className="flex flex-col gap-3 pointer-events-auto">
        {mainNavItems.map((item, index) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href)
          const isHovered = hoveredId === item.id
          
          return (
            <Link key={item.id} href={item.href}>
              <motion.div
                className={cn(
                  "relative group flex items-center h-12 px-4 cursor-pointer",
                  "bg-background/80 backdrop-blur-md border border-primary/20",
                  "hover:border-primary/60 hover:bg-primary/10 transition-colors duration-300"
                )}
                style={{
                  clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0% 100%, 0% 20%)",
                  marginLeft: isActive ? '20px' : '0px',
                }}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, type: "spring" }}
                onHoverStart={() => setHoveredId(item.id)}
                onHoverEnd={() => setHoveredId(null)}
                whileHover={{ x: 10, scale: 1.05 }}
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-[0_0_10px_var(--primary)]" 
                  />
                )}

                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-1 rounded-sm transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                  )}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className={cn(
                    "text-sm font-bold uppercase tracking-widest transition-all",
                    isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                    isHovered ? "glitch-text" : ""
                  )}>
                    {item.title}
                  </span>
                </div>

                {/* Decorative Elements */}
                <div className="absolute right-2 top-2 w-1 h-1 bg-primary/30 rounded-full" />
                <div className="absolute right-2 bottom-2 w-1 h-1 bg-primary/30 rounded-full" />
              </motion.div>
            </Link>
          )
        })}
      </div>

      {/* Settings & User Cluster */}
      <div className="flex flex-col gap-3 mt-8 pointer-events-auto">
        {settingsItem && (
          <Link href={settingsItem.href}>
            <motion.div
              className={cn(
                "relative group flex items-center h-10 px-4 w-fit",
                "bg-background/50 backdrop-blur-sm border border-border",
                "hover:border-primary/40 hover:bg-primary/5 transition-colors"
              )}
              style={{ clipPath: "polygon(0 0, 90% 0, 100% 30%, 100% 100%, 10% 100%, 0 70%)" }}
              whileHover={{ x: 5 }}
            >
              <settingsItem.icon className="w-4 h-4 mr-3 text-muted-foreground group-hover:animate-spin-slow" />
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-foreground">
                {settingsItem.title}
              </span>
            </motion.div>
          </Link>
        )}
        
        <div className="w-fit">
           <UserNav showDetails={false} className="border-none shadow-none bg-transparent p-0" />
        </div>
      </div>
    </div>
  )
}
