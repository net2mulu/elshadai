"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

const babyItems = [
  { icon: "bottle", size: 32, color: "text-blue-400" },
  { icon: "pacifier", size: 28, color: "text-sky-300" },
  { icon: "rattle", size: 30, color: "text-cyan-400" },
  { icon: "footprint", size: 24, color: "text-blue-300" },
  { icon: "heart", size: 22, color: "text-pink-300" },
  { icon: "onesie", size: 36, color: "text-indigo-300" },
  { icon: "teddy", size: 34, color: "text-amber-400" },
  { icon: "star", size: 20, color: "text-yellow-300" },
  { icon: "carriage", size: 38, color: "text-blue-400" },
  { icon: "block", size: 26, color: "text-sky-400" },
  { icon: "bottle", size: 26, color: "text-sky-300" },
  { icon: "pacifier", size: 32, color: "text-blue-300" },
  { icon: "rattle", size: 24, color: "text-indigo-400" },
  { icon: "footprint", size: 28, color: "text-blue-200" },
  { icon: "heart", size: 26, color: "text-rose-300" },
  { icon: "star", size: 18, color: "text-amber-300" },
  { icon: "teddy", size: 28, color: "text-orange-300" },
  { icon: "onesie", size: 30, color: "text-cyan-300" },
  { icon: "diaper", size: 24, color: "text-blue-300" },
  { icon: "moon", size: 22, color: "text-indigo-200" },
]

function BottleIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <path d="M20 8h24v6c0 2-2 4-4 4h-2v4h-12v-4h-2c-2 0-4-2-4-4v-6z"/>
      <path d="M22 22h20c3 0 6 3 6 6v28c0 4-4 8-8 8h-16c-4 0-8-4-8-8v-28c0-3 3-6 6-6z" opacity="0.7"/>
      <rect x="26" y="30" width="12" height="22" rx="3" opacity="0.3"/>
    </svg>
  )
}

function PacifierIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <ellipse cx="32" cy="38" rx="22" ry="18" opacity="0.6"/>
      <circle cx="32" cy="38" r="12"/>
      <ellipse cx="32" cy="18" rx="10" ry="8" opacity="0.8"/>
      <circle cx="28" cy="18" r="4" opacity="0.4"/>
    </svg>
  )
}

function RattleIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <circle cx="18" cy="18" r="14" opacity="0.7"/>
      <circle cx="18" cy="18" r="8" opacity="0.4"/>
      <rect x="28" y="28" width="10" height="30" rx="5" transform="rotate(-45 33 43)"/>
      <circle cx="50" cy="50" r="8"/>
    </svg>
  )
}

function FootprintIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <ellipse cx="32" cy="40" rx="14" ry="20"/>
      <circle cx="18" cy="14" r="6"/>
      <circle cx="27" cy="8" r="5"/>
      <circle cx="37" cy="8" r="5"/>
      <circle cx="46" cy="14" r="6"/>
      <circle cx="48" cy="26" r="4"/>
    </svg>
  )
}

function HeartIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <path d="M32 56L8.5 32.5C2.5 26.5 2.5 16.5 8.5 10.5C14.5 4.5 24.5 4.5 30.5 10.5L32 12L33.5 10.5C39.5 4.5 49.5 4.5 55.5 10.5C61.5 16.5 61.5 26.5 55.5 32.5L32 56Z"/>
    </svg>
  )
}

function StarIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <path d="M32 4L40 24H60L44 38L52 58L32 44L12 58L20 38L4 24H24L32 4Z"/>
    </svg>
  )
}

function OnesieIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <path d="M14 6L4 16v14l10-4v30c0 2 2 4 4 4h28c2 0 4-2 4-4v-30l10 4v-14l-10-10h-10c0 6-4 10-8 10s-8-4-8-10h-10z" opacity="0.7"/>
      <circle cx="32" cy="34" r="8" opacity="0.3"/>
    </svg>
  )
}

function TeddyIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <circle cx="14" cy="14" r="10" opacity="0.6"/>
      <circle cx="50" cy="14" r="10" opacity="0.6"/>
      <ellipse cx="32" cy="40" rx="22" ry="24"/>
      <circle cx="32" cy="24" r="16" opacity="0.9"/>
      <circle cx="24" cy="20" r="4" opacity="0.3"/>
      <circle cx="40" cy="20" r="4" opacity="0.3"/>
      <ellipse cx="32" cy="28" rx="5" ry="4" opacity="0.4"/>
    </svg>
  )
}

function CarriageIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <path d="M6 20c0-10 10-18 20-18h26c4 0 8 4 8 8v22c0 4-4 8-8 8H26c-10 0-20-10-20-18v-2z" opacity="0.7"/>
      <circle cx="18" cy="54" r="8"/>
      <circle cx="46" cy="54" r="8"/>
      <circle cx="18" cy="54" r="4" opacity="0.3"/>
      <circle cx="46" cy="54" r="4" opacity="0.3"/>
    </svg>
  )
}

function BlockIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <rect x="10" y="10" width="44" height="44" rx="6" opacity="0.7"/>
      <text x="32" y="44" fontSize="28" textAnchor="middle" fontWeight="bold" opacity="0.5">B</text>
    </svg>
  )
}

function DiaperIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <ellipse cx="14" cy="32" rx="12" ry="18" opacity="0.7"/>
      <rect x="22" y="26" width="36" height="12" rx="3"/>
      <circle cx="54" cy="32" r="6"/>
    </svg>
  )
}

function MoonIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <path d="M32 4C18 4 6 16 6 32s12 28 26 28c14 0 26-12 26-28 0-2-.2-4-.5-6-2.5 4-7 6.5-12 6.5-8 0-14.5-6.5-14.5-14.5 0-5 2.5-9.5 6.5-12-2-.3-4-.5-5.5-.5z"/>
    </svg>
  )
}

export function AnimatedBabyItems() {
  const [positions, setPositions] = useState<Array<{ x: number; y: number }>>([])

  useEffect(() => {
    setPositions(
      babyItems.map(() => ({
        x: Math.random() * 90 + 5,
        y: Math.random() * 90 + 5,
      }))
    )
  }, [])

  if (positions.length === 0) return null

  const getIcon = (icon: string, size: number) => {
    switch (icon) {
      case "bottle": return <BottleIcon size={size} />
      case "pacifier": return <PacifierIcon size={size} />
      case "rattle": return <RattleIcon size={size} />
      case "footprint": return <FootprintIcon size={size} />
      case "heart": return <HeartIcon size={size} />
      case "star": return <StarIcon size={size} />
      case "onesie": return <OnesieIcon size={size} />
      case "teddy": return <TeddyIcon size={size} />
      case "carriage": return <CarriageIcon size={size} />
      case "block": return <BlockIcon size={size} />
      case "diaper": return <DiaperIcon size={size} />
      case "moon": return <MoonIcon size={size} />
      default: return <HeartIcon size={size} />
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {babyItems.map((item, i) => (
        <motion.div
          key={i}
          className={`absolute ${item.color} opacity-25`}
          style={{
            left: `${positions[i]?.x || 0}%`,
            top: `${positions[i]?.y || 0}%`,
          }}
          animate={{
            y: [0, -50, 0, 30, 0],
            x: [0, 30, -20, 40, 0],
            rotate: [0, 20, -20, 15, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
            opacity: [0.2, 0.4, 0.25, 0.35, 0.2],
          }}
          transition={{
            duration: 12 + i * 1.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        >
          {getIcon(item.icon, item.size)}
        </motion.div>
      ))}

      {/* Sparkle particles */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-1.5 h-1.5 bg-primary/40 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-30, 30, -30],
            x: [-15, 15, -15],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 2, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  )
}
