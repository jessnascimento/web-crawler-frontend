import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { seedAlerts } from '../data/mock'

const AuthContext = createContext(null)

const USERS_KEY = 'precifica.users'
const SESSION_KEY = 'precifica.session'
const ALERTS_KEY = 'precifica.alerts'

const seedUsers = [
  {
    id: 'u-marina',
    name: 'Marina Alves',
    email: 'marina@email.com',
    password: '123456',
    role: 'consumidor',
    marketName: '',
  },
  {
    id: 'u-bompreco',
    name: 'Carlos Mendes',
    email: 'contato@bompreco.com',
    password: '123456',
    role: 'mercado',
    marketName: 'Mercado Bom Preço',
  },
  {
    id: 'u-admin',
    name: 'Admin Precifica',
    email: 'admin@precifica.com',
    password: '123456',
    role: 'admin',
    marketName: '',
  },
]

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function withoutPassword(account) {
  const session = { ...account }
  delete session.password
  return session
}

function withSeedUsers(stored) {
  if (!stored) return seedUsers
  const missing = seedUsers.filter(
    (seed) => !stored.some((account) => account.email.toLowerCase() === seed.email.toLowerCase()),
  )
  return missing.length ? [...stored, ...missing] : stored
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => withSeedUsers(read(USERS_KEY, null)))
  const [user, setUser] = useState(() => read(SESSION_KEY, null))
  const [alerts, setAlerts] = useState(() => read(ALERTS_KEY, seedAlerts))

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    else localStorage.removeItem(SESSION_KEY)
  }, [user])

  useEffect(() => {
    localStorage.setItem(ALERTS_KEY, JSON.stringify(alerts))
  }, [alerts])

  const api = useMemo(() => {
    return {
      user,
      alerts,
      login(email, password) {
        const found = users.find(
          (account) =>
            account.email.toLowerCase() === email.trim().toLowerCase() &&
            account.password === password,
        )
        if (!found) return { ok: false, message: 'E-mail ou senha inválidos.' }
        const session = withoutPassword(found)
        setUser(session)
        return { ok: true, user: session }
      },
      register(payload) {
        if (payload.role !== 'consumidor' && payload.role !== 'mercado') {
          return { ok: false, message: 'O cadastro aceita apenas consumidor ou mercado.' }
        }
        const email = payload.email.trim().toLowerCase()
        if (users.some((account) => account.email.toLowerCase() === email)) {
          return { ok: false, message: 'Já existe uma conta com esse e-mail.' }
        }
        const account = {
          id: crypto.randomUUID(),
          name: payload.name.trim(),
          email,
          password: payload.password,
          role: payload.role,
          marketName: payload.role === 'mercado' ? payload.marketName.trim() : '',
        }
        setUsers((current) => [...current, account])
        const session = withoutPassword(account)
        setUser(session)
        return { ok: true, user: session }
      },
      logout() {
        setUser(null)
      },
      addAlert(alert) {
        const next = {
          id: crypto.randomUUID(),
          active: true,
          ...alert,
        }
        setAlerts((current) => [next, ...current])
        return next
      },
      toggleAlert(id) {
        setAlerts((current) =>
          current.map((alert) =>
            alert.id === id ? { ...alert, active: !alert.active } : alert,
          ),
        )
      },
    }
  }, [alerts, user, users])

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth precisa estar dentro de AuthProvider')
  return context
}
