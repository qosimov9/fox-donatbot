"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { heroSlides } from "@/lib/games-data"
import { cn } from "@/lib/utils"

export function HeroCarousel() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="px-4" aria-label="Акции и предложения">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-card">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              i === index ? "opacity-100" : "opacity-0",
            )}
            aria-hidden={i !== index}
          >
            <Image
              src={slide.image || "/placeholder.svg"}
              alt={slide.title}
              fill
              priority={i === 0}
              sizes="(max-width: 480px) 100vw, 440px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <h2 className="text-lg font-extrabold leading-tight text-balance">
                {slide.title}
              </h2>
              <p className="text-sm text-muted-foreground">{slide.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex justify-center gap-1.5">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Слайд ${i + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === index ? "w-6 bg-primary" : "w-2 bg-muted",
            )}
          />
        ))}
      </div>
    </section>
  )
}
