import { shelfProducts } from '../data/mock'
import { money } from '../utils/format'

export default function ProductsPage() {
  return (
    <section>
      <header className="page-head">
        <h1>Meus produtos</h1>
        <p>Preço de prateleira ao lado do melhor custo de reposição encontrado na coleta.</p>
      </header>
      <section className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Na prateleira</th>
                <th>Custo do fornecedor</th>
                <th>Margem</th>
                <th>Melhor fonte</th>
              </tr>
            </thead>
            <tbody>
              {shelfProducts.map((product) => {
                const margin = ((product.shelfPrice - product.cost) / product.shelfPrice) * 100
                return (
                  <tr key={product.name}>
                    <td>
                      <strong>{product.name}</strong>
                    </td>
                    <td>{money(product.shelfPrice)}</td>
                    <td>{money(product.cost)}</td>
                    <td className="trend-ok">{margin.toFixed(0)}%</td>
                    <td>{product.supplier}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  )
}
