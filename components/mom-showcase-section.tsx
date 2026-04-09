"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { Heart, Star } from "lucide-react"

export function MomShowcaseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section 
      ref={ref}
      className="relative min-h-[700px] md:min-h-[800px] flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-41-18-mR5XCTAXw9k9FnIeQ1YLXqxEM09QPQ.jpg"
          alt="Beautiful mom"
          fill
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent md:via-background/40 md:to-transparent" />
      </div>

      {/* Floating hearts animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${5 + i * 8}%`,
              top: `${20 + (i % 4) * 20}%`,
            }}
            animate={{
              y: [-30, 30, -30],
              x: [-10, 10, -10],
              rotate: [0, 15, -15, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 5 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          >
            {i % 2 === 0 ? (
              <Heart className="w-5 h-5 text-primary/40 fill-primary/20" />
            ) : (
              <Star className="w-4 h-4 text-primary/30 fill-primary/10" />
            )}
          </motion.div>
        ))}
      </div>
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-20">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart className="w-6 h-6 text-primary fill-primary" />
              </motion.div>
              <span className="text-muted-foreground tracking-[0.2em] uppercase text-sm">
                Celebrating Motherhood
              </span>
            </motion.div>

            <motion.h2
              className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="text-balance">
                Beautiful
                <br />
                <motion.span 
                  className="text-primary italic"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 }}
                >
                  Mama-to-be
                </motion.span>
              </span>
            </motion.h2>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Radiating grace and beauty as she prepares to welcome the greatest blessing of all. A mother&apos;s love begins before the baby is even born.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
            >
              {["Strength", "Grace", "Love", "Joy"].map((word, i) => (
                <motion.span
                  key={word}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1 + i * 0.1 }}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(var(--primary), 0.2)" }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
