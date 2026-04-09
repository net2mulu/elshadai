"use client"

import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Sparkles, Stars, WandSparkles } from "lucide-react"
import confetti from "canvas-confetti"
import Image from "next/image"

// Baby themed floating icons
const FloatingIcon = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    className={`absolute text-[#7a9bb8]/30 pointer-events-none select-none ${className}`}
    initial={{ opacity: 0 }}
    animate={{ 
      opacity: [0.2, 0.4, 0.2],
      y: [-10, 10, -10],
      rotate: [-5, 5, -5]
    }}
    transition={{ 
      duration: 6, 
      repeat: Infinity, 
      delay,
      ease: "easeInOut"
    }}
  >
    {children}
  </motion.div>
)

export function RevealSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [revealPhase, setRevealPhase] = useState<"idle" | "opening" | "revealed">("idle")
  const [clueIndex, setClueIndex] = useState(0)
  const timersRef = useRef<number[]>([])
  const audioContextRef = useRef<AudioContext | null>(null)

  const clues = [
    "Tiny kicks, big miracles...",
    "A little heartbeat full of wonder...",
    "Blue skies are whispering the answer...",
  ]

  const burstConfetti = () => {
    const blueColors = ["#7a9bb8", "#a8c5db", "#c4dbe9", "#dbeafe", "#bfdbfe", "#93c5fd"]

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5, x: 0.5 },
      colors: blueColors,
      scalar: 1.2,
    })

    const leftBurst = window.setTimeout(() => {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.6 },
        colors: blueColors,
      })
    }, 240)

    const rightBurst = window.setTimeout(() => {
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.6 },
        colors: blueColors,
      })
    }, 320)

    const finalBurst = window.setTimeout(() => {
      confetti({
        particleCount: 110,
        spread: 120,
        origin: { y: 0.55 },
        colors: blueColors,
        scalar: 0.85,
      })
    }, 620)

    timersRef.current.push(leftBurst, rightBurst, finalBurst)
  }

  const playCelebrationSound = () => {
    const ctx = audioContextRef.current
    if (!ctx) return

    const now = ctx.currentTime
    const notes = [523.25, 659.25, 783.99, 1046.5]

    notes.forEach((frequency, index) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = "sine"
      osc.frequency.setValueAtTime(frequency, now)

      const start = now + index * 0.11
      const end = start + 0.24

      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, end)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(end)
    })
  }

  const startReveal = () => {
    if (revealPhase !== "idle") return
    if (!audioContextRef.current) {
      const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (AudioContextClass) {
        audioContextRef.current = new AudioContextClass()
      }
    }
    audioContextRef.current?.resume().catch(() => {
      // Ignore resume errors and continue without blocking reveal.
    })

    setRevealPhase("opening")
    setClueIndex(0)

    clues.forEach((_, index) => {
      const clueTimer = window.setTimeout(() => {
        setClueIndex(index)
      }, index * 950)
      timersRef.current.push(clueTimer)
    })

    const revealTimer = window.setTimeout(() => {
      setRevealPhase("revealed")
      playCelebrationSound()
      burstConfetti()
    }, clues.length * 950 + 450)
    timersRef.current.push(revealTimer)
  }

  const replayReveal = () => {
    setRevealPhase("idle")
    setClueIndex(0)
  }

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer))
      timersRef.current = []
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {
          // Ignore close failures on teardown.
        })
        audioContextRef.current = null
      }
    }
  }, [])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden py-16 px-4">
      {/* Ultrasound background - grayscale and very visible */}
      <div className="absolute inset-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ultra-asJZIZAq3NXNCIcZBzdtskzW0gobcj.png"
          alt="Ultrasound"
          fill
          className="object-cover grayscale-[20%] brightness-110 contrast-105 opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5f3ef]/30 via-[#f5f3ef]/15 to-[#f5f3ef]/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,243,239,0.05)_0%,rgba(245,243,239,0.35)_100%)]" />
      </div>

      {/* Floating baby icons */}
      <FloatingIcon className="top-[15%] left-[10%] md:left-[15%]" delay={0}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" opacity="0.5"/>
        </svg>
      </FloatingIcon>
      
      <FloatingIcon className="top-[20%] right-[10%] md:right-[20%]" delay={1}>
        {/* Baby carriage */}
        <svg width="50" height="50" viewBox="0 0 24 24" fill="currentColor" opacity="0.4">
          <path d="M13 2v8h8c0-4.42-3.58-8-8-8zm-2 10H3c0 4.42 3.58 8 8 8v-8zm10 4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM5 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
        </svg>
      </FloatingIcon>
      
      <FloatingIcon className="bottom-[25%] left-[8%] md:left-[18%]" delay={2}>
        {/* Baby bottle */}
        <svg width="35" height="35" viewBox="0 0 24 24" fill="currentColor" opacity="0.4">
          <path d="M11 2v2.07A8.003 8.003 0 004.07 11H2v2h2.07A8.003 8.003 0 0011 19.93V22h2v-2.07A8.003 8.003 0 0019.93 13H22v-2h-2.07A8.003 8.003 0 0013 4.07V2h-2zm1 4a6 6 0 100 12 6 6 0 000-12z"/>
        </svg>
      </FloatingIcon>
      
      <FloatingIcon className="bottom-[20%] right-[12%] md:right-[15%]" delay={3}>
        {/* Rattle */}
        <svg width="45" height="45" viewBox="0 0 24 24" fill="currentColor" opacity="0.4">
          <circle cx="12" cy="8" r="5"/>
          <rect x="11" y="13" width="2" height="8" rx="1"/>
        </svg>
      </FloatingIcon>

      <FloatingIcon className="top-[40%] left-[5%]" delay={4}>
        {/* Heart */}
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" opacity="0.3">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </FloatingIcon>

      <div className="w-full max-w-3xl mx-auto text-center relative z-10">
        <AnimatePresence mode="wait">
          {revealPhase !== "revealed" ? (
            <motion.div
              key="tease"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <motion.p className="text-[#5a6c7d] text-sm tracking-[0.2em] uppercase">
                Open the celestial envelope
              </motion.p>

              <motion.div
                className="relative max-w-xl mx-auto rounded-3xl border border-[#c9a87c]/40 bg-[#f5f0e8]/85 backdrop-blur-sm p-8 md:p-10 shadow-2xl overflow-hidden"
                animate={
                  revealPhase === "idle"
                    ? {
                        boxShadow: [
                          "0 8px 30px rgba(122, 155, 184, 0.15)",
                          "0 14px 40px rgba(122, 155, 184, 0.3)",
                          "0 8px 30px rgba(122, 155, 184, 0.15)",
                        ],
                      }
                    : {}
                }
                transition={{ duration: 2.2, repeat: Infinity }}
              >
                <motion.div
                  className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-[#a8c5db]/40 blur-2xl"
                  animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />

                <div className="relative space-y-5">
                  {revealPhase === "idle" ? (
                    <>
                      <p className="text-[#7a9bb8] font-serif text-2xl md:text-3xl italic">
                        A little secret is waiting...
                      </p>
                      <p className="text-[#5a6c7d] text-sm md:text-base">
                        Tap once and watch the clues unfold.
                      </p>
                    </>
                  ) : (
                    <motion.div
                      key={clueIndex}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <p className="text-[#7a9bb8] font-serif text-2xl md:text-3xl italic">
                        {clues[clueIndex]}
                      </p>
                      <div className="flex justify-center gap-2">
                        {clues.map((_, index) => (
                          <span
                            key={index}
                            className={`h-2.5 w-2.5 rounded-full transition-all ${
                              index <= clueIndex ? "bg-[#7a9bb8] scale-110" : "bg-[#7a9bb8]/30"
                            }`}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}

                  <motion.button
                    onClick={startReveal}
                    disabled={revealPhase !== "idle"}
                    className="group relative px-10 md:px-12 py-4 md:py-5 bg-white/80 rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer border border-[#7a9bb8]/40 disabled:opacity-60 disabled:cursor-not-allowed"
                    whileHover={revealPhase === "idle" ? { scale: 1.04 } : {}}
                    whileTap={revealPhase === "idle" ? { scale: 0.96 } : {}}
                  >
                    <span className="text-[#5a6c7d] tracking-[0.2em] uppercase text-xs md:text-sm font-semibold flex items-center gap-2.5">
                      {revealPhase === "idle" ? "Unseal the Wonder" : "Unsealing..."}
                      {revealPhase === "idle" ? (
                        <WandSparkles className="w-4 h-4 text-[#7a9bb8]" />
                      ) : (
                        <Stars className="w-4 h-4 text-[#7a9bb8] animate-pulse" />
                      )}
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
              className="space-y-6"
            >
              <div className="relative max-w-xl mx-auto rounded-3xl border border-[#c9a87c]/40 bg-[#f5f0e8]/82 backdrop-blur-sm p-8 md:p-10 shadow-2xl overflow-hidden">
                <motion.div
                  className="absolute -bottom-10 -left-8 w-28 h-28 rounded-full bg-[#a8c5db]/35 blur-2xl"
                  animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 4.5, repeat: Infinity }}
                />

                <motion.div
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <motion.h2
                    className="font-serif text-6xl md:text-8xl lg:text-9xl text-[#7a9bb8] italic"
                    animate={{
                      textShadow: [
                        "0 0 20px rgba(122, 155, 184, 0.3)",
                        "0 0 40px rgba(122, 155, 184, 0.5)",
                        "0 0 20px rgba(122, 155, 184, 0.3)",
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {"It's a Boy!"}
                  </motion.h2>
                </motion.div>

                <motion.p
                  className="text-[#5a6c7d] text-lg md:text-xl tracking-wide"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  Our little prince is on his way
                </motion.p>

                <motion.div
                  className="flex justify-center gap-4 pt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={i}
                      className="text-2xl md:text-3xl"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 1 + i * 0.1 }}
                    >
                      {["👶", "💙", "🎉", "💙", "👶"][i]}
                    </motion.span>
                  ))}
                </motion.div>

                <motion.button
                  onClick={() => {
                    playCelebrationSound()
                    replayReveal()
                  }}
                  className="mx-auto mt-6 px-6 py-3 rounded-full border border-[#7a9bb8]/40 bg-white/70 text-[#5a6c7d] text-xs tracking-[0.2em] uppercase font-semibold flex items-center gap-2 hover:bg-white transition-colors"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Celebrate Again
                  <Sparkles className="w-4 h-4 text-[#7a9bb8]" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
