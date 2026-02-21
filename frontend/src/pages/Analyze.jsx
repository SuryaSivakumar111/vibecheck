import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import { HiMagnifyingGlass, HiSparkles, HiArrowPath } from 'react-icons/hi2'
import SentimentGauge from '../components/SentimentGauge'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

const EXAMPLES = [
  "I absolutely love this product! It changed my life!",
  "This is the worst service I have ever experienced.",
  "The weather is okay today, nothing special.",
  "So happy with my new phone, best purchase ever! 🎉",
  "Terrible customer support, very disappointed 😡",
]

const Analyze = () => {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const analyze = async () => {
    if (!text.trim()) {
      toast.error('Please enter some text to analyze')
      return
    }
    setLoading(true)
    try {
      const res = await axios.post('/api/analyze', { text: text.trim() })
      setResult(res.data)
      toast.success(`Detected: ${res.data.sentiment}`)
    } catch (err) {
      toast.error('Failed to analyze. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      analyze()
    }
  }

  const tryExample = (example) => {
    setText(example)
  }

  const chartData = result
    ? [
        { name: 'Positive', value: result.scores.Positive * 100, color: '#10b981' },
        { name: 'Neutral', value: result.scores.Neutral * 100, color: '#f59e0b' },
        { name: 'Negative', value: result.scores.Negative * 100, color: '#ef4444' },
      ]
    : []

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div className="page-header">
        <h1 className="page-title">Analyze Sentiment</h1>
        <p className="page-subtitle">
          Enter any social media text to classify its sentiment with AI
        </p>
      </div>

      {/* Input Section */}
      <div className="glass-card-static" style={{ marginBottom: 24 }}>
        <textarea
          className="input-glass"
          placeholder="Paste a tweet, comment, or any social media text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          id="analyze-input"
          rows={4}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 16,
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Press Ctrl+Enter to analyze
          </span>
          <button
            className="btn-primary"
            onClick={analyze}
            disabled={loading}
            id="analyze-btn"
          >
            {loading ? (
              <>
                <span className="loader" /> Analyzing...
              </>
            ) : (
              <>
                <HiSparkles /> Analyze Sentiment
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick Examples */}
      <div style={{ marginBottom: 32 }}>
        <p
          style={{
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            marginBottom: 10,
          }}
        >
          Try an example:
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              className="btn-secondary"
              onClick={() => tryExample(ex)}
              style={{ fontSize: '0.8rem', padding: '6px 14px' }}
            >
              {ex.slice(0, 40)}...
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            className="result-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="result-grid">
              {/* Gauge */}
              <div className="glass-card-static">
                <h3 className="chart-title">
                  <HiSparkles /> Sentiment Result
                </h3>
                <SentimentGauge
                  sentiment={result.sentiment}
                  confidence={result.confidence}
                />
              </div>

              {/* Score Breakdown */}
              <div className="glass-card-static">
                <h3 className="chart-title">
                  <HiMagnifyingGlass /> Confidence Scores
                </h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={chartData} layout="vertical">
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(236,72,153,0.1)"
                    />
                    <XAxis
                      type="number"
                      domain={[0, 100]}
                      tick={{ fill: '#9e7a8e', fontSize: 12 }}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <YAxis
                      dataKey="name"
                      type="category"
                      tick={{ fill: '#f9a8d4', fontSize: 13, fontWeight: 600 }}
                      width={80}
                    />
                    <Tooltip
                      contentStyle={{
                        background: 'rgba(13,10,18,0.95)',
                        border: '1px solid rgba(236,72,153,0.2)',
                        borderRadius: 12,
                        color: '#fdf2f8',
                        fontFamily: 'Outfit',
                      }}
                      formatter={(value) => [`${value.toFixed(1)}%`, 'Confidence']}
                    />
                    <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={24}>
                      {chartData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Score Bars */}
            <div
              className="glass-card-static"
              style={{ marginTop: 24 }}
            >
              <h3 className="chart-title">Detailed Breakdown</h3>
              {chartData.map((item, i) => (
                <div key={i} className="score-bar-container">
                  <div className="score-bar-header">
                    <span className="score-bar-label">{item.name}</span>
                    <span className="score-bar-value">
                      {item.value.toFixed(1)}%
                    </span>
                  </div>
                  <div className="score-bar">
                    <div
                      className={`score-bar-fill ${item.name.toLowerCase()}`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}

              {/* Cleaned text display */}
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-glass)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                  Preprocessed text:
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                  "{result.cleaned_text || 'N/A'}"
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Analyze
