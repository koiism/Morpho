'use client'

import * as React from 'react'
import { z } from 'zod'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { World, MainAttribute, StatusAttribute } from '@/payload-types'
import { getCollectionApi } from '@/lib/api/payload'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { AsyncSelect } from '@/components/ui/async-select'
import { Label } from '@/components/ui/label'
import { HUDFrame } from '@/components/ui/hud'

interface WorldFormProps {
  initialData?: World | null
  onSuccess: (data: World) => void
  onCancel: () => void
}

export function WorldForm({ initialData, onSuccess, onCancel }: WorldFormProps) {
  const tCommon = useTranslations('Common')
  const t = useTranslations('WorldForm')

  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: initialData?.name || '',
      description: initialData?.description || '',
      mainAttributes: (initialData?.mainAttributes as MainAttribute[]) || [],
      statusAttributes: (initialData?.statusAttributes as StatusAttribute[]) || [],
    },
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError(null)
    try {
      const api = getCollectionApi('worlds')
      const payload = {
        ...data,
        mainAttributes: data.mainAttributes?.map((attr) => attr.id),
        statusAttributes: data.statusAttributes?.map((attr) => attr.id),
      }

      let response
      if (initialData) {
        response = await api.update(initialData.id, payload)
      } else {
        response = await api.create(payload)
      }

      if (response.data) {
        onSuccess(response.data)
      }
    } catch (err: any) {
      console.error(err)
      setError(err?.message || 'Failed to save world')
    } finally {
      setLoading(false)
    }
  }

  const fetchMainAttributes = async (query: string) => {
    const api = getCollectionApi('main-attributes')
    const res = await api.getList({
      limit: 99,
      page: 1,
      sort: 'name',
      where: query
        ? {
            name: {
              contains: query,
            },
          }
        : undefined,
    })
    return res.data.docs as MainAttribute[]
  }

  const fetchStatusAttributes = async (query: string) => {
    const api = getCollectionApi('status-attributes')
    const res = await api.getList({
      limit: 99,
      page: 1,
      sort: 'name',
      where: query
        ? {
            name: {
              contains: query,
            },
          }
        : undefined,
    })
    return res.data.docs as StatusAttribute[]
  }

  return (
    <div className="h-full flex flex-col bg-transparent">
      <div className="flex items-center justify-between p-6 border-b border-primary/20 bg-background/50 backdrop-blur-md">
        <div>
          <h2 className="text-2xl font-bold tracking-widest font-tech uppercase text-primary drop-shadow-[0_0_5px_var(--primary)]">
            {initialData ? t('editTitle') : t('createTitle')}
          </h2>
          <p className="text-sm text-muted-foreground mt-1 font-mono tracking-tight">
            {initialData ? t('editSubtitle') : t('createSubtitle')}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onCancel} disabled={loading} className="border-primary/50 rounded-none hover:bg-primary/20">
            {tCommon('cancel')}
          </Button>
          <Button onClick={handleSubmit(onSubmit)} disabled={loading} className="rounded-none shadow-[0_0_10px_var(--primary)]">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {tCommon('save')}
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
          {error && (
            <Alert variant="destructive" className="bg-destructive/10 border-destructive/50">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle className="font-tech uppercase">System Error</AlertTitle>
              <AlertDescription className="font-mono">{error}</AlertDescription>
            </Alert>
          )}
          
          <HUDFrame title={t('basicInfo')} corner="tl" className="bg-background/20">
            <div className="space-y-6 pt-4">
              <div className="grid gap-2">
                <Label htmlFor="name" className="text-base font-tech uppercase tracking-wide text-primary">
                  {t('nameLabel')} <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  {...register('name')}
                  placeholder={t('namePlaceholder')}
                  className="max-w-md bg-background/30 border-primary/30 focus-visible:ring-primary/50 font-tech text-lg"
                />
                {errors.name && <p className="text-sm text-destructive font-mono">{t('nameRequired')}</p>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description" className="text-base font-tech uppercase tracking-wide text-primary">
                  {t('descriptionLabel')}
                </Label>
                <Textarea
                  id="description"
                  {...register('description')}
                  className="min-h-[150px] font-mono text-sm bg-background/30 border-primary/30 focus-visible:ring-primary/50"
                  placeholder={t('descPlaceholder')}
                />
              </div>
            </div>
          </HUDFrame>

          <HUDFrame title={t('gameSystem')} corner="br" className="bg-background/20">
            <div className="space-y-8 pt-4">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3 relative p-4 border border-dashed border-primary/20 bg-primary/5">
                  <div className="absolute -top-3 left-4 px-2 bg-background/80 text-xs text-primary/70 font-mono">MODULE A</div>
                  <Label className="text-base font-tech uppercase text-primary">{t('mainAttributes')}</Label>
                  <p className="text-sm text-muted-foreground mb-2 font-mono text-xs">{t('mainAttributesDesc')}</p>
                  <Controller
                    control={control}
                    name="mainAttributes"
                    render={({ field }) => (
                      <AsyncSelect<MainAttribute>
                        fetcher={fetchMainAttributes}
                        renderOption={(option) => (
                          <div className="flex items-center gap-2">
                            <span>{option.emoji}</span>
                            <span className="font-tech">{option.name}</span>
                          </div>
                        )}
                        getOptionValue={(option) => option.id}
                        getOptionLabel={(option) => `${option.emoji || ''} ${option.name}`}
                        value={field.value}
                        onChange={field.onChange}
                        multiple
                        placeholder={t('selectMainAttributes')}
                        className="bg-background/50 border-primary/30"
                      />
                    )}
                  />
                </div>

                <div className="space-y-3 relative p-4 border border-dashed border-accent/20 bg-accent/5">
                  <div className="absolute -top-3 left-4 px-2 bg-background/80 text-xs text-accent/70 font-mono">MODULE B</div>
                  <Label className="text-base font-tech uppercase text-accent">{t('statusAttributes')}</Label>
                  <p className="text-sm text-muted-foreground mb-2 font-mono text-xs">{t('statusAttributesDesc')}</p>
                  <Controller
                    control={control}
                    name="statusAttributes"
                    render={({ field }) => (
                      <AsyncSelect<StatusAttribute>
                        fetcher={fetchStatusAttributes}
                        renderOption={(option) => (
                          <div className="flex items-center gap-2">
                            <span>{option.emoji}</span>
                            <span className="font-tech">{option.name}</span>
                          </div>
                        )}
                        getOptionValue={(option) => option.id}
                        getOptionLabel={(option) => `${option.emoji || ''} ${option.name}`}
                        value={field.value}
                        onChange={field.onChange}
                        multiple
                        placeholder={t('selectStatusAttributes')}
                        className="bg-background/50 border-accent/30"
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </HUDFrame>
        </div>
      </div>
    </div>
  )
}

const formSchema = z.object({
  name: z.string().min(1, 'required'),
  description: z.string().optional(),
  mainAttributes: z.array(z.custom<MainAttribute>()).optional(),
  statusAttributes: z.array(z.custom<StatusAttribute>()).optional(),
})

type FormData = z.infer<typeof formSchema>
