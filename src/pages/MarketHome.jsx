import { useMemo, useState } from 'react'
import { SearchIcon } from '../components/Icons'
import { LineChart, VerticalBars } from '../components/Charts'
import { restockCatalog } from '../data/mock'
import { money } from '../utils/format'

export default function MarketHome() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(restockCatalog[0].id)

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return restockCatalog
    return restockCatalog.filter((item) => item.title.toLowerCase().includes(term))
  }, [query])

  const selected = visible.find((item) => item.id === selectedId) || visible[0]

  return (
    <section>
      <header className="page-head">
        <h1>Onde comprar para reabastecer</h1>
        <p>Cruze os preços dos fornecedores e encontre o melhor custo para o seu mercado.</p>
      </header>

      <label className="search">
        <SearchIcon />
        <input
          value={query}
          placeholder="Buscar um produto para comparar fornecedores..."
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      {visible.length > 0 && (
        <div className="chips">
          {visible.map((item) => (
            <button
              key={item.id}
              type="button"
              className={selected?.id === item.id ? 'chip active' : 'chip'}
              onClick={() => setSelectedId(item.id)}
            >
              {item.short}
            </button>
          ))}
        </div>
      )}

      {!selected && <p className="empty panel">Nenhum produto encontrado para essa busca.</p>}

      {selected && (
        <>
          <section className="panel">
            <h2>Fornecedores — {selected.title}</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Fornecedor</th>
                    <th>Preço do fardo</th>
                    <th>Atualizado</th>
                    <th>Entrega no prazo</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.suppliers.map((supplier) => (
                    <tr key={supplier.name} className={supplier.best ? 'best-row' : undefined}>
                      <td>
                        <strong>{supplier.name}</strong>
                        {supplier.best && <span className="tag">Melhor custo-benefício</span>}
                      </td>
                      <td>{money(supplier.price)}</td>
                      <td>{supplier.updated}</td>
                      <td>{supplier.delivery}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="split">
            <article className="panel">
              <h2>Comparativo de preço por fornecedor</h2>
              <p className="caption">A barra maior destaca o menor custo.</p>
              <VerticalBars items={selected.suppliers} />
            </article>
            <article className="panel">
              <h2>Tendência de preço da fonte</h2>
              <LineChart
                labels={selected.labels}
                series={[{ name: 'Melhor fonte', color: '#3a1468', values: selected.trend }]}
              />
            </article>
          </div>
        </>
      )}
    </section>
  )
}
