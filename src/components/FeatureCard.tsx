import type { LucideIcon } from 'lucide-react'

import './FeatureCard.css'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  available: boolean
}

function FeatureCard({ icon: Icon, title, description, available }: FeatureCardProps) {
  return (
    <article className={`feature-card ${available ? 'available' : 'unavailable'}`}>
      <span className="feature-status">{available ? 'Disponível' : 'Em breve'}</span>
      <div className="feature-icon">
        <Icon size={28} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default FeatureCard
