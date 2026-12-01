import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from 'lucide-react'

import AuthLayout from '../layouts/AuthLayout'
import SocialLogin from '../components/SocialLogin'

import './Login.css'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  return (
    <AuthLayout>
      <Link to="/" className="login-back">
        <ArrowLeft size={18} />
        Voltar ao início
      </Link>

      <h2>Bem-vindo de volta</h2>

      <p>Entre na sua conta para continuar.</p>
      <SocialLogin />

      <div className="login-divider">
        <span>ou entre com seu e-mail</span>
      </div>
      <form className="login-form">
        <div className="form-group">
          <label htmlFor="email">E-mail</label>

          <div className="input-wrapper">
            <Mail size={18} />

            <input
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="password">Senha</label>

          <div className="input-wrapper">
            <Lock size={18} />

            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Digite sua senha"
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <Link to="/forgot-password" className="forgot-password">
          Esqueceu sua senha?
        </Link>

        <button type="submit" className="login-submit" disabled>
          Entrar
        </button>
      </form>

      <div className="register-link">
        Não possui uma conta? <Link to="/register">Cadastre-se</Link>
      </div>
    </AuthLayout>
  )
}

export default Login
