import { useState } from 'react'
import { errorTypeLabel, siteStatusLabel } from '../data/mock'
import { useCrawler } from '../context/CrawlerContext'

const statusClass = {
  ok: 'success',
  duvida: 'running',
  erro: 'failed',
  novo: 'pending',
}

export default function SitesPage() {
  const { sites, doubts, errors, addSite, toggleSite, removeSite } = useCrawler()
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const openDoubts = doubts.filter((item) => item.status === 'open').length
  const openErrors = errors.filter((item) => !item.retry).length

  function submit(event) {
    event.preventDefault()
    const result = addSite(url)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setUrl('')
    setError('')
  }

  return (
    <section>
      <header className="page-head">
        <h1>Sites da coleta</h1>
        <p>Escolha quais lojas o crawler pode visitar. Site pausado fica de fora da próxima rodada.</p>
      </header>

      <div className="stats">
        <article className="stat">
          <span>Sites ativos</span>
          <strong>{sites.filter((site) => site.active).length}</strong>
        </article>
        <article className="stat">
          <span>Dúvidas em aberto</span>
          <strong>{openDoubts}</strong>
        </article>
        <article className="stat">
          <span>Erros sem nova tentativa</span>
          <strong>{openErrors}</strong>
        </article>
      </div>

      <form className="inline-form" onSubmit={submit}>
        <input
          value={url}
          placeholder="https://loja.com.br"
          aria-label="Endereço do site"
          onChange={(event) => setUrl(event.target.value)}
        />
        <button className="btn" type="submit">
          Incluir site
        </button>
      </form>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <section className="panel">
        <h2>Lista autorizada</h2>
        {sites.length === 0 && <p className="empty">Nenhum site na coleta. Inclua o primeiro endereço acima.</p>}
        <ul className="site-list">
          {sites.map((site) => (
            <li key={site.id}>
              <div>
                <strong>{site.domain}</strong>
                <small>
                  {site.url} · última leitura {site.lastChecked}
                </small>
              </div>
              <span className={`status ${site.active ? statusClass[site.lastStatus] : 'pending'}`}>
                {site.active ? siteStatusLabel[site.lastStatus] : 'Pausado'}
              </span>
              <div className="site-actions">
                <button type="button" className="btn ghost" onClick={() => toggleSite(site.id)}>
                  {site.active ? 'Pausar' : 'Ativar'}
                </button>
                <button type="button" className="btn ghost" onClick={() => removeSite(site.id)}>
                  Remover
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
