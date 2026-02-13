'use client'

import * as React from 'react'
import { World } from '@/payload-types'
import { Separator } from '@/components/ui/separator'
import { CalendarIcon, Globe, Edit, Trash2, Database, Activity, FileText } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useTranslations } from 'next-intl'
import { Markdown } from '@/components/ui/markdown'
import { getWorldById } from '@/lib/api/payload'
import { Button } from '@/components/ui/button'
import { WorldDetailSkeleton } from './components/WorldDetailSkeleton'
import { AttributeList } from './components/AttributeList'
import { useWorldStore } from './store'
import { HUDFrame } from '@/components/ui/hud'

interface WorldDetailProps {
  worldId: string | null
  data?: World | null
  onEditClick?: (world: World) => void
  onDeleteClick?: (world: World) => void
}

export function WorldDetail({ worldId, data, onEditClick, onDeleteClick }: WorldDetailProps) {
  const t = useTranslations('WorldDetail')
  const { setCurrentWorld } = useWorldStore()
  const [loading, setLoading] = React.useState(false)

  // 使用传入的 data 作为展示数据，如果 data 与 worldId 匹配
  // 否则在 useEffect 中根据 worldId 获取数据
  const world = data && data.id === worldId ? data : null

  React.useEffect(() => {
    // 如果已经有匹配的数据，或者没有 worldId，则不需要请求
    if (!worldId || (data && data.id === worldId)) {
      return
    }

    const fetchWorld = async () => {
      setLoading(true)
      try {
        const { data: fetchedData } = await getWorldById(worldId)
        if (fetchedData) {
          setCurrentWorld(fetchedData)
        }
      } catch (error) {
        console.error('Error fetching world:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchWorld()
  }, [worldId, data, setCurrentWorld])

  if (!worldId) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.05)_0%,transparent_70%)] pointer-events-none" />
        <div className="text-center space-y-4 p-12 border border-dashed border-primary/20 rounded-full aspect-square flex flex-col items-center justify-center animate-pulse-slow">
          <Globe className="h-16 w-16 mx-auto text-primary/40" />
          <p className="text-lg font-tech tracking-widest uppercase">{t('selectPrompt')}</p>
        </div>
      </div>
    )
  }

  if (loading && !world) {
    return <WorldDetailSkeleton />
  }

  if (!world) {
    return null
  }

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex-none p-6 pb-0 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-lore text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent drop-shadow-[0_0_10px_rgba(0,212,255,0.3)]">
              {world.name}
            </h1>
            <div className="flex items-center gap-6 text-sm text-muted-foreground mt-3 font-tech uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-primary" />
                <span>
                  {t('createdOn', { date: new Date(world.createdAt).toLocaleDateString() })}
                </span>
              </div>
              {world.updatedAt && (
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-accent" />
                  <span>
                    {t('updatedOn', { date: new Date(world.updatedAt).toLocaleDateString() })}
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            {onEditClick && (
              <Button variant="outline" size="icon" onClick={() => onEditClick(world)} className="rounded-none border-primary/50 hover:bg-primary/20">
                <Edit className="h-4 w-4" />
              </Button>
            )}
            {onDeleteClick && (
              <Button variant="outline" size="icon" onClick={() => onDeleteClick(world)} className="rounded-none border-destructive/50 hover:bg-destructive/20 hover:border-destructive text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        <Separator className="bg-primary/20" />
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-8">
          {/* Rules Section */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-primary font-tech uppercase tracking-widest">
              <FileText className="w-5 h-5" />
              {t('rules')}
            </h2>
            <div className="p-6 bg-primary/5 border-l-2 border-primary backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-1 bg-primary/20 text-[10px] text-primary font-mono uppercase">Decrypted Data</div>
              {world.description ? (
                <div className="prose prose-invert prose-sm max-w-none text-foreground/80 font-sans">
                  <Markdown content={world.description} />
                </div>
              ) : (
                <p className="text-muted-foreground italic font-mono">{t('noRules')}</p>
              )}
            </div>
          </div>

          {/* Attributes Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative">
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-primary/30" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-primary/30" />
              <AttributeList
                title={t('mainAttributes')}
                attributes={world.mainAttributes}
                emptyText={t('noAttributes')}
                icon={<Database className="w-4 h-4" />}
              />
            </div>
            
            <div className="relative">
              <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-accent/30" />
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-accent/30" />
              <AttributeList
                title={t('statusAttributes')}
                attributes={world.statusAttributes}
                emptyText={t('noStatus')}
                icon={<Activity className="w-4 h-4" />}
              />
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
