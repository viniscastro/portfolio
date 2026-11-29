import { useState, type ComponentType, type SVGProps } from 'react'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { ArrowUpRight, Check, Copy, GitHub, LinkedIn, Mail, WhatsApp } from './Icons'
import { contacts } from '../data'
import { trackSpotlight } from '../hooks'

const icons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  'E-mail': Mail,
  WhatsApp,
  LinkedIn,
  GitHub,
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const email = contacts.find((contact) => contact.title === 'E-mail')
  const others = contacts.filter((contact) => contact !== email)

  const copyEmail = async () => {
    if (!email) return
    try {
      await navigator.clipboard.writeText(email.value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = email.href
    }
  }

  return (
    <section id="contato" className="relative py-24 md:py-32">
      <Container>
        <Reveal>
          <div
            onPointerMove={trackSpotlight}
            className="card spotlight relative overflow-hidden px-5 py-12 text-center sm:px-12 sm:py-14 md:py-20"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] max-w-[120%] -translate-x-1/2 rounded-full bg-accent/25 blur-[100px]"
            />

            <h2 className="relative mx-auto mb-5 max-w-[16ch] text-[clamp(2.25rem,5.5vw,4rem)] font-extrabold leading-[1] tracking-[-0.035em] text-fg">
              Vamos conversar?
            </h2>
            <p className="relative mx-auto mb-10 max-w-[32rem] text-lg leading-relaxed text-muted">
              Estou aberto a novas oportunidades na área de desenvolvimento. Mande uma mensagem e
              respondo o quanto antes.
            </p>

            {email && (
              <div className="relative mb-12 flex flex-wrap items-center justify-center gap-3">
                <a href={email.href} className="btn btn-primary">
                  <Mail />
                  Enviar e-mail
                </a>
                <button type="button" onClick={copyEmail} className="btn btn-ghost" aria-live="polite">
                  {copied ? <Check className="text-[#4ade80]" /> : <Copy />}
                  {copied ? 'E-mail copiado' : email.value}
                </button>
              </div>
            )}

            <ul className="relative mx-auto grid max-w-[44rem] gap-3 sm:grid-cols-3">
              {others.map((contact) => {
                const Icon = icons[contact.title] ?? ArrowUpRight
                return (
                  <li key={contact.title}>
                    <a
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-line bg-bg/40 px-4 py-3.5 text-left no-underline transition-colors duration-300 hover:border-accent/60 hover:bg-accent/10"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent-soft">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-fg">{contact.title}</span>
                        <span className="block truncate text-xs text-muted">{contact.value}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
