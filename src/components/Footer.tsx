import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>RPG Studio</h3>
          <p>Seu universo, suas regras.</p>
          <p>Desde novembro de 2026.</p>
        </div>

        <div className="footer-navigation">
          <h4>Navegação</h4>
          <a href="/">Início</a>
          <a href="/#features">Recursos</a>
          <a href="/#about">Sobre</a>
        </div>

        <div className="footer-developer">
          <h4>Desenvolvimento</h4>
          <p>Douglas Schwingel</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} RPG Studio. Todos os direitos reservados.</span>

        <span>v0.1.0-alpha</span>
      </div>
    </footer>
  )
}

export default Footer
