import { crawlJobs, jobStatusLabel, reportStats } from '../data/mock'

export default function ReportsPage() {
  return (
    <section>
      <header className="page-head">
        <h1>Relatórios da coleta</h1>
        <p>Resumo do que o crawler baixou, indexou e deixou pendente nas lojas acompanhadas.</p>
      </header>
      <div className="stats">
        {reportStats.map((stat) => (
          <article key={stat.label} className="stat">
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
          </article>
        ))}
      </div>
      <section className="panel">
        <h2>Pedidos de coleta</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Pedido</th>
                <th>Endereço coletado</th>
                <th>Status</th>
                <th>Quando</th>
              </tr>
            </thead>
            <tbody>
              {crawlJobs.map((job) => (
                <tr key={job.id}>
                  <td>
                    <strong>{job.id}</strong>
                  </td>
                  <td>
                    {job.target}
                    {job.error && <small className="trend-up">{job.error}</small>}
                  </td>
                  <td>
                    <span className={`status ${job.status}`}>{jobStatusLabel[job.status]}</span>
                  </td>
                  <td>{job.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  )
}
