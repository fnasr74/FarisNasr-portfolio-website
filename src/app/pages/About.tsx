import { usePostHog } from '@posthog/react'
import { ArrowUpRight } from 'lucide-react'

import { certifications, education, experience, projects, site, softSkills } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'

export function About() {
  const posthog = usePostHog()
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-32">
      <Lines as="h1" className="font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={['Data integration,', 'Java and', 'the web']} />
      <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Parallax src="/images/desk.webp" alt="Breadboard, Arduino and circuit sketches on a desk" className="aspect-[3/4] rounded-image" strength={6} />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} onClick={() => posthog?.capture('contact_link_clicked', { channel: s.label.toLowerCase(), location: 'about_socials' })} className="link-draw inline-flex items-center gap-1 text-muted hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>
              I'm Faris Nasr, a computer science student at {education.school} in {education.place}. I came to programming through hardware — an Arduino, a handful of sensors, and the problem of getting a heartbeat onto a screen — and stayed for the software underneath.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              In July 2026 I did a four-week IT internship at Ezz Elarab Automotive Group, on automation data integration. I wrote Python workflows in Google Colab that cleaned, translated and standardised vehicle-traffic data, classified records as REEV, hybrid or unknown, and filtered the rows that would only pollute the result. The output went into MySQL and SQLite, and into Excel reports that someone else could read.
            </p>
            <p>
              In parallel I have built desktop applications in Java with real relational databases behind them, and spent a lot of time in SQL: designing tables, writing PL/SQL procedures, and handling the exceptions that turn up when the data doesn't look the way you expected. On the web side I build pages in Webflow, and in Next.js with TypeScript and Tailwind CSS.
            </p>
            <p>
              I like systems you can hold and check. A dataset where the counts agree. A device that runs off a battery and reports a temperature. A quiz that grades itself from a database. I'm looking for a role in software development, data integration or frontend work, where that instinct is useful.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-12 sm:mt-16">
            <h2 className="text-eyebrow text-faint">Experience and education</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {experience.map((e) => (
                <li key={e.title} className="grid gap-1 py-5 sm:grid-cols-[160px_1fr]">
                  <span className="text-[14px] tabular-nums text-faint">{e.period}</span>
                  <span>
                    <span className="block text-[16px] font-medium">{e.title}</span>
                    <span className="block text-[14.5px] text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2} className="mt-12 grid grid-cols-3 gap-4 sm:mt-16 sm:gap-6">
            {[
              [education.gpa.replace(' / 4.0', ''), 'GPA out of 4.0'],
              [String(projects.length).padStart(2, '0'), 'projects built'],
              ['2029', 'expected graduation'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-[44px] leading-none sm:text-[60px]">{value}</p>
                <p className="mt-2 text-[13px] text-muted">{label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.25} className="mt-12 sm:mt-16">
            <h2 className="text-eyebrow text-faint">Certificates and training</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-2 border-t border-line pt-4 text-[14.5px] text-muted sm:grid-cols-2">
              {certifications.map((c) => (
                <li key={c} className="flex gap-3">
                  <span aria-hidden className="mt-[0.55em] size-1 shrink-0 rounded-full bg-warm/70" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3} className="mt-12 border-t border-line pt-6 text-[15px] leading-relaxed text-muted sm:mt-16">
            <p>
              {education.scholarship}. Languages: {education.languages}.
            </p>
            <p className="mt-2">{softSkills.join(' · ')}</p>
            <a href={site.github} onClick={() => posthog?.capture('contact_link_clicked', { channel: 'github', location: 'about_footer' })} className="link-draw mt-4 inline-flex items-center gap-1 text-[15px] font-medium text-fg">
              Code on GitHub
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
