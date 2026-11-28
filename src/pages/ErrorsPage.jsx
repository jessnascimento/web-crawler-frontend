import { useMemo, useState } from 'react'
import { errorTypeLabel } from '../data/mock'
import { useCrawler } from '../context/CrawlerContext'

const filters = [
  { id: 'todos', label: 'Todos' },
  { id: 'timeout', label: 'Tempo esgotado' },
  { id: 'bloqueio', label: 'Bloqueio' },
  { id: 'http', label: 'Página inválida' },
  { id: 'rede', label: 'Falha de rede' },
]

export default function ErrorsPage() {
  const { errors, retryError } = useCrawler()
  const [filter, setFilter] = useState('todos')
  const visible = useMemo(() => {
    if (filter === 'todos') return errors
    return errors.filter((item) => item.type === filter)
  }, [errors, filter])

  return (
    <section>
      <header className="page-head">
        <h1>Erros de acesso</h1>
        <p>Falhas da última tentativa do crawler em cada endereço. Nada aqui interrompe as outras lojas.</p>
      </header>

      <div className="chips">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? 'chip active' : 'chip'}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <section className="panel">
        {visible.length === 0 && <p className="empty">Nenhum erro nesse filtro.</p>}
        <ul className="site-list">
          {visible.map((item) => (
            <li key={item.id}>
              <div>
                <strong>{item.site}</strong>
                <small>
                  {item.url} · {item.when}
                </small>
                <small className="trend-up">{item.message}</small>
              </div>
              <span className="status failed">{errorTypeLabel[item.type]}</span>
              {item.retry ? (
                <span className="status pending">Nova tentativa agendada</span>
              ) : (
                <button type="button" className="btn ghost" onClick={() => retryError(item.id)}>
                  Tentar de novo
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
