import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence } from 'motion/react'
import { Loader, Cursor, Nav, Hero, Marquee, About, Stack, Repos, Contact } from './sections'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [loading, setLoading] = useState(!reduce && !sessionStorage.getItem('b-seen'))
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (loading || reduce) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-fade]').forEach((el) => gsap.from(el, { y: 70, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }))
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => gsap.to(el, { yPercent: -15, ease: 'none', scrollTrigger: { trigger: el, scrub: true } }))
    }, root)
    return () => ctx.revert()
  }, [loading, reduce])
  return (
    <div ref={root}>
      <Cursor />
      <AnimatePresence>{loading && <Loader onDone={() => { sessionStorage.setItem('b-seen', '1'); setLoading(false) }} />}</AnimatePresence>
      <Nav />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <Stack />
        <Repos />
        <Contact />
      </main>
    </div>
  )
}
