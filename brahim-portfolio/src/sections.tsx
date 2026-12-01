import { useEffect, useRef, useState, type FormEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'motion/react'
import { me, stack, repos, type Repo } from './data'


export function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const o = { v: 0 }
    const t = gsap.to(o, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => setN(Math.round(o.v)), onComplete: onDone })
    return () => { t.kill() }
  }, [onDone])
  return (
    <motion.div className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-volt text-ink" exit={{ y: '-100%' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
      <p className="big text-[28vw] md:text-[18vw]" aria-live="polite">{n}</p>
      <p className="mt-2 font-bold uppercase tracking-widest">Loading Brahim</p>
      <button onClick={onDone} className="mt-8 border-2 border-ink px-5 py-2 text-sm font-bold uppercase">Skip</button>
    </motion.div>
  )
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = dot.current!
    const x = gsap.quickTo(el, 'x', { duration: 0.25 }); const y = gsap.quickTo(el, 'y', { duration: 0.25 })
    const move = (e: MouseEvent) => { x(e.clientX); y(e.clientY); el.dataset.big = (e.target as HTMLElement).closest('a,button,[data-hover]') ? '1' : '0' }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
  return <div ref={dot} className="cursor pointer-events-none fixed left-0 top-0 z-[100] -ml-3 -mt-3 h-6 w-6 rounded-full bg-volt mix-blend-difference transition-[width,height,margin] duration-200 data-[big='1']:-ml-8 data-[big='1']:-mt-8 data-[big='1']:h-16 data-[big='1']:w-16" />
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 mix-blend-difference md:px-10">
      <a href="#top" className="big text-2xl text-white">BEH</a>
      <nav className="flex gap-5 text-sm font-bold uppercase text-white md:gap-8" aria-label="Sections">
        {['About', 'Stack', 'Repos'].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hidden hover:underline sm:block">{l}</a>)}
        <a href="#contact" className="border border-white px-4 py-1 hover:bg-white hover:text-black">Contact</a>
      </nav>
    </header>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const photo = useRef<HTMLDivElement>(null); const box = useRef<HTMLElement>(null)
  const [alien, setAlien] = useState(false)
  const [pt, setPt] = useState({ x: '50%', y: '50%' })
  const at = (e: React.PointerEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(); setPt({ x: `${e.clientX - r.left}px`, y: `${e.clientY - r.top}px` }) }
  useEffect(() => {
    if (!ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.hl', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.12 })
      gsap.from(photo.current, { scale: 0.85, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 })
      gsap.from('.hs', { opacity: 0, y: 20, duration: 0.8, delay: 0.9, stagger: 0.1 })
    }, box)
    const mx = gsap.quickTo(photo.current, 'x', { duration: 0.6 }); const my = gsap.quickTo(photo.current, 'y', { duration: 0.6 })
    const move = (e: MouseEvent) => { mx((e.clientX / innerWidth - 0.5) * 30); my((e.clientY / innerHeight - 0.5) * 20) }
    window.addEventListener('mousemove', move)
    return () => { ctx.revert(); window.removeEventListener('mousemove', move) }
  }, [ready])
  const stars = '12px 18px #fff, 60px 90px #9fffe0, 120px 30px #fff, 200px 140px #c9a8ff, 260px 60px #fff, 330px 200px #9fffe0, 380px 40px #fff, 90px 250px #c9a8ff, 300px 280px #fff'
  return (
    <section id="top" ref={box} className="relative flex min-h-screen flex-col items-center justify-end overflow-hidden px-3 pb-10 pt-24">
      <div className="absolute inset-x-0 top-24 z-0 text-center"><span className="mask"><span className="hl big block text-[22vw] text-mist md:text-[17vw]">Brahim</span></span></div>
      <div ref={photo} className="relative z-10 mt-[10vw] w-[min(78vw,30rem)]">
        <div data-hover tabIndex={0} role="img" aria-label="Portrait of Brahim El Habchi. Hover, tap or focus to switch to the alien version."
          className="relative overflow-hidden rounded-t-[999px] bg-volt transition-shadow duration-700" style={{ boxShadow: alien ? '0 0 90px #12e6a0aa' : 'none' }}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') { at(e); setAlien(true) } }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setAlien(false) }}
          onPointerDown={(e) => { if (e.pointerType !== 'mouse') { at(e); setAlien((a) => !a) } }} onFocus={() => { setPt({ x: '50%', y: '50%' }); setAlien(true) }} onBlur={() => setAlien(false)}>
          {/* layer 1: human portrait on lime */}
          <img src="/brahim.png" alt="" className="block w-full mix-blend-multiply" width={460} height={421} />
          {/* layers 2-6: alien world revealed by an expanding circle from the pointer */}
          <div aria-hidden="true" className="absolute inset-0" style={{ clipPath: `circle(${alien ? '150%' : '0%'} at ${pt.x} ${pt.y})`, transition: 'clip-path .8s cubic-bezier(.7,0,.2,1)' }}>
            <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 78% 18%, #6b3cff 0, transparent 32%), radial-gradient(circle at 15% 85%, #0e8f6a 0, transparent 55%), linear-gradient(#071a2e, #04100c)' }} />
            <i className="absolute left-0 top-0 h-[2px] w-[2px] rounded-full" style={{ boxShadow: stars }} />
            <div className="absolute right-[10%] top-[8%] h-16 w-16 animate-pulse rounded-full" style={{ background: 'radial-gradient(circle at 30% 30%, #ff9be8, #7a3cff 60%, #1a0a4a)' }} />
            <img src="/brahim-alien.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
            <img src="/brahim-alien.png" alt="" className="alien-ghost-a absolute inset-0 h-full w-full object-cover opacity-50 mix-blend-screen" />
            <img src="/brahim-alien.png" alt="" className="alien-ghost-b absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen" />
            <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(transparent 0 3px, rgba(0,255,200,.08) 3px 4px)' }} />
          </div>
        </div>
        <span className={`absolute -right-3 top-10 rotate-6 bg-ink px-3 py-1 text-xs font-bold uppercase text-volt transition-opacity ${alien ? 'opacity-0' : 'opacity-100'}`}>Hover me</span>
        <span className={`absolute -left-3 top-10 -rotate-6 bg-ink px-3 py-1 text-xs font-bold uppercase text-emerald-300 transition-opacity ${alien ? 'opacity-100' : 'opacity-0'}`}>Species: alien</span>
      </div>
      <div className="relative z-20 -mt-[9vw] text-center"><span className="mask"><span className="hl big block text-[22vw] text-volt md:text-[17vw]">El Habchi</span></span></div>
      <div className="relative z-20 mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-bold uppercase tracking-widest">
        <p className="hs">Full Stack Developer</p><p className="hs text-volt">AI &amp; Machine Learning explorer</p><p className="hs">{me.location} · {me.education}</p>
      </div>
    </section>
  )
}

export function Marquee() {
  const words = ['Full Stack', 'AI', 'Machine Learning', 'React', 'Laravel', 'Python', 'Docker']
  return (
    <div className="overflow-hidden border-y-2 border-volt bg-volt py-3 text-ink" aria-hidden="true">
      <div className="marquee">{[...words, ...words, ...words, ...words].map((w, i) => <span key={i} className="big whitespace-nowrap px-6 text-4xl">{w} <span className="px-4">✦</span></span>)}</div>
    </div>
  )
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const text = `I'm Brahim, a full stack developer from ${me.location}, trained at ${me.education}. I build web applications with React and Laravel, and I explore AI and machine learning with Python.`
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const words = ref.current!.querySelectorAll('span')
    const t = gsap.fromTo(words, { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: true } })
    return () => { t.scrollTrigger?.kill(); t.kill() }
  }, [])
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-32">
      <p data-fade className="mb-8 font-bold uppercase tracking-widest text-volt">About me</p>
      <p ref={ref} className="big text-[9vw] md:text-6xl" style={{ lineHeight: 1.05 }}>{text.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>
      <dl data-fade className="mt-16 grid gap-6 sm:grid-cols-3">
        {[['Based in', me.location], ['Education', me.education], ['Focus', 'Full Stack, AI & ML']].map(([k, v]) => <div key={k} className="border-t-2 border-volt pt-3"><dt className="text-sm uppercase tracking-widest text-mist/60">{k}</dt><dd className="big mt-1 text-3xl">{v}</dd></div>)}
      </dl>
    </section>
  )
}

export function Stack() {
  return (
    <section id="stack" className="bg-pine py-28">
      <div className="mx-auto max-w-6xl px-5">
        <h2 data-fade className="big mb-14 text-[16vw] text-volt md:text-9xl">Stack</h2>
        <div className="divide-y divide-mist/20">
          {Object.entries(stack).map(([cat, items]) => (
            <div key={cat} data-fade data-hover className="group grid gap-3 py-6 transition-colors hover:bg-volt hover:text-ink md:grid-cols-[14rem_1fr] md:px-4">
              <h3 className="big text-4xl">{cat}</h3>
              <ul className="flex flex-wrap gap-2">{items.map((t) => <li key={t} className="border-2 border-current px-3 py-1 text-sm font-bold uppercase">{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function RepoModal({ r, onClose }: { r: Repo; onClose: () => void }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [onClose])
  return (
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true" aria-label={r.title}>
      <motion.div className="max-h-[90vh] w-full max-w-3xl overflow-auto bg-volt p-6 text-ink md:p-10" initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} onClick={(e) => e.stopPropagation()}>
        <p className="font-bold uppercase tracking-widest">Repo {r.n} · {r.tag}</p>
        <h3 className="big my-3 text-5xl md:text-7xl">{r.title}</h3>
        <p className="text-lg">{r.summary}</p>
        {r.verified ? (
          <>
            <h4 className="big mt-6 text-2xl">Tech</h4><ul className="mt-2 flex flex-wrap gap-2">{r.tech.map((t) => <li key={t} className="border-2 border-ink px-2 py-0.5 text-sm font-bold">{t}</li>)}</ul>
            <h4 className="big mt-6 text-2xl">Features</h4><ul className="mt-2 list-disc space-y-1 pl-5">{r.features.map((f) => <li key={f}>{f}</li>)}</ul>
            {r.results && <><h4 className="big mt-6 text-2xl">Recorded results</h4><ul className="mt-2 flex flex-wrap gap-3">{r.results.map((f) => <li key={f} className="bg-ink px-3 py-1 text-sm font-bold text-volt">{f}</li>)}</ul></>}
            {r.note && <p className="mt-4 text-sm font-bold">{r.note}</p>}
          </>
        ) : <p className="mt-6 text-sm font-bold">Technology and feature details from this repo&rsquo;s README have not been verified yet. See the repository for full information.</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={r.url} target="_blank" rel="noreferrer" className="bg-ink px-6 py-3 font-bold uppercase text-volt">Open on GitHub</a>
          <button onClick={onClose} className="border-2 border-ink px-6 py-3 font-bold uppercase">Close</button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Repos() {
  const [open, setOpen] = useState<Repo | null>(null)
  const sec = useRef<HTMLElement>(null); const track = useRef<HTMLDivElement>(null); const bar = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(1)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (reduce) return
    const ctx = gsap.context(() => {
      const dist = () => Math.max(track.current!.scrollWidth - window.innerWidth, 0)
      gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec.current, pin: true, scrub: 0.8, end: () => `+=${dist()}`, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (st) => { gsap.set(bar.current, { scaleX: st.progress }); setIdx(Math.min(repos.length, Math.floor(st.progress * repos.length) + 1)) } } })
    }, sec)
    void document.fonts.ready.then(() => ScrollTrigger.refresh())
    return () => ctx.revert()
  }, [reduce])
  return (
    <section id="repos" ref={sec} className={reduce ? 'px-5 py-24' : 'relative h-screen overflow-hidden'}>
      <div ref={track} className={reduce ? 'grid gap-6 md:grid-cols-2' : 'flex h-full w-max items-center gap-6 px-[6vw] pt-10'}>
        <div className={reduce ? '' : 'flex h-[70vh] w-[70vw] shrink-0 flex-col justify-between md:w-[38vw]'}>
          <h2 className="big text-[22vw] md:text-[12vw]">Repos</h2>
          <p className="max-w-sm text-lg text-mist/70">Real projects from my GitHub. Keep scrolling and swipe through them, then tap a card for the details. →</p>
        </div>
        {repos.map((r) => (
          <button key={r.n} onClick={() => setOpen(r)} data-hover className={`group flex shrink-0 flex-col justify-between border-2 border-volt p-6 text-left transition-colors hover:bg-volt hover:text-ink md:p-10 ${reduce ? '' : 'h-[70vh] w-[82vw] md:w-[46vw]'}`}>
            <div className="flex items-start justify-between gap-4">
              <span className="big text-7xl text-volt group-hover:text-ink md:text-9xl">{r.n}</span>
              <span className="mt-2 text-right text-sm font-bold uppercase tracking-widest">{r.tag}</span>
            </div>
            <div>
              <h3 className="big text-4xl md:text-6xl">{r.title}</h3>
              <p className="mt-3 max-w-xl opacity-80">{r.summary}</p>
              <span className="mt-5 inline-block font-bold uppercase underline">View details →</span>
            </div>
          </button>
        ))}
      </div>
      {!reduce && <div className="absolute inset-x-[6vw] bottom-8 flex items-center gap-4 text-sm font-bold"><span>{String(idx).padStart(2, '0')} / {String(repos.length).padStart(2, '0')}</span><div className="h-[3px] flex-1 bg-mist/20"><div ref={bar} className="h-full origin-left bg-volt" style={{ transform: 'scaleX(0)' }} /></div></div>}
      <AnimatePresence>{open && <RepoModal r={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}

export function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
  const mode = endpoint ? 'endpoint' : me.email ? 'formsubmit' : 'none'
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget; const f = new FormData(form)
    if (f.get('_honey')) return
    setState('sending')
    try {
      if (mode === 'endpoint') {
        const r = await fetch(endpoint!, { method: 'POST', body: f, headers: { Accept: 'application/json' } })
        setState(r.ok ? 'sent' : 'error')
      } else {
        // FormSubmit: free, no account or API key. The first message asks the owner to confirm the email once.
        const r = await fetch(`https://formsubmit.co/ajax/${me.email}`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: f.get('name'),
            email: f.get('email'),
            message: f.get('message'),
            _replyto: f.get('email'),
            _subject: `Portfolio message from ${f.get('name')}`,
            _template: 'table',
            _captcha: 'false',
            _autoresponse: `Hi ${f.get('name')},\n\nThank you for contacting me through my portfolio. I received your message and will reply as soon as possible.\n\nBrahim El Habchi`,
          }),
        })
        const j = (await r.json()) as { success?: string | boolean }
        setState(r.ok && (j.success === true || j.success === 'true') ? 'sent' : 'error')
      }
      form.reset()
    } catch { setState('error') }
  }
  const field = 'w-full border-2 border-ink bg-transparent p-3 text-ink placeholder:text-ink/50 focus:bg-white/30'
  return (
    <section id="contact" className="bg-volt px-5 pb-10 pt-28 text-ink">
      <div className="mx-auto max-w-6xl">
        <h2 data-fade className="big text-[18vw] md:text-[12rem]">Let&rsquo;s build.</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div className="space-y-3 text-2xl font-bold">
            <a className="block underline" href={me.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            {me.linkedin && <a className="block underline" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
            {me.email && <a className="block underline" href={`mailto:${me.email}`}>{me.email}</a>}
          </div>
          {mode === 'none' ? (
            <p className="border-2 border-ink p-6 text-lg font-bold">The contact form is not connected yet. For now, reach me through my GitHub profile.</p>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <input required name="name" placeholder="Name" aria-label="Name" className={field} />
              <input required type="email" name="email" placeholder="Your email" aria-label="Your email" className={field} />
              <textarea required name="message" rows={4} placeholder="Message" aria-label="Message" className={field} />
              <button disabled={state === 'sending'} className="bg-ink px-8 py-3 font-bold uppercase text-volt">{state === 'sending' ? 'Sending…' : 'Send'}</button>
              <p role="status" className="min-h-6 font-bold">
                {state === 'sent' && 'Message sent. Thank you!'}
                {state === 'error' && 'Could not send your message. Please try again or contact me on GitHub.'}
              </p>
            </form>
          )}
        </div>
        <p className="mt-16 text-sm font-bold uppercase">© {new Date().getFullYear()} {me.name}</p>
      </div>
    </section>
  )
}
