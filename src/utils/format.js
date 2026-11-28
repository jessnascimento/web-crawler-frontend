export function money(value) {
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

export function firstName(name = '') {
  const piece = name.trim().split(/\s+/)[0]
  return piece || 'visitante'
}

export function cheapest(markets) {
  return [...markets].sort((a, b) => a.price - b.price)[0]
}
