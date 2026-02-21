const WordCloud = ({ words = [] }) => {
  if (!words || words.length === 0) {
    return (
      <div className="empty-state" style={{ padding: '32px' }}>
        <div className="empty-icon">☁️</div>
        <p className="empty-desc">No word data available yet</p>
      </div>
    )
  }

  const maxValue = Math.max(...words.map((w) => w.value))
  const minValue = Math.min(...words.map((w) => w.value))

  const colors = [
    '#ec4899', '#f472b6', '#db2777', '#f9a8d4',
    '#be185d', '#fbcfe8', '#9d174d', '#fce7f3',
    '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
  ]

  return (
    <div className="wordcloud-container">
      {words.map((word, i) => {
        const normalized =
          maxValue === minValue
            ? 0.5
            : (word.value - minValue) / (maxValue - minValue)
        const fontSize = 0.7 + normalized * 1.8
        const color = colors[i % colors.length]
        const opacity = 0.6 + normalized * 0.4

        return (
          <span
            key={i}
            className="wordcloud-word"
            style={{
              fontSize: `${fontSize}rem`,
              color,
              opacity,
            }}
            title={`${word.text}: ${word.value}`}
          >
            {word.text}
          </span>
        )
      })}
    </div>
  )
}

export default WordCloud
