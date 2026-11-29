import type { ReactNode } from 'react'
import { Container } from './Container'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  title: string
  subtitle?: string
  alt?: boolean
  children: ReactNode
}

export function Section({ id, title, subtitle, alt, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-24 md:py-32 ${alt ? 'border-y border-line/70 bg-bg-alt/60' : ''}`}
    >
      <Container>
        <Reveal className="mb-12 md:mb-16">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em] text-fg">
              {title}
            </h2>
            {subtitle && <p className="max-w-[26rem] text-muted md:text-right">{subtitle}</p>}
          </div>
          <div className="mt-6 h-px bg-gradient-to-r from-accent/60 via-line to-transparent" />
        </Reveal>
        {children}
      </Container>
    </section>
  )
}
