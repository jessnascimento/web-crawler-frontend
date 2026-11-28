import { useMemo, useState } from 'react'
import { SearchIcon } from '../components/Icons'
import { supplierDirectory } from '../data/mock'

export default function SuppliersPage() {
  const [query, setQuery] = useState('')
  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return supplierDirectory
    return supplierDirectory.filter((supplier) =>
      `${supplier.name} ${supplier.city} ${supplier.category}`.toLowerCase().includes(term),
    )
  }, [query])

  return (
    <section>
      <header className="page-head">
        <h1>Fornecedores</h1>
        <p>Quem abastece a região e o prazo médio visto nas últimas coletas.</p>
      </header>
      <label className="search">
        <SearchIcon />
        <input
          value={query}
          placeholder="Buscar fornecedor, cidade ou categoria..."
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <section className="panel">
        {visible.length === 0 && <p className="empty">Nenhum fornecedor encontrado.</p>}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Fornecedor</th>
                <th>Cidade</th>
                <th>Categoria</th>
                <th>Prazo</th>
                <th>Entrega no prazo</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((supplier) => (
                <tr key={supplier.name}>
                  <td>
                    <strong>{supplier.name}</strong>
                  </td>
                  <td>{supplier.city}</td>
                  <td>{supplier.category}</td>
                  <td>{supplier.lead}</td>
                  <td>{supplier.delivery}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  )
}
