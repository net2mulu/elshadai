"use client"

import { AnimatedBabyItems } from "@/components/animated-baby-items"
import { HeroSection } from "@/components/hero-section"
import { CountdownTimer } from "@/components/countdown-timer"
import { BibleVerseSection } from "@/components/bible-verse-section"
import { PreciousMomentsSection } from "@/components/precious-moments-section"
import { CoupleShowcaseSection } from "@/components/couple-showcase-section"
import { MomShowcaseSection } from "@/components/mom-showcase-section"
import { RevealSection } from "@/components/reveal-section"
import { FooterSection } from "@/components/footer-section"

export default function BabyShowerPage() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBabyItems />
      <HeroSection />
      <CountdownTimer />
      <BibleVerseSection />
      <PreciousMomentsSection />
      <CoupleShowcaseSection />
      <MomShowcaseSection />
      <RevealSection />
      <FooterSection />
    </main>
  )
}
