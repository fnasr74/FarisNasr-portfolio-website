import { usePostHog } from '@posthog/react'
import { ArrowUpRight } from 'lucide-react'

import { site } from '../../data/site'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

export function Footer() {
  const time = useLocalTime()
  const posthog = usePostHog()
  const trackContact = (channel: string, location: string) =>
    posthog?.capture('contact_link_clicked', { channel: channel.toLowerCase(), location })

  const rows = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'Phone', value: site.phone, href: 'tel:+201015719391' },
    { label: 'GitHub', value: 'github.com/fnasr74', href: site.github },
    { label: 'Instagram', value: '@farisnasr74', href: 'https://www.instagram.com/farisnasr74/' },
  ]

  return (
    <footer id="contact" className="mt-20 border-t border-line sm:mt-28">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <Lines as="h2" className="font-display text-[clamp(48px,8vw,120px)]" lines={['Let’s build', <>something <span className="text-accent">real</span></>]} />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Magnetic>
                <a href={`mailto:${site.email}`} onClick={() => trackContact('email', 'footer_cta')} className="inline-flex h-12 items-center gap-2 rounded-control bg-fg px-6 text-[15px] font-medium text-bg transition-colors hover:bg-[#2b2925]">
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <p className="text-[14px] text-muted">
                {site.available ? 'Open to work in software, data or frontend' : 'Not looking right now'}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="rounded-card border border-line p-8">
              <p className="text-eyebrow text-faint">Direct</p>
              <ul className="mt-4 divide-y divide-line">
                {rows.map((row) => (
                  <li key={row.label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="text-[12.5px] uppercase tracking-[0.12em] text-faint">{row.label}</span>
                    <a href={row.href} onClick={() => trackContact(row.label, 'footer_directory')} className="link-draw flex min-h-11 items-center gap-1 text-[15px] text-fg">
                      {row.value}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13.5px] leading-relaxed text-muted">Email is the surest way to reach me. I usually answer within a day.</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 border-t border-line pt-8 text-[14px] sm:mt-20 sm:grid-cols-3 sm:gap-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} onClick={() => trackContact(s.label, 'footer_socials')} className="link-draw inline-flex min-h-11 items-center text-muted transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-faint sm:text-center">
            {site.location}, {time}
          </p>
          <p className="text-faint sm:text-right">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
