import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, User, Mail, Lock, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react'

import AuthLayout from '../layouts/AuthLayout'
import SocialLogin from '../components/SocialLogin'
import PasswordValidation from '../components/PasswordValidation'
import { getPasswordRules } from '../utils/passwordValidation'

import './Register.css'

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const isPasswordValid = getPasswordRules(password).every((rule) => rule.valid)
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const isUsernameValid = /^[a-zA-Z0-9_]{3,24}$/.test(username)
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const isFormValid = isUsernameValid && isEmailValid && isPasswordValid && passwordsMatch

  return (
    <AuthLayout>
      <Link to="/login" className="login-back">
        <ArrowLeft size={18} />
        Voltar ao login
      </Link>

      <h2>Comece sua aventura</h2>

      <p>Crie sua conta e dê vida às suas histórias.</p>

      <SocialLogin />

      <div className="login-divider">
        <span>ou cadastre-se com seu e-mail</span>
      </div>

      <form className="login-form">
        <div className="form-group">
          <label htmlFor="username">Nome de usuário</label>

          <div className="input-wrapper">
            <User size={18} />

            <input
              id="username"
              type="text"
              placeholder="Escolha seu nome de usuário"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              maxLength={24}
              required
            />
          </div>
          {username.length > 0 && !isUsernameValid && (
            <span className="field-error">
              Utilize de 3 a 24 caracteres, apenas letras, números e underline (_).
            </span>
          )}
        </div>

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

        <div className="form-group">
          <label htmlFor="password">Senha</label>

          <div className="input-wrapper">
            <Lock size={18} />

            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Crie uma senha"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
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
          <PasswordValidation password={password} />
        </div>

        <div className="form-group">
          <label htmlFor="confirm-password">Confirme sua senha</label>

          <div className="input-wrapper">
            <Lock size={18} />

            <input
              id="confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Repita sua senha"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={showConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {confirmPassword.length > 0 && (
            <div className={`password-match ${passwordsMatch ? 'valid' : 'invalid'}`}>
              {passwordsMatch ? <CheckCircle size={14} /> : <XCircle size={14} />}

              <span>{passwordsMatch ? 'As senhas coincidem' : 'As senhas não coincidem'}</span>
            </div>
          )}
        </div>

        <button type="submit" className="login-submit" disabled={!isFormValid}>
          Criar conta
        </button>
      </form>

      <div className="register-link">
        Já possui uma conta? <Link to="/login">Entrar</Link>
      </div>
    </AuthLayout>
  )
}

export default Register
