import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { money } from '../utils/format'

export default function AlertsPage() {
  const { alerts, toggleAlert } = useAuth()

  return (
    <section>
      <header className="page-head">
        <h1>Meus alertas</h1>
        <p>O Precifica avisa quando o menor preço coletado chega no valor que você escolheu.</p>
      </header>
      <section className="panel">
        {alerts.length === 0 && (
          <p className="empty">
            Você ainda não criou alertas. Abra um produto e use “Criar alerta quando preço cair”.
          </p>
        )}
        <ul className="alert-list">
          {alerts.map((alert) => (
            <li key={alert.id} className={alert.active ? 'alert-row' : 'alert-row paused'}>
              <div>
                <strong>{alert.productName}</strong>
                <small>Avisar abaixo de {money(alert.targetPrice)}</small>
              </div>
              <span className={alert.active ? 'tag' : 'tag muted'}>
                {alert.active ? 'Ativo' : 'Pausado'}
              </span>
              <Link to={`/consumidor/produto/${alert.productId}`}>Ver preço</Link>
              <button type="button" className="btn ghost" onClick={() => toggleAlert(alert.id)}>
                {alert.active ? 'Pausar' : 'Reativar'}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
