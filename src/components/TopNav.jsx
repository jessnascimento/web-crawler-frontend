import { NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Login', on: (path) => path === '/' },
  { to: '/cadastro', label: 'Cadastro', on: (path) => path.startsWith('/cadastro') },
  {
    to: '/consumidor',
    label: 'Painel do consumidor',
    on: (path) => path.startsWith('/consumidor') && !path.includes('/produto'),
  },
  {
    to: '/consumidor/produto/arroz',
    label: 'Comparativo de produto',
    on: (path) => path.includes('/produto'),
  },
  { to: '/mercado', label: 'Painel do mercado', on: (path) => path.startsWith('/mercado') },
]

export default function TopNav() {
  const { pathname } = useLocation()

  return (
    <header className="proto-nav">
      <span className="proto-label">Protótipo — telas</span>
      <nav className="proto-links" aria-label="Telas do protótipo">
        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            className={link.on(pathname) ? 'proto-link active' : 'proto-link'}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
