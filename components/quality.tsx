"use client"

import { useEffect, useRef, useState } from "react"
import { SectionHeader } from "./section-header"
import { Shield, Users, Clock } from "lucide-react"

const stats = [
  { number: "100", unit: "%", label: "震災時の倒壊ゼロ" },
  { number: "400", unit: "+", label: "震災後の修繕対応数" },
  { number: "70", unit: "年", label: "営業なし・紹介のみ" },
]

const values = [
  {
    icon: Shield,
    title: "不変の技術",
    description: "震災にも耐え抜いた、嘘偽りのない施工品質。",
  },
  {
    icon: Users,
    title: "深い信頼",
    description: "70年、紹介だけで繋いできた「人」のネットワーク。",
  },
  {
    icon: Clock,
    title: "即応の誠実",
    description: "社長直通、休日問わず駆けつける責任感。",
  },
]

export function Quality() {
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
      id="quality"
      className="py-20 md:py-28 px-5 bg-primary text-primary-foreground"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Proven Quality"
          title="震災に負けなかった理由"
          variant="light"
        />

        {/* Highlight */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="font-serif text-3xl md:text-5xl font-bold leading-relaxed tracking-[0.12em] mb-6">
            瓦一枚、
            <br />
            落ちなかった。
          </p>
          <p className="text-sm md:text-base leading-loose opacity-80 max-w-xl mx-auto">
            2011年3月11日、東日本大震災。
            <br className="hidden md:block" />
            未曾有の揺れの中、私たちが手掛けた新築住宅は
            <br className="hidden md:block" />
            瓦一枚たりとも落ちませんでした。
          </p>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-3 gap-4 mb-14 text-center transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <span className="block text-4xl md:text-6xl font-bold leading-tight tracking-tight">
                {stat.number}
                <span className="text-lg md:text-2xl font-normal">
                  {stat.unit}
                </span>
              </span>
              <span className="block text-[10px] md:text-xs opacity-60 mt-1 tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Value Cards */}
        <div
          className={`grid md:grid-cols-3 gap-5 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {values.map((value) => (
            <div
              key={value.title}
              className="bg-white/[0.08] border-l-3 border-accent p-6 rounded-r"
            >
              <value.icon className="w-6 h-6 mb-3 text-accent" />
              <h3 className="font-serif text-base md:text-lg mb-2 tracking-wide">
                {value.title}
              </h3>
              <p className="text-sm opacity-75 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
