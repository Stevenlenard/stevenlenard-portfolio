import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/* ---------- Scroll reveal ---------- */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'li' | 'article'
}) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || prefersReducedMotion()) return
    el.classList.add('is-pending')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove('is-pending')
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      el.classList.remove('is-pending')
    }
  }, [])
  return (
    <Tag
      ref={ref as never}
      className={cn('reveal', className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

/* ---------- Typewriter ---------- */
export function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(words[0] ?? '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    if (!word || prefersReducedMotion()) return
    let timeout: ReturnType<typeof setTimeout>
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), 1600)
    } else if (deleting && text === '') {
      timeout = setTimeout(() => {
        setDeleting(false)
        setIndex((current) => current + 1)
      }, 85)
    } else {
      timeout = setTimeout(
        () =>
          setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 40 : 85,
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words])

  return (
    <span>
      {text}
      <span className="caret ml-0.5 inline-block w-[3px] translate-y-[2px] bg-primary align-baseline motion-reduce:hidden">
        &nbsp;
      </span>
    </span>
  )
}

/* ---------- Count up ---------- */
export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(to)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || prefersReducedMotion()) return
    let frame = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const duration = 1200
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration)
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to])
  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}

/* ---------- Marquee ---------- */
export function Marquee({
  items,
  reverse,
  className,
}: {
  items: string[]
  reverse?: boolean
  className?: string
}) {
  const doubled = [...items, ...items]
  return (
    <div className={cn('marquee overflow-hidden', className)}>
      <div className={cn('marquee-track flex w-max gap-3', reverse && 'reverse')}>
        {doubled.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="whitespace-nowrap rounded-full border border-border bg-card/60 px-4 py-1.5 font-mono text-xs tracking-wide text-muted-foreground"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- Garbage truck live route ---------- */
const ROUTE = 'M30 170 C 80 170, 90 60, 160 70 S 240 160, 300 120 S 360 40, 400 50'
const STOPS = [
  { x: 30, y: 170, name: 'Poblacion I' },
  { x: 160, y: 70, name: 'Poblacion II' },
  { x: 300, y: 120, name: 'Poblacion III' },
  { x: 400, y: 50, name: 'Poblacion IV' },
]

export function TruckRoute() {
  const [stop, setStop] = useState(0)
  const map = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (prefersReducedMotion()) {
      map.current?.pauseAnimations?.()
      return
    }
    const id = setInterval(() => setStop((s) => (s + 1) % STOPS.length), 2000)
    return () => clearInterval(id)
  }, [])
  const statuses = ['start', 'en route', 'full', 'done'] as const
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-background/70 p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="pulse-ring absolute inline-flex size-full rounded-full bg-primary" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          LIVE · Truck #03
        </span>
        <span>
          status: <span className="text-primary">{statuses[stop]}</span>
        </span>
      </div>
      <svg ref={map} viewBox="0 0 430 200" className="w-full" role="img" aria-label="Garbage truck route across barangays">
        <defs>
          <pattern id="tiles" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity="0.07" />
          </pattern>
        </defs>
        <rect width="430" height="200" fill="url(#tiles)" className="text-foreground" />
        <circle cx="160" cy="70" r="42" className="fill-primary/10 stroke-primary/40" strokeDasharray="4 4" />
        <path id="truck-route" d={ROUTE} fill="none" className="stroke-border" strokeWidth="10" strokeLinecap="round" />
        <path d={ROUTE} fill="none" className="stroke-primary" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" />
        {STOPS.map((s, i) => (
          <g key={s.name}>
            <circle
              cx={s.x}
              cy={s.y}
              r="7"
              className={cn(
                'transition-colors duration-500',
                i <= stop ? 'fill-primary' : 'fill-card stroke-muted-foreground',
              )}
              strokeWidth="2"
            />
            <text x={s.x} y={s.y + 24} textAnchor="middle" className="fill-muted-foreground font-mono" fontSize="10">
              {s.name}
            </text>
          </g>
        ))}
        <g>
          <rect x="-13" y="-9" width="26" height="18" rx="4" className="fill-accent" />
          <rect x="5" y="-6" width="7" height="7" rx="1" className="fill-background/80" />
          <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
            <mpath href="#truck-route" />
          </animateMotion>
        </g>
      </svg>
      <p className="mt-2 font-mono text-[11px] text-muted-foreground">
        geofence ▸ Poblacion II · SMS sent to residents
      </p>
    </div>
  )
}

/* ---------- Smart bin demo ---------- */
export function BinDemo() {
  const height = 60
  const [distance, setDistance] = useState(42)
  const fill = Math.max(0, Math.min(100, Math.round((1 - distance / height) * 100)))
  const status = fill >= 80 ? 'FULL' : fill >= 50 ? 'HALF' : 'OK'
  const color =
    status === 'FULL' ? 'bg-red-500' : status === 'HALF' ? 'bg-yellow-400' : 'bg-green-500'

  return (
    <div className="grid gap-4 rounded-xl border border-border bg-background/70 p-4 sm:grid-cols-[110px_1fr]">
      <div className="relative mx-auto h-44 w-24">
        <div className="absolute -top-1 left-1/2 h-3 w-28 -translate-x-1/2 rounded-md bg-muted-foreground/60" />
        <div className="absolute inset-x-0 top-3 bottom-0 overflow-hidden rounded-b-2xl border-2 border-muted-foreground/50 bg-card">
          <div
            className={cn('absolute inset-x-0 bottom-0 transition-all duration-300', color)}
            style={{ height: `${fill}%`, opacity: 0.85 }}
          />
          <div
            className="absolute top-0 left-1/2 w-0 border-l-2 border-dashed border-primary transition-all duration-300"
            style={{ height: `${100 - fill}%` }}
          />
        </div>
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 rounded bg-foreground px-1.5 font-mono text-[9px] text-background">
          HC-SR04
        </div>
      </div>
      <div className="flex flex-col justify-center gap-3">
        <div className="flex items-center gap-3">
          {(['OK', 'HALF', 'FULL'] as const).map((s) => (
            <span key={s} className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
              <span
                className={cn(
                  'size-3 rounded-full transition-all',
                  s === 'OK' ? 'bg-green-500' : s === 'HALF' ? 'bg-yellow-400' : 'bg-red-500',
                  status === s ? 'shadow-[0_0_12px_currentColor] ring-2 ring-foreground/30' : 'opacity-25',
                )}
              />
              {s}
            </span>
          ))}
        </div>
        <label className="font-mono text-xs text-muted-foreground" htmlFor="bin-distance">
          sensor distance: <span className="text-foreground">{distance} cm</span> / {height} cm
        </label>
        <input
          id="bin-distance"
          type="range"
          min={0}
          max={height}
          value={distance}
          onChange={(e) => setDistance(Number(e.target.value))}
          className="w-full accent-[var(--primary)]"
        />
        <div className="flex items-end justify-between">
          <div>
            <div className="font-display text-4xl font-extrabold">{fill}%</div>
            <div className="font-mono text-[11px] text-muted-foreground">
              fill = (1 − {distance} ÷ {height}) × 100
            </div>
          </div>
          <span
            className={cn(
              'rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold',
              status === 'FULL' && 'bg-red-500/15 text-red-500',
              status === 'HALF' && 'bg-yellow-400/15 text-yellow-600 dark:text-yellow-300',
              status === 'OK' && 'bg-green-500/15 text-green-600 dark:text-green-400',
            )}
          >
            {status === 'FULL' ? '⚠ alert janitor' : status === 'HALF' ? 'monitor' : 'all good'}
          </span>
        </div>
      </div>
    </div>
  )
}

/* ---------- Smart rental mini dashboard (illustrative sample data) ---------- */
const revenue = [
  { m: 'Jan', v: 182 },
  { m: 'Feb', v: 196 },
  { m: 'Mar', v: 210 },
  { m: 'Apr', v: 205 },
  { m: 'May', v: 238 },
  { m: 'Jun', v: 251 },
]
const units = [
  { city: 'BGC', unit: 'Tower A · 12F', status: 'Occupied' },
  { city: 'Cebu', unit: 'IT Park · 5B', status: 'Available' },
  { city: 'Davao', unit: 'Lanang · 3C', status: 'Occupied' },
  { city: 'Baguio', unit: 'Session · 2A', status: 'Maintenance' },
  { city: 'BGC', unit: 'Tower B · 8F', status: 'Occupied' },
  { city: 'Cebu', unit: 'Lahug · 1D', status: 'Available' },
] as const

export function RentalDashboard() {
  const [role, setRole] = useState<'admin' | 'tenant'>('admin')
  const [filter, setFilter] = useState<'All' | (typeof units)[number]['status']>('All')
  const max = Math.max(...revenue.map((r) => r.v))
  const shown = units.filter((u) => filter === 'All' || u.status === filter)

  return (
    <div className="rounded-xl border border-border bg-background/70 p-4">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">smart_rental · sample data</span>
        <div className="flex rounded-full border border-border p-0.5 text-xs">
          {(['admin', 'tenant'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={cn(
                'rounded-full px-3 py-1 capitalize transition-colors',
                role === r ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {role === 'admin' ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { k: 'Occupancy', v: '87%' },
                { k: 'Revenue (₱k)', v: '251' },
                { k: 'Pending', v: '6' },
                { k: 'Tickets', v: '3' },
              ].map((kpi) => (
                <div key={kpi.k} className="rounded-lg border border-border bg-card p-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{kpi.k}</div>
                  <div className="font-display text-xl font-bold">{kpi.v}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-lg border border-border bg-card p-3">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Monthly revenue
              </div>
              <div className="flex h-24 items-end gap-2">
                {revenue.map((r, i) => (
                  <div key={r.m} className="group flex flex-1 flex-col items-center gap-1">
                    <span className="font-mono text-[9px] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                      {r.v}
                    </span>
                    <div
                      className={cn('w-full rounded-t-[4px] transition-all', i === revenue.length - 1 ? 'bg-primary' : 'bg-primary/40 group-hover:bg-primary/70')}
                      style={{ height: `${(r.v / max) * 72}px` }}
                    />
                    <span className="font-mono text-[9px] text-muted-foreground">{r.m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {(['All', 'Available', 'Occupied', 'Maintenance'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={cn(
                    'rounded-full border px-2.5 py-0.5 text-[11px] transition-colors',
                    filter === f ? 'border-primary bg-primary/15 text-foreground' : 'border-border text-muted-foreground hover:text-foreground',
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            <ul className="divide-y divide-border">
              {shown.map((u) => (
                <li key={u.unit} className="flex items-center justify-between py-2 text-sm">
                  <span>
                    <span className="font-semibold">{u.city}</span>{' '}
                    <span className="text-muted-foreground">{u.unit}</span>
                  </span>
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 font-mono text-[10px]',
                      u.status === 'Available' && 'bg-green-500/15 text-green-600 dark:text-green-400',
                      u.status === 'Occupied' && 'bg-primary/15 text-primary',
                      u.status === 'Maintenance' && 'bg-accent/20 text-accent-foreground dark:text-accent',
                    )}
                  >
                    {u.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-3 sm:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Active contract</div>
            <div className="mt-1 font-display text-lg font-bold">IT Park · Unit 5B, Cebu</div>
            <div className="text-sm text-muted-foreground">Lease until Mar 2027 · ₱18,500 / month</div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[62%] rounded-full bg-primary" />
            </div>
            <div className="mt-1 font-mono text-[10px] text-muted-foreground">62% of lease term completed</div>
          </div>
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Next due</div>
            <div className="mt-1 font-display text-lg font-bold">Dec 05</div>
            <div className="text-sm text-muted-foreground">Paid on time · 11/11</div>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 sm:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Maintenance request</div>
            <div className="mt-1 flex items-center justify-between text-sm">
              <span>💧 Leaking faucet in kitchen</span>
              <span className="rounded-full bg-accent/20 px-2 py-0.5 font-mono text-[10px]">in progress</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------- Workflow stepper ---------- */
export function Stepper({ steps }: { steps: { step: string; detail: string }[] }) {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState<boolean | null>(null)
  useEffect(() => {
    if (!(auto ?? !prefersReducedMotion())) return
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 3200)
    return () => clearInterval(id)
  }, [auto, steps.length])

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
      <ol className="flex flex-col gap-2">
        {steps.map((s, i) => (
          <li key={s.step}>
            <button
              type="button"
              aria-current={active === i ? 'step' : undefined}
              onClick={() => {
                setActive(i)
                setAuto(false)
              }}
              className={cn(
                'group flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-all',
                active === i ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50',
              )}
            >
              <span
                className={cn(
                  'grid size-8 place-items-center rounded-full font-mono text-xs',
                  active === i ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                )}
              >
                0{i + 1}
              </span>
              <span className="font-display text-lg font-semibold">{s.step}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="relative flex flex-col justify-between rounded-2xl border border-border bg-card p-6">
        <div>
          <div className="font-mono text-xs text-muted-foreground">step 0{active + 1} / 0{steps.length}</div>
          <h3 className="mt-2 font-display text-4xl font-extrabold">{steps[active].step}</h3>
          <p className="mt-4 text-lg text-muted-foreground">{steps[active].detail}</p>
        </div>
        <div className="mt-8 flex items-center gap-3">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${((active + 1) / steps.length) * 100}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => setAuto((playing) => !(playing ?? !prefersReducedMotion()))}
            className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground hover:text-foreground"
          >
            {auto === null ? (
              <>
                <span className="motion-reduce:hidden">❚❚ pause</span>
                <span className="hidden motion-reduce:inline">▶ autoplay</span>
              </>
            ) : auto ? '❚❚ pause' : '▶ autoplay'}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- Flip card ---------- */
export function FlipCard({
  title,
  front,
  back,
}: {
  title: string
  front: React.ReactNode
  back: React.ReactNode
}) {
  const [flipped, setFlipped] = useState(false)
  const [tapped, setTapped] = useState(false)
  return (
    <article
      onPointerLeave={() => setTapped(false)}
      className={cn('flip relative h-64 w-full text-left', flipped && 'is-flipped', tapped && 'has-interacted')}
    >
      <div className="flip-inner relative size-full">
        <div className="flip-face absolute inset-0 flex flex-col justify-between rounded-2xl border border-border bg-card p-6">
          {front}
        </div>
        <div className="flip-face flip-back absolute inset-0 flex flex-col justify-center rounded-2xl border border-primary/50 bg-primary p-6 text-primary-foreground">
          {back}
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          setTapped(true)
          setFlipped((current) => !current)
        }}
        aria-label={`${title} details`}
        aria-pressed={flipped}
        className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      />
    </article>
  )
}
