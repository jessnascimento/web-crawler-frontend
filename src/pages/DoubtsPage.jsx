import { useState } from 'react'
import { useCrawler } from '../context/CrawlerContext'

function DoubtCard({ doubt, onResolve }) {
  const [selected, setSelected] = useState(doubt.choice || '')

  return (
    <article className="panel doubt-card">
      <p className="kicker">{doubt.site}</p>
      <h2>{doubt.question}</h2>
      <p className="note">{doubt.url}</p>
      <div className="choice-list">
        {doubt.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={selected === option.id ? 'type-card active' : 'type-card'}
            onClick={() => setSelected(option.id)}
          >
            <strong>{option.label}</strong>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="btn slim"
        disabled={!selected}
        onClick={() => onResolve(doubt.id, selected)}
      >
        Confirmar escolha
      </button>
    </article>
  )
}

export default function DoubtsPage() {
  const { doubts, resolveDoubt } = useCrawler()
  const open = doubts.filter((item) => item.status === 'open')
  const resolved = doubts.filter((item) => item.status === 'resolved')

  return (
    <section>
      <header className="page-head">
        <h1>Dúvidas do crawler</h1>
        <p>Quando a coleta encontra mais de uma leitura possível, a decisão fica com você.</p>
      </header>

      {open.length === 0 && <p className="empty panel">Nenhuma dúvida em aberto.</p>}
      {open.map((doubt) => (
        <DoubtCard key={doubt.id} doubt={doubt} onResolve={resolveDoubt} />
      ))}

      {resolved.length > 0 && (
        <section className="panel">
          <h2>Decisões já tomadas</h2>
          <ul className="site-list">
            {resolved.map((doubt) => {
              const chosen = doubt.options.find((option) => option.id === doubt.choice)
              return (
                <li key={doubt.id}>
                  <div>
                    <strong>{doubt.question}</strong>
                    <small>
                      {doubt.site} · {chosen?.label}
                    </small>
                  </div>
                  <span className="status success">Resolvida</span>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </section>
  )
}
