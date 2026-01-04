# Animated Button Interaction Lab

A comprehensive showcase of interactive button animations and micro-interactions built with React, TypeScript, and Tailwind CSS v3.

## Features

- **12 Unique Button Animations**: Including hover scale, bounce, pulse glow, slide effects, wiggle rotate, gradient shifts, shadow lift, border expand, ripple effects, neon glow, 3D flip, and elastic scale
- **Interactive Demo**: Click counters for each button variant
- **Loading & Success States**: Animated loading spinners and success indicators
- **Responsive Design**: Works seamlessly across all device sizes
- **Modern Tech Stack**: React 18, TypeScript, Vite, and Tailwind CSS v3

## Button Variants

1. **Hover Scale** - Smooth scaling animation on hover
2. **Bounce Effect** - Playful bounce animation
3. **Pulse Glow** - Glowing pulse effect with shadow
4. **Slide Right** - Horizontal slide transition
5. **Wiggle Rotate** - Subtle rotation wiggle
6. **Gradient Shift** - Dynamic gradient color transitions
7. **Shadow Lift** - Elevation effect with shadow
8. **Border Expand** - Outline to filled transition
9. **Ripple Effect** - Click-based ripple animation
10. **Neon Glow** - Cyberpunk-style neon effects
11. **3D Flip** - Three-dimensional rotation
12. **Elastic Scale** - Elastic scaling animation

## Tech Stack

- **React 18** with functional components and hooks
- **TypeScript** for type safety
- **Vite** for fast development and building
- **Tailwind CSS v3** for utility-first styling
- **Custom CSS animations** for advanced effects

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

## Project Structure

```
src/
├── components/
│   ├── AnimatedButton.tsx    # Reusable animated button component
│   └── ButtonShowcase.tsx    # Main showcase component
├── App.tsx                   # Root application component
├── main.tsx                  # Application entry point
└── index.css                 # Tailwind CSS imports
```

## Customization

Each button variant can be easily customized by modifying the `className` prop in the `buttonVariants` array within `ButtonShowcase.tsx`. The animations use Tailwind's built-in classes combined with custom keyframes defined in `tailwind.config.js`.

## Performance

- Optimized animations using CSS transforms and transitions
- Minimal JavaScript for interactive effects
- Efficient React rendering with proper state management
- Tailwind CSS for minimal bundle size