import { useEffect, useRef, useState } from 'react'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { timeline } from '../data'

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = listRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const value = (window.innerHeight * 0.6 - rect.top) / rect.height
      setProgress(Math.max(0, Math.min(1, value)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <Section
      id="experiencia"
      title="Trajetória"
      subtitle="Minha evolução através dos projetos da graduação, do primeiro período até hoje."
    >
      <ol ref={listRef} className="relative mx-auto max-w-[860px]">
        <div aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line md:left-[calc(9rem+7px)]" />
        <div
          aria-hidden
          className="absolute top-2 left-[7px] w-px origin-top bg-gradient-to-b from-accent-soft via-accent to-accent-dark md:left-[calc(9rem+7px)]"
          style={{ height: 'calc(100% - 1rem)', transform: `scaleY(${progress})` }}
        />

        {timeline.map((item, index) => {
          const [period, ...rest] = item.meta.split(' · ')
          const stack = rest.pop() ?? ''
          const team = rest.join(' · ')
          const reached = progress >= (index + 0.3) / timeline.length

          return (
            <li key={item.title} className="relative pb-12 pl-10 last:pb-0 md:pl-0">
              <span
                aria-hidden
                className={`absolute top-1 left-0 h-[15px] w-[15px] rounded-full border transition-all duration-500 md:left-[9rem] ${
                  reached
                    ? 'border-accent bg-accent shadow-[0_0_0_5px_rgba(168,85,247,0.18)]'
                    : 'border-line bg-bg'
                }`}
              />
              <Reveal className="md:grid md:grid-cols-[9rem_1fr] md:gap-0">
                <div className="mb-2 pt-0.5 text-sm font-semibold text-accent-soft md:mb-0 md:pr-8 md:text-right">
                  {period}
                </div>

                <div className="md:pl-10">
                  <h3 className="mb-1 text-xl font-bold text-fg">{item.title}</h3>
                  {team && <p className="mb-3 text-sm text-muted">{team[0].toUpperCase() + team.slice(1)}</p>}
                  <p className="mb-4 max-w-[36rem] leading-relaxed text-muted">{item.text}</p>
                  <div className="flex flex-wrap gap-2">
                    {stack.split(', ').map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
