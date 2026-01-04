import { useState } from 'react'
import ButtonShowcase from './components/ButtonShowcase'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Animated Button Lab
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore a collection of interactive button animations and micro-interactions built with React and Tailwind CSS
          </p>
        </header>
        
        <ButtonShowcase />
      </div>
    </div>
  )
}

export default App