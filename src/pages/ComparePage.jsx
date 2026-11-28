import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SearchIcon } from '../components/Icons'
import { products } from '../data/mock'
import { cheapest, money } from '../utils/format'

export default function ComparePage() {
  const [query, setQuery] = useState('')
  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return products
    return products.filter((product) => product.name.toLowerCase().includes(term))
  }, [query])

  return (
    <section>
      <header className="page-head">
        <h1>Comparar preços</h1>
        <p>Escolha um produto para ver as lojas lado a lado e a tendência da coleta.</p>
      </header>
      <label className="search">
        <SearchIcon />
        <input
          value={query}
          placeholder="Buscar um produto para comparar preços..."
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <section className="panel">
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
