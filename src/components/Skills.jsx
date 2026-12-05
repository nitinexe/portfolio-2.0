
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const skillGroups = [
  {
    number: '01',
    title: 'AI & Machine Learning',
    description: 'Building intelligent systems and exploring machine learning.',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'Neural Networks',
      'TensorFlow',
      'PyTorch',
    ],
    color: '#b9ff70',
  },
  {
    number: '02',
    title: 'Development',
    description: 'Turning concepts into functional digital products.',
    skills: [
      'Python',
      'JavaScript',
      'React',
      'FastAPI',
      'HTML & CSS',
      'REST APIs',
    ],
    color: '#70e7ff',
  },
  {
    number: '03',
    title: 'Tools & Technologies',
    description: 'Tools I use to build, experiment and ship projects.',
    skills: [
      'Git & GitHub',
      'OpenCV',
      'Figma',
      'Linux',
      'VS Code',
      'Supabase',
    ],
    color: '#c78bff',
  },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#0d0d12] px-5 py-20 sm:px-8 sm:py-24 md:px-16 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 sm:mb-16 md:mb-20"
        >
          <div className="mb-5 flex items-center gap-3 sm:mb-6">
            <span className="h-2 w-2 rounded-full bg-[#b9ff70]" />

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 sm:text-xs sm:tracking-[0.25em]">
              03 / Skills & expertise
            </span>
          </div>

          <h2 className="text-[clamp(2.8rem,9vw,7rem)] font-bold leading-[0.98] tracking-[-0.065em] text-white">
            My technical
            <br />
            <span className="gradient-text">universe.</span>
          </h2>

          <p className="mt-6 max-w-lg text-[13px] leading-7 text-white/40 sm:mt-8 sm:text-sm">
            Technologies, tools and concepts I work with while exploring
            the intersection of artificial intelligence and software development.
          </p>
        </motion.div>

        {/* Skill groups */}
        <div className="border-t border-white/10">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
              className="grid grid-cols-1 gap-6 border-b border-white/10 py-9 sm:gap-8 sm:py-11 md:grid-cols-[0.7fr_1.3fr] md:gap-12 lg:gap-16 lg:py-16"
            >
              {/* Group information */}
              <div>
                <div className="mb-5 flex items-center gap-4 sm:mb-6">
                  <span className="font-mono text-[10px] text-white/30 sm:text-xs">
                    {group.number}
                  </span>

                  <span
                    className="h-px w-9 sm:w-10"
                    style={{ backgroundColor: group.color }}
                  />
                </div>

                <h3 className="mb-3 text-xl font-semibold tracking-tight text-white sm:mb-4 sm:text-2xl lg:text-3xl">
                  {group.title}
                </h3>

                <p className="max-w-sm text-[13px] leading-7 text-white/40 sm:text-sm">
                  {group.description}
                </p>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap content-start gap-2.5 sm:gap-3 md:pt-3 lg:pt-5">
                {group.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: skillIndex * 0.04 }}
                    whileHover={{
                      y: -4,
                      borderColor: group.color,
                      color: group.color,
                    }}
                    className="cursor-default border border-white/10 px-3.5 py-2.5 text-[11px] text-white/60 transition-colors duration-300 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 flex flex-col justify-between gap-5 sm:mt-14 md:mt-16 md:flex-row md:items-center"
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30 sm:text-[10px] sm:tracking-[0.2em]">
            Always learning. Always experimenting.
          </p>

          <a
            href="https://github.com/nitinexe"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 w-fit items-center gap-2 text-sm text-white/60 transition-colors hover:text-[#b9ff70]"
          >
            Explore my code
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
