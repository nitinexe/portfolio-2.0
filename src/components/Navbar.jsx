
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { name: 'About', href: '#about' },
  { name: 'Journey', href: '#journey' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu with Escape and prevent background scrolling.
  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          scrolled || menuOpen
            ? 'border-b border-white/[0.07] bg-[#09090c]/90 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-6 md:h-[82px] md:px-16">
          {/* Wordmark */}
          <a
            href="#"
            onClick={closeMenu}
            className="group flex items-center gap-3"
          >
            <span className="text-[23px] font-bold tracking-[-0.08em] text-white">
              N<span className="text-[#b9ff70]">.</span>
            </span>

            <span className="hidden text-[10px] font-mono uppercase tracking-[0.16em] text-white/40 sm:block">
              Independent Developer
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-7 lg:flex xl:gap-9">
            {links.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="group relative py-2 text-[12px] tracking-wide text-white/50 transition-colors duration-300 hover:text-white"
              >
                <span className="mr-2 font-mono text-[9px] text-white/20">
                  0{index + 1}
                </span>

                {link.name}

                <span className="absolute bottom-0 left-0 h-px w-0 bg-[#b9ff70] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop contact */}
          <a
            href="mailto:hello@nitinexe.com"
            className="group hidden items-center gap-3 text-[12px] font-medium tracking-wide text-white transition-colors hover:text-[#b9ff70] sm:flex"
          >
            <span>Let's collaborate</span>

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-[#b9ff70] group-hover:bg-[#b9ff70] group-hover:text-black">
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#b9ff70] hover:text-[#b9ff70] lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>
      </motion.header>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-40 flex flex-col bg-[#09090c] px-8 pb-10 pt-28 lg:hidden"
          >
            <div className="flex-1">
              <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
                Navigation / 2026
              </p>

              <div className="border-t border-white/10">
                {links.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.07,
                    }}
                    className="group flex items-center justify-between border-b border-white/10 py-5"
                  >
                    <span className="flex items-center gap-5">
                      <span className="font-mono text-[10px] text-white/25">
                        0{index + 1}
                      </span>

                      <span className="text-3xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#b9ff70]">
                        {link.name}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={20}
                      className="text-white/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#b9ff70]"
                    />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                Have something in mind?
              </p>

              <a
                href="mailto:hello@nitinexe.com"
                onClick={closeMenu}
                className="inline-flex items-center gap-3 text-lg text-[#b9ff70]"
              >
                Let's collaborate
                <ArrowUpRight size={19} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
