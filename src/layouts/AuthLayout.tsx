import type { ReactNode } from 'react'

import LogoDecoration from '../components/LogoDecoration'

import './AuthLayout.css'

interface AuthLayoutProps {
  children: ReactNode
}

function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="login-page">
      <section className="login-brand">
        <div className="login-logo">
          <LogoDecoration />
          <img src="/logo.png" alt="RPG Studio" />
        </div>

        <h1>RPG Studio</h1>

        <h2>Sua próxima aventura começa aqui.</h2>

        <p>Seu universo, suas regras.</p>
      </section>

      <section className="login-content">
        <div className="login-container">{children}</div>
      </section>
    </main>
  )
}

export default AuthLayout
