<![CDATA[<div align="center">

# 💗 VibeCheck — AI Sentiment Analysis

**Analyze the mood of social media text using Machine Learning**

![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-1.3-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)

<br/>

<img src="https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square" alt="Status" />
<img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="License" />

</div>

---

## 📌 Problem Statement

With billions of social media posts generated daily, it is impossible to manually determine the sentiment behind them. **VibeCheck** provides an automated solution to classify social media text into **Positive**, **Negative**, or **Neutral** categories using machine learning — enabling real-time monitoring of public opinions and trends.

---

## 🎯 Objectives

1. Preprocess and clean text data collected from social media platforms
2. Train a machine learning model to classify text sentiment with high accuracy
3. Evaluate performance using industry-standard metrics (Accuracy, Precision, Recall, F1-Score)
4. Provide an interactive web interface for real-time sentiment analysis
5. Support batch analysis via CSV file upload
6. Include an AI chatbot assistant for project Q&A

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔍 **Single Text Analysis** | Analyze any text with confidence scores and visual gauge |
| 📂 **Batch CSV Upload** | Upload CSV files for bulk sentiment analysis |
| 🤖 **VibeBot Chatbot** | AI assistant that answers any question about the project |
| 📊 **Analytics Dashboard** | Real-time stats, pie charts, and word cloud |
| 🕐 **Analysis History** | Track and filter all past analyses |
| ☁️ **Word Cloud** | Visual representation of most frequent words |
| 🎨 **Pink Glassmorphism UI** | Stunning dark-mode design with animations |
| 📱 **Responsive Design** | Works on desktop and mobile devices |

---

## 🏗️ System Architecture

```
User → React Frontend (Vite, port 5173)
         ↓ (API calls via Axios)
       FastAPI Backend (Uvicorn, port 8000)
         ↓
       Text Preprocessor (NLTK)
         ↓
       TF-IDF Vectorizer (scikit-learn)
         ↓
       Logistic Regression Model
         ↓
       Sentiment + Confidence Scores
         ↓
       JSON Response → Frontend Charts/Gauges
```

---

## 🧹 ML Pipeline

### 1. Text Preprocessing
- Convert to lowercase
- Remove URLs, @mentions, hashtags, emojis, special characters
- Tokenization using NLTK
- Stopword removal (keeping sentiment words like "not", "very")
- Lemmatization using WordNet

### 2. Feature Extraction
- **TF-IDF Vectorization** with 10,000 max features
- Bigram support (1,2) n-gram range
- Sublinear TF scaling enabled

### 3. Model Training
- **Algorithm:** Logistic Regression (Multinomial)
- **Solver:** LBFGS
- **Classes:** Positive, Neutral, Negative
- **Train/Test Split:** 80/20 with stratification

### 4. Evaluation Metrics
- Accuracy, Precision, Recall, F1-Score
- Confusion Matrix
- Per-class classification report

---

## 📊 Dataset

| Property | Value |
|----------|-------|
| **Source** | Based on Sentiment140 format |
| **Training Samples** | 6,000 (balanced — 2,000 per class) |
| **Labels** | 0 (Negative), 2 (Neutral), 4 (Positive) |
| **Type** | Synthetic social media text with hashtags, emojis, slang |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Framer Motion | Animations & transitions |
| Recharts | Charts & data visualization |
| React Router DOM | Client-side routing |
| Axios | HTTP requests |
| React Icons | Icon library |
| React Hot Toast | Toast notifications |

### Backend
| Technology | Purpose |
|-----------|---------|
| Python 3.9+ | Programming language |
| FastAPI | REST API framework |
| Uvicorn | ASGI server |
| scikit-learn | ML model & TF-IDF |
| NLTK | NLP preprocessing |
| Joblib | Model persistence |
| Pandas & NumPy | Data manipulation |

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9 or higher
- Node.js 18 or higher
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/vibecheck.git
cd vibecheck
```

### 2. Start the Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
```
> The ML model will auto-train on first startup (~5-10 seconds).  
> Backend runs on **http://localhost:8000**

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
> Frontend runs on **http://localhost:5173**

### 4. Open the App
Navigate to **http://localhost:5173** in your browser.

---

## 🔗 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/analyze` | POST | Analyze single text sentiment |
| `/api/analyze/batch` | POST | Batch analyze CSV file |
| `/api/history` | GET | Retrieve analysis history |
| `/api/history` | DELETE | Clear analysis history |
| `/api/stats` | GET | Get aggregate statistics |
| `/api/wordcloud` | GET | Get word frequency data |
| `/api/chatbot` | POST | Chat with VibeBot |
| `/api/model-info` | GET | Get model information |

> 📄 Interactive API docs available at **http://localhost:8000/docs**

---

## 📁 Project Structure

```
vibecheck/
├── backend/
│   ├── main.py                 # FastAPI entry point
│   ├── requirements.txt        # Python dependencies
│   ├── ml/
│   │   ├── __init__.py
│   │   ├── preprocessor.py     # Text cleaning pipeline
│   │   ├── model.py            # Logistic Regression model
│   │   └── dataset.py          # Synthetic data generator
│   └── routes/
│       ├── __init__.py
│       └── analysis.py         # All API endpoints + chatbot
│
├── frontend/
│   ├── index.html              # HTML entry point
│   ├── package.json            # npm dependencies
│   ├── vite.config.js          # Vite configuration
│   └── src/
│       ├── main.jsx            # React entry point
│       ├── App.jsx             # Main app with routing
│       ├── index.css           # Pink glassmorphism design system
│       ├── components/
│       │   ├── AnimatedBackground.jsx
│       │   ├── Sidebar.jsx
│       │   ├── ChatBot.jsx
│       │   ├── SentimentGauge.jsx
│       │   └── WordCloud.jsx
│       └── pages/
│           ├── Home.jsx        # Landing page
│           ├── Analyze.jsx     # Single text analysis
│           ├── BatchAnalysis.jsx
│           ├── Dashboard.jsx
│           ├── History.jsx
│           └── About.jsx       # How it works
│
├── .gitignore
└── README.md
```

---

## 🌍 Real-World Applications

- **Brand Reputation Monitoring** — Understand customer feedback
- **Political Analysis** — Track voter sentiment during campaigns
- **Market Research** — Evaluate public response to product launches
- **Content Moderation** — Identify harmful or negative content
- **Customer Support** — Prioritize complaints by sentiment severity
- **Social Listening** — Monitor conversations about specific topics

---

## 🚀 Future Enhancements

- [ ] Integrate transformer models (BERT, RoBERTa)
- [ ] Multilingual sentiment analysis
- [ ] Real-time Twitter/Reddit API integration
- [ ] Time-series sentiment trend analysis
- [ ] Deep Learning models (LSTM, CNN)
- [ ] Emotion detection (joy, anger, sadness, fear)
- [ ] Named Entity Recognition (NER)
- [ ] Export reports as PDF/CSV

---

## 📝 Conclusion

VibeCheck demonstrates how sentiment analysis can be effectively applied to social media text using classical ML techniques. With Logistic Regression and TF-IDF, the system achieves reliable classification accuracy while providing a stunning, interactive web interface for real-time analysis. The project architecture supports future enhancements with deep learning and live social media integration.

---

<div align="center">

**Made with 💗 by VibeCheck Team**

</div>
]]>
