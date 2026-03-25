"use client"

import { useEffect, useRef, useState } from "react"
import { SectionHeader } from "./section-header"

const timelineData = [
  {
    year: "1955",
    title: "佐藤木工所を創業",
    description: "福島県いわき市平禰宜町にて、佐藤 巌男が創業。",
  },
  {
    year: "1973",
    title: "「サトウ建装」に社名変更",
    description: "建築工事業登録（福島県知事許可 第26204号）を取得。",
  },
  {
    year: "1990",
    title: "有限会社サトウ建装に組織変更",
    description: "いわき市平鎌田へ移転。内装・仕上工事業も登録。",
  },
  {
    year: "2009",
    title: "代表取締役を佐藤 耕一に変更",
    description: "二代目として、地域密着の精神を受け継ぐ。",
  },
  {
    year: "2011",
    title: "東日本大震災",
    description:
      "施工した新築住宅の瓦が一枚も落ちなかった。震災後、400軒以上の修繕に対応。",
    highlight: true,
  },
]

export function History() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            setVisibleItems((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            )
          }
        })
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="history" className="py-20 md:py-28 px-5 bg-card">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Our History"
          title="サトウ建装の歩み"
          lead="創業から70年。営業マンを置かず、紹介だけで繋いできた歴史。"
        />

        <div className="relative pl-6 border-l-2 border-primary/20">
          {timelineData.map((item, index) => (
            <div
              key={item.year}
              ref={(el) => { itemRefs.current[index] = el }}
              data-index={index}
              className={`relative pb-10 pl-6 last:pb-0 transition-all duration-700 ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Timeline Dot */}
              <div
                className={`absolute -left-[33px] top-1 w-3 h-3 rounded-full border-2 border-background ${
                  item.highlight ? "bg-destructive" : "bg-accent"
                }`}
              />

              <span className="inline-block text-xs font-bold tracking-[0.1em] text-accent mb-1">
                {item.year}
              </span>
              <h3
                className={`font-serif text-base md:text-lg mb-1 ${
                  item.highlight ? "text-destructive" : "text-primary"
                }`}
              >
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
