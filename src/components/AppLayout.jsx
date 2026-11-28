import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AppLayout({ persona, preview, items, children }) {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function exit() {
    logout()
    navigate('/')
  }

  const accountName = persona.marketName || persona.name
  const accountKind = persona.role === 'mercado' ? 'Mercado · CNPJ' : 'Consumidor · CPF'

  return (
    <div className="app-frame">
      <aside className="side">
        <div>
          <p className="side-brand">Precifica</p>
          <p className="side-user">
            <strong>{accountName}</strong>
            <span>{accountKind}</span>
            {preview && <span>Visualizando protótipo</span>}
          </p>
        </div>
        <nav aria-label="Menu do painel">
          {items.map((item) => {
            const active = item.match ? item.match(pathname) : pathname === item.to
            return (
              <NavLink key={item.to} to={item.to} className={active ? 'side-link active' : 'side-link'}>
                {item.icon}
                {item.label}
              </NavLink>
            )
          })}
        </nav>
        <button type="button" className="side-logout" onClick={exit}>
          Sair
        </button>
      </aside>
      <div className="main">{children}</div>
    </div>
  )
}
