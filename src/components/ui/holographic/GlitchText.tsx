'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface GlitchTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span' | 'p'
  hover?: boolean
}

export const GlitchText = ({
  text,
  as: Component = 'span',
  className,
  hover = false,
  ...props
}: GlitchTextProps) => {
  const [isHovered, setIsHovered] = React.useState(false)

  const shouldGlitch = hover ? isHovered : true

  return (
    <Component
      className={cn('relative inline-block font-mono font-bold tracking-widest', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      <span className="relative z-10">{text}</span>
      {shouldGlitch && (
        <>
          <span
            className="absolute top-0 left-0 -z-10 translate-x-[2px] text-red-500 opacity-70 mix-blend-screen animate-glitch"
            aria-hidden="true"
          >
            {text}
          </span>
          <span
            className="absolute top-0 left-0 -z-10 -translate-x-[2px] text-cyan-500 opacity-70 mix-blend-screen animate-glitch animation-delay-200"
            aria-hidden="true"
          >
            {text}
          </span>
        </>
      )}
    </Component>
  )
}
