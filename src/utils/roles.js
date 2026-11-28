export function homeFor(role) {
  if (role === 'mercado') return '/mercado'
  if (role === 'admin') return '/admin'
  return '/consumidor'
}

export function roleLabel(role) {
  if (role === 'mercado') return 'Mercado · CNPJ'
  if (role === 'admin') return 'Administrador'
  return 'Consumidor · CPF'
}
