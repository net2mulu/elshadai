"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { MapPin, Calendar } from "lucide-react"

export function FooterSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <footer ref={ref} className="bg-[#f5f3ef] py-12 md:py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Left column - Event details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#7a9bb8] text-xs tracking-[0.2em] uppercase mb-3 md:mb-4">
              The Gathering
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2c3e50] mb-8 md:mb-10">
              Join our Celebration
            </h2>

            {/* Event info */}
            <div className="space-y-5 md:space-y-6">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 rounded-full bg-[#7a9bb8]/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-[#7a9bb8]" />
                </div>
                <div>
                  <p className="text-[#5a6c7d] text-xs uppercase tracking-wider mb-1">When</p>
                  <p className="text-[#2c3e50] font-serif text-lg md:text-xl">April 19, 2026</p>
                  <p className="text-[#5a6c7d] text-sm">Sunday at 2:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 rounded-full bg-[#c9a87c]/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#c9a87c]" />
                </div>
                <div>
                  <p className="text-[#5a6c7d] text-xs uppercase tracking-wider mb-1">Where</p>
                  <p className="text-[#2c3e50] font-serif text-lg md:text-xl">507 Shadow Glen Trail</p>
                  <p className="text-[#5a6c7d] text-sm">Wylie, TX 75098</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=507+Shadow+Glen+Trail+Wylie+TX+75098"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 text-[#7a9bb8] text-sm underline underline-offset-4 hover:text-[#5a8dad] transition-colors"
            >
              Get Directions
            </a>
          </motion.div>

          {/* Right column - Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] md:aspect-square lg:aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3342.5!2d-96.54!3d33.02!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDAxJzEyLjAiTiA5NsKwMzInMjQuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-90"
              />
            </div>
          </motion.div>
        </div>

        {/* Footer bottom */}
        <motion.div
          className="mt-12 md:mt-20 pt-8 md:pt-10 border-t border-[#d4c5b5]/30 flex flex-col items-center gap-4 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <p className="font-serif text-[#2c3e50] text-xl md:text-2xl italic">
            Elshadai Abrham
          </p>

          <p className="text-[#5a6c7d]/60 text-xs">
            Celebrating a new blessing
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
