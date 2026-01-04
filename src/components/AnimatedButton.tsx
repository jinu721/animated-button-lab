import { useState, useRef } from 'react'

interface AnimatedButtonProps {
  children: React.ReactNode
  variant: string
  className?: string
  onClick?: () => void
  disabled?: boolean
}

const AnimatedButton = ({ children, variant, className = '', onClick, disabled = false }: AnimatedButtonProps) => {
  const [isPressed, setIsPressed] = useState(false)
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([])
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleMouseDown = () => {
    setIsPressed(true)
  }

  const handleMouseUp = () => {
    setIsPressed(false)
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (variant === 'ripple-effect' && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      
      const newRipple = {
        id: Date.now(),
        x,
        y
      }
      
      setRipples(prev => [...prev, newRipple])
      
      setTimeout(() => {
        setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id))
      }, 600)
    }
    
    onClick?.()
  }

  const baseClasses = `
    relative px-6 py-3 rounded-lg font-medium text-white cursor-pointer
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900
    active:scale-95 transition-all duration-150 select-none
    ${disabled ? 'cursor-not-allowed' : ''}
    ${isPressed ? 'scale-95' : ''}
  `

  return (
    <button
      ref={buttonRef}
      className={`${baseClasses} ${className}`}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onClick={handleClick}
      disabled={disabled}
    >
      {variant === 'ripple-effect' && (
        <div className="absolute inset-0 overflow-hidden rounded-lg">
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              className="absolute bg-white/30 rounded-full animate-ping"
              style={{
                left: ripple.x - 10,
                top: ripple.y - 10,
                width: 20,
                height: 20,
                animationDuration: '0.6s'
              }}
            />
          ))}
        </div>
      )}
      
      <span className="relative z-10">
        {children}
      </span>
    </button>
  )
}

export default AnimatedButton