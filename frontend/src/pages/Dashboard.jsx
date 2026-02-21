import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import {
  HiChartBar,
  HiSparkles,
  HiChatBubbleLeftRight,
  HiArrowPath,
} from 'react-icons/hi2'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'
import WordCloud from '../components/WordCloud'

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [wordData, setWordData] = useState([])
  const [modelInfo, setModelInfo] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    setLoading(true)
    try {
      const [statsRes, wordRes, modelRes] = await Promise.all([
        axios.get('/api/stats'),
        axios.get('/api/wordcloud'),
        axios.get('/api/model-info'),
      ])
      setStats(statsRes.data)
      setWordData(wordRes.data)
      setModelInfo(modelRes.data)
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader loader-lg"></div>
        <p>Loading dashboard...</p>
      </div>
    )
  }

  const pieData = stats
    ? [
        {
          name: 'Positive',
          value: stats.sentiment_distribution.Positive,
          color: '#10b981',
        },
        {
          name: 'Neutral',
          value: stats.sentiment_distribution.Neutral,
          color: '#f59e0b',
        },
        {
          name: 'Negative',
          value: stats.sentiment_distribution.Negative,
          color: '#ef4444',
        },
      ]
    : []

  const hasData = stats && stats.total_analyses > 0

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div
        className="page-header"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Overview of your sentiment analysis activity
          </p>
        </div>
        <button
          className="btn-secondary"
          onClick={fetchData}
          id="refresh-dashboard"
        >
          <HiArrowPath /> Refresh
        </button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
        >
          <div className="stat-icon">📊</div>
          <div className="stat-value">
            {stats?.total_analyses || 0}
          </div>
          <div className="stat-label">Total Analyses</div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="stat-icon">🎯</div>
          <div className="stat-value">
            {stats?.avg_confidence
              ? (stats.avg_confidence * 100).toFixed(0) + '%'
              : '0%'}
          </div>
          <div className="stat-label">Avg Confidence</div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="stat-icon">🤖</div>
          <div className="stat-value">
            {modelInfo?.accuracy
              ? (modelInfo.accuracy * 100).toFixed(0) + '%'
              : 'N/A'}
          </div>
          <div className="stat-label">Model Accuracy</div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="stat-icon">
            <HiSparkles />
          </div>
          <div className="stat-value">
            {modelInfo?.model_type || 'LR'}
          </div>
          <div className="stat-label">Model Type</div>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Pie Chart */}
        <motion.div
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="chart-title">
            <HiChartBar /> Sentiment Distribution
          </h3>
          {hasData ? (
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
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📊</div>
              <p className="empty-title">No Data Yet</p>
              <p className="empty-desc">
                Analyze some texts to see the distribution
              </p>
            </div>
          )}
        </motion.div>

        {/* Word Cloud */}
        <motion.div
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="chart-title">
            <HiChatBubbleLeftRight /> Word Cloud
          </h3>
          <WordCloud words={wordData} />
        </motion.div>
      </div>

      {/* Model Info Card */}
      {modelInfo && (
        <motion.div
          className="glass-card-static"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ marginTop: 8 }}
        >
          <h3 className="chart-title">
            <HiSparkles /> Model Information
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 20,
              marginTop: 16,
            }}
          >
            {[
              { label: 'Model Type', value: modelInfo.model_type },
              { label: 'Vectorizer', value: 'TF-IDF (bigrams)' },
              {
                label: 'Accuracy',
                value: `${(modelInfo.accuracy * 100).toFixed(1)}%`,
              },
              {
                label: 'Classes',
                value: modelInfo.classes?.join(', ') || 'N/A',
              },
              {
                label: 'Status',
                value: modelInfo.is_trained ? '✅ Trained' : '❌ Not Trained',
              },
            ].map((item, i) => (
              <div key={i}>
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    marginBottom: 4,
                  }}
                >
                  {item.label}
                </p>
                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--pink-300)',
                    fontWeight: 600,
                  }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default Dashboard
