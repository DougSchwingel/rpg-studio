import { useState } from 'react'
import { Menu, X } from 'lucide-react'

import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="header">
      <div className="brand">
        <img src="/logo.png" alt="RPG Studio" />
        <span>RPG Studio</span>
      </div>
      <nav className={`navigation ${menuOpen ? 'open' : ''}`}>
        <a href="/" onClick={() => setMenuOpen(false)}>
          Início
        </a>

        <a href="#features" onClick={() => setMenuOpen(false)}>
          Recursos
        </a>

        <a href="#about" onClick={() => setMenuOpen(false)}>
          Sobre
        </a>
      </nav>

      <div className="header-actions">
        <a href="/login" className="login-button">
          Entrar
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu de navegação"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}

export default Header
