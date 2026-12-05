
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Palette,
  Sparkles,
} from 'lucide-react'

const skills = [
  'Python',
  'Machine Learning',
  'Deep Learning',
  'React',
  'FastAPI',
  'TensorFlow',
  'PyTorch',
  'Computer Vision',
]

const highlights = [
  {
    number: '01',
    title: 'AI & Machine Learning',
    description:
      'Exploring intelligent systems, deep learning architectures and practical AI applications.',
    icon: BrainCircuit,
    color: '#b9ff70',
  },
  {
    number: '02',
    title: 'Full-stack Development',
    description:
      'Turning ideas into functional products through modern web technologies and APIs.',
    icon: Code2,
    color: '#70e7ff',
  },
  {
    number: '03',
    title: 'Creative Technology',
    description:
      'Combining technology, interaction and visual experimentation to build memorable experiences.',
    icon: Palette,
    color: '#c78bff',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0d0d12] px-6 py-24 sm:px-10 sm:py-28 md:px-16 md:py-36 lg:py-40"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute right-[-150px] top-20 h-[300px] w-[300px] rounded-full bg-purple-600/10 blur-[120px] sm:h-[400px] sm:w-[400px]" />
      <div className="pointer-events-none absolute bottom-0 left-[-150px] h-[280px] w-[280px] rounded-full bg-cyan-500/10 blur-[120px] sm:h-[350px] sm:w-[350px]" />

      <div className="relative z-10 mx-auto max-w-[1500px]">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 sm:mb-20"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#b9ff70]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 sm:text-xs sm:tracking-[0.25em]">
              01 / About me
            </span>
          </div>

          <h2 className="max-w-5xl text-[clamp(2.8rem,8vw,8rem)] font-bold leading-[1.02] tracking-[-0.065em]">
            Curious by nature.
            <br />
            <span className="gradient-text">Builder by choice.</span>
          </h2>
        </motion.div>

        {/* Main introduction */}
        <div className="grid grid-cols-1 items-center gap-12 sm:gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-7 text-xl leading-relaxed text-white/85 sm:mb-8 sm:text-2xl md:text-3xl">
              Hey, I'm Nitin. I love exploring how technology works and
              turning ambitious ideas into things people can actually use.
            </p>

            <p className="mb-5 max-w-2xl text-sm leading-7 text-white/45 sm:mb-6 sm:text-base sm:leading-8">
              I'm an AI & Machine Learning student and developer interested
              in building intelligent systems, experimenting with new
              technologies and solving real-world problems through code.
            </p>

            <p className="mb-8 max-w-2xl text-sm leading-7 text-white/45 sm:mb-10 sm:text-base sm:leading-8">
              From computer vision and machine learning to full-stack
              applications, I enjoy working across the entire process —
              from the first idea to a working product.
            </p>

            <a
              href="https://github.com/nitinexe"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-3.5 text-sm text-white transition hover:border-[#b9ff70] hover:text-[#b9ff70] sm:px-6 sm:py-4"
            >
              Explore my GitHub
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>

          {/* Creative visual panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative flex min-h-[290px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.025] sm:min-h-[380px] sm:rounded-[2rem] lg:min-h-[420px]"
          >
            <div className="absolute h-48 w-48 rounded-full bg-purple-500/20 blur-[80px] sm:h-64 sm:w-64" />
            <div className="absolute left-8 top-8 h-20 w-20 rounded-full bg-cyan-400/20 blur-2xl" />
            <div className="absolute bottom-8 right-8 h-24 w-24 rounded-full bg-pink-500/20 blur-2xl" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute h-48 w-48 rounded-full border border-dashed border-white/20 sm:h-64 sm:w-64"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute h-36 w-36 rounded-full border border-white/10 sm:h-48 sm:w-48"
            />

            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 8, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative z-10 flex h-28 w-28 items-center justify-center rounded-[2rem] border border-white/20 bg-gradient-to-br from-purple-500/40 via-cyan-400/20 to-pink-500/40 shadow-2xl backdrop-blur-xl sm:h-36 sm:w-36 sm:rounded-[2.5rem]"
            >
              <Sparkles size={44} strokeWidth={1.2} className="text-white sm:h-14 sm:w-14" />
            </motion.div>

            <span className="absolute left-5 top-5 font-mono text-[8px] tracking-widest text-white/30 sm:left-8 sm:top-8 sm:text-[10px]">
              ALWAYS EXPLORING
            </span>

            <span className="absolute bottom-5 right-5 font-mono text-[8px] tracking-widest text-white/30 sm:bottom-8 sm:right-8 sm:text-[10px]">
              ALWAYS BUILDING
            </span>
          </motion.div>
        </div>

        {/* Focus areas */}
        <div className="mt-24 sm:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 sm:mb-10"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 sm:text-xs sm:tracking-[0.25em]">
              What I love working on
            </span>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -6 }}
                  className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors hover:bg-white/[0.05] sm:rounded-3xl sm:p-7"
                >
                  <div className="mb-9 flex items-center justify-between sm:mb-12">
                    <span className="font-mono text-xs text-white/30">
                      {item.number}
                    </span>

                    <Icon
                      size={25}
                      style={{ color: item.color }}
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="mb-3 text-lg font-semibold text-white sm:mb-4 sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-white/45">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Skills */}
        <div className="mt-24 sm:mt-32">
          <div className="mb-7 flex items-center gap-3 sm:mb-8">
            <Sparkles size={18} className="text-[#b9ff70]" />

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 sm:text-xs sm:tracking-[0.25em]">
              Technologies I explore
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                whileHover={{
                  scale: 1.06,
                  backgroundColor: 'rgba(185,255,112,0.12)',
                  borderColor: 'rgba(185,255,112,0.5)',
                }}
                className="cursor-default rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-white/65 transition-colors hover:text-[#b9ff70] sm:px-5 sm:py-3 sm:text-sm"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}