
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react'
import medicalAIImage from '../assets/image.png'
import deepVisionImage from '../assets/AI-Caution.png'
import EduPredict from '../assets/EduPredict.png'

// Add or edit projects here.
const projects = [
  {
    number: '01',
    name: 'MediMind AI',
    category: 'AI / HEALTH TECHNOLOGY',
    description:
      'An AI-powered health platform exploring intelligent health insights, posture analysis and personalized wellness experiences.',
    technologies: ['React', 'Python', 'FastAPI', 'AI / ML'],
    year: '2026',
    image: medicalAIImage,
    imageAlt: 'MediMind AI project preview',
    sourceCode: '',
    livePreview: '',
  },
  {
    number: '02',
    name: 'DeepVision',
    category: 'COMPUTER VISION / DEEP LEARNING',
    description:
      'A custom object detection system built from the ground up, focused on understanding and detecting objects in visual environments.',
    technologies: ['Python', 'PyTorch', 'TensorFlow', 'OpenCV'],
    year: '2026',
    image: deepVisionImage,
    imageAlt: 'DeepVision project preview',
    sourceCode: '',
    livePreview: '',
  },
  {
    number: '03',
    name: 'AMP',
    category: 'MOBILITY / PRODUCT DEVELOPMENT',
    description:
      'A community-powered EV charging marketplace concept connecting private charger owners with electric vehicle drivers.',
    technologies: ['Android', 'Kotlin', 'Jetpack Compose', 'Maps'],
    year: '2026',
    image: '',
    imageAlt: 'AMP project preview',
    sourceCode: '',
    livePreview: '',
  },
  {
    number: '04',
    name: 'EduPredict',
    category: 'AI / EDUCATION TECHNOLOGY',
    description:
      'An AI-driven educational platform that predicts student performance and provides personalized learning recommendations.',
    technologies: ['React', 'TypeScript', 'Node.js', 'AI / ML', 'Python'],
    year: '2026',
    image: EduPredict,
    imageAlt: 'EduPredict project preview',
    sourceCode: '',
    livePreview: '',
  }

  // Add future projects below.
]

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay: (index % 2) * 0.12 }}
      className="group min-w-0"
    >
      {/* Project image */}
      <div className="relative mb-5 aspect-[16/10] overflow-hidden border border-white/10 bg-[#111116] sm:mb-7">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt || project.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          />
        ) : null}
      </div>

      {/* Project metadata */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 sm:pb-4">
        <span className="font-mono text-[9px] tracking-[0.15em] text-white/35 sm:text-[10px] sm:tracking-[0.18em]">
          PROJECT / {project.number}
        </span>

        <span className="font-mono text-[9px] text-white/35 sm:text-[10px]">
          {project.year}
        </span>
      </div>

      {/* Project details */}
      <div className="pt-5 sm:pt-6">
        <p className="mb-3 font-mono text-[9px] tracking-[0.13em] text-[#b9ff70] sm:text-[10px] sm:tracking-[0.18em]">
          {project.category}
        </p>

        <h3 className="mb-3 text-[clamp(1.8rem,5vw,2.7rem)] font-semibold leading-tight tracking-[-0.05em] text-white sm:mb-4">
          {project.name}
          <span className="text-[#b9ff70]">.</span>
        </h3>

        <p className="mb-6 max-w-xl text-[13px] leading-7 text-white/45 sm:mb-7 sm:text-sm">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mb-7 flex flex-wrap gap-x-4 gap-y-2.5 sm:mb-8 sm:gap-x-5 sm:gap-y-3">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="font-mono text-[9px] uppercase tracking-wider text-white/40 sm:text-[10px]"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project links */}
        <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5 sm:gap-3 sm:pt-6">
          {project.sourceCode && (
            <a
              href={project.sourceCode}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex min-h-11 items-center justify-center gap-2 border border-white/15 px-3.5 py-3 text-[11px] font-medium text-white/70 transition-all duration-300 hover:border-[#b9ff70] hover:bg-[#b9ff70] hover:text-black sm:px-5 sm:text-xs"
            >
              <Code2 size={14} />
              Source Code
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
            </a>
          )}

          {project.livePreview && (
            <a
              href={project.livePreview}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#b9ff70] px-3.5 py-3 text-[11px] font-semibold text-black transition-all duration-300 hover:bg-white sm:px-5 sm:text-xs"
            >
              Live Preview
              <ExternalLink size={13} />
            </a>
          )}

          {!project.sourceCode && !project.livePreview && (
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/25 sm:text-[10px] sm:tracking-widest">
              Currently in development
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#09090c] px-5 py-20 sm:px-8 sm:py-24 md:px-16 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 sm:mb-16 sm:gap-8 md:mb-20 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3 sm:mb-6">
              <span className="h-2 w-2 rounded-full bg-[#b9ff70]" />

              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 sm:text-xs sm:tracking-[0.25em]">
                02 / Selected work
              </span>
            </div>

            <h2 className="text-[clamp(2.8rem,9vw,7rem)] font-bold leading-[0.98] tracking-[-0.065em] text-white">
              Things I've
              <br />
              <span className="gradient-text">created.</span>
            </h2>
          </div>

          <p className="max-w-sm text-[13px] leading-7 text-white/40 sm:text-sm">
            A selection of projects, experiments and ideas shaped by
            curiosity, creativity and technology.
          </p>
        </motion.div>

        {/* Dynamic project grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:gap-y-16 md:grid-cols-2 lg:gap-x-12 lg:gap-y-24">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-white/10 pt-6 sm:mt-20 sm:pt-7 md:mt-28">
          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/30 sm:text-[10px] sm:tracking-[0.2em]">
            {String(projects.length).padStart(2, '0')} projects currently showcased
          </span>
        </div>
      </div>
    </section>
  )
}
