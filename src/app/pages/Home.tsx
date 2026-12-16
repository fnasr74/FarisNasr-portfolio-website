import { usePostHog } from '@posthog/react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { education, projects, services, site } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

/* The skills strip moves at a fixed speed in pixels per second, so it stays
   slow on every screen: the loop time follows the width of the text. */
const MARQUEE_SPEED = 22 // pixels per second

function useMarqueeDuration() {
  const track = useRef<HTMLUListElement>(null)
  const [duration, setDuration] = useState(70)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () => {
      const half = el.scrollWidth / 2
      if (half > 0) setDuration(Math.max(30, half / MARQUEE_SPEED))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => observer.disconnect()
  }, [])

  return { track, duration }
}

export function Home() {
  const posthog = usePostHog()
  const marquee = useMarqueeDuration()

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden sm:min-h-[min(100svh,860px)]">
        <HeroField />
        <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pb-8 pt-20 sm:px-8 sm:pb-12 sm:pt-28">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.05, ease }}
            className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-line pb-4 text-[11.5px] uppercase tracking-[0.16em] text-muted"
          >
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 animate-live rounded-full bg-live" />
              Open to internships
            </span>
            <span className="tabular-nums">
              {site.location} · {site.timezone}
            </span>
          </motion.div>

          {/* The space above the name: at least 56px on a phone, never more
              than 96px, and capped by the hero height on a tall desktop. */}
          <div className="min-h-[clamp(56px,9svh,96px)] flex-1" />

          <h1 className="font-display text-[clamp(44px,11.5vw,160px)]">
            {site.name.split(' ').map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.6, delay: 0.04 + i * 0.06, ease }}>
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.16, ease }} className="mt-10 grid gap-8 border-t border-fg/15 pt-6 sm:grid-cols-[1.3fr_1fr] sm:gap-16">
            <div className="max-w-lg">
              <p className="text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">{site.intro}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={site.cv}
                  target="_blank"
                  rel="noopener"
                  onClick={() => posthog?.capture('cv_link_clicked', { location: 'home_hero' })}
                  className="inline-flex h-11 items-center gap-2 rounded-control bg-fg px-5 text-[14px] font-medium text-bg transition-colors hover:bg-[#2b2925]"
                >
                  View my CV
                  <ArrowUpRight className="size-4" />
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener"
                  onClick={() => posthog?.capture('contact_link_clicked', { channel: 'github', location: 'home_hero' })}
                  className="inline-flex h-11 items-center gap-2 rounded-control border border-line-strong px-5 text-[14px] font-medium text-fg transition-colors hover:bg-surface-2"
                >
                  <svg viewBox="0 0 16 16" aria-hidden className="size-4 fill-current">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-4 text-[13px] sm:grid-cols-1 sm:gap-y-3">
              {[
                ['Studying', 'BSc Computer Science, Elsewedy UT'],
                ['Focus', 'Data integration · Java · Web'],
                ['Latest', 'IT intern at Ezz Elarab, 2026'],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-1 sm:grid-cols-[88px_1fr] sm:items-baseline">
                  <dt className="text-eyebrow text-faint">{label}</dt>
                  <dd className="text-fg/80">{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>

      {/* Capabilities strip */}
      <div className="overflow-hidden border-y border-line bg-surface py-4" aria-hidden>
        <ul
          ref={marquee.track}
          style={{ animationDuration: `${marquee.duration}s` }}
          className="flex w-max animate-marquee transform-gpu items-center whitespace-nowrap text-[11.5px] uppercase tracking-[0.18em] text-muted will-change-transform"
        >
          {[...site.marquee, ...site.marquee].map((item, i) => (
            <li key={i} className="flex items-center gap-7 pr-7">
              {item}
              <span className="size-1 rounded-full bg-warm/60" />
            </li>
          ))}
        </ul>
      </div>

      {/* Work */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-end justify-between gap-8 border-b border-line pb-6">
          <div>
            <p className="text-eyebrow text-faint">
              <span className="text-accent">01</span> — Work
            </p>
            <Lines as="h2" className="font-display mt-3 text-[40px] sm:text-[56px]" lines={['Selected work']} />
          </div>
                      <Reveal className="hidden text-[13.5px] text-muted sm:block">{projects.length} projects · web, hardware, desktop and database</Reveal>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <Parallax src="/images/desk.webp" alt="Breadboard, Arduino and circuit sketches on a desk" className="aspect-[3/4] max-w-[460px] rounded-image" strength={6} />
          </Reveal>
          <div className="flex flex-col justify-center">
            <p className="text-eyebrow text-faint">
              <span className="text-accent">02</span> — About
            </p>
            <Lines
              as="h2"
              className="font-display mt-3 text-balance text-[36px] sm:text-[48px] lg:text-[54px]"
              lines={['I clean the data,', 'then build the', 'software around it']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">
              <p>
                I'm a computer science student at Elsewedy University of Technology in Egypt. Most of what I know I learned by building: Python workflows that clean and standardise vehicle data, Java desktop apps backed by real databases, and the SQL underneath both.
              </p>
              <p className="mt-4">
                In July 2026 I spent four weeks at Ezz Elarab on automation data integration, and I have built website pages in Webflow and Next.js. Now I'm looking for a role in software development, data integration or frontend work.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/about" className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium">
                More about me
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <p className="text-eyebrow text-faint">
              <span className="text-accent">03</span> — Capabilities
            </p>
            <Lines as="h2" className="font-display mt-3 text-[36px] sm:text-[48px]" lines={['What I work with']} />
            <Reveal delay={0.1} className="mt-5 max-w-xs text-[15px] leading-relaxed text-muted">
              Five areas, and they usually meet in the same project.
            </Reveal>
          </div>
          <Services />
        </div>
      </section>

      {/* Education */}
      <section className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-32">
        <Education />
      </section>
    </>
  )
}

// Background: two static colour washes (cool indigo from the top right, warm
// terracotta from the left), a fine rule grid, and grain. No blur filters and
// no drifting layers, so scrolling stays cheap on a phone.
function HeroField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease }}
        className="absolute inset-0 bg-[radial-gradient(115%_90%_at_88%_-10%,rgb(27_60_212/0.2),transparent_62%),radial-gradient(90%_75%_at_2%_8%,rgb(217_85_44/0.16),transparent_58%)] [mask-image:linear-gradient(to_bottom,#000_60%,transparent_100%)]"
      />
      <div className="grain absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_55%,transparent_95%)]" />
      <div className="absolute inset-y-0 left-1/2 w-full max-w-[1400px] -translate-x-1/2 px-5 [mask-image:linear-gradient(to_bottom,#000_55%,transparent_92%)] sm:px-8">
        <div className="grid h-full grid-cols-2 border-x border-line/70 sm:grid-cols-4">
          <div />
          <div className="border-l border-line/70" />
          <div className="border-l border-line/70 max-sm:hidden" />
          <div className="border-l border-line/70 max-sm:hidden" />
        </div>
      </div>
    </div>
  )
}

function Services() {
  const posthog = usePostHog()
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const isOpen = open === i
        return (
          <li key={s.title} className="border-b border-line">
            <button type="button" aria-expanded={isOpen} onClick={() => {
                setOpen(isOpen ? -1 : i)
                posthog?.capture('service_toggled', { service: s.title, expanded: !isOpen })
              }} className="group flex w-full items-center gap-6 py-7 text-left">
              <span className="w-10 shrink-0 text-[14px] tabular-nums text-faint">0{i + 1}</span>
              <span className={cx('font-display flex-1 text-[32px] transition-colors sm:text-[44px]', isOpen ? 'text-fg' : 'text-fg/60 group-hover:text-fg')}>{s.title}</span>
              <span className={cx('grid size-10 shrink-0 place-items-center rounded-[12px] border border-line-strong transition-colors duration-300', isOpen && 'border-fg bg-fg text-bg')}>
                <Plus className={cx('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <p className="max-w-xl pb-8 pl-16 text-pretty text-[16px] leading-relaxed text-muted">{s.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

function Education() {
  const facts = [
    [education.gpa, 'GPA out of 4.0'],
    [education.scholarship.replace(' Program', ''), 'Scholarship program'],
    ['Arabic, English', 'Native, very good'],
  ]
  return (
    <div className="relative overflow-hidden rounded-card bg-fg px-6 py-12 text-bg sm:px-12 sm:py-16">
      <div aria-hidden className="pointer-events-none absolute -right-28 -top-28 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgb(27_60_212/0.5),transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-24 size-[320px] rounded-full bg-[radial-gradient(closest-side,rgb(217_85_44/0.28),transparent)]" />
      <div className="relative mx-auto max-w-3xl">
        <p className="text-eyebrow text-bg/50">
          <span className="text-[#8b9bff]">04</span> — Education
        </p>
        <p className="font-display mt-4 text-balance text-[28px] leading-[1.15] sm:text-[40px]">{education.degree}</p>
        <p className="mt-4 text-[15px] text-bg/70">
          {education.school}, {education.place} · {education.graduation}
        </p>
        <div className="mt-10 grid gap-8 border-t border-bg/15 pt-8 sm:grid-cols-3">
          {facts.map(([value, label]) => (
            <div key={label}>
              <p className="font-display text-[22px] leading-tight sm:text-[26px]">{value}</p>
              <p className="mt-2 text-[13px] text-bg/55">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
