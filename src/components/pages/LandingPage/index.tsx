'use client'

import React from 'react'
import { motion } from 'motion/react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, ScrollText, Users, Dna } from 'lucide-react'
import { Link } from '@/i18n/routing'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
    },
  },
}

export const LandingPage = () => {
  const t = useTranslations('LandingPage')

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30 relative">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[120px] animate-pulse-slow delay-1000" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="flex items-center justify-between px-6 py-6 md:px-12 border-b border-border/10 backdrop-blur-sm">
          <div className="text-2xl font-bold font-serif tracking-widest text-lore text-primary drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]">MORPHO</div>
          <div className="flex gap-4">
            <Link href="/login">
              <Button
                variant="ghost"
                className="text-muted-foreground hover:text-primary hover:bg-primary/10 tracking-widest uppercase text-xs font-bold"
              >
                {t('nav.login')}
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-primary/20 border border-primary/50 text-primary hover:bg-primary/40 hover:shadow-[0_0_15px_rgba(0,212,255,0.4)] backdrop-blur-sm tracking-widest uppercase text-xs font-bold transition-all duration-300">
                {t('nav.signup')}
              </Button>
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-5xl space-y-12"
          >
            <motion.div variants={itemVariants} className="space-y-6 flex flex-col items-center">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs tracking-[0.2em] uppercase backdrop-blur-sm shadow-[0_0_10px_rgba(0,212,255,0.2)]">
                <Sparkles className="w-3 h-3 mr-2" />
                <span>{t('hero.badge')}</span>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold font-serif tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-b from-foreground via-foreground to-muted-foreground drop-shadow-2xl">
                {t('hero.titlePrefix')} <br />
                <span className="text-primary drop-shadow-[0_0_20px_rgba(0,212,255,0.4)]">{t('hero.titleHighlight')}</span>
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light"
            >
              {t('hero.description')}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center pt-8"
            >
              <Link href="/register">
                <Button
                  size="lg"
                  className="h-14 px-10 text-lg bg-primary hover:bg-primary/80 text-primary-foreground border-0 shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all duration-300 hover:scale-105 tracking-widest uppercase font-bold"
                >
                  {t('hero.startJourney')} <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-10 text-lg border-primary/30 text-primary bg-primary/5 hover:bg-primary/10 hover:border-primary/60 backdrop-blur-sm transition-all duration-300 tracking-widest uppercase font-bold"
                >
                  {t('hero.exploreFeatures')}
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </main>

        {/* Features Section */}
        <section
          id="features"
          className="py-32 px-6 md:px-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard
                icon={<Dna className="w-8 h-8 text-primary" />}
                title={t('features.worldGeneration.title')}
                description={t('features.worldGeneration.description')}
              />
              <FeatureCard
                icon={<Users className="w-8 h-8 text-accent" />}
                title={t('features.intelligentCharacters.title')}
                description={t('features.intelligentCharacters.description')}
              />
              <FeatureCard
                icon={<ScrollText className="w-8 h-8 text-secondary-foreground" />}
                title={t('features.dynamicStorytelling.title')}
                description={t('features.dynamicStorytelling.description')}
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 text-center text-muted-foreground text-xs border-t border-border/30 tracking-widest uppercase">
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
        </footer>
      </div>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="group p-8 rounded-xl glass-panel border border-border/30 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="w-16 h-16 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-primary/50 transition-all duration-300 relative z-10 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-3 text-foreground font-serif tracking-wide relative z-10 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-muted-foreground leading-relaxed relative z-10 group-hover:text-foreground/80 transition-colors">{description}</p>
    </div>
  )
}
