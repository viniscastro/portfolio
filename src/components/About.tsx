import { Reveal } from './Reveal'
import { Section } from './Section'

const info = [
  { label: 'Formação', value: 'ADS — IFPE, 5º período' },
  { label: 'Conclusão prevista', value: 'Julho de 2027' },
  { label: 'Foco', value: 'Desenvolvimento de software e IA aplicada' },
  { label: 'Idiomas', value: 'Inglês básico (Prolinfo/UPE)' },
  { label: 'Localização', value: 'Paulista – PE, Brasil' },
]

export function About() {
  return (
    <Section id="sobre" title="Sobre mim" subtitle="Um pouco sobre quem sou e como trabalho.">
      <div className="grid items-start gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <Reveal>
          <p className="mb-8 font-display text-2xl font-semibold leading-snug tracking-tight text-fg md:text-[1.75rem]">
            Gosto de transformar problemas do dia a dia em soluções simples e úteis.
          </p>
          <div className="max-w-[38rem] space-y-5 leading-relaxed text-muted">
            <p>
              Sou estudante de Análise e Desenvolvimento de Sistemas no IFPE, no 5º período. Desde o
              1º período desenvolvo projetos em Python, Java, TypeScript e React — de aplicações
              desktop a sistemas web full stack, com bancos de dados, APIs e Docker.
            </p>
            <p>
              Trabalho bem em equipe, com Scrum e Git, e também de forma independente: já entreguei
              projetos em dupla, em grupo e sozinho. Aprendo rápido, gosto de resolver problemas e
              tenho interesse em IA aplicada ao desenvolvimento.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <dl className="card divide-y divide-line/70 px-6">
            {info.map((item) => (
              <div key={item.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="shrink-0 text-sm text-muted">{item.label}</dt>
                <dd className="font-medium text-fg sm:text-right">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
