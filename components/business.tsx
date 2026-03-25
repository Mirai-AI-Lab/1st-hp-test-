"use client"

import { useEffect, useRef, useState } from "react"
import { SectionHeader } from "./section-header"
import { Train, Home, Wrench } from "lucide-react"

const businessItems = [
  {
    icon: Train,
    title: "JR関連業務",
    category: "Public Infrastructure",
    description:
      "JR東日本ビルテック様のパートナーとして、駅舎や関連施設の建築・修繕に従事。極めて厳しい安全基準と品質管理をクリアしています。",
  },
  {
    icon: Home,
    title: "新築注文住宅",
    category: "Kutsurira Home",
    description:
      "屋号「くつりらホーム」として、自然素材にこだわった完全自由設計の家づくり。ご家族の想いに寄り添い、理想の暮らしを実現します。",
  },
  {
    icon: Wrench,
    title: "リノベーション",
    category: "Renovation",
    description:
      "創業70年の技術で、愛着ある住まいを再生。古民家再生から水回りまで、「直せる工務店」として地域の住まいを守ります。",
  },
]

export function Business() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const itemRefs = useRef<(HTMLElement | null)[]>([])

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
      { threshold: 0.2 }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="business" className="py-20 md:py-28 px-5 bg-card">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Our Business"
          title="事業内容"
          lead="公共事業で培った厳格な品質管理を、個人の住まいづくりへ。"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {businessItems.map((item, index) => (
            <article
              key={item.title}
              ref={(el) => { itemRefs.current[index] = el }}
              data-index={index}
              className={`bg-background p-8 rounded-lg hover:shadow-xl transition-all duration-500 group ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-lg text-primary mb-1">
                {item.title}
              </h3>
              <p className="text-[10px] tracking-[0.12em] text-muted-foreground mb-4 uppercase">
                {item.category}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
