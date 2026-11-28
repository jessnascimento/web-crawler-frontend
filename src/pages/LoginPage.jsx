import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { useAuth } from '../context/AuthContext'
import { homeFor } from '../utils/roles'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError('Preencha e-mail e senha.')
      return
    }
    const result = login(email, password)
    if (!result.ok) {
      setError(result.message)
      return
    }
    navigate(homeFor(result.user.role))
  }

  return (
    <AuthLayout
      title="Compare preços do mercado local e escolha com inteligência."
      text="Acompanhamos os preços dos produtos que você usa no dia a dia e mostramos onde está o menor custo-benefício, sempre que ele muda."
    >
      <h2>Entrar na sua conta</h2>
      <p className="lead">Acompanhe seus produtos e os melhores preços do comércio.</p>
      <form onSubmit={submit} noValidate>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <label className="field">
          <span>E-mail</span>
          <input
            type="email"
            value={email}
            placeholder="voce@email.com"
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label className="field">
          <span>Senha</span>
          <input
            type="password"
            value={password}
            placeholder="••••••••"
            autoComplete="current-password"
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        <button className="btn" type="submit">
          Entrar
        </button>
      </form>
      <p className="form-switch">
        Não tem conta? <Link to="/cadastro">Criar uma</Link>
      </p>
      <p className="hint">
        Demonstração, senha 123456: marina@email.com (CPF), contato@bompreco.com (CNPJ) ou admin@precifica.com
      </p>
    </AuthLayout>
  )
}
