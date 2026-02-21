import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Sidebar from './components/Sidebar'
import ChatBot from './components/ChatBot'
import AnimatedBackground from './components/AnimatedBackground'
import Home from './pages/Home'
import Analyze from './pages/Analyze'
import BatchAnalysis from './pages/BatchAnalysis'
import Dashboard from './pages/Dashboard'
import History from './pages/History'
import About from './pages/About'

function App() {
  return (
    <Router>
      <div className="app-layout">
        <AnimatedBackground />
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyze" element={<Analyze />} />
            <Route path="/batch" element={<BatchAnalysis />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/history" element={<History />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <ChatBot />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'rgba(13, 10, 18, 0.95)',
              color: '#fdf2f8',
              border: '1px solid rgba(236, 72, 153, 0.2)',
              backdropFilter: 'blur(20px)',
              fontFamily: 'Outfit, sans-serif',
            },
          }}
        />
      </div>
    </Router>
  )
}

export default App
