import { Reveal } from './Reveal'
import { Section } from './Section'
import { skillGroups } from '../data'

export function Skills() {
  return (
    <Section
      id="habilidades"
      title="Habilidades"
      subtitle="Tecnologias e práticas que uso no dia a dia dos meus projetos."
      alt
    >
      <div className="divide-y divide-line/70 border-y border-line/70">
        {skillGroups.map((group) => (
          <Reveal key={group.title}>
            <div className="group grid gap-4 py-7 transition-colors duration-300 md:grid-cols-[16rem_1fr] md:items-center md:gap-10">
              <h3 className="flex items-center gap-3 text-lg font-bold text-fg">
                <span className="h-2 w-2 rounded-full bg-line transition-colors duration-300 group-hover:bg-accent" />
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li key={item} className="skill-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
