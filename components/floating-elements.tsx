"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

const elements = [
  { icon: "star", size: 20 },
  { icon: "heart", size: 16 },
  { icon: "circle", size: 12 },
  { icon: "star", size: 14 },
  { icon: "heart", size: 18 },
  { icon: "circle", size: 10 },
  { icon: "star", size: 16 },
  { icon: "heart", size: 14 },
]

function StarIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

function HeartIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function CircleIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export function FloatingElements() {
  const [positions, setPositions] = useState<Array<{ x: number; y: number }>>([])

  useEffect(() => {
    setPositions(
      elements.map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
      }))
    )
  }, [])

  if (positions.length === 0) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/20"
          style={{
            left: `${positions[i]?.x || 0}%`,
            top: `${positions[i]?.y || 0}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            rotate: [0, 180, 360],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          {el.icon === "star" && <StarIcon size={el.size} />}
          {el.icon === "heart" && <HeartIcon size={el.size} />}
          {el.icon === "circle" && <CircleIcon size={el.size} />}
        </motion.div>
      ))}
    </div>
  )
}
