import { motion } from 'framer-motion'
import {
  HiCog6Tooth,
  HiCpuChip,
  HiBeaker,
  HiChartBar,
  HiSparkles,
  HiDocumentText,
} from 'react-icons/hi2'

const steps = [
  {
    icon: <HiDocumentText />,
    title: 'Data Collection',
    desc: 'Text is collected from social media platforms like Twitter, Facebook, Instagram, and YouTube. The Sentiment140 dataset with 1.6M labeled tweets serves as the training foundation.',
  },
  {
    icon: <HiCog6Tooth />,
    title: 'Text Preprocessing',
    desc: 'Raw text is cleaned by removing URLs, @mentions, hashtags, emojis, and special characters. Then it goes through tokenization, stopword removal, and lemmatization using NLTK.',
  },
  {
    icon: <HiBeaker />,
    title: 'Feature Extraction (TF-IDF)',
    desc: 'Term Frequency-Inverse Document Frequency converts cleaned text into numerical feature vectors. We use up to 10,000 features with bigram support for better context capture.',
  },
  {
    icon: <HiCpuChip />,
    title: 'Model Training',
    desc: 'A Logistic Regression classifier is trained on the TF-IDF features. The model learns to distinguish between Positive, Negative, and Neutral sentiment patterns in text.',
  },
  {
    icon: <HiChartBar />,
    title: 'Evaluation & Metrics',
    desc: 'Model performance is measured using Accuracy, Precision, Recall, and F1-Score. A confusion matrix helps visualize classification quality across all sentiment classes.',
  },
  {
    icon: <HiSparkles />,
    title: 'Prediction & Output',
    desc: 'New text inputs are preprocessed, vectorized, and passed through the trained model. The output includes a sentiment label and probability scores for each class.',
  },
]

const applications = [
  {
    emoji: '🏢',
    title: 'Brand Monitoring',
    desc: 'Track customer sentiment about your brand in real-time',
  },
  {
    emoji: '🗳️',
    title: 'Political Analysis',
    desc: 'Monitor voter sentiment during election campaigns',
  },
  {
    emoji: '📦',
    title: 'Market Research',
    desc: 'Evaluate public response to product launches',
  },
  {
    emoji: '🛡️',
    title: 'Content Moderation',
    desc: 'Identify harmful or negative content automatically',
  },
  {
    emoji: '📈',
    title: 'Trend Detection',
    desc: 'Spot emerging trends from social media chatter',
  },
  {
    emoji: '💬',
    title: 'Customer Support',
    desc: 'Prioritize urgent complaints by sentiment severity',
  },
]

const About = () => {
  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div className="page-header">
        <h1 className="page-title">How It Works</h1>
        <p className="page-subtitle">
          Understanding the ML pipeline behind VibeCheck
        </p>
      </div>

      {/* Pipeline Steps */}
      <div className="glass-card-static" style={{ marginBottom: 32 }}>
        <h2
          style={{
            fontSize: '1.3rem',
            fontWeight: 700,
            color: 'var(--pink-300)',
            marginBottom: 24,
          }}
        >
          🔬 ML Pipeline
        </h2>
        <div className="pipeline-steps">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="pipeline-step"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="step-number">{i + 1}</div>
              <div className="step-content">
                <h3>
                  {step.icon} {step.title}
                </h3>
                <p>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Applications */}
      <div style={{ marginBottom: 32 }}>
        <h2
          style={{
            fontSize: '1.3rem',
            fontWeight: 700,
            color: 'var(--pink-300)',
            marginBottom: 20,
          }}
        >
          🌍 Real-World Applications
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 16,
          }}
        >
          {applications.map((app, i) => (
            <motion.div
              key={i}
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <div style={{ fontSize: '2rem', marginBottom: 12 }}>
                {app.emoji}
              </div>
              <h3
                style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--pink-300)',
                  marginBottom: 6,
                }}
              >
                {app.title}
              </h3>
              <p
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.5,
                }}
              >
                {app.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="glass-card-static">
        <h2
          style={{
            fontSize: '1.3rem',
            fontWeight: 700,
            color: 'var(--pink-300)',
            marginBottom: 20,
          }}
        >
          🛠️ Technology Stack
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 16,
          }}
        >
          {[
            { cat: 'Frontend', items: 'React, Vite, Framer Motion, Recharts' },
            { cat: 'Backend', items: 'Python, FastAPI, Uvicorn' },
            { cat: 'ML/NLP', items: 'scikit-learn, NLTK, TF-IDF' },
            { cat: 'Models', items: 'Logistic Regression (primary)' },
            { cat: 'Preprocessing', items: 'NLTK tokenizer, WordNet lemmatizer' },
            { cat: 'Deployment', items: 'Local dev with Vite proxy' },
          ].map((tech, i) => (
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
                {tech.cat}
              </p>
              <p
                style={{
                  fontSize: '0.95rem',
                  color: 'var(--text-secondary)',
                  fontWeight: 500,
                }}
              >
                {tech.items}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About
