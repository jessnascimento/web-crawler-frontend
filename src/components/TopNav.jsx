import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', label: 'Login', on: (path) => path === '/' },
  { to: '/cadastro', label: 'Cadastro', on: (path) => path.startsWith('/cadastro') },
]

export default function TopNav() {
  const { user } = useAuth()
  const { pathname } = useLocation()

  if (user) return null

  return (
    <header className="proto-nav">
      <nav className="proto-links" aria-label="Acesso">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={link.on(pathname) ? 'proto-link active' : 'proto-link'}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
