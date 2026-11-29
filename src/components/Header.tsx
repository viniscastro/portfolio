import { useEffect, useState } from 'react'
import { useActiveSection } from '../hooks'

const links: { id: string; label: string }[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'experiencia', label: 'Trajetória' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
]

const ids = links.map((link) => link.id)

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const active = useActiveSection(ids)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > 24)
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-[100] px-4 pt-3 md:pt-4">
      <nav
        className={`relative mx-auto flex h-14 max-w-[1080px] items-center justify-between rounded-full border px-5 transition-all duration-500 ${
          scrolled
            ? 'border-line bg-bg/75 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-fg no-underline"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-dark text-sm text-white shadow-[0_6px_18px_-6px_rgba(168,85,247,0.8)] transition-transform duration-300 group-hover:rotate-[-6deg]">
            VC
          </span>
          <span className="hidden whitespace-nowrap sm:inline">Vinícius Castro</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative block rounded-full px-3.5 py-1.5 text-sm font-medium no-underline transition-colors duration-300 ${
                    isActive ? 'bg-accent/15 text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <a href="#contato" className="btn btn-primary btn-sm hidden lg:inline-flex">
          Fale comigo
        </a>

        <button
          type="button"
          className="flex cursor-pointer flex-col gap-[5px] rounded-md border-none bg-transparent p-2 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          <span
            className={`h-0.5 w-6 bg-fg transition-transform duration-300 ${
              open ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span className={`h-0.5 w-6 bg-fg transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
          <span
            className={`h-0.5 w-6 bg-fg transition-transform duration-300 ${
              open ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>

        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-6 -bottom-px h-px origin-left bg-gradient-to-r from-accent to-accent-soft transition-opacity duration-300"
          style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
        />
      </nav>

      <div
        id="menu-mobile"
        className={`fixed inset-0 top-0 -z-10 bg-bg/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <ul className="flex h-full flex-col justify-center gap-2 px-8">
          {links.map((link, index) => (
            <li
              key={link.id}
              className={`transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              style={{ transitionDelay: open ? `${index * 50}ms` : '0ms' }}
            >
              <a
                href={`#${link.id}`}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`block py-2 font-display text-4xl font-bold no-underline ${
                  active === link.id ? 'text-accent' : 'text-fg'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
