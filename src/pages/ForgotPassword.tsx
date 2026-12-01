import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, KeyRound } from 'lucide-react'

import AuthLayout from '../layouts/AuthLayout'

import './ForgotPassword.css'

function ForgotPassword() {
  const [email, setEmail] = useState('')

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  return (
    <AuthLayout>
      <Link to="/login" className="login-back">
        <ArrowLeft size={18} />
        Voltar ao login
      </Link>

      <div className="recovery-icon">
        <KeyRound size={28} />
      </div>

      <h2>Recuperar senha</h2>

      <p>Informe o e-mail associado à sua conta para receber um link de recuperação.</p>

      <form className="login-form" onSubmit={(event) => event.preventDefault()}>
        <div className="form-group">
          <label htmlFor="email">E-mail</label>

          <div className="input-wrapper">
            <Mail size={18} />

            <input
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          {email.length > 0 && !isEmailValid && (
            <span className="field-error">Digite um e-mail válido.</span>
          )}
        </div>

        <button type="submit" className="login-submit" disabled={!isEmailValid}>
          Enviar link de recuperação
        </button>
      </form>

      <div className="register-link">
        Lembrou sua senha? <Link to="/login">Entrar</Link>
      </div>
    </AuthLayout>
  )
}

export default ForgotPassword
