'use client'

import React, { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react'
import { cn } from '@/lib/utils'

export const HUDBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-background pointer-events-none">
      {/* Grid Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--primary) 1px, transparent 1px),
            linear-gradient(to bottom, var(--primary) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at center, black 40%, transparent 90%)'
        }}
      />
      
      {/* Scanlines */}
      <div className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
      <div className="absolute inset-0 z-10 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] bg-repeat" />

      {/* Floating Particles/Elements with Parallax */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-64 h-64 border border-primary/20 rounded-full opacity-20"
        animate={{
          x: mousePosition.x * -20,
          y: mousePosition.y * -20,
          rotate: 360
        }}
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: "linear" },
          default: { type: "spring", stiffness: 50, damping: 20 }
        }}
      />
      
      <motion.div 
        className="absolute bottom-1/3 right-1/4 w-96 h-96 border border-accent/20 rounded-full opacity-10 dashed-border"
        style={{ borderStyle: 'dashed' }}
        animate={{
          x: mousePosition.x * -40,
          y: mousePosition.y * -40,
          rotate: -360
        }}
        transition={{
          rotate: { duration: 200, repeat: Infinity, ease: "linear" },
          default: { type: "spring", stiffness: 40, damping: 20 }
        }}
      />

      {/* Corner Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
    </div>
  )
}

interface HUDFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  corner?: 'tr' | 'tl' | 'br' | 'bl' | 'all'
  glowing?: boolean
}

export const HUDFrame = ({ children, className, title, corner = 'all', glowing = false, ...props }: HUDFrameProps) => {
  return (
    <div className={cn("relative p-6 bg-card/10 backdrop-blur-sm border border-primary/20 group", className)} {...props}>
      {/* Corner Brackets */}
      <svg className="absolute top-0 left-0 w-8 h-8 pointer-events-none text-primary" viewBox="0 0 32 32">
        <path d="M1 31V1H31" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <svg className="absolute top-0 right-0 w-8 h-8 pointer-events-none text-primary" viewBox="0 0 32 32">
        <path d="M1 1H31V31" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <svg className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none text-primary" viewBox="0 0 32 32">
        <path d="M31 1V31H1" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <svg className="absolute bottom-0 left-0 w-8 h-8 pointer-events-none text-primary" viewBox="0 0 32 32">
        <path d="M31 31H1V1" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>

      {/* Decorative Lines */}
      {title && (
        <div className="absolute -top-3 left-8 px-2 bg-background/80 text-primary text-xs tracking-[0.2em] font-bold uppercase border border-primary/50">
          {title}
        </div>
      )}

      {/* Glowing Effect Container */}
      {glowing && (
        <div className="absolute inset-0 shadow-[0_0_30px_rgba(var(--primary),0.1)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      )}

      {children}
    </div>
  )
}
