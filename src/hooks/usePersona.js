import { useAuth } from '../context/AuthContext'

const demos = {
  consumidor: {
    name: 'Marina Alves',
    email: 'marina@email.com',
    role: 'consumidor',
    marketName: '',
  },
  mercado: {
    name: 'Carlos Mendes',
    email: 'contato@bompreco.com',
    role: 'mercado',
    marketName: 'Mercado Bom Preço',
  },
}

export function usePersona(role) {
  const { user } = useAuth()
  if (user?.role === role) return { persona: user, preview: false }
  return { persona: demos[role], preview: Boolean(user) }
}
