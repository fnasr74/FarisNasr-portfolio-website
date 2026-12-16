import { useEffect } from 'react'
import { usePostHog } from '@posthog/react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, projects } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'

const ease = [0.22, 1, 0.36, 1] as const

export function Work() {
  const posthog = usePostHog()
  const { slug } = useParams()
  const project = slug ? bySlug(slug) : undefined
  const projectFound = Boolean(project)
  useEffect(() => {
    if (!projectFound) posthog?.logger.warn('unknown project slug requested, redirecting home', { route: '/work/:slug' })
  }, [projectFound, posthog])
  if (!project) return <Navigate to="/" replace />
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-32">
      <Link to="/#work" className="inline-flex h-9 items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" />
        All work
      </Link>

      <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Lines as="h1" className="font-display text-[clamp(40px,10vw,140px)]" lines={[project.title]} />
        <Reveal delay={0.2} className="max-w-md text-pretty text-[17px] leading-relaxed text-muted lg:pb-4">
          {project.summary}
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease }}
        className="mt-10 overflow-hidden rounded-image border border-line"
        style={{ background: project.tint }}
      >
        <Parallax src={project.cover} alt={project.title} className="aspect-[16/10] sm:aspect-[16/9]" strength={5} />
      </motion.div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-24 sm:mt-16">
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 text-[14px] lg:grid-cols-1">
            {[
              ['Context', project.client],
              ['Year', project.year],
              ['My part', project.role.join(', ')],
              ['Built with', project.deliverables.join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-line pt-3">
                <dt className="text-muted">{label}</dt>
                <dd className="mt-1 text-fg">{value}</dd>
              </div>
            ))}
            {(project.link || project.repo) && (
              <div className="flex flex-wrap gap-3 border-t border-line pt-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener"
                    onClick={() => posthog?.capture('project_external_link_clicked', { project_slug: project.slug, link_type: 'live_site' })}
                    className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-control bg-fg px-5 text-[14px] font-medium text-bg transition-colors hover:bg-[#2b2925]"
                  >
                    {project.linkLabel ?? 'See the live site'}
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener"
                    onClick={() => posthog?.capture('project_external_link_clicked', { project_slug: project.slug, link_type: 'repo' })}
                    className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-control border border-line-strong px-5 text-[14px] font-medium text-fg transition-colors hover:bg-surface-2"
                  >
                    <svg viewBox="0 0 16 16" aria-hidden className="size-4 fill-current">
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                    </svg>
                    View the code
                  </a>
                )}
              </div>
            )}
          </dl>
        </Reveal>
        <div className="max-w-2xl">
          {project.body.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={`text-pretty leading-relaxed text-fg/90 ${i === 0 ? 'font-display text-[28px] leading-[1.2] sm:text-[36px]' : 'mt-6 text-[17px] text-muted'}`}>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6">
        {project.gallery.map((src, i) => (
          <Reveal key={src} delay={i * 0.1}>
            <div className={`image-frame rounded-image ${project.galleryAspect === 'wide' ? 'aspect-[16/10]' : 'aspect-[4/3]'}`} style={{ background: project.tint }}>
              <img src={src} alt="" loading="lazy" className="size-full object-cover" />
            </div>
          </Reveal>
        ))}
      </div>

      <Link to={`/work/${next.slug}`} className="group mt-20 block border-t border-line pt-8 sm:mt-32 sm:pt-10">
        <p className="text-eyebrow text-faint">Next project</p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(44px,8vw,120px)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">{next.title}</h2>
          <span className="image-frame hidden aspect-[4/3] w-[260px] shrink-0 rounded-[20px] sm:block" style={{ background: next.tint }}>
            <img src={next.cover} alt="" className="size-full rounded-image object-cover transition-transform duration-700 group-hover:scale-105" />
          </span>
        </div>
      </Link>
    </article>
  )
}
