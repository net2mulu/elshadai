"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-end md:items-center py-20 px-4 md:px-8 lg:px-16">
      {/* Multi-layered background with blend modes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Base gradient background - pink and blue blend */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-100/40 via-background to-blue-100/40" />
        
        {/* Image layers with blend modes */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          {/* Mom in blue dress - positioned right */}
          <div 
            className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 bg-cover bg-center opacity-50"
            style={{
              backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-09_15-38-49-NEqwHEhUbx0zb1nuNm3JI7DmVY5jns.jpg')",
            }}
          />
          
          {/* Mom in traditional dress - positioned left */}
          <div 
            className="absolute left-0 top-0 bottom-0 w-full md:w-1/2 bg-cover bg-center opacity-40 hidden md:block"
            style={{
              backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_3898.JPG-pP17WvC90Vfp9Zk7htaVPE1HGSlhNb.jpeg')",
            }}
          />
          
          {/* Couple photo overlay - center */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-soft-light hidden md:block"
            style={{
              backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-40-29-EThly8K4cVY1KgPMTYKaBzIhN02qU7.jpg')",
            }}
          />
        </motion.div>

        {/* Color overlay for pink-blue blend */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-200/30 via-transparent to-blue-200/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/60" />
        
        {/* Decorative floating elements */}
        <motion.div
          animate={{
            y: [-20, 20, -20],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-300/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [20, -20, 20],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl"
        />
      </div>

      {/* Content - with proper padding from edges */}
      <div className="relative z-10 w-full max-w-7xl mx-auto py-12 md:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Main content */}
          <div className="space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase">
                A Celestial Surprise
              </p>
              
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.1]">
                <span className="block text-balance">Celebrating</span>
                <span className="block italic font-light bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                  New Life
                </span>
              </h1>
              
              <p className="text-muted-foreground text-lg md:text-xl font-light">
                {"Elshadai & Abrham's Baby Shower"}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <div className="group">
                <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-lg px-6 py-4 hover:shadow-lg transition-all duration-300">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">When</p>
                  <p className="text-foreground font-medium">April 19, 2026</p>
                </div>
              </div>
              
              <div className="group">
                <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-lg px-6 py-4 hover:shadow-lg transition-all duration-300">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Where</p>
                  <p className="text-foreground font-medium">Wylie, TX</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-8 pt-4"
            >
              <div className="flex items-center gap-2">
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
                <span className="text-pink-400 text-2xl">✦</span>
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
              </div>
            </motion.div>
          </div>

          {/* Right side - Featured image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-09_15-38-49-NEqwHEhUbx0zb1nuNm3JI7DmVY5jns.jpg"
                alt="Expecting Mom"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 via-transparent to-blue-500/20 mix-blend-overlay" />
            </div>
            
            {/* Decorative frame */}
            <div className="absolute -inset-4 border-2 border-pink-200/30 rounded-3xl -z-10" />
            <div className="absolute -inset-6 border border-blue-200/20 rounded-3xl -z-20" />
            
            {/* Floating accent */}
            <motion.div
              animate={{
                rotate: [0, 5, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-pink-300 to-blue-300 rounded-full opacity-20 blur-xl"
            />
          </motion.div>
        </div>

        {/* Scroll indicator - hidden on very small screens */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
            <div className="w-px h-12 md:h-16 bg-gradient-to-b from-pink-400/60 via-purple-400/60 to-blue-400/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
