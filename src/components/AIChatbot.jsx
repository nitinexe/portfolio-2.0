
import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bot,
  X,
  Send,
  Sparkles,
  ArrowUpRight,
  MessageCircle,
  RotateCcw,
} from 'lucide-react'


const playNotificationSound = (type = 'welcome') => {
  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext

    if (!AudioContextClass) return

    const audioContext = new AudioContextClass()

    const playTone = (frequency, startTime, duration, volume) => {
      const oscillator = audioContext.createOscillator()
      const gain = audioContext.createGain()

      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(
        frequency,
        startTime
      )

      gain.gain.setValueAtTime(0.0001, startTime)
      gain.gain.exponentialRampToValueAtTime(
        volume,
        startTime + 0.02
      )
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        startTime + duration
      )

      oscillator.connect(gain)
      gain.connect(audioContext.destination)

      oscillator.start(startTime)
      oscillator.stop(startTime + duration)
    }

    const now = audioContext.currentTime

    if (type === 'welcome') {
      playTone(660, now, 0.16, 0.045)
      playTone(880, now + 0.13, 0.2, 0.04)
    } else {
      playTone(740, now, 0.12, 0.025)
    }

    setTimeout(() => audioContext.close(), 1000)
  } catch (error) {
    console.log('Notification sound unavailable.')
  }
}


const suggestions = [
  'Tell me about Nitin',
  'What projects has he built?',
  'What are his technical skills?',
]

const initialMessage = {
  role: 'model',
  text: "Hey there! 👋 I'm Nitin's AI assistant. Ask me anything about his work, projects, skills, or background.",
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)
  const [messages, setMessages] = useState([initialMessage])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  // Show automatic welcome popup after 2.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(true)
      playNotificationSound('welcome')
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  // Scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: 'smooth',
    })
  }, [messages, isLoading, isOpen])

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setShowWelcome(false)

      const timer = setTimeout(() => {
        inputRef.current?.focus()
      }, 250)

      return () => clearTimeout(timer)
    }
  }, [isOpen])

  // Send message to Gemini backend
  const sendMessage = async (text = input) => {
    const trimmed = text.trim()

    if (!trimmed || isLoading) return

    const userMessage = {
      role: 'user',
      text: trimmed,
    }

    const updatedMessages = [...messages, userMessage]

    setMessages(updatedMessages)
    setInput('')
    setError('')
    setIsLoading(true)

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/chat`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messages: updatedMessages
              .filter((message) => message !== initialMessage)
              .slice(-12)
              .map(({ role, text }) => ({ role, text })),
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Unable to get a response.')
      }

      setMessages((current) => [
        ...current,
        {
          role: 'model',
          text: data.reply,
        },
      ])
      playNotificationSound('reply')
      
    } catch (err) {
      setError(
        err.message || 'Something went wrong. Please try again.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  // Reset conversation
  const resetChat = () => {
    setMessages([initialMessage])
    setError('')
    setInput('')
  }

  return (
    <div className="fixed bottom-5 right-5 z-[100] sm:bottom-7 sm:right-7">

      {/* Main Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.96,
            }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-[76px] right-0 flex h-[min(600px,calc(100dvh-125px))] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#101016] shadow-[0_25px_100px_rgba(0,0,0,0.65)]"
          >

            {/* Header */}
            <div className="relative overflow-hidden border-b border-white/10 bg-[#17171f] p-5">

              <div className="absolute -right-8 -top-12 h-32 w-32 rounded-full bg-[#b9ff70]/10 blur-3xl" />

              <div className="relative flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#b9ff70] text-black">
                    <Bot size={23} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      Nitin's AI Assistant
                    </h3>

                    <div className="mt-1 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#b9ff70]" />

                      <span className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                        AI powered · Online
                      </span>
                    </div>
                  </div>

                </div>

                <div className="flex items-center gap-2">

                  <button
                    onClick={resetChat}
                    title="Reset conversation"
                    className="rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
                  >
                    <RotateCcw size={16} />
                  </button>

                  <button
                    onClick={() => setIsOpen(false)}
                    title="Close chat"
                    className="rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
                  >
                    <X size={19} />
                  </button>

                </div>

              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4">

              {/* Suggested Questions */}
              {messages.length === 1 && (
                <div className="py-2">

                  <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#b9ff70]/70">
                    <Sparkles size={13} />
                    Start a conversation
                  </div>

                  <div className="flex flex-wrap gap-2">

                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => sendMessage(suggestion)}
                        className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-xs text-white/65 transition hover:border-[#b9ff70]/40 hover:text-[#b9ff70]"
                      >
                        {suggestion}
                        <ArrowUpRight
                          size={12}
                          className="ml-1 inline"
                        />
                      </button>
                    ))}

                  </div>
                </div>
              )}

              {/* Chat Messages */}
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role === 'user'
                      ? 'justify-end'
                      : 'justify-start'
                  }`}
                >

                  {message.role === 'model' && (
                    <div className="mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#b9ff70]/10 text-[#b9ff70]">
                      <Sparkles size={14} />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-[13px] leading-6 ${
                      message.role === 'user'
                        ? 'rounded-br-md bg-[#b9ff70] text-[#101016]'
                        : 'rounded-bl-md border border-white/[0.07] bg-white/[0.05] text-white/80'
                    }`}
                  >
                    {message.text}
                  </div>

                </div>
              ))}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-center gap-2">

                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#b9ff70]/10 text-[#b9ff70]">
                    <Sparkles size={14} />
                  </div>

                  <div className="flex gap-1 rounded-2xl bg-white/[0.05] px-4 py-4">

                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{
                          opacity: [0.3, 1, 0.3],
                          y: [0, -3, 0],
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: dot * 0.15,
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-[#b9ff70]"
                      />
                    ))}

                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-xs text-red-300">
                  {error}

                  <button
                    onClick={() => setError('')}
                    className="ml-2 underline"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <div ref={bottomRef} />

            </div>

            {/* Input Area */}
            <div className="border-t border-white/10 bg-[#14141b] p-4">

              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  sendMessage()
                }}
                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-2 transition focus-within:border-[#b9ff70]/40"
              >

                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask me anything..."
                  maxLength={2000}
                  disabled={isLoading}
                  className="min-w-0 flex-1 bg-transparent px-2 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-50"
                />

                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#b9ff70] text-black transition hover:bg-[#d0ff9c] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Send size={17} />
                </button>

              </form>

              <p className="mt-3 text-center font-mono text-[9px] tracking-wide text-white/25">
                POWERED BY GEMINI · BUILT FOR NITIN'S PORTFOLIO
              </p>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Automatic Welcome Popup */}
      <AnimatePresence>
        {showWelcome && !isOpen && (
          <motion.button
            initial={{
              opacity: 0,
              y: 15,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 10,
              scale: 0.9,
            }}
            transition={{ duration: 0.3 }}
            onClick={() => {
              setShowWelcome(false)
              setIsOpen(true)
            }}
            className="absolute bottom-[76px] right-0 w-[min(300px,calc(100vw-40px))] rounded-2xl border border-[#b9ff70]/20 bg-[#15151d] p-4 text-left shadow-[0_15px_50px_rgba(0,0,0,0.5)]"
          >

            <div className="flex items-start justify-between gap-3">

              <div>
                <p className="mb-2 text-sm font-semibold text-white">
                  Hey there! 👋
                </p>

                <p className="text-xs leading-5 text-white/65">
                  Curious about what I build? I'm Nitin's AI assistant.
                  Ask me about his projects, skills, or journey in tech.
                </p>

                <p className="mt-3 text-xs font-medium text-[#b9ff70]">
                  Let's chat →
                </p>
              </div>

              <span
                role="button"
                aria-label="Dismiss welcome message"
                onClick={(event) => {
                  event.stopPropagation()
                  setShowWelcome(false)
                }}
                className="cursor-pointer text-lg leading-none text-white/40 hover:text-white"
              >
                ×
              </span>

            </div>

          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Chat Button */}
      <motion.button
        onClick={() => setIsOpen((current) => !current)}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
        className="relative flex h-[60px] w-[60px] items-center justify-center rounded-full border border-[#d0ff9c]/40 bg-[#b9ff70] text-black shadow-[0_8px_35px_rgba(185,255,112,0.25)]"
      >

        <AnimatePresence mode="wait">

          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={25} />
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle size={25} />
            </motion.span>
          )}

        </AnimatePresence>

        {!isOpen && (
          <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-[#09090c] bg-cyan-300" />
        )}

      </motion.button>

    </div>
  )
}
