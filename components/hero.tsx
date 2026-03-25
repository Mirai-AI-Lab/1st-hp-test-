"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-primary overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_40%,rgba(255,255,255,0.03)_40%,rgba(255,255,255,0.03)_60%,transparent_60%)] bg-[length:20px_20px]" />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/80 to-primary/95 z-[1]" />

      {/* Content */}
      <div
        className={`relative z-[2] text-center text-primary-foreground px-5 py-8 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <p className="font-serif text-2xl md:text-4xl lg:text-5xl font-bold leading-relaxed tracking-[0.12em] mb-6 text-balance">
          七十年の誇り、
          <br />
          瓦一枚落とさない
          <br />
          技術を。
        </p>

        <p className="text-xs md:text-sm tracking-[0.2em] opacity-60 mb-10">
          Est. 1955 — 福島県いわき市
        </p>

        <p className="font-serif text-base md:text-lg leading-loose opacity-90 tracking-wide text-balance">
          「家のことで何かあったら
          <br className="md:hidden" />
          すぐに思い出してくれる
          <br />
          主治医でありたい。」
        </p>
      </div>

      {/* Scroll Indicator */}
      <Link
        href="#history"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2 text-primary-foreground opacity-50 hover:opacity-80 transition-opacity"
        aria-label="下にスクロール"
      >
        <span className="text-[10px] tracking-[0.15em] uppercase">Scroll</span>
        <span className="block w-px h-10 bg-primary-foreground animate-scroll-line" />
      </Link>
    </section>
  )
}
