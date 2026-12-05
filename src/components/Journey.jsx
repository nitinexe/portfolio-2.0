
import { motion } from 'framer-motion'
import {
  GraduationCap,
  Briefcase,
  ArrowUpRight,
  MapPin,
} from 'lucide-react'

// EDIT YOUR EDUCATION HERE
const education = [
  {
    institution: 'ALARD University',
    degree: 'B.Tech — Artificial Intelligence & Machine Learning',
    period: 'Currently pursuing',
    description:
      'Exploring artificial intelligence, machine learning, software development and emerging technologies.',
    status: 'Ongoing',
  },
]

// ADD YOUR WORK EXPERIENCE HERE
// Copy an object below whenever you want to add another entry.
const experience = [
  {
    company: 'Dream Classes',
    role: 'Full Stack Developer',
    period: 'Mar 2024 — Dec 2025',
    location: 'Varanasi, India',
    description:
      'Developed and maintained web applications, collaborating with cross-functional teams to deliver high-quality software solutions.',
    type: 'Full-time',
    link: '',
  },
]

function TimelineItem({ item, index, type }) {
  const isEducation = type === 'education'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative grid grid-cols-[38px_minmax(0,1fr)] gap-4 pb-10 last:pb-0 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-5 md:pb-12"
    >
      {/* Timeline icon and connector */}
      <div className="relative flex justify-center">
        <div
          className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border sm:h-11 sm:w-11 ${
            isEducation
              ? 'border-[#b9ff70]/40 bg-[#b9ff70]/10 text-[#b9ff70]'
              : 'border-[#70e7ff]/40 bg-[#70e7ff]/10 text-[#70e7ff]'
          }`}
        >
          {isEducation ? (
            <GraduationCap size={17} />
          ) : (
            <Briefcase size={17} />
          )}
        </div>

        <div className="absolute top-9 bottom-0 w-px bg-white/10 sm:top-11" />
      </div>

      {/* Timeline content */}
      <div className="min-w-0 border-b border-white/[0.08] pb-8 sm:pb-10">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-white/35 sm:text-[10px]">
            {item.period}
          </span>

          {item.status && (
            <span className="border border-[#b9ff70]/20 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-[#b9ff70] sm:text-[9px]">
              {item.status}
            </span>
          )}

          {item.type && (
            <span className="border border-white/10 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-white/45 sm:text-[9px]">
              {item.type}
            </span>
          )}
        </div>

        <h4 className="break-words text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl md:text-2xl">
          {isEducation ? item.degree : item.role}
        </h4>

        <p className="mt-2 text-sm text-white/60">
          {isEducation ? item.institution : item.company}
        </p>

        {item.location && (
          <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-white/30">
            <MapPin size={11} />
            {item.location}
          </p>
        )}

        <p className="mt-4 max-w-xl text-[13px] leading-7 text-white/40 sm:text-sm">
          {item.description}
        </p>

        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-xs text-white/50 transition-colors hover:text-[#b9ff70]"
          >
            View details
            <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </motion.div>
  )
}

function TimelineColumn({ title, subtitle, items, type }) {
  const isEducation = type === 'education'

  return (
    <div className="min-w-0">
      <div className="mb-5 flex items-center gap-3 sm:mb-6">
        <span
          className={`h-2 w-2 rounded-full ${
            isEducation ? 'bg-[#b9ff70]' : 'bg-[#70e7ff]'
          }`}
        />

        <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {title}
        </h3>
      </div>

      <p className="mb-8 max-w-md text-[13px] leading-7 text-white/35 sm:mb-10 sm:text-sm">
        {subtitle}
      </p>

      {items.length > 0 ? (
        <div>
          {items.map((item, index) => (
            <TimelineItem
              key={`${type}-${index}`}
              item={item}
              index={index}
              type={type}
            />
          ))}
        </div>
      ) : (
        <div className="border-l border-dashed border-white/15 py-5 pl-5 sm:pl-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/25 sm:text-[10px]">
            Your next chapter starts here.
          </p>

          <p className="mt-3 text-sm leading-6 text-white/40">
            Add your experience entries in the experience array above.
          </p>
        </div>
      )}
    </div>
  )
}

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-[#09090c] px-5 py-20 sm:px-8 sm:py-24 md:px-16 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Section heading */}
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
              04 / The journey
            </span>
          </div>

          <h2 className="text-[clamp(2.8rem,9vw,7rem)] font-bold leading-[0.98] tracking-[-0.065em] text-white">
            The path so far.
            <br />
            <span className="gradient-text">More to come.</span>
          </h2>

          <p className="mt-6 max-w-lg text-[13px] leading-7 text-white/40 sm:mt-8 sm:text-sm">
            A timeline of what I'm learning, where I've been and the experiences
            shaping the way I build.
          </p>
        </motion.div>

        {/* Education and experience */}
        <div className="grid grid-cols-1 gap-14 sm:gap-16 lg:grid-cols-2 lg:gap-20 xl:gap-28">
          <TimelineColumn
            title="Education"
            subtitle="The academic foundation behind my technical journey."
            items={education}
            type="education"
          />

          <TimelineColumn
            title="Experience"
            subtitle="Professional experiences, collaborations and opportunities."
            items={experience}
            type="experience"
          />
        </div>
      </div>
    </section>
  )
}
