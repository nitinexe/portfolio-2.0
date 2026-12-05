
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function PageReveal() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
    }, 900)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{
            duration: 0.9,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#09090c]"
        >
          <div className="relative overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="text-5xl font-bold tracking-[-0.09em] text-white"
            >
              N<span className="text-[#b9ff70]">.</span>
            </motion.div>

            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="mt-4 h-[2px] bg-[#b9ff70]"
            />
          </div>

          <div className="absolute bottom-10 left-6 right-6 flex justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-white/30 md:left-16 md:right-16">
            <span>Independent Developer</span>
            <span>Loading Experience</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
