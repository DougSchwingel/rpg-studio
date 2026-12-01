export function getPasswordRules(password: string) {
  return [
    {
      label: 'Mínimo de 8 caracteres',
      valid: password.length >= 8,
    },
    {
      label: 'Letra maiúscula e minúscula',
      valid: /[A-Z]/.test(password) && /[a-z]/.test(password),
    },
    {
      label: 'Pelo menos um número',
      valid: /[0-9]/.test(password),
    },
    {
      label: 'Um caractere especial',
      valid: /[^a-zA-Z0-9\s]/.test(password),
    },
  ]
}
