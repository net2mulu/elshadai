"use client"

import { useState, useEffect } from "react"

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const targetDate = new Date("2026-04-19T14:00:00").getTime()

    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ]

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">Until The Celebration</p>
        <h2 className="font-serif text-3xl md:text-4xl text-foreground">Countdown to Joy</h2>
      </div>

      <div className="grid grid-cols-4 gap-3 md:gap-6">
        {timeUnits.map((unit, index) => (
          <div
            key={unit.label}
            className="relative bg-card border border-border rounded-lg p-4 md:p-6 text-center"
          >
            <div className="font-serif text-3xl md:text-5xl text-primary mb-2">
              {String(unit.value).padStart(2, "0")}
            </div>
            <div className="text-xs md:text-sm uppercase tracking-wider text-muted-foreground">
              {unit.label}
            </div>
            
            {/* Decorative element */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary/20 rounded-full" />
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-muted-foreground font-serif italic">
          April 19, 2026 at 2:00 PM
        </p>
      </div>
    </div>
  )
}
