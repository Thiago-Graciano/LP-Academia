import { Footer } from './components/Footer'
import { LoadBar } from './components/LoadBar'
import { Nav } from './components/Nav'
import { Tapes } from './components/Tapes'
import { tapes } from './content'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { Cta } from './sections/Cta'
import { Hero } from './sections/Hero'
import { Method } from './sections/Method'
import { Modalities } from './sections/Modalities'
import { Plans } from './sections/Plans'
import { Testimonials } from './sections/Testimonials'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Tapes first={tapes.first} second={tapes.second} />
        <Method />
        <Modalities />
        <Plans />
        <Testimonials />
        <Tapes first={tapes.first} second={tapes.second} />
        <Cta />
      </main>
      <Footer />
      <LoadBar />
    </>
  )
}
