import { Reveal } from './Reveal'
import { Section } from './Section'
import { ArrowUpRight, GitHub } from './Icons'
import { projects } from '../data'
import { trackSpotlight } from '../hooks'

export function Projects() {
  return (
    <Section
      id="projetos"
      title="Projetos"
      subtitle="Do primeiro período até aplicações full stack e projetos com IA."
      alt
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((project, index) => {
          const featured = index < 2
          return (
            <Reveal key={project.title} className={`h-full ${featured ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
              <article
                onPointerMove={trackSpotlight}
                className={`card spotlight group flex h-full flex-col transition-transform duration-300 hover:-translate-y-1 ${
                  featured ? 'p-6 sm:p-8' : 'p-6 sm:p-7'
                }`}
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-soft">
                    {project.badge}
                  </span>
                  <span className="text-xs text-muted">{project.context}</span>
                </div>

                <h3 className={`mb-3 font-bold leading-tight tracking-tight text-fg ${featured ? 'text-2xl md:text-[1.75rem]' : 'text-xl'}`}>
                  {project.title}
                </h3>
                <p className="mb-5 leading-relaxed text-muted">{project.text}</p>

                {project.highlights && (
                  <ul className="mb-6 space-y-2 text-sm text-muted">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-[0.6em] h-1 w-3 shrink-0 rounded-full bg-accent/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex-grow" />

                <div className="mb-6 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center gap-2 border-t border-line/70 pt-5 text-sm font-semibold text-fg no-underline transition-colors hover:text-accent-soft"
                  aria-label={`Ver código de ${project.title} no GitHub`}
                >
                  <GitHub className="h-4 w-4" />
                  Ver código no GitHub
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
