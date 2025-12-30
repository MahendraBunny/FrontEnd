import { motion } from 'framer-motion'

interface ShapeProps {
  className?: string
  delay?: number
}

export function FloatingSphere({ className = '', delay = 0 }: ShapeProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: [0.4, 0.7, 0.4],
        scale: [1, 1.1, 1],
        y: [0, -15, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        delay: delay,
        ease: 'easeInOut',
      }}
      className={`absolute pointer-events-none rounded-full blur-3xl ${className}`}
    />
  )
}
export function FloatingOrb({ className = '', delay = 0 }: ShapeProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: [0.3, 0.6, 0.3],
        y: [0, -20, 0],
        x: [0, 10, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        delay: delay,
        ease: 'easeInOut',
      }}
      className={`absolute pointer-events-none rounded-full blur-2xl ${className}`}
    />
  )
}
export function GridPattern() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1F] via-transparent to-[#0A0F1F]"></div>
    </div>
  )
}
export function ParticleField() {
  // Generate stable random values outside of render
  const particles = [...Array(20)].map((_, i) => ({
    id: i,
    x: (i * 5.26) % 100, // Deterministic spread
    y: (i * 7.89) % 100,
    opacity: 0.1 + (i % 3) * 0.1,
    yEnd: -50 - (i % 5) * 10,
    duration: 10 + (i % 10),
  }))

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-20"
          initial={{
            x: `${particle.x}%`,
            y: `${particle.y}%`,
            opacity: particle.opacity,
          }}
          animate={{
            y: [null, particle.yEnd],
            opacity: [null, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
