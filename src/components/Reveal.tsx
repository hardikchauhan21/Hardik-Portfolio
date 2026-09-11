import { type ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

interface RevealProps {
  children: ReactNode
  delay?: number
  variant?: 'up' | 'scale' | 'fade' | 'left' | 'right'
  className?: string
}

/** Multi-variant scroll reveal component with smooth cubic-bezier transitions. */
export default function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className = '',
}: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()

  const getTransform = () => {
    if (visible) return 'none'
    switch (variant) {
      case 'scale':
        return 'scale(0.95) translateY(16px)'
      case 'left':
        return 'translateX(-24px)'
      case 'right':
        return 'translateX(24px)'
      case 'fade':
        return 'none'
      case 'up':
      default:
        return 'translateY(28px)'
    }
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  )
}
