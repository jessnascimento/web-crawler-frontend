import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { roleLabel } from '../utils/roles'

export default function AppLayout({ items, children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function exit() {
    logout()
    navigate('/')
  }

  const accountName = user.marketName || user.name
  const accountKind = roleLabel(user.role)

  return (
    <div className="app-frame">
      <aside className="side">
        <div>
          <p className="side-brand">Precifica</p>
          <p className="side-user">
            <strong>{accountName}</strong>
            <span>{accountKind}</span>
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
