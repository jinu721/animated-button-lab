import { useState } from 'react'
import AnimatedButton from './AnimatedButton'

const ButtonShowcase = () => {
  const [clickCounts, setClickCounts] = useState<Record<string, number>>({})

  const handleButtonClick = (buttonId: string) => {
    setClickCounts(prev => ({
      ...prev,
      [buttonId]: (prev[buttonId] || 0) + 1
    }))
  }

  const buttonVariants = [
    {
      id: 'hover-scale',
      label: 'Hover Scale',
      className: 'bg-blue-500 hover:bg-blue-600 transform hover:scale-105 transition-all duration-200 ease-out'
    },
    {
      id: 'bounce',
      label: 'Bounce Effect',
      className: 'bg-green-500 hover:bg-green-600 hover:animate-bounce'
    },
    {
      id: 'pulse-glow',
      label: 'Pulse Glow',
      className: 'bg-purple-500 hover:bg-purple-600 hover:animate-glow hover:shadow-lg hover:shadow-purple-500/50'
    },
    {
      id: 'slide-right',
      label: 'Slide Right',
      className: 'bg-red-500 hover:bg-red-600 transform hover:translate-x-2 transition-transform duration-300'
    },
    {
      id: 'rotate-wiggle',
      label: 'Wiggle Rotate',
      className: 'bg-yellow-500 hover:bg-yellow-600 hover:animate-wiggle'
    },
    {
      id: 'gradient-shift',
      label: 'Gradient Shift',
      className: 'bg-gradient-to-r from-pink-500 to-violet-500 hover:from-violet-500 hover:to-pink-500 transition-all duration-500'
    },
    {
      id: 'shadow-lift',
      label: 'Shadow Lift',
      className: 'bg-indigo-500 hover:bg-indigo-600 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-200'
    },
    {
      id: 'border-expand',
      label: 'Border Expand',
      className: 'bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white hover:border-cyan-300 transition-all duration-300'
    },
    {
      id: 'ripple-effect',
      label: 'Ripple Effect',
      className: 'bg-teal-500 hover:bg-teal-600 relative overflow-hidden'
    },
    {
      id: 'neon-glow',
      label: 'Neon Glow',
      className: 'bg-black border border-green-400 text-green-400 hover:shadow-lg hover:shadow-green-400/50 hover:bg-green-400/10 transition-all duration-300'
    },
    {
      id: 'flip-3d',
      label: '3D Flip',
      className: 'bg-orange-500 hover:bg-orange-600 transform hover:rotateY-12 transition-transform duration-300 preserve-3d'
    },
    {
      id: 'elastic-scale',
      label: 'Elastic Scale',
      className: 'bg-rose-500 hover:bg-rose-600 transform hover:scale-110 transition-transform duration-300 ease-elastic'
    }
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {buttonVariants.map((variant) => (
          <div key={variant.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-white font-semibold mb-4 text-center">{variant.label}</h3>
            
            <div className="flex flex-col items-center space-y-4">
              <AnimatedButton
                variant={variant.id}
                className={variant.className}
                onClick={() => handleButtonClick(variant.id)}
              >
                {variant.label}
              </AnimatedButton>
              
              <div className="text-sm text-gray-400 text-center">
                Clicks: {clickCounts[variant.id] || 0}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Interactive Demo Section</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Loading States</h3>
            <AnimatedButton
              variant="loading"
              className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50"
              disabled
            >
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Loading...</span>
              </div>
            </AnimatedButton>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Success State</h3>
            <AnimatedButton
              variant="success"
              className="bg-green-500 hover:bg-green-600 transform hover:scale-105 transition-all duration-200"
            >
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Success!</span>
              </div>
            </AnimatedButton>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ButtonShowcase