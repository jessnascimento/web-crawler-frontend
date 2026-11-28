import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { useAuth } from '../context/AuthContext'
import { homeFor } from '../utils/roles'

const empty = {
  role: 'consumidor',
  name: '',
  marketName: '',
  email: '',
  password: '',
}

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 3) errors.name = 'Informe o nome completo.'
  if (form.role === 'mercado' && form.marketName.trim().length < 2) {
    errors.marketName = 'Informe o nome do mercado.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Informe um e-mail válido.'
  }
  if (form.password.length < 6) errors.password = 'A senha precisa ter pelo menos 6 caracteres.'
  return errors
}

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function submit(event) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length > 0) return

    const result = register(form)
    if (!result.ok) {
      setFormError(result.message)
      return
    }
    navigate(result.user.role === 'mercado' ? '/mercado' : '/consumidor')
  }

  return (
    <AuthLayout
      title="Escolha como usar o Precifica."
      text="Consumidor compara preços do dia a dia. Mercado encontra fornecedores para reabastecer. Administrador define os sites do crawler e resolve erros e dúvidas da coleta."
    >
      <h2>Criar conta</h2>
      <p className="lead">Escolha o tipo de conta que combina com você.</p>
      <form onSubmit={submit} noValidate>
        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}
        <div className="type-grid">
          <button
            type="button"
            className={form.role === 'consumidor' ? 'type-card active' : 'type-card'}
            onClick={() => update('role', 'consumidor')}
          >
            <strong>Consumidor</strong>
            <small className="kicker">CPF</small>
            <small>Quero comparar preços e economizar nas minhas compras.</small>
          </button>
          <button
            type="button"
            className={form.role === 'mercado' ? 'type-card active' : 'type-card'}
            onClick={() => update('role', 'mercado')}
          >
            <strong>Mercado</strong>
            <small className="kicker">CNPJ</small>
            <small>Quero comparar fornecedores para reabastecer meu negócio.</small>
          </button>
          <button
            type="button"
            className={form.role === 'admin' ? 'type-card full active' : 'type-card full'}
            onClick={() => update('role', 'admin')}
          >
            <strong>Administrador</strong>
            <small className="kicker">Crawler</small>
            <small>Quero escolher os sites da coleta e resolver erros e dúvidas.</small>
          </button>
        </div>

        <label className="field">
          <span>Nome completo</span>
          <input
            value={form.name}
            placeholder="Seu nome"
            autoComplete="name"
            onChange={(event) => update('name', event.target.value)}
          />
          {errors.name && <em>{errors.name}</em>}
        </label>

        {form.role === 'mercado' && (
          <label className="field">
            <span>Nome do mercado</span>
            <input
              value={form.marketName}
              placeholder="Nome do seu negócio"
              onChange={(event) => update('marketName', event.target.value)}
            />
            {errors.marketName && <em>{errors.marketName}</em>}
          </label>
        )}

        <label className="field">
          <span>E-mail</span>
          <input
            type="email"
            value={form.email}
            placeholder={form.role === 'mercado' ? 'negocio@email.com' : form.role === 'admin' ? 'admin@email.com' : 'voce@email.com'}
            autoComplete="email"
            onChange={(event) => update('email', event.target.value)}
          />
          {errors.email && <em>{errors.email}</em>}
        </label>

        <label className="field">
          <span>Senha</span>
          <input
            type="password"
            value={form.password}
            placeholder="Crie uma senha"
            autoComplete="new-password"
            onChange={(event) => update('password', event.target.value)}
          />
          {errors.password && <em>{errors.password}</em>}
        </label>

        <button className="btn" type="submit">
          Criar conta
        </button>
      </form>
      <p className="form-switch">
        Já tem conta? <Link to="/">Entrar</Link>
      </p>
    </AuthLayout>
  )
}
