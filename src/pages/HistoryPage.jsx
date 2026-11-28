import { Link } from 'react-router-dom'
import { products, purchases } from '../data/mock'
import { cheapest, money } from '../utils/format'

export default function HistoryPage() {
  return (
    <section>
      <header className="page-head">
        <h1>Histórico de compras</h1>
        <p>Compare o que você pagou com o menor preço que o crawler encontrou agora.</p>
      </header>
      <section className="panel">
        <ul className="history-list">
          {purchases.map((purchase) => {
            const product = products.find((item) => item.id === purchase.productId)
            const current = product ? cheapest(product.markets).price : purchase.paid
            const saved = purchase.paid - current
            return (
              <li key={purchase.id}>
                <div>
                  <strong>{product?.name}</strong>
                  <small>
                    {purchase.date} · {purchase.store}
                  </small>
                </div>
                <div className="price">
                  <strong>{money(purchase.paid)}</strong>
                  <small>pago na época</small>
                </div>
                <div className="price">
                  <strong>{money(current)}</strong>
                  <small className={saved > 0 ? 'trend-ok' : 'trend-up'}>
                    {saved > 0 ? `${money(saved)} mais barato hoje` : 'preço atual maior'}
                  </small>
                </div>
                <Link to={`/consumidor/produto/${purchase.productId}`}>Ver comparação</Link>
              </li>
            )
          })}
        </ul>
      </section>
    </section>
  )
}
