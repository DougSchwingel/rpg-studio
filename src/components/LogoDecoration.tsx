import './LogoDecoration.css'

function LogoDecoration() {
  return (
    <svg className="logo-decoration" viewBox="0 0 400 400" aria-hidden="true">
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
  )
}

export default LogoDecoration
