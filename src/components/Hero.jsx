
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Code2 } from 'lucide-react'
import AbstractScene from './scenes/AbstractScene'

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#09090c]">

      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-15%] top-[-10%] h-[350px] w-[350px] rounded-full bg-purple-600/[0.10] blur-[120px] md:h-[550px] md:w-[550px]" />
        <div className="absolute bottom-[-10%] left-[-15%] h-[300px] w-[300px] rounded-full bg-cyan-500/[0.08] blur-[120px] md:h-[450px] md:w-[450px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      {/* 3D abstract scene */}
      <div className="pointer-events-none absolute right-[-35%] top-[12%] h-[48vh] w-[135%] opacity-55 sm:right-[-20%] sm:top-[8%] sm:h-[55vh] sm:w-[110%] md:right-[-10%] md:top-[12%] md:h-[85vh] md:w-[65%] md:opacity-90">
        <AbstractScene />
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1500px] flex-col justify-center px-6 pb-14 pt-32 sm:px-10 md:px-16 md:pb-16 md:pt-36">

        {/* Intro label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 flex items-center gap-3 md:mb-10"
        >
          <span className="h-2 w-2 rounded-full bg-[#b9ff70] shadow-[0_0_15px_#b9ff70]" />

          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 sm:text-xs sm:tracking-[0.2em]">
            AI Engineer & Creative Developer
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="max-w-4xl"
        >
          <h1 className="text-[clamp(3.8rem,12vw,9rem)] font-bold leading-[0.9] tracking-[-0.085em] sm:text-[clamp(5rem,11vw,9rem)]">
            THINK
            <br />
            <span className="gradient-text">BEYOND</span>
            <br />
            <span className="text-white">
              LIMITS<span className="text-[#b9ff70]">.</span>
            </span>
          </h1>
        </motion.div>

        {/* Description and actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-8 flex max-w-4xl flex-col justify-between gap-8 sm:mt-10 md:flex-row md:items-end md:gap-10"
        >
          <p className="max-w-md text-sm leading-7 text-white/55 sm:text-base md:text-lg">
            I'm Nitin — an AI/ML engineer passionate about building
            intelligent systems, meaningful products and experiences
            that push technology forward.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group flex items-center gap-3 rounded-full bg-[#b9ff70] px-6 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105 sm:px-7 sm:py-4"
            >
              Explore my work
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="mailto:hello@nitinexe.com"
              className="glass rounded-full px-6 py-3.5 text-sm text-white transition hover:bg-white/10 sm:px-7 sm:py-4"
            >
              Get in touch
            </a>
          </div>
        </motion.div>

        {/* Bottom social links and scroll indicator */}
        <div className="mt-14 flex max-w-4xl items-end justify-between sm:mt-20">
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/nitinexe"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-white/40 transition hover:text-[#b9ff70]"
            >
              <Code2 size={21} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-lg font-bold text-white/40 transition hover:text-[#b9ff70]"
            >
              in
            </a>
          </div>

          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 text-[9px] font-mono uppercase tracking-[0.12em] text-white/40 sm:gap-3 sm:text-xs sm:tracking-widest"
          >
            Scroll to explore
            <ArrowDown size={15} />
          </motion.a>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  )
}
