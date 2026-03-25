"use client"

import { useEffect, useRef, useState } from "react"
import { SectionHeader } from "./section-header"
import { Phone, MapPin, ExternalLink } from "lucide-react"

export function Contact() {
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
    <section ref={sectionRef} id="contact" className="py-20 md:py-28 px-5 bg-card">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Contact"
          title="お問い合わせ"
          lead="住まいのご相談・お見積りはお気軽にどうぞ。代表直通でお受けいたします。"
        />

        <div
          className={`grid md:grid-cols-2 gap-6 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Phone Card */}
          <div className="bg-primary text-primary-foreground p-10 rounded-lg flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-4">
              <Phone className="w-6 h-6" />
            </div>
            <p className="text-xs tracking-[0.1em] opacity-60 mb-3">
              お電話でのお問い合わせ
            </p>
            <a
              href="tel:0246-23-6527"
              className="block text-3xl md:text-4xl font-bold tracking-wide mb-2 hover:opacity-80 transition-opacity"
            >
              0246-23-6527
            </a>
            <p className="text-xs opacity-50">営業時間 8:30〜17:00</p>
          </div>

          {/* Info Card */}
          <div className="bg-background p-8 rounded-lg">
            <dl className="grid grid-cols-[5rem_1fr] gap-y-4 gap-x-4 text-sm mb-6">
              <dt className="font-bold text-primary">会社名</dt>
              <dd className="text-muted-foreground">有限会社サトウ建装</dd>

              <dt className="font-bold text-primary">所在地</dt>
              <dd className="text-muted-foreground">
                〒970-8023
                <br />
                福島県いわき市平鎌田字岸85
              </dd>

              <dt className="font-bold text-primary">FAX</dt>
              <dd className="text-muted-foreground">0246-22-6527</dd>
            </dl>

            <a
              href="https://www.google.com/maps/search/?api=1&query=有限会社サトウ建装+福島県いわき市平鎌田字岸85"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-accent hover:opacity-70 transition-opacity group"
            >
              <MapPin className="w-4 h-4" />
              <span className="border-b border-transparent group-hover:border-accent transition-colors">
                Googleマップで見る
              </span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
