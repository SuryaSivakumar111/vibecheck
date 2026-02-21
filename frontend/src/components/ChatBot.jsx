import { useState, useRef, useEffect } from 'react'
import { HiChatBubbleLeftRight, HiXMark, HiPaperAirplane } from 'react-icons/hi2'
import axios from 'axios'

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      content: "Hello! 👋 I'm VibeBot, your VibeCheck assistant! Ask me anything about this project — the ML pipeline, features, tech stack, dataset, or just paste text to analyze!",
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMsg = { role: 'user', content: input.trim() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await axios.post('/api/chatbot', {
        message: userMsg.content,
        history: messages,
      })

      const botMsg = { role: 'bot', content: res.data.response }
      if (res.data.sentiment) {
        botMsg.sentiment = res.data.sentiment
      }
      setMessages((prev) => [...prev, botMsg])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          content: "Sorry, I'm having trouble connecting to the server. Please make sure the backend is running! 🔧",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      <button
        className="chatbot-trigger"
        onClick={() => setIsOpen(!isOpen)}
        id="chatbot-trigger"
      >
        <span className="pulse-ring"></span>
        {isOpen ? <HiXMark /> : <HiChatBubbleLeftRight />}
      </button>

      {isOpen && (
        <div className="chatbot-panel animate-fade-in-up">
          <div className="chatbot-header">
            <div className="chatbot-header-icon">🤖</div>
            <div className="chatbot-header-info">
              <h3>VibeBot</h3>
              <p>AI Project Assistant</p>
            </div>
            <button className="chatbot-close" onClick={() => setIsOpen(false)}>
              <HiXMark />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.role}`}>
                {msg.content}
                {msg.sentiment && (
                  <div style={{ marginTop: 8 }}>
                    <span
                      className={`badge badge-${msg.sentiment.sentiment.toLowerCase()}`}
                    >
                      {msg.sentiment.sentiment} ({(msg.sentiment.confidence * 100).toFixed(0)}%)
                    </span>
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="chat-message bot">
                <div className="loader" style={{ width: 16, height: 16 }}></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input-area">
            <input
              className="chatbot-input"
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              id="chatbot-input"
            />
            <button
              className="chatbot-send"
              onClick={sendMessage}
              disabled={loading}
              id="chatbot-send"
            >
              <HiPaperAirplane />
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default ChatBot
