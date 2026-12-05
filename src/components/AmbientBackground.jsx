
import { motion } from 'framer-motion'

export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Ambient gradient lights */}
      <motion.div
        animate={{
          x: [0, 70, -30, 0],
          y: [0, -50, 40, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -left-40 top-[10%] h-[500px] w-[500px] rounded-full bg-[#b9ff70]/[0.045] blur-[130px]"
      />

      <motion.div
        animate={{
          x: [0, -80, 40, 0],
          y: [0, 60, -30, 0],
          scale: [1, 0.85, 1.2, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -right-40 top-[35%] h-[550px] w-[550px] rounded-full bg-[#70e7ff]/[0.045] blur-[140px]"
      />

      <motion.div
        animate={{
          x: [0, 50, -60, 0],
          y: [0, -40, 50, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[-10%] left-[30%] h-[500px] w-[500px] rounded-full bg-[#c78bff]/[0.04] blur-[140px]"
      />

      {/* Fine grain texture */}
      <div className="ambient-grain absolute inset-0 opacity-[0.12]" />

      {/* Subtle grid */}
      <div className="ambient-grid absolute inset-0 opacity-[0.12]" />
    </div>
  )
}