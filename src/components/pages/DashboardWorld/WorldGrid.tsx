'use client'

import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Search } from '@/payload-types'
import { cn } from '@/lib/utils'
import { motion } from 'motion/react'
import { Globe, ArrowRight, ShieldCheck, Database, Plus, Sparkles } from 'lucide-react'
import { getMyWorldSearchList } from '@/lib/api/payload'
import { useTranslations } from 'next-intl'
import { useWorldStore } from './store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Loader2 } from 'lucide-react'

// Grid View Component for Worlds
export function WorldGrid() {
  const t = useTranslations('WorldList')
  const tCommon = useTranslations('Common')
  const { selectWorld, startCreate } = useWorldStore()
  const [worlds, setWorlds] = React.useState<Search[]>([])
  const [loading, setLoading] = React.useState(true)
  const [searchQuery, setSearchQuery] = React.useState('')

  React.useEffect(() => {
    const fetchWorlds = async () => {
      setLoading(true)
      try {
        const { data } = await getMyWorldSearchList({
          page: 1,
          limit: 100, // Fetch enough for the grid
          query: searchQuery
        })
        if (data) {
          setWorlds(data.docs)
        }
      } catch (error) {
        console.error('Failed to fetch worlds', error)
      } finally {
        setLoading(false)
      }
    }
    
    const timer = setTimeout(() => {
      fetchWorlds()
    }, 500)
    
    return () => clearTimeout(timer)
  }, [searchQuery])

  return (
    <div className="space-y-8">
      {/* Header / Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary font-mono uppercase">
            <span className="text-primary/50 mr-2">SEC.01</span>
            Dimension Archives
          </h1>
          <p className="text-muted-foreground mt-1 font-mono text-xs tracking-wider">
            Select a dimension to intervene or weave a new reality.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="relative w-full md:w-64">
             <Input 
               placeholder="SCAN DIMENSIONS..." 
               className="bg-background/50 border-primary/30 font-mono text-xs h-10 uppercase placeholder:text-muted-foreground/50 focus-visible:ring-primary/50"
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
             />
             <Database className="absolute right-3 top-3 h-4 w-4 text-primary/40" />
           </div>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        
        {/* Create New Card */}
        <motion.div
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <button
            onClick={startCreate}
            className="group relative flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-lg border-2 border-dashed border-primary/30 bg-background/20 p-6 transition-all hover:border-primary hover:bg-primary/5"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-transform duration-500 group-hover:scale-110 group-hover:bg-primary/20">
              <Plus className="h-8 w-8 text-primary" />
            </div>
            <div className="text-center">
              <h3 className="font-mono text-lg font-bold uppercase text-primary">Initialize New Dimension</h3>
              <p className="mt-1 text-xs text-muted-foreground font-mono">Weave new laws of physics</p>
            </div>
            
            {/* Animated dashed border effect could go here */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
        </motion.div>

        {/* World Cards */}
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-[200px] rounded-lg border border-primary/10 bg-background/10 animate-pulse" />
          ))
        ) : (
          worlds.map((world) => (
             <WorldGridCard 
               key={world.id} 
               world={world} 
               onClick={() => selectWorld(world.doc.value as string)} 
             />
          ))
        )}
      </div>
    </div>
  )
}

function WorldGridCard({ world, onClick }: { world: Search, onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="h-full"
    >
      <Card
        className="group relative h-full cursor-pointer overflow-hidden border-primary/20 bg-background/40 backdrop-blur-sm transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.2)]"
        onClick={onClick}
      >
        {/* Holographic Scanline Effect on Hover */}
        <div className="absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-scanline h-[200%]" />
        </div>

        <CardHeader className="relative z-10 p-5 pb-2">
          <div className="flex items-center justify-between mb-2">
             <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <Globe className="h-4 w-4" />
             </div>
             <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono uppercase">
               <span className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
               Stable
             </div>
          </div>
          <CardTitle className="font-mono text-lg font-bold tracking-wide uppercase text-primary truncate">
            {world.name}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="relative z-10 p-5 pt-2">
          {world.description ? (
            <p className="font-mono text-xs text-muted-foreground line-clamp-3 leading-relaxed h-[4.5em]">
              {world.description}
            </p>
          ) : (
            <p className="font-mono text-xs text-muted-foreground/50 italic h-[4.5em]">
              No description data available in archives.
            </p>
          )}
          
          {/* Footer Metadata */}
          <div className="mt-4 flex items-center justify-between border-t border-primary/10 pt-3">
             <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono">
               <ShieldCheck className="h-3 w-3" />
               <span>ID: {world.id.substring(0, 6)}...</span>
             </div>
             <div className="flex items-center gap-1 text-primary/50 text-xs font-bold group-hover:text-primary transition-colors">
               ACCESS <ArrowRight className="h-3 w-3" />
             </div>
          </div>
        </CardContent>
        
        {/* Corner Accents */}
        <div className="absolute top-0 right-0 h-3 w-3 border-t border-r border-primary/30 transition-all group-hover:h-6 group-hover:w-6 group-hover:border-primary" />
        <div className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-primary/30 transition-all group-hover:h-6 group-hover:w-6 group-hover:border-primary" />
      </Card>
    </motion.div>
  )
}
