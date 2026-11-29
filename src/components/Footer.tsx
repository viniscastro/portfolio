import { Container } from './Container'

export function Footer() {
  return (
    <footer className="border-t border-line/70 py-8 text-sm text-muted">
      <Container className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Vinícius Silva Castro</p>
        <a href="#inicio" className="text-muted no-underline transition-colors hover:text-fg">
          Voltar ao topo
        </a>
      </Container>
    </footer>
  )
}
