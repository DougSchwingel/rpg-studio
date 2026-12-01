import { CheckCircle, Circle } from 'lucide-react'

import { getPasswordRules } from '../utils/passwordValidation'

import './PasswordValidation.css'

interface PasswordValidationProps {
  password: string
}

function PasswordValidation({ password }: PasswordValidationProps) {
  const passwordRules = getPasswordRules(password)

  const validRules = passwordRules.filter((rule) => rule.valid).length

  if (password.length === 0) {
    return null
  }

  return (
    <div className="password-validation">
      <div className="password-strength">
        {passwordRules.map((rule, index) => (
          <span
            key={rule.label}
            className={index < validRules ? `filled strength-${validRules}` : ''}
          />
        ))}
      </div>

      <div className="password-rules">
        {passwordRules.map((rule) => (
          <div key={rule.label} className={`password-rule ${rule.valid ? 'valid' : ''}`}>
            {rule.valid ? <CheckCircle size={14} /> : <Circle size={14} />}

            <span>{rule.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PasswordValidation
