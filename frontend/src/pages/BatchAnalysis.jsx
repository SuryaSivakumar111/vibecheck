import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import {
  HiDocumentArrowUp,
  HiArrowUpTray,
  HiCheckCircle,
} from 'react-icons/hi2'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const BatchAnalysis = () => {
  const [file, setFile] = useState(null)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef(null)

  const handleFile = (f) => {
    if (f && f.name.endsWith('.csv')) {
      setFile(f)
      toast.success(`File selected: ${f.name}`)
    } else {
      toast.error('Please select a CSV file')
    }
  }

  const upload = async () => {
    if (!file) {
      toast.error('Please select a CSV file first')
      return
    }
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await axios.post('/api/analyze/batch', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setResults(res.data)
      toast.success(`Analyzed ${res.data.summary.total} texts!`)
    } catch (err) {
      toast.error('Failed to process file. Check the backend.')
    } finally {
      setLoading(false)
    }
  }

  const pieData = results
    ? [
        { name: 'Positive', value: results.summary.positive, color: '#10b981' },
        { name: 'Neutral', value: results.summary.neutral, color: '#f59e0b' },
        { name: 'Negative', value: results.summary.negative, color: '#ef4444' },
      ]
    : []

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div className="page-header">
        <h1 className="page-title">Batch Analysis</h1>
        <p className="page-subtitle">
          Upload a CSV file to analyze sentiment for multiple texts at once
        </p>
      </div>

      {/* Upload Zone */}
      <div
        className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
        onClick={() => fileRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          handleFile(e.dataTransfer.files[0])
        }}
        id="upload-zone"
      >
        <input
          type="file"
          ref={fileRef}
          accept=".csv"
          onChange={(e) => handleFile(e.target.files[0])}
          style={{ display: 'none' }}
          id="file-input"
        />
        <div className="upload-icon">
          {file ? <HiCheckCircle /> : <HiArrowUpTray />}
        </div>
        <p className="upload-text">
          {file ? file.name : 'Drag & drop a CSV file here, or click to browse'}
        </p>
        <p className="upload-hint">
          CSV should have text in the first column. Header row is optional.
        </p>
      </div>

      {file && (
        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <button
            className="btn-primary"
            onClick={upload}
            disabled={loading}
            id="batch-upload-btn"
          >
            {loading ? (
              <>
                <span className="loader" /> Processing...
              </>
            ) : (
              <>
                <HiDocumentArrowUp /> Analyze {file.name}
              </>
            )}
          </button>
        </div>
      )}

      {/* Results */}
      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ marginTop: 32 }}
          >
            {/* Summary Stats */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-value">{results.summary.total}</div>
                <div className="stat-label">Total Analyzed</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">😊</div>
                <div className="stat-value">{results.summary.positive}</div>
                <div className="stat-label">Positive</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">😔</div>
                <div className="stat-value">{results.summary.negative}</div>
                <div className="stat-label">Negative</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-value">
                  {(results.summary.avg_confidence * 100).toFixed(0)}%
                </div>
                <div className="stat-label">Avg Confidence</div>
              </div>
            </div>

            {/* Pie Chart */}
            <div className="charts-grid">
              <div className="chart-card">
                <h3 className="chart-title">Sentiment Distribution</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      dataKey="value"
                      stroke="none"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {pieData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: 'rgba(13,10,18,0.95)',
                        border: '1px solid rgba(236,72,153,0.2)',
                        borderRadius: 12,
                        color: '#fdf2f8',
                        fontFamily: 'Outfit',
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Quick Summary */}
              <div className="chart-card">
                <h3 className="chart-title">Analysis Summary</h3>
                <div style={{ padding: '16px 0' }}>
                  {[
                    {
                      label: 'Positive',
                      value: results.summary.positive,
                      pct:
                        ((results.summary.positive / results.summary.total) * 100).toFixed(1),
                      color: '#10b981',
                    },
                    {
                      label: 'Neutral',
                      value: results.summary.neutral,
                      pct:
                        ((results.summary.neutral / results.summary.total) * 100).toFixed(1),
                      color: '#f59e0b',
                    },
                    {
                      label: 'Negative',
                      value: results.summary.negative,
                      pct:
                        ((results.summary.negative / results.summary.total) * 100).toFixed(1),
                      color: '#ef4444',
                    },
                  ].map((item, i) => (
                    <div key={i} className="score-bar-container">
                      <div className="score-bar-header">
                        <span className="score-bar-label">
                          {item.label} ({item.value})
                        </span>
                        <span className="score-bar-value">{item.pct}%</span>
                      </div>
                      <div className="score-bar">
                        <div
                          className={`score-bar-fill ${item.label.toLowerCase()}`}
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Results Table */}
            <div className="glass-card-static">
              <h3 className="chart-title" style={{ marginBottom: 16 }}>
                Detailed Results
              </h3>
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Text</th>
                      <th>Sentiment</th>
                      <th>Confidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.results.slice(0, 50).map((r, i) => (
                      <tr key={i}>
                        <td title={r.original_text}>{r.original_text}</td>
                        <td>
                          <span
                            className={`badge badge-${r.sentiment.toLowerCase()}`}
                          >
                            {r.sentiment}
                          </span>
                        </td>
                        <td>{(r.confidence * 100).toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {results.results.length > 50 && (
                <p
                  style={{
                    textAlign: 'center',
                    padding: 16,
                    color: 'var(--text-muted)',
                    fontSize: '0.85rem',
                  }}
                >
                  Showing first 50 of {results.results.length} results
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default BatchAnalysis
