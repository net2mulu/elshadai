"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { X } from "lucide-react"
import Image from "next/image"

const photos = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-40-29-JY26whj4oFVG4M0kCb3008AZfdDT38.jpg",
    alt: "Our Journey Together",
    title: "Our Journey Together",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-09_15-38-49-6mkNAeLjCrwSoCKctRukWv9CZRTr77.jpg",
    alt: "Mom in blue dress",
    title: "Radiant Mom",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_3898.JPG-HF4QrUEYR4bw7qVLwib0PG9PMehd02.jpeg",
    alt: "Traditional beauty",
    title: "Cultural Grace",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-42-06-yEb85VxK5HJHapyrfxcUrOcKQXPhmT.jpg",
    alt: "Formal couple",
    title: "Blessed Together",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-08_23-41-18-Ojr3vsCxSJrUmIz4jvlyqyg8b81DeB.jpg",
    alt: "Maternity gown",
    title: "Glowing",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-04-09_16-21-39-g6AO2ZGYzWCZWQfrQVAxLy5JFAWU2g.jpg",
    alt: "Garden maternity glow",
    title: "Garden Radiance",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ultra-asJZIZAq3NXNCIcZBzdtskzW0gobcj.png",
    alt: "Ultrasound",
    title: "First Glimpse",
  },
]

export function PreciousMomentsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedImage, setSelectedImage] = useState<typeof photos[0] | null>(null)

  return (
    <section ref={ref} className="py-16 md:py-24 bg-[#f5f3ef]" id="moments">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Large featured image - fixed height management */}
          <motion.div
            className="relative w-full rounded-sm overflow-hidden shadow-xl"
            style={{ height: "auto", minHeight: "300px" }}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5]">
              <Image
                src={photos[0].src}
                alt={photos[0].alt}
                fill
                className="object-cover object-top cursor-pointer hover:scale-105 transition-transform duration-700"
                onClick={() => setSelectedImage(photos[0])}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
            {/* Title overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/40 to-transparent">
              <p className="text-white font-serif text-lg">{photos[0].title}</p>
            </div>
          </motion.div>

          {/* Right side content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 md:space-y-8"
          >
            <div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2c3e50] mb-3 md:mb-4">
                Moments of Joy
              </h2>
              <p className="text-[#5a6c7d] leading-relaxed text-sm md:text-base">
                As we prepare to welcome our little celestial miracle, we cherish every prayer and every smile shared on this journey.
              </p>
            </div>

            {/* Grid of smaller images - 2 cols on mobile, 3 cols on tablet+ */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {photos.slice(1).map((photo, index) => (
                <motion.div
                  key={index}
                  className="relative aspect-square rounded-sm overflow-hidden shadow-lg cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedImage(photo)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 45vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-2">
                    <p className="text-white text-xs font-serif">{photo.title}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white/80 hover:text-white z-50"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 md:w-8 md:h-8" />
          </button>
          
          <motion.div
            className="relative max-w-4xl max-h-[85vh] w-full h-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              fill
              className="object-contain rounded-lg"
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
