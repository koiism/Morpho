'use client'

import * as React from 'react'
import { Search, Loader2, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { useSearchList, UseSearchListOptions } from '@/hooks/useSearchList'
import { cn } from '@/lib/utils'

export interface SearchListConfig<T> extends UseSearchListOptions<T> {
  renderItem: (item: T) => React.ReactNode
  searchPlaceholder?: string
  emptyText?: string
  pageInfoText?: (current: number, total: number) => string
  prevPageText?: string
  nextPageText?: string
  onAddClick?: () => void
  addText?: string
}

interface OverviewPanelProps<T> {
  config: SearchListConfig<T>
}

export const OverviewPanel = React.memo(<T,>({ config }: OverviewPanelProps<T>) => {
  const { searchQuery, setSearchQuery, data, page, setPage, totalPages, loading } =
    useSearchList(config)

  return (
    <div className="flex flex-col h-full gap-4 p-4">
      {/* Search Bar HUD */}
      <div className="flex items-center gap-2 relative z-10">
        <div className="relative flex-1 group">
          <div className="absolute inset-0 bg-primary/5 -skew-x-12 rounded-sm border border-primary/20 group-hover:border-primary/50 transition-colors pointer-events-none" />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-primary opacity-70" />
          <Input
            placeholder={config.searchPlaceholder || 'SCANNING...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-transparent border-none focus-visible:ring-0 font-tech tracking-wide placeholder:text-muted-foreground/50 h-9"
          />
        </div>
        {config.onAddClick && (
          <Button 
            onClick={config.onAddClick} 
            size="icon" 
            aria-label={config.addText || 'Add'}
            className="rounded-none border border-primary/50 bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-all shadow-[0_0_10px_rgba(0,0,0,0.5)]"
          >
            <Plus className="h-4 w-4" />
          </Button>
        )}
      </div>

      <ScrollArea className="flex-1 -mx-4 px-4 min-h-0 custom-scrollbar">
        <div className="flex flex-col gap-1 pb-4 pt-2">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-2">
              <Loader2 className="animate-spin text-primary h-8 w-8" />
              <span className="text-xs font-tech text-primary/70 animate-pulse">ACQUIRING DATA...</span>
            </div>
          ) : (
            <>
              {data.map((item, i) => (
                <React.Fragment key={i}>{config.renderItem(item)}</React.Fragment>
              ))}
              {data.length === 0 && (
                <div className="text-center text-sm text-muted-foreground py-12 font-mono border border-dashed border-muted/20 m-2">
                  {config.emptyText || 'NO SIGNAL FOUND'}
                </div>
              )}
            </>
          )}
        </div>
      </ScrollArea>

      {/* Pagination HUD */}
      <div className="flex items-center justify-between pt-3 border-t border-primary/20 bg-background/50 backdrop-blur-sm -mx-4 px-4 pb-2">
        <div className="text-xs font-tech text-primary/80 tracking-widest">
          {config.pageInfoText ? config.pageInfoText(page, totalPages) : `SECTOR ${page} / ${totalPages}`}
        </div>
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1 || loading}
            aria-label={config.prevPageText || 'Previous page'}
            className="h-7 w-7 rounded-none border-primary/30 hover:bg-primary/20"
          >
            <ChevronLeft className="h-3 w-3" />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages || loading}
            aria-label={config.nextPageText || 'Next page'}
            className="h-7 w-7 rounded-none border-primary/30 hover:bg-primary/20"
          >
            <ChevronRight className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  )
})
OverviewPanel.displayName = 'OverviewPanel'
