"use client"

import { useEffect, useRef, useState } from "react"
import { SectionHeader } from "./section-header"
import { Quote } from "lucide-react"

export function Philosophy() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="py-20 md:py-28 px-5 bg-background"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="Our Philosophy" title="代表の想い" />

        <div
          className={`flex flex-col md:flex-row gap-10 md:gap-14 items-start transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Photo */}
          <div className="w-full md:w-[220px] flex-shrink-0 text-center md:text-left">
            <div className="w-44 h-56 mx-auto md:mx-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded flex items-center justify-center mb-3 border border-border">
              <span className="text-xs text-muted-foreground">代表写真</span>
            </div>
            <p className="text-sm text-muted-foreground">
              代表取締役
              <strong className="block font-serif text-lg text-primary mt-1">
                佐藤 耕一
              </strong>
            </p>
          </div>

          {/* Text */}
          <div className="flex-1">
            <div className="relative mb-8">
              <Quote className="absolute -left-2 -top-2 w-8 h-8 text-accent/20" />
              <blockquote className="font-serif text-lg md:text-xl leading-loose text-primary pl-8 border-l-3 border-accent py-2">
                「お客様からの電話は必ず出る。
                <br />
                たとえ休みの日でもな。」
              </blockquote>
            </div>

            <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-loose">
              <p>
                お客様は「何か困ったことがあっても、建装さんに電話すれば何とかしてくれる！」と思ってくれている。
                その期待に応えたい。第一報で会話できることがお客様の安心につながるから。
              </p>
              <p>
                身体の具合が悪くなったらかかりつけ医に行くように、
                住まいのことで何か問題があれば電話一本で。
                創業から70年、弊社には営業マンはおりません。
                すべては、地元のお客様と、そのお客様からのご紹介だけで築き上げてきた歴史です。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
