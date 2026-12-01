import { useState } from 'react'
import { KeyRound, Lock, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react'

import AuthLayout from '../layouts/AuthLayout'
import PasswordValidation from '../components/PasswordValidation'
import { getPasswordRules } from '../utils/passwordValidation'

import './ResetPassword.css'

function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const isPasswordValid = getPasswordRules(password).every((rule) => rule.valid)

  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword

  return (
    <AuthLayout>
      <div className="recovery-icon">
        <KeyRound size={28} />
      </div>

      <h2>Redefinir senha</h2>

      <p>Escolha uma nova senha para sua conta.</p>

      <form className="login-form" onSubmit={(event) => event.preventDefault()}>
        <div className="form-group">
          <label htmlFor="password">Nova senha</label>

          <div className="input-wrapper">
            <Lock size={18} />

            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Crie uma nova senha"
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
          <label htmlFor="confirm-password">Confirme sua nova senha</label>

          <div className="input-wrapper">
            <Lock size={18} />

            <input
              id="confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Repita sua nova senha"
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

        <button
          type="submit"
          className="login-submit"
          disabled={!isPasswordValid || !passwordsMatch}
        >
          Redefinir senha
        </button>
      </form>
    </AuthLayout>
  )
}

export default ResetPassword
