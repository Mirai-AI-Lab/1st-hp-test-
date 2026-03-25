"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "#history", label: "歩み" },
  { href: "#quality", label: "品質" },
  { href: "#business", label: "事業内容" },
  { href: "#philosophy", label: "代表の想い" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-primary/98 backdrop-blur-md shadow-lg"
          : "bg-primary/95 backdrop-blur-sm"
      )}
    >
      <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between">
        <Link href="#" className="flex flex-col text-primary-foreground group">
          <span className="font-serif text-lg font-bold tracking-widest group-hover:opacity-80 transition-opacity">
            サトウ建装
          </span>
          <span className="text-[10px] tracking-[0.15em] opacity-70">
            くつりらホーム
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-primary-foreground text-sm tracking-wide hover:opacity-70 transition-opacity relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-primary-foreground/50 hover:after:w-full after:transition-all"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="#contact"
                className="text-primary-foreground text-sm px-5 py-2 border border-primary-foreground/40 rounded hover:bg-primary-foreground hover:text-primary transition-all"
              >
                お問い合わせ
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-primary-foreground p-1 z-50"
          aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        <nav
          className={cn(
            "fixed top-0 right-0 w-[70%] max-w-[320px] h-screen bg-primary pt-20 px-8 transition-transform duration-300 md:hidden",
            isOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <ul className="flex flex-col gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-primary-foreground text-base tracking-wide hover:opacity-70 transition-opacity"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="inline-block text-primary-foreground text-sm px-6 py-3 border border-primary-foreground/40 rounded text-center hover:bg-primary-foreground hover:text-primary transition-all"
              >
                お問い合わせ
              </Link>
            </li>
          </ul>
        </nav>

        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/30 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </div>
    </header>
  )
}
