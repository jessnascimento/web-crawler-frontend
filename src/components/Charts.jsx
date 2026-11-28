export function LineChart({ labels, series }) {
  const width = 560
  const height = 220
  const padLeft = 46
  const padRight = 12
  const padTop = 16
  const padBottom = 28
  const values = series.flatMap((item) => item.values)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const innerW = width - padLeft - padRight
  const innerH = height - padTop - padBottom

  const x = (index, total) => padLeft + (index * innerW) / (total - 1)
  const y = (value) => padTop + ((max - value) / span) * innerH

  const ticks = [max, (max + min) / 2, min]

  return (
    <figure className="chart">
      <ul className="legend">
        {series.map((item) => (
          <li key={item.name}>
            <i className={item.dashed ? 'legend-dash' : ''} style={{ background: item.color, borderColor: item.color }} />
            {item.name}
          </li>
        ))}
      </ul>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Gráfico de tendência de preço">
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={padLeft} x2={width - padRight} y1={y(tick)} y2={y(tick)} className="grid-line" />
            <text x={padLeft - 8} y={y(tick) + 4} textAnchor="end" className="chart-label">
              {tick.toFixed(0)}
            </text>
          </g>
        ))}
        {series.map((item) => {
          const points = item.values.map((value, index) => `${x(index, item.values.length)},${y(value)}`).join(' ')
          return (
            <polyline
              key={item.name}
              points={points}
              fill="none"
              stroke={item.color}
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray={item.dashed ? '6 5' : undefined}
            />
          )
        })}
        {labels.map((label, index) => (
          <text
            key={label}
            x={x(index, labels.length)}
            y={height - 6}
            textAnchor="middle"
            className="chart-label"
          >
            {label}
          </text>
        ))}
      </svg>
    </figure>
  )
}

export function HorizontalBars({ items }) {
  const prices = items.map((item) => item.price)
  const cheapest = Math.min(...prices)

  return (
    <ul className="hbars">
      {items.map((item) => {
        const best = item.price === cheapest
        const max = Math.max(...prices)
        const min = cheapest
        const width = max === min ? 100 : 28 + ((max - item.price) / (max - min)) * 72
        return (
          <li key={item.name}>
            <span className="hbars-name">{item.name}</span>
            <span className="hbars-track">
              <span className={best ? 'hbars-fill best' : 'hbars-fill'} style={{ width: `${width}%` }} />
            </span>
            <strong>{item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</strong>
          </li>
        )
      })}
    </ul>
  )
}

export function VerticalBars({ items }) {
  const prices = items.map((item) => item.price)
  const cheapest = Math.min(...prices)

  return (
    <div className="vbars" role="img" aria-label="Comparativo de preço por fornecedor">
      {items.map((item) => {
        const best = item.price === cheapest
        const max = Math.max(...prices)
        const min = cheapest
        const height = max === min ? 100 : 36 + ((max - item.price) / (max - min)) * 64
        return (
          <div key={item.name} className="vbar">
            <span className="vbar-value">
              {item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </span>
            <div className="vbar-col">
              <span className={best ? 'best' : ''} style={{ height: `${height}%` }} />
            </div>
            <span className="vbar-name">{item.short}</span>
          </div>
        )
      })}
    </div>
  )
}
