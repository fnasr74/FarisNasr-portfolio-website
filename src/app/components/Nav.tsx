import { usePostHog } from '@posthog/react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

export function useLocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.timezone }).format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

const links = [
  { to: '/#work', label: 'Work' },
  { to: '/about', label: 'About' },
]

export function Nav() {
  const time = useLocalTime()
  const posthog = usePostHog()
  const location = useLocation()
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 120)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const link = (to: string, label: string) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        cx(
          'link-draw py-1 text-[14px] transition-colors',
          isActive || (to !== '/' && location.pathname.startsWith(to)) ? 'text-fg' : 'text-muted hover:text-fg',
        )
      }
    >
      {label}
    </NavLink>
  )

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 border-b border-line bg-bg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hidden && !open && '-translate-y-full',
      )}
    >
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex h-11 items-center text-[14px] font-medium tracking-[-0.01em]">
          {site.name}
        </Link>

        <nav className="hidden items-center gap-6 sm:flex">
          {link('/#work', 'Work')}
          {link('/about', 'About')}
          <a href={site.cv} target="_blank" rel="noopener" onClick={() => posthog?.capture('cv_link_clicked', { location: 'nav' })} className="link-draw py-1 text-[14px] text-muted transition-colors hover:text-fg">
            CV
          </a>
          <a href={`mailto:${site.email}`} onClick={() => posthog?.capture('contact_link_clicked', { channel: 'email', location: 'nav' })} className="link-draw py-1 text-[14px] text-muted transition-colors hover:text-fg">
            Contact
          </a>
          <span className="hidden text-[12.5px] tabular-nums text-faint md:inline">
            {site.location} {time}
          </span>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-control border border-line-strong text-fg transition-colors active:bg-surface-2 sm:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease }}
            className="overflow-hidden border-t border-line bg-bg sm:hidden"
          >
            <div className="px-5 pb-6 pt-2">
              <ul className="flex flex-col">
                {links.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between border-b border-line py-4 text-[17px]"
                    >
                      {item.label}
                      <ArrowUpRight className="size-4 text-faint" />
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={site.cv}
                    target="_blank"
                    rel="noopener"
                    onClick={() => {
                      posthog?.capture('cv_link_clicked', { location: 'nav_mobile' })
                      setOpen(false)
                    }}
                    className="flex items-center justify-between border-b border-line py-4 text-[17px]"
                  >
                    CV
                    <ArrowUpRight className="size-4 text-faint" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    onClick={() => {
                      posthog?.capture('contact_link_clicked', { channel: 'email', location: 'nav_mobile' })
                      setOpen(false)
                    }}
                    className="flex items-center justify-between border-b border-line py-4 text-[17px]"
                  >
                    Contact
                    <ArrowUpRight className="size-4 text-faint" />
                  </a>
                </li>
              </ul>
              <a
                href={`mailto:${site.email}`}
                onClick={() => posthog?.capture('contact_link_clicked', { channel: 'email', location: 'nav_mobile_cta' })}
                className="mt-5 flex h-12 items-center justify-center gap-2 rounded-control bg-fg px-4 text-[15px] font-medium text-bg active:bg-[#2b2925]"
              >
                {site.email}
                <ArrowUpRight className="size-4" />
              </a>
              <p className="mt-4 text-[12.5px] tabular-nums text-faint">
                {site.location} · {time}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
