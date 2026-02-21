const SentimentGauge = ({ sentiment, confidence }) => {
  const color =
    sentiment === 'Positive'
      ? '#10b981'
      : sentiment === 'Negative'
      ? '#ef4444'
      : '#f59e0b'

  const percentage = Math.round(confidence * 100)
  const angle = -90 + (percentage / 100) * 180
  const radians = (angle * Math.PI) / 180
  const x = 100 + 70 * Math.cos(radians)
  const y = 100 + 70 * Math.sin(radians)

  const emoji =
    sentiment === 'Positive' ? '😊' : sentiment === 'Negative' ? '😔' : '😐'

  return (
    <div className="gauge-container">
      <svg className="gauge-svg" viewBox="0 0 200 120">
        {/* Background arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="rgba(236,72,153,0.15)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Filled arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${(percentage / 100) * 251.2} 251.2`}
          style={{
            transition: 'stroke-dasharray 1s ease-out',
            filter: `drop-shadow(0 0 8px ${color})`,
          }}
        />
        {/* Needle dot */}
        <circle
          cx={x}
          cy={y}
          r="6"
          fill={color}
          style={{
            transition: 'all 1s ease-out',
            filter: `drop-shadow(0 0 6px ${color})`,
          }}
        />
        {/* Percentage text */}
        <text
          x="100"
          y="85"
          textAnchor="middle"
          fill={color}
          fontSize="28"
          fontWeight="800"
          fontFamily="Outfit"
        >
          {percentage}%
        </text>
      </svg>
      <div className="gauge-label" style={{ color }}>
        {emoji} {sentiment}
      </div>
      <div className="gauge-confidence">
        Confidence: {percentage}%
      </div>
    </div>
  )
}

export default SentimentGauge
