import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { HorizontalBars, LineChart } from '../components/Charts'
import { products } from '../data/mock'
import { useAuth } from '../context/AuthContext'
import { cheapest, money } from '../utils/format'

export default function ProductPage() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  const { alerts, addAlert } = useAuth()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState('')
  const [created, setCreated] = useState(false)
  const [target, setTarget] = useState('')

  useEffect(() => {
    const current = products.find((item) => item.id === id)
    setOpen(false)
    setCreated(false)
    setError('')
    if (!current) return
    const suggested = Math.max(0.5, Math.round(cheapest(current.markets).price * 0.95 * 100) / 100)
    setTarget(String(suggested).replace('.', ','))
  }, [id])

  if (!product) {
    return (
      <section className="panel">
        <p className="empty">Produto não encontrado.</p>
        <Link to="/consumidor">Voltar ao painel</Link>
      </section>
    )
  }

  const ranked = [...product.markets].sort((a, b) => a.price - b.price)
  const existing = alerts.find((alert) => alert.productId === product.id && alert.active)

  function submit(event) {
    event.preventDefault()
    const value = Number(String(target).replace(',', '.'))
    if (!Number.isFinite(value) || value <= 0) {
      setError('Informe um preço alvo válido.')
      return
    }
    addAlert({
      productId: product.id,
      productName: product.name,
      targetPrice: value,
    })
    setError('')
    setCreated(true)
    setOpen(false)
  }

  return (
    <section>
      <Link className="back" to="/consumidor">
        ← Voltar ao painel
      </Link>
      <header className="page-head product-title">
        <span className="thumb lg" style={{ background: product.tone }} />
        <div>
          <h1>{product.name}</h1>
          <p>Mercados comparados e a tendência do preço.</p>
        </div>
      </header>

      <div className="split">
        <article className="panel">
          <h2>Comparativo entre mercados</h2>
          <HorizontalBars items={ranked} />
          <p className="note">{product.note}</p>
        </article>
        <article className="panel">
          <h2>Histórico e tendência de preço</h2>
          <LineChart
            labels={product.history.labels}
            series={[
              { name: 'Melhor preço', color: '#3a1468', values: product.history.best },
              { name: 'Média', color: '#ff2f86', values: product.history.average, dashed: true },
            ]}
          />
          <p className="note">{product.insight}</p>
          {existing || created ? (
            <p className="alert-ok">
              Alerta ativo
              {existing ? `: avisar abaixo de ${money(existing.targetPrice)}` : ''}.
            </p>
          ) : (
            <div className="alert-action">
              <button type="button" className="btn slim" onClick={() => setOpen((value) => !value)}>
                Criar alerta quando preço cair
              </button>
              {open && (
                <form className="alert-form" onSubmit={submit}>
                  <label className="field">
                    <span>Avisar quando ficar abaixo de</span>
                    <input value={target} onChange={(event) => setTarget(event.target.value)} inputMode="decimal" />
                    {error && <em>{error}</em>}
                  </label>
                  <button className="btn" type="submit">
                    Salvar alerta
                  </button>
                </form>
              )}
            </div>
          )}
        </article>
      </div>
    </section>
  )
}
