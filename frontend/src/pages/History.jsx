import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import { HiClock, HiTrash, HiArrowPath } from 'react-icons/hi2'

const History = () => {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')

  const fetchHistory = async () => {
    setLoading(true)
    try {
      const res = await axios.get('/api/history')
      setHistory(res.data)
    } catch (err) {
      console.error('Failed to fetch history:', err)
    } finally {
      setLoading(false)
    }
  }

  const clearHistory = async () => {
    try {
      await axios.delete('/api/history')
      setHistory([])
      toast.success('History cleared!')
    } catch (err) {
      toast.error('Failed to clear history')
    }
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  const filtered =
    filter === 'All'
      ? history
      : history.filter((h) => h.sentiment === filter)

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader loader-lg"></div>
        <p>Loading history...</p>
      </div>
    )
  }

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div
        className="page-header"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <h1 className="page-title">Analysis History</h1>
          <p className="page-subtitle">
            View all your past sentiment analyses ({history.length} records)
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-secondary" onClick={fetchHistory}>
            <HiArrowPath /> Refresh
          </button>
          <button
            className="btn-secondary"
            onClick={clearHistory}
            style={{ color: '#ef4444' }}
          >
            <HiTrash /> Clear
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {['All', 'Positive', 'Neutral', 'Negative'].map((f) => (
          <button
            key={f}
            className={filter === f ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setFilter(f)}
            style={{ padding: '8px 18px', fontSize: '0.85rem' }}
          >
            {f === 'Positive' && '😊 '}
            {f === 'Negative' && '😔 '}
            {f === 'Neutral' && '😐 '}
            {f} {f !== 'All' && `(${history.filter((h) => h.sentiment === f).length})`}
            {f === 'All' && `(${history.length})`}
          </button>
        ))}
      </div>

      {/* Table */}
      {filtered.length > 0 ? (
        <motion.div
          className="glass-card-static"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Text</th>
                  <th>Sentiment</th>
                  <th>Confidence</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, i) => (
                  <tr key={i}>
                    <td title={item.original_text}>
                      {item.original_text?.slice(0, 60)}
                      {item.original_text?.length > 60 ? '...' : ''}
                    </td>
                    <td>
                      <span
                        className={`badge badge-${item.sentiment?.toLowerCase()}`}
                      >
                        {item.sentiment}
                      </span>
                    </td>
                    <td>{(item.confidence * 100).toFixed(1)}%</td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {item.timestamp
                        ? new Date(item.timestamp).toLocaleTimeString()
                        : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">
            <HiClock />
          </div>
          <h3 className="empty-title">No History Yet</h3>
          <p className="empty-desc">
            Analyze some texts and they will appear here
          </p>
        </div>
      )}
    </div>
  )
}

export default History
