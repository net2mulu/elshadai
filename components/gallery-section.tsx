"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { Heart, Baby, Sparkles } from "lucide-react"

const galleryItems = [
  {
    id: "couple",
    title: "The Happy Couple",
    subtitle: "Growing our family",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-40-29-EThly8K4cVY1KgPMTYKaBzIhN02qU7.jpg",
    span: "col-span-2 row-span-2",
  },
  {
    id: "mom-outdoor",
    title: "Radiant Mom",
    subtitle: "Glowing with joy",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-41-32-qDUYwCueex8WShUpqs7ycvSjtLCVYu.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: "ultrasound",
    title: "Baby Boy",
    subtitle: "Our little miracle",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ultra-4uNh452ZQulBOwCcYNo8PZ6w8jstiG.png",
    span: "col-span-1 row-span-1",
  },
  {
    id: "mom-indoor",
    title: "Beautiful Mama",
    subtitle: "Pure elegance",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-41-18-mR5XCTAXw9k9FnIeQ1YLXqxEM09QPQ.jpg",
    span: "col-span-1 row-span-2",
  },
  {
    id: "couple-fun",
    title: "Fun Together",
    subtitle: "Adventure awaits",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-41-02-1vM6NGkyxJrRpnG3U6ZN0Kd3PCaZVa.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: "mom-teddy",
    title: "Ready for Baby",
    subtitle: "Love awaits",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-41-49-38JvAvwNhAmKGtih5rVnsrWFWxFA7o.jpg",
    span: "col-span-1 row-span-1",
  },
]

export function GallerySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-10 right-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-8 h-8 text-primary/20" />
        </motion.div>
        <motion.div
          className="absolute bottom-20 left-10"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Heart className="w-10 h-10 text-primary/15 fill-primary/10" />
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-20"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Baby className="w-12 h-12 text-primary/20" />
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="w-5 h-5 text-primary fill-primary/50" />
            </motion.div>
            <p className="text-muted-foreground tracking-[0.2em] uppercase text-sm">
              Our Journey
            </p>
            <motion.div
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="w-5 h-5 text-primary fill-primary/50" />
            </motion.div>
          </motion.div>
          <h2 className="font-serif text-4xl md:text-6xl text-foreground">
            Precious Moments
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={`${item.span} relative group overflow-hidden rounded-3xl bg-muted shadow-lg`}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.02, zIndex: 10 }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                />
                
                {/* Animated overlay on hover */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                  <motion.div
                    className="translate-y-full group-hover:translate-y-0 transition-transform duration-500"
                  >
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <p className="text-primary-foreground/80 text-xs tracking-widest uppercase mb-1">
                        {item.subtitle}
                      </p>
                      <h3 className="font-serif text-xl md:text-2xl text-primary-foreground">
                        {item.title}
                      </h3>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Corner decoration */}
                <motion.div
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-6 h-6 text-primary-foreground" />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
