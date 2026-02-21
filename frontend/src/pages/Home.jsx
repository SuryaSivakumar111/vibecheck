import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiMagnifyingGlass,
  HiDocumentArrowUp,
  HiChartBar,
  HiChatBubbleLeftRight,
  HiSparkles,
  HiGlobeAlt,
} from 'react-icons/hi2'

const features = [
  {
    icon: <HiMagnifyingGlass />,
    title: 'Real-Time Analysis',
    desc: 'Instantly analyze any social media text and get sentiment scores with confidence levels.',
  },
  {
    icon: <HiDocumentArrowUp />,
    title: 'Batch Processing',
    desc: 'Upload CSV files with thousands of texts and get comprehensive sentiment breakdown.',
  },
  {
    icon: <HiChartBar />,
    title: 'Visual Dashboard',
    desc: 'Interactive charts, word clouds, and trend visualizations for deeper insights.',
  },
  {
    icon: <HiChatBubbleLeftRight />,
    title: 'AI Chatbot',
    desc: 'Chat with VibeBot — our AI assistant that answers any project question A to Z.',
  },
  {
    icon: <HiSparkles />,
    title: 'ML-Powered',
    desc: 'Built with Logistic Regression + TF-IDF vectorization trained on social media data.',
  },
  {
    icon: <HiGlobeAlt />,
    title: 'Multi-Platform',
    desc: 'Analyze text from Twitter, Facebook, Instagram, YouTube, and any social platform.',
  },
]

const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="hero">
      <motion.div
        className="hero-badge"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <HiSparkles /> AI-Powered Sentiment Analysis
      </motion.div>

      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Understand the <span>Mood</span> of<br />
        Social Media
      </motion.h1>

      <motion.p
        className="hero-description"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Classify tweets, posts, and comments as Positive, Negative, or Neutral
        in real-time. Powered by machine learning and built for scale.
      </motion.p>

      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <button
          className="btn-primary"
          onClick={() => navigate('/analyze')}
          id="hero-analyze-btn"
        >
          <HiMagnifyingGlass /> Start Analyzing
        </button>
        <button
          className="btn-secondary"
          onClick={() => navigate('/about')}
          id="hero-learn-btn"
        >
          Learn How It Works
        </button>
      </motion.div>

      <div className="hero-features">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            className="feature-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
          >
            <div className="feature-icon">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-desc">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Home
