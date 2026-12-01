import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { ArrowRight, Check, Code, Copy, Mail, MapPin, Moon, Phone, Sun } from 'lucide-react'

import {
  BinDemo,
  CountUp,
  FlipCard,
  Marquee,
  RentalDashboard,
  Reveal,
  Stepper,
  TruckRoute,
  Typewriter,
} from '@/components/portfolio/widgets'
import {
  awards,
  education,
  experience,
  marqueeHighlights,
  marqueeTech,
  orbit,
  profile,
  projects,
  services,
  softSkills,
  stack,
  stats,
  storyCards,
  timeline,
  workflow,
} from '@/data/portfolio'
import { cn } from '@/lib/utils'

const siteUrl = 'https://stevenlenard-portfolio.netlify.app/'
const siteTitle = 'Steven Lenard Espaldon | IT Support Specialist & Developer'
const siteDescription =
  'Meet Steven Lenard E. Espaldon, an aspiring IT support specialist and developer in Batangas. Explore his Flutter, GIS tracking, and IoT projects and BSIT experience.'
const portraitAlt = `Portrait of ${profile.fullName}`
const socialImage = new URL(profile.photo, siteUrl).href

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: siteTitle },
      { name: 'description', content: siteDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: siteTitle },
      { property: 'og:description', content: siteDescription },
      { property: 'og:url', content: siteUrl },
      { property: 'og:image', content: socialImage },
      { property: 'og:image:width', content: '377' },
      { property: 'og:image:height', content: '377' },
      { property: 'og:image:alt', content: portraitAlt },
      { name: 'twitter:card', content: 'summary' },
      {
        'script:ld+json': {
          '@context': 'https://schema.org',
          '@type': 'Person',
          '@id': `${siteUrl}#steven`,
          name: profile.fullName,
          alternateName: ['Steven Lenard Espaldon', profile.shortName],
          jobTitle: profile.profession,
          description: `${siteDescription} Current studies: ${education[0].program} at ${education[0].school}.`,
          affiliation: { '@type': 'CollegeOrUniversity', name: education[0].school },
          url: siteUrl,
          image: socialImage,
          sameAs: [profile.github],
        },
      },
    ],
    links: [{ rel: 'canonical', href: siteUrl }],
  }),
  component: Home,
})

const nav = [
  { href: '#story', label: 'Story' },
  { href: '#what-i-do', label: 'What I do' },
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#experience', label: 'Experience' },
  { href: '#awards', label: 'Awards' },
  { href: '#contact', label: 'Contact' },
]

function Portrait({ decorative = false }: { decorative?: boolean }) {
  return (
    <picture>
      <source srcSet="/img/steven.webp" type="image/webp" />
      <img
        src={profile.photo}
        alt={decorative ? '' : portraitAlt}
        width={377}
        height={377}
        fetchPriority={decorative ? undefined : 'high'}
        decoding="async"
        className="block aspect-square w-full object-cover"
      />
    </picture>
  )
}

function useCopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      toast.success('Email address copied')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Could not copy — ' + profile.email)
    }
  }
  return { copied, copy }
}

function SectionHeading({ kicker, title, intro }: { kicker: string; title: React.ReactNode; intro?: string }) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <div className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">{kicker}</div>
      <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-muted-foreground">{intro}</p>}
    </Reveal>
  )
}

function Home() {
  return (
    <div className="relative overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <div className="space-y-3 border-y border-border py-5">
          <Marquee items={marqueeTech} />
          <Marquee items={marqueeHighlights} reverse />
        </div>
        <Story />
        <WhatIDo />
        <HowIWork />
        <Projects />
        <Stack />
        <Orbit />
        <Experience />
        <Awards />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
        © {new Date().getFullYear()} {profile.fullName} · Built with care in Batangas
      </footer>
    </div>
  )
}

/* ---------- Header ---------- */
function Header() {
  const [dark, setDark] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const { copy } = useCopyEmail()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    const initialFrame = requestAnimationFrame(() => {
      setDark(document.documentElement.classList.contains('dark'))
      onScroll()
    })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(initialFrame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const toggle = () => {
    const next = !document.documentElement.classList.contains('dark')
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      /* ignore */
    }
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all',
        scrolled ? 'border-b border-border bg-background/80 backdrop-blur-lg' : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-5">
        <a href="#top" aria-label={`${profile.shortName} — back to top`} className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-primary font-mono text-xs text-primary-foreground">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.shortName}</span>
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle color theme"
            aria-pressed={dark}
            className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            type="button"
            onClick={copy}
            aria-label="Copy email address"
            className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
          >
            <Mail className="size-4" />
          </button>
        </div>
      </div>
      <nav aria-label="Primary navigation" className="flex gap-1 overflow-x-auto px-4 pb-2 lg:hidden">
        {nav.map((n) => (
          <a
            key={n.href}
            href={n.href}
            className="whitespace-nowrap rounded-full border border-border bg-background/70 px-3 py-1 text-xs text-muted-foreground"
          >
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="top" className="bg-grid relative pt-36 pb-20 md:pt-40">
      <div className="pointer-events-none absolute -top-40 right-0 size-[520px] rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 -left-40 size-[380px] rounded-full bg-accent/15 blur-[120px]" />
      <div className="relative mx-auto grid max-w-content items-center gap-12 px-5 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <span className="relative flex size-2">
                <span className="pulse-ring absolute inline-flex size-full rounded-full bg-primary" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Open to IT Support roles & internships
            </span>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-6 font-serif text-2xl italic text-muted-foreground">Kumusta, I'm</p>
            <h1 className="font-display text-6xl font-extrabold leading-[0.95] tracking-tight md:text-8xl">
              Steven <span className="text-primary">Lenard</span>
              <br />
              Espaldon
            </h1>
            <p className="mt-4 font-display text-2xl font-semibold md:text-3xl">
              <span className="sr-only">{profile.profession}</span>
              <span aria-hidden="true"><Typewriter words={profile.roles} /></span>
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{profile.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                See my projects
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold transition-colors hover:border-primary"
              >
                <Mail className="size-4" /> Email me
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {profile.credentials.map((c, i) => (
                <span key={c} className="flex items-center gap-3">
                  {i > 0 && <span className="text-primary">•</span>}
                  {c}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="absolute -top-6 -right-2 z-10 w-28 rotate-6 overflow-hidden rounded-2xl border-4 border-background shadow-xl md:w-36">
            <Portrait />
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary/5">
            <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
              <span className="size-3 rounded-full bg-red-400" />
              <span className="size-3 rounded-full bg-yellow-400" />
              <span className="size-3 rounded-full bg-green-500" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">steven.profile.dart</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
              <code>
                <span className="text-accent">final</span> steven = <span className="text-primary">Developer</span>(
                {'\n'}  role: <span className="text-green-600 dark:text-green-300">'IT Support'</span>,
                {'\n'}  name: <span className="text-green-600 dark:text-green-300">'Steven Lenard E. Espaldon'</span>,
                {'\n'}  school: <span className="text-green-600 dark:text-green-300">'BatStateU – Lipa'</span>,
                {'\n'}  course: <span className="text-green-600 dark:text-green-300">'BS Information Technology'</span>,
                {'\n'}  stack: [<span className="text-green-600 dark:text-green-300">'Flutter'</span>, <span className="text-green-600 dark:text-green-300">'PHP'</span>, <span className="text-green-600 dark:text-green-300">'MySQL'</span>, <span className="text-green-600 dark:text-green-300">'ESP32'</span>],
                {'\n'}  deansLister: <span className="text-accent">4</span>,
                {'\n'}  basedIn: <span className="text-green-600 dark:text-green-300">'Batangas, PH'</span>,
                {'\n'}  openToWork: <span className="text-accent">true</span>,
                {'\n'});
              </code>
            </pre>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card/80 p-4">
                <div className="font-display text-3xl font-extrabold text-primary">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Story ---------- */
function Story() {
  const kindColor = {
    school: 'bg-chart-3',
    award: 'bg-accent',
    work: 'bg-chart-4',
    build: 'bg-primary',
  } as const
  return (
    <section id="story" className="mx-auto max-w-content px-5 py-24">
      <SectionHeading
        kicker="01 · Story"
        title={
          <>
            Studying IT, working retail, and <span className="font-serif font-normal italic text-primary">still</span> on
            the Dean's List.
          </>
        }
        intro="I'm from San Jose, Batangas. I like building systems that solve everyday problems in my community — trash that overflows, trucks no one can find, rentals tracked on paper — and I bring the same care I learned serving customers on the shop floor."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {storyCards.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <div className="h-full rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50">
              <div className="text-3xl">{c.icon}</div>
              <h3 className="mt-4 font-display text-xl font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14">
        <div className="relative overflow-x-auto pb-2">
          <div className="relative grid min-w-[720px] grid-cols-5 gap-4">
            <div className="absolute top-[7px] right-0 left-0 h-px bg-border" />
            {timeline.map((t, i) => (
              <div key={i} className="relative">
                <span className={cn('relative block size-[15px] rounded-full ring-4 ring-background', kindColor[t.kind])} />
                <div className="mt-4 font-mono text-xs text-primary">{t.year}</div>
                <div className="mt-1 text-sm">{t.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ---------- What I do ---------- */
function WhatIDo() {
  return (
    <section id="what-i-do" className="border-y border-border bg-muted/40 py-24">
      <div className="mx-auto max-w-content px-5">
        <SectionHeading kicker="02 · What I do" title="Five things I'm good at." intro="Hover or tap a card to flip it." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className={cn(i === 0 && 'sm:col-span-2')}>
              <FlipCard
                title={s.title}
                front={
                  <>
                    <span className="font-mono text-4xl text-primary">{s.glyph}</span>
                    <div>
                      <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">{s.subtitle}</p>
                    </div>
                  </>
                }
                back={<p className="text-[15px] leading-relaxed font-medium">{s.back}</p>}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- How I work ---------- */
function HowIWork() {
  return (
    <section className="mx-auto max-w-content px-5 py-24">
      <SectionHeading kicker="03 · How I work" title="From a real problem to a working system." intro="Pick a step, or just watch." />
      <Reveal>
        <Stepper steps={workflow} />
      </Reveal>
    </section>
  )
}

/* ---------- Projects ---------- */
function Projects() {
  const demo = { truck: <TruckRoute />, bin: <BinDemo />, rental: <RentalDashboard /> }
  return (
    <section id="projects" className="border-y border-border bg-muted/40 py-24">
      <div className="mx-auto max-w-content px-5">
        <SectionHeading
          kicker="04 · Projects"
          title="Systems I've built."
          intro="Three projects across GIS, IoT, and enterprise property management — each with a live mini-demo you can play with."
        />
        <div className="flex flex-col gap-8">
          {projects.map((p, i) => (
            <Reveal key={p.id} as="article">
              <div className="overflow-hidden rounded-3xl border border-border bg-card">
                <div className={cn('grid gap-8 p-6 md:p-10', p.id !== 'rental' && 'lg:grid-cols-2')}>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-4xl">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.subtitle}</p>
                    <dl className={cn('mt-6 grid gap-4', p.id === 'rental' && 'md:grid-cols-3')}>
                      {[
                        ['The need', p.need],
                        ['What I built', p.built],
                        ['Also included', p.extra],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{k}</dt>
                          <dd className="mt-1 text-[15px] leading-relaxed">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className={cn(p.id !== 'rental' && 'lg:pt-10')}>{demo[p.id]}</div>
                </div>

                {p.features && (
                  <div className="grid gap-px border-t border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
                    {p.features.map((f) => (
                      <div key={f.title} className="bg-card p-5 transition-colors hover:bg-muted/60">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{f.icon}</span>
                          <h4 className="font-display font-bold">{f.title}</h4>
                        </div>
                        <p className="mt-1.5 text-sm text-muted-foreground">{f.body}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 border-t border-border p-6 md:px-10">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Stack ---------- */
function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-content px-5 py-24">
      <SectionHeading kicker="05 · Stack" title="Tools I reach for." intro="Each one tied to something I've actually shipped." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stack.map((s, i) => (
          <Reveal key={s.name} delay={(i % 4) * 60}>
            <div className="group flex h-full gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/60">
              <span className="grid h-11 min-w-11 place-items-center rounded-xl bg-muted px-2 font-mono text-xs font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {s.badge}
              </span>
              <div>
                <h3 className="font-display font-bold">{s.name}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{s.use}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Orbit ---------- */
function Orbit() {
  const radiusPercent = (138 / 380) * 100
  return (
    <section className="border-y border-border bg-muted/40 py-24">
      <div className="mx-auto grid max-w-content items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <SectionHeading kicker="06 · My orbit" title="Where I learn, work, and build." />
          <ul className="space-y-3">
            {orbit.map((o) => (
              <li key={o.label} className="flex gap-3 text-sm">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                <span>
                  <span className="font-semibold">{o.label}</span>{' '}
                  <span className="text-muted-foreground">— {o.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="orbit-wrap relative mx-auto aspect-square w-full max-w-[380px]">
          <div className="absolute inset-[8%] rounded-full border border-dashed border-border" />
          <div className="absolute inset-[30%] rounded-full border border-border" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="size-24 overflow-hidden rounded-full border-4 border-primary shadow-lg shadow-primary/30">
              <Portrait decorative />
            </div>
          </div>
          <div className="orbit absolute inset-0">
            {orbit.map((o, i) => {
              const angle = (i / orbit.length) * Math.PI * 2
              return (
                <div
                  key={o.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${Number((50 + Math.cos(angle) * radiusPercent).toFixed(3))}%`,
                    top: `${Number((50 + Math.sin(angle) * radiusPercent).toFixed(3))}%`,
                  }}
                >
                  <div className="orbit-item rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs font-semibold whitespace-nowrap shadow-sm">
                    {o.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Experience ---------- */
function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-content px-5 py-24">
      <SectionHeading kicker="07 · Experience" title="Work & hands-on roles." />
      <ol className="relative space-y-8 border-l border-border pl-8">
        {experience.map((e, i) => (
          <Reveal as="li" key={e.title} delay={i * 80} className="relative">
            <span className="absolute top-2 -left-[39px] size-3.5 rounded-full bg-primary ring-4 ring-background" />
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-bold">{e.title}</h3>
                <span className="font-mono text-xs text-primary">{e.period}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {e.company} · {e.location}
              </p>
              <ul className="mt-4 space-y-2">
                {e.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-[15px]">
                    <Check className="mt-1 size-4 shrink-0 text-primary" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.badges.map((b) => (
                  <span key={b} className="rounded-full bg-muted px-3 py-1 text-xs">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

/* ---------- Awards ---------- */
function Awards() {
  return (
    <section id="awards" className="border-y border-border bg-muted/40 py-24">
      <div className="mx-auto max-w-content px-5">
        <SectionHeading kicker="08 · Awards" title="Recognition along the way." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {awards.map((a, i) => (
            <Reveal key={a.date} delay={i * 70}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-accent">
                <div className="absolute -top-8 -right-8 size-24 rounded-full bg-accent/10 transition-transform group-hover:scale-150" />
                <div className="relative text-4xl">{a.icon}</div>
                <div className="relative mt-4 font-mono text-[11px] uppercase tracking-wider text-accent">{a.date}</div>
                <h3 className="relative mt-1 font-display text-xl font-bold">{a.title}</h3>
                <p className="relative mt-1 text-sm text-muted-foreground">{a.org}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Education ---------- */
function Education() {
  return (
    <section className="mx-auto max-w-content px-5 py-24">
      <SectionHeading kicker="09 · Education & skills" title="Where it started." />
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((ed) => (
          <Reveal key={ed.level}>
            <div className="h-full rounded-2xl border border-border bg-card p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-primary">{ed.level}</div>
              <h3 className="mt-2 font-display text-2xl font-bold">{ed.program}</h3>
              <p className="text-muted-foreground">{ed.school}</p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{ed.period}</span>
                <span className="rounded-full bg-accent/20 px-3 py-1 font-semibold">{ed.note}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8 flex flex-wrap gap-2">
        {softSkills.map((s) => (
          <span key={s} className="rounded-full border border-border px-4 py-1.5 text-sm">
            {s}
          </span>
        ))}
      </Reveal>
    </section>
  )
}

/* ---------- Contact ---------- */
function Contact() {
  const { copied, copy } = useCopyEmail()
  const subject = encodeURIComponent('Hello Steven — opportunity')
  const body = encodeURIComponent("Hi Steven,\n\nI saw your portfolio and I'd like to talk about...\n")
  return (
    <section id="contact" className="relative overflow-hidden bg-primary py-24 text-primary-foreground">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-content px-5">
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">10 · Contact</div>
          <h2 className="mt-3 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
            Let's work <span className="font-serif font-normal italic">together.</span>
          </h2>
          <p className="mt-4 max-w-xl text-lg opacity-80">
            Looking for IT Support, an intern, a developer for your next system, or a dependable teammate? My inbox is open.
          </p>
        </Reveal>
        <Reveal delay={100} className="mt-10 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}?subject=${subject}&body=${body}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-6 py-3 font-semibold text-primary transition-transform hover:-translate-y-0.5"
          >
            <Mail className="size-4" /> Send an email
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&to=${profile.email}&su=${subject}&body=${body}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold transition-colors hover:bg-primary-foreground/10"
          >
            Open in Gmail <ArrowRight className="size-4" />
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold transition-colors hover:bg-primary-foreground/10"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? 'Copied!' : profile.email}
          </button>
        </Reveal>
        <Reveal delay={160} className="mt-10 grid gap-4 text-sm opacity-85 sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <MapPin className="size-4" /> {profile.location}
          </div>
          <div className="flex items-center gap-2">
            <Phone className="size-4" />
            {profile.phones.map((p, i) => (
              <span key={p}>
                {i > 0 && ' / '}
                <a href={`tel:+63${p.replace(/\s/g, '').slice(1)}`} className="underline-offset-4 hover:underline">
                  {p}
                </a>
              </span>
            ))}
          </div>
          <div>
            Character references available on request.
            <a href={profile.repository} className="mt-2 flex w-fit items-center gap-2 underline-offset-4 hover:underline">
              <Code className="size-4" aria-hidden="true" /> Portfolio source on GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
