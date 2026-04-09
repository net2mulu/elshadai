"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function CoupleShowcaseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section 
      ref={ref}
      className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-41-56-fFnysJVXeWXMAyjhnnaD6U4SnryvXe.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/60 to-foreground/40" />
      
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <svg 
              className="w-16 h-16 text-card/80 mx-auto"
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </motion.div>

          <motion.h2
            className="font-serif text-4xl md:text-6xl text-card mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <span className="text-balance">Our Journey Together</span>
          </motion.h2>

          <motion.div
            className="flex items-center justify-center gap-4 mb-8"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
          >
            <div className="h-px w-16 bg-card/40" />
            <span className="text-card/80 text-sm tracking-widest">FROM TWO TO THREE</span>
            <div className="h-px w-16 bg-card/40" />
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-card/90 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            {"From the moment we said 'I do,' we dreamed of this blessing. Now, as we prepare to welcome our baby boy, our hearts overflow with gratitude for this miraculous gift from above."}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
