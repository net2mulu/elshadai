"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function BibleVerseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="verse"
      ref={ref}
      className="py-32 px-6 bg-[#f5f3ef]"
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Decorative sparkle */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <svg className="w-6 h-6 mx-auto text-[#7a9bb8]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </svg>
        </motion.div>

        {/* Main verse in Amharic */}
        <motion.blockquote
          className="font-serif text-2xl md:text-3xl lg:text-4xl text-[#2c3e50] leading-relaxed mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="block">እግዚአብሔር ታላቅ ነገርን አደረገልን፥</span>
          <span className="block">ደስም አለን።</span>
        </motion.blockquote>

        {/* Citation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <cite className="text-[#7a9bb8] text-sm tracking-wide not-italic">
            መዝሙር 126:3 (Psalm 126:3)
          </cite>
        </motion.div>
      </div>
    </section>
  )
}
