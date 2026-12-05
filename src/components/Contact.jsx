
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/nitinexe',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#09090c] px-5 py-20 sm:px-8 sm:py-24 md:px-16 md:py-32 lg:py-40"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[280px] w-[280px] rounded-full bg-[#b9ff70]/[0.07] blur-[100px] sm:h-[450px] sm:w-[450px] sm:blur-[130px]" />

      <div className="relative mx-auto max-w-[1500px]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 sm:mb-16"
        >
          <div className="mb-6 flex items-center gap-3 sm:mb-8">
            <span className="h-2 w-2 rounded-full bg-[#b9ff70]" />

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 sm:text-xs sm:tracking-[0.25em]">
              04 / Get in touch
            </span>
          </div>

          <h2 className="text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.95] tracking-[-0.07em] text-white">
            Have an idea?
            <br />
            <span className="gradient-text">Let's build it.</span>
          </h2>

          <p className="mt-7 max-w-lg text-[13px] leading-7 text-white/45 sm:mt-10 sm:text-base sm:leading-8 md:text-lg">
            I'm always interested in meaningful ideas, creative collaborations
            and opportunities to build something impactful.
          </p>
        </motion.div>

        {/* Email CTA */}
        <motion.a
          href="mailto:hello@nitinexe.com"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="group flex min-w-0 flex-col justify-between gap-5 border-y border-white/10 py-6 sm:gap-6 sm:py-8 md:flex-row md:items-center"
        >
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-[#b9ff70] group-hover:bg-[#b9ff70] group-hover:text-black sm:h-14 sm:w-14">
              <Mail size={20} />
            </div>

            <div className="min-w-0">
              <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35 sm:text-[10px] sm:tracking-[0.2em]">
                Write me an email
              </p>

              <p className="break-all text-base text-white transition-colors group-hover:text-[#b9ff70] sm:text-xl md:text-2xl">
                nitinvishwakarma1076@gmail.com
              </p>
            </div>
          </div>

          <ArrowUpRight
            size={26}
            className="shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#b9ff70] sm:size-30"
          />
        </motion.a>

        {/* Footer */}
        <footer className="flex flex-col justify-between gap-8 pt-10 sm:pt-12 md:flex-row md:items-end">
          <div>
            <a
              href="#"
              aria-label="Back to top"
              className="text-3xl font-bold tracking-[-0.08em] text-white"
            >
              N<span className="text-[#b9ff70]">.</span>
            </a>

            <p className="mt-3 max-w-xs text-[13px] leading-6 text-white/35 sm:text-sm">
              Designing, building and exploring what's possible.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/45 transition-colors hover:text-[#b9ff70]"
              >
                {social.name}
                <ArrowUpRight
                  size={12}
                  className="ml-1 inline-block"
                />
              </a>
            ))}
          </div>

          <p className="font-mono text-[9px] uppercase tracking-wider text-white/25 sm:text-[10px]">
            © {new Date().getFullYear()} Nitin. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  )
}
