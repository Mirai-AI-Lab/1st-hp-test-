import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { History } from "@/components/history"
import { Quality } from "@/components/quality"
import { Business } from "@/components/business"
import { Philosophy } from "@/components/philosophy"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <History />
        <Quality />
        <Business />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
