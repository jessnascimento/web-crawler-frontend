import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SearchIcon } from '../components/Icons'
import { monthSavings, monitoredCount, products } from '../data/mock'
import { useAuth } from '../context/AuthContext'
import { usePersona } from '../hooks/usePersona'
import { cheapest, firstName, money } from '../utils/format'

export default function ConsumerHome() {
  const { alerts } = useAuth()
  const { persona } = usePersona('consumidor')
  const [query, setQuery] = useState('')
  const activeAlerts = alerts.filter((alert) => alert.active).length

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return products.filter((product) => product.highlight)
    return products.filter((product) => product.name.toLowerCase().includes(term))
  }, [query])

  return (
    <section>
      <header className="page-head">
        <h1>Olá, {firstName(persona.name)}</h1>
        <p>Aqui estão os produtos que você acompanha e as melhores oportunidades do momento.</p>
      </header>

      <label className="search">
        <SearchIcon />
        <input
          value={query}
          placeholder="Buscar um produto para comparar preços..."
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      <div className="stats">
        <article className="stat">
          <span>Produtos que você monitora</span>
          <strong>{monitoredCount}</strong>
        </article>
        <article className="stat">
          <span>Economia estimada este mês</span>
          <strong className="money">{money(monthSavings)}</strong>
          <small>+ 6,5% vs. mês anterior</small>
        </article>
        <article className="stat">
          <span>Alertas ativos</span>
          <strong>{activeAlerts}</strong>
        </article>
      </div>

      <section className="panel">
        <h2>Seus produtos acompanhados</h2>
        {visible.length === 0 && <p className="empty">Nenhum produto encontrado para essa busca.</p>}
        <ul className="product-list">
          {visible.map((product) => {
            const best = cheapest(product.markets)
            return (
              <li key={product.id} className="product">
                <span className="thumb" style={{ background: product.tone }} />
                <div>
                  <strong>{product.name}</strong>
                  <small>Menor preço em {best.name}</small>
                </div>
                <div className="price">
                  <strong>{money(best.price)}</strong>
                  <small className={product.trend.type === 'up' ? 'trend-up' : 'trend-ok'}>
                    {product.trend.label}
                  </small>
                </div>
                <Link className="linkish" to={`/consumidor/produto/${product.id}`}>
                  Ver comparação
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </section>
  )
}
