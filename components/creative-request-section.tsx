"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Pencil, Book, Baby, Heart, Send, Check, Palette, MessageCircleHeart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const creativeIdeas = [
  {
    icon: Pencil,
    title: "Write a Letter",
    description: "Pen a heartfelt letter for the baby to read on his 18th birthday",
    color: "bg-blue-50 text-blue-500",
  },
  {
    icon: Book,
    title: "Book Inscription",
    description: "Bring your favorite childhood book with a special message inside",
    color: "bg-emerald-50 text-emerald-500",
  },
  {
    icon: Baby,
    title: "Time Capsule Item",
    description: "Contribute something meaningful for his time capsule to open at 21",
    color: "bg-amber-50 text-amber-500",
  },
  {
    icon: Palette,
    title: "Onesie Art",
    description: "Design a custom onesie with your creative artwork and messages",
    color: "bg-rose-50 text-rose-500",
  },
]

export function CreativeRequestSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    blessing: "",
    commitment: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section ref={ref} className="py-24 px-4 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground tracking-[0.2em] uppercase text-sm mb-4">
            Be Part of His Story
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Your Creative Touch
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {"We'd love for you to contribute something special to welcome our little prince. Choose one of these creative ways to leave your mark on his life!"}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {creativeIdeas.map((idea, index) => (
            <motion.div
              key={idea.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg shadow-muted/50 hover:shadow-xl transition-shadow duration-300 group">
                <CardContent className="p-6 text-center">
                  <motion.div
                    className={`w-16 h-16 rounded-2xl ${idea.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <idea.icon className="w-7 h-7" />
                  </motion.div>
                  <h3 className="font-serif text-xl text-foreground mb-2">
                    {idea.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {idea.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="border-0 shadow-xl bg-gradient-to-br from-card via-card to-secondary/20">
            <CardContent className="p-8">
              {!submitted ? (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <MessageCircleHeart className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-foreground">
                        Share Your Blessing
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        Leave a special message for our baby boy
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Your Name
                      </label>
                      <Input
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-background border-border"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Your Blessing / Wish
                      </label>
                      <Textarea
                        placeholder="Write a heartfelt blessing or wish for our baby boy..."
                        value={formData.blessing}
                        onChange={(e) => setFormData({ ...formData, blessing: e.target.value })}
                        className="bg-background border-border min-h-[120px]"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Which creative activity will you bring?
                      </label>
                      <Input
                        placeholder="e.g., A letter for his 18th birthday"
                        value={formData.commitment}
                        onChange={(e) => setFormData({ ...formData, commitment: e.target.value })}
                        className="bg-background border-border"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer"
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      Send Your Blessing
                      <Send className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                  >
                    <Check className="w-10 h-10 text-emerald-500" />
                  </motion.div>
                  <h3 className="font-serif text-2xl text-foreground mb-3">
                    Thank You, {formData.name}!
                  </h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Your blessing has been received with gratitude. We can&apos;t wait to share it with our little prince!
                  </p>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
