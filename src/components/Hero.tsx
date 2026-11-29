import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Container } from './Container'
import { ArrowRight, GitHub, LinkedIn, MapPin } from './Icons'
import { usePrefersReducedMotion } from '../hooks'

type Token = { t: string; c?: string }

const K = 'text-accent-soft' // palavra-chave
const P = 'text-fg' // propriedade
const S = 'text-[#7ee2b8]' // string
const C = 'text-muted' // pontuação

const head: Token[][] = [
  [{ t: 'const ', c: K }, { t: 'vinicius', c: P }, { t: ' = {', c: C }],
  [{ t: '  cargo', c: P }, { t: ': ', c: C }, { t: "'Desenvolvedor de Software'", c: S }, { t: ',', c: C }],
  [{ t: '  formacao', c: P }, { t: ': ', c: C }, { t: "'ADS — IFPE, 5º período'", c: S }, { t: ',', c: C }],
]

const interesse: Token[] = [
  { t: '  interesse', c: P },
  { t: ': ', c: C },
  { t: "'IA aplicada ao desenvolvimento'", c: S },
  { t: ',', c: C },
]

const close: Token[][] = [
  [{ t: '  disponivel', c: P }, { t: ': ', c: C }, { t: 'true', c: K }, { t: ',', c: C }],
  [{ t: '}', c: C }],
]

// Telas largas: stack em uma linha
const wideLines: Token[][] = [
  ...head,
  [
    { t: '  stack', c: P },
    { t: ': [', c: C },
    { t: "'Python'", c: S },
    { t: ', ', c: C },
    { t: "'Java'", c: S },
    { t: ', ', c: C },
    { t: "'TypeScript'", c: S },
    { t: ', ', c: C },
    { t: "'React'", c: S },
    { t: '],', c: C },
  ],
  interesse,
  ...close,
]

// Celular: stack quebrada em várias linhas para caber sem rolagem
const compactLines: Token[][] = [
  ...head,
  [{ t: '  stack', c: P }, { t: ': [', c: C }],
  [{ t: "    'Python'", c: S }, { t: ', ', c: C }, { t: "'Java'", c: S }, { t: ',', c: C }],
  [{ t: "    'TypeScript'", c: S }, { t: ', ', c: C }, { t: "'React'", c: S }, { t: ',', c: C }],
  [{ t: '  ],', c: C }],
  [{ t: '  interesse', c: P }, { t: ':', c: C }],
  [{ t: "    'IA aplicada ao desenvolvimento'", c: S }, { t: ',', c: C }],
  ...close,
]

const countChars = (lines: Token[][]) =>
  lines.reduce((sum, line) => sum + line.reduce((s, tok) => s + tok.t.length, 0) + 1, 0)

function useIsWide() {
  const query = '(min-width: 640px)'
  const [wide, setWide] = useState(() => typeof window === 'undefined' || window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setWide(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return wide
}

function CodeWindow() {
  const reduced = usePrefersReducedMotion()
  const wide = useIsWide()
  const lines = wide ? wideLines : compactLines
  const total = countChars(lines)
  const [count, setCount] = useState(reduced ? total : 0)

  useEffect(() => {
    if (reduced) {
      setCount(total)
      return
    }
    if (count >= total) return
    const delay = count === 0 ? 900 : 10 + Math.random() * 16
    const id = window.setTimeout(() => setCount((value) => Math.min(value + 1, total)), delay)
    return () => window.clearTimeout(id)
  }, [count, reduced, total])

  let remaining = count
  const done = count >= total

  return (
    <div className="code-window overflow-hidden rounded-2xl border border-line bg-[#0f141b]/90 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line bg-white/[0.02] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]/80" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]/80" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 font-mono text-xs text-muted">vinicius.ts</span>
      </div>
      <pre
        className="overflow-hidden px-3 py-5 font-mono text-[0.66rem] leading-6 min-[380px]:px-4 min-[380px]:text-[0.74rem] sm:px-5 sm:text-[0.85rem] sm:leading-7"
        aria-label="Resumo do perfil em formato de código"
      >
        <code>
          {lines.map((line, i) => {
            const visible: Token[] = []
            for (const tok of line) {
              if (remaining <= 0) break
              const slice = tok.t.slice(0, remaining)
              remaining -= slice.length
              visible.push({ t: slice, c: tok.c })
            }
            const lineStarted = visible.length > 0
            const isCursorLine = !done && remaining <= 0 && lineStarted && i < lines.length
            remaining -= 1 // quebra de linha
            return (
              <div key={i} className="flex">
                <span className="mr-5 hidden w-4 shrink-0 select-none text-right text-muted/40 sm:inline">{i + 1}</span>
                <span className="min-w-0 whitespace-pre-wrap break-words">
                  {visible.map((tok, j) => (
                    <span key={j} className={tok.c}>
                      {tok.t}
                    </span>
                  ))}
                  {(isCursorLine || (done && i === lines.length - 1)) && <span className="caret" />}
                </span>
              </div>
            )
          })}
        </code>
      </pre>
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

  return (
    <section
      id="inicio"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32"
    >
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />

      <Container className="relative grid items-center gap-14 lg:gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <p
            className="rise mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pl-3 pr-4 text-sm text-muted"
            style={d(0)}
          >
            <span className="status-dot h-2 w-2 rounded-full bg-[#4ade80]" />
            Aberto a novas oportunidades
          </p>

          <h1
            className="rise mb-5 text-[clamp(2.75rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-fg"
            style={d(100)}
          >
            Vinícius
            <br />
            Silva Castro
          </h1>

          <p className="rise mb-4 text-xl font-medium text-fg/90 md:text-2xl" style={d(200)}>
            Desenvolvedor de Software
          </p>

          <p className="rise mb-9 max-w-[34rem] text-base leading-relaxed text-muted md:text-lg" style={d(300)}>
            Estudante de Análise e Desenvolvimento de Sistemas no IFPE, transformando problemas do
            dia a dia em soluções simples e úteis — de aplicações desktop a sistemas web full stack
            e projetos com IA.
          </p>

          <div className="rise flex flex-wrap items-center gap-3" style={d(400)}>
            <a href="#projetos" className="btn btn-primary">
              Ver projetos
              <ArrowRight className="icon-shift" />
            </a>
            <a href="#contato" className="btn btn-ghost">
              Entrar em contato
            </a>
          </div>

          <div className="rise mt-8 flex flex-wrap items-center gap-x-4 gap-y-2" style={d(500)}>
            <div className="-ml-2.5 flex items-center">
              <a
                href="https://github.com/viniscastro"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-fg"
              >
                <GitHub className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/viniscastro/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-fg"
              >
                <LinkedIn className="h-[18px] w-[18px]" />
              </a>
            </div>
            <span aria-hidden className="h-5 w-px bg-line" />
            <p className="flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="h-4 w-4" />
              Paulista, Pernambuco
            </p>
          </div>
        </div>

        <div className="rise" style={d(450)}>
          <CodeWindow />
        </div>
      </Container>
    </section>
  )
}
