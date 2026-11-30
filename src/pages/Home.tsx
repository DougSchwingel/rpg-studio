import './Home.css'
import FeatureCard from '../components/FeatureCard'

import { ScrollText, BookOpen, Swords, Map, Brain, Headphones } from 'lucide-react'

const features = [
  {
    icon: ScrollText,
    title: 'Fichas de personagens',
    description: 'Crie e gerencie personagens nos seus sistemas de RPG favoritos.',
    available: false,
  },
  {
    icon: BookOpen,
    title: 'Campanhas',
    description: 'Organize suas mesas, jogadores, sessões e histórias.',
    available: false,
  },
  {
    icon: Swords,
    title: 'Combates',
    description: 'Gerencie iniciativas, turnos, condições e rolagens de dados.',
    available: false,
  },
  {
    icon: Map,
    title: 'Mapas interativos',
    description: 'Construa e explore mundos em ambientes 2D e 3D.',
    available: false,
  },
  {
    icon: Brain,
    title: 'Simulação de NPCs',
    description: 'Dê vida ao seu mundo com comportamentos e movimentações automatizadas.',
    available: false,
  },
  {
    icon: Headphones,
    title: 'Chamadas integradas',
    description: 'Reúna seus jogadores com voz, vídeo e compartilhamento de tela.',
    available: false,
  },
]

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">Seu universo, suas regras.</span>

          <h1>Grandes histórias começam aqui.</h1>

          <p>
            Crie mundos, organize campanhas e dê vida às suas aventuras. Tudo em um único lugar.
          </p>

          <div className="hero-actions">
            <a href="/register" className="hero-button-primary">
              Começar agora
            </a>

            <a href="#features" className="hero-button-secondary">
              Conhecer recursos
            </a>
          </div>
        </div>

        <div className="hero-image">
          <svg className="hero-decoration" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="135" />
            <circle cx="200" cy="200" r="153" />

            <circle cx="200" cy="200" r="180" strokeDasharray="4 9" />

            {Array.from({ length: 36 }, (_, i) => (
              <line
                key={i}
                x1="200"
                y1="47"
                x2="200"
                y2={i % 3 === 0 ? 59 : 54}
                transform={`rotate(${i * 10} 200 200)`}
              />
            ))}

            {[0, 45, 90, 135].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 200 200)`}>
                <line x1="200" y1="0" x2="200" y2="85" />
                <line x1="200" y1="315" x2="200" y2="400" />
              </g>
            ))}
          </svg>

          <img src="/logo.png" alt="RPG Studio" />
        </div>
      </section>
      <section className="features" id="features">
        <div className="features-heading">
          <span className="hero-tag">Explore as possibilidades</span>

          <h2>Tudo para sua aventura</h2>

          <p>Conheça os recursos planejados para o RPG Studio.</p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              available={feature.available}
            />
          ))}
        </div>
      </section>
      <section className="about" id="about">
        <span className="hero-tag">Sobre o projeto</span>

        <h2>Criado para quem vive histórias.</h2>

        <p>
          O RPG Studio nasceu com a proposta de reunir tudo o que mestres e jogadores precisam em
          uma única plataforma. Mais liberdade para criar, menos preocupação com ferramentas.
        </p>

        <p>
          Um projeto em constante evolução, pensado para diferentes sistemas, estilos de jogo e
          universos.
        </p>

        <a href="/register" className="hero-button-primary">
          Faça parte dessa aventura
        </a>
      </section>
    </main>
  )
}

export default Home
