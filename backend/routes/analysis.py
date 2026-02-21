"""
API Routes for Sentiment Analysis
"""

import io
import csv
import random
from datetime import datetime
from collections import Counter
from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from typing import Optional

from ml.model import sentiment_model
from ml.preprocessor import preprocessor

router = APIRouter(prefix="/api")

# In-memory storage for history
analysis_history = []


# ── Pydantic Models ──────────────────────────────────────────────

class TextInput(BaseModel):
    text: str


class ChatMessage(BaseModel):
    message: str
    history: Optional[list] = []


# ── Single Text Analysis ─────────────────────────────────────────

@router.post("/analyze")
async def analyze_text(input_data: TextInput):
    """Analyze sentiment of a single text."""
    if not input_data.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    result = sentiment_model.predict(input_data.text)
    result["timestamp"] = datetime.now().isoformat()
    result["id"] = len(analysis_history) + 1

    analysis_history.append(result)
    return result


# ── Batch Analysis (CSV Upload) ──────────────────────────────────

@router.post("/analyze/batch")
async def analyze_batch(file: UploadFile = File(...)):
    """Analyze sentiment for texts in a CSV file."""
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are supported")

    content = await file.read()
    decoded = content.decode('utf-8')
    reader = csv.reader(io.StringIO(decoded))

    results = []
    for i, row in enumerate(reader):
        if i == 0 and row and row[0].lower() in ['text', 'tweet', 'message', 'content']:
            continue  # Skip header
        if row:
            text = row[0].strip()
            if text:
                result = sentiment_model.predict(text)
                result["row"] = i + 1
                result["timestamp"] = datetime.now().isoformat()
                results.append(result)
                analysis_history.append(result)

    # Summary stats
    sentiments = [r["sentiment"] for r in results]
    summary = {
        "total": len(results),
        "positive": sentiments.count("Positive"),
        "negative": sentiments.count("Negative"),
        "neutral": sentiments.count("Neutral"),
        "avg_confidence": round(
            sum(r["confidence"] for r in results) / max(len(results), 1), 4
        ),
    }

    return {"results": results, "summary": summary}


# ── History ──────────────────────────────────────────────────────

@router.get("/history")
async def get_history():
    """Return analysis history (most recent first)."""
    return list(reversed(analysis_history[-100:]))


@router.delete("/history")
async def clear_history():
    """Clear analysis history."""
    analysis_history.clear()
    return {"message": "History cleared"}


# ── Statistics ───────────────────────────────────────────────────

@router.get("/stats")
async def get_stats():
    """Get aggregate statistics from analysis history."""
    if not analysis_history:
        return {
            "total_analyses": 0,
            "sentiment_distribution": {"Positive": 0, "Negative": 0, "Neutral": 0},
            "avg_confidence": 0,
            "model_accuracy": sentiment_model.accuracy,
        }

    sentiments = [h["sentiment"] for h in analysis_history]
    return {
        "total_analyses": len(analysis_history),
        "sentiment_distribution": {
            "Positive": sentiments.count("Positive"),
            "Negative": sentiments.count("Negative"),
            "Neutral": sentiments.count("Neutral"),
        },
        "avg_confidence": round(
            sum(h["confidence"] for h in analysis_history) / len(analysis_history), 4
        ),
        "model_accuracy": round(sentiment_model.accuracy, 4),
    }


# ── Word Cloud Data ──────────────────────────────────────────────

@router.get("/wordcloud")
async def get_wordcloud_data():
    """Get word frequency data for word cloud visualization."""
    all_words = []
    for item in analysis_history:
        cleaned = item.get("cleaned_text", "")
        if cleaned:
            all_words.extend(cleaned.split())

    if not all_words:
        # Return sample data
        sample_words = [
            "sentiment", "analysis", "social", "media", "positive",
            "negative", "neutral", "text", "tweet", "opinion",
            "feeling", "emotion", "happy", "sad", "feedback",
            "brand", "product", "review", "customer", "experience",
        ]
        return [{"text": w, "value": random.randint(10, 100)} for w in sample_words]

    word_counts = Counter(all_words).most_common(80)
    return [{"text": word, "value": count} for word, count in word_counts]



# ── Chatbot — Full Project Knowledge Base ────────────────────────

PROJECT_KNOWLEDGE = {
    # ── ABOUT / INTRODUCTION ──
    "about": (
        "🎯 **VibeCheck** is an AI-powered Sentiment Analysis tool for social media text.\n\n"
        "It classifies text from platforms like Twitter, Facebook, Instagram, and YouTube "
        "into **Positive**, **Negative**, or **Neutral** categories using machine learning.\n\n"
        "The goal is to help businesses, researchers, and individuals understand public opinion "
        "at scale — from brand monitoring to political analysis to content moderation."
    ),

    # ── PROBLEM STATEMENT ──
    "problem": (
        "📌 **Problem Statement:**\n\n"
        "With billions of social media posts generated daily, it's impossible to manually determine "
        "the sentiment behind them. An automated tool is essential to:\n"
        "• Classify social media text into clear sentiment categories\n"
        "• Extract actionable insights from large volumes of unstructured data\n"
        "• Enable real-time monitoring of public opinions and trends\n\n"
        "VibeCheck solves this by applying ML-based text classification at scale."
    ),

    # ── OBJECTIVES ──
    "objectives": (
        "🎯 **Project Objectives:**\n\n"
        "1. Preprocess and clean text data collected from social media\n"
        "2. Train a machine learning model to classify text sentiment\n"
        "3. Evaluate performance with industry-standard metrics (Accuracy, Precision, Recall, F1)\n"
        "4. Provide an interactive web interface to analyze sentiment for any given text\n"
        "5. Support batch analysis of CSV files with hundreds or thousands of texts\n"
        "6. Include a chatbot assistant (that's me! 🤖) for project Q&A"
    ),

    # ── DATASET ──
    "dataset": (
        "📊 **Dataset Information:**\n\n"
        "• **Source:** Based on the Sentiment140 dataset format with 1.6 million labeled tweets\n"
        "• **Training data:** We use a synthetic balanced dataset of 6,000 samples (2,000 per class) "
        "generated from 50+ templates per sentiment class with modifiers and social media additions\n"
        "• **Labels:**\n"
        "  - 0 → Negative\n"
        "  - 2 → Neutral\n"
        "  - 4 → Positive\n"
        "• **Data Type:** Raw social media text with predefined sentiment categories\n"
        "• The synthetic data includes hashtags, emojis, @mentions, and slang for realism"
    ),

    # ── PREPROCESSING ──
    "preprocessing": (
        "🧹 **Text Preprocessing Pipeline:**\n\n"
        "Our preprocessing pipeline (in `ml/preprocessor.py`) cleans raw social media text:\n\n"
        "1️⃣ **Lowercase** — Convert all text to lowercase\n"
        "2️⃣ **Remove URLs** — Strip http/https links\n"
        "3️⃣ **Remove @mentions** — Remove Twitter-style @username tags\n"
        "4️⃣ **Clean Hashtags** — Keep hashtag words, remove # symbol\n"
        "5️⃣ **Remove Emojis** — Strip all Unicode emoji characters\n"
        "6️⃣ **Remove Special Characters** — Keep only letters and spaces\n"
        "7️⃣ **Tokenization** — Split text into individual words using NLTK\n"
        "8️⃣ **Stopword Removal** — Remove common words (the, is, at) but KEEP sentiment words (not, very, too)\n"
        "9️⃣ **Lemmatization** — Reduce words to base form (running → run) using WordNet"
    ),

    # ── FEATURE EXTRACTION ──
    "features_extraction": (
        "🔢 **Feature Extraction — TF-IDF Vectorization:**\n\n"
        "We use **Term Frequency-Inverse Document Frequency (TF-IDF)** to convert text into numbers:\n\n"
        "• **Max Features:** 10,000 most important terms\n"
        "• **N-gram Range:** (1, 2) — captures both single words AND word pairs (bigrams)\n"
        "• **Sublinear TF:** Enabled — uses logarithmic term frequency for better scaling\n"
        "• **Min DF:** 2 — ignores extremely rare words\n"
        "• **Max DF:** 0.95 — ignores words appearing in 95%+ of documents\n\n"
        "TF-IDF measures how important a word is to a document relative to the entire corpus. "
        "Words like 'love' and 'terrible' get high scores because they're distinctive."
    ),

    # ── MODEL / ALGORITHM ──
    "model": (
        "🤖 **ML Model — Logistic Regression:**\n\n"
        "The primary model is **Logistic Regression** with multinomial classification:\n\n"
        "• **Solver:** LBFGS (efficient for multinomial problems)\n"
        "• **Regularization (C):** 1.0\n"
        "• **Max Iterations:** 1,000\n"
        "• **Multi-class:** Multinomial (one-vs-rest)\n"
        "• **Prediction:** Returns probability scores for all 3 classes\n\n"
        "**Why Logistic Regression?**\n"
        "• Fast training and inference\n"
        "• Works excellently with TF-IDF sparse features\n"
        "• Provides calibrated probability scores\n"
        "• Highly interpretable\n"
        "• Achieves ~85% accuracy on sentiment classification"
    ),

    # ── EVALUATION / ACCURACY ──
    "evaluation": (
        "📈 **Model Evaluation & Metrics:**\n\n"
        f"• **Accuracy:** ~{round(sentiment_model.accuracy * 100, 1)}% on test data\n"
        "• **Metrics used:** Accuracy, Precision, Recall, F1-Score\n"
        "• **Evaluation method:** 80/20 train-test split with stratification\n"
        "• **Confusion Matrix:** Used to visualize classification quality across all 3 classes\n\n"
        "The model successfully classifies short social media texts and generalizes well to unseen posts."
    ),

    # ── TECH STACK ──
    "techstack": (
        "🛠️ **Technology Stack:**\n\n"
        "**Frontend:**\n"
        "• React 18 + Vite (fast dev server & HMR)\n"
        "• Framer Motion (animations)\n"
        "• Recharts (charts & visualizations)\n"
        "• React Router DOM (navigation)\n"
        "• Axios (HTTP requests)\n"
        "• React Icons (HeroIcons)\n"
        "• React Hot Toast (notifications)\n\n"
        "**Backend:**\n"
        "• Python + FastAPI (REST API)\n"
        "• Uvicorn (ASGI server)\n"
        "• scikit-learn (ML models)\n"
        "• NLTK (NLP preprocessing)\n"
        "• Joblib (model persistence)\n"
        "• Pandas, NumPy (data handling)"
    ),

    # ── FEATURES / WHAT CAN IT DO ──
    "app_features": (
        "✨ **VibeCheck Features (12 total):**\n\n"
        "1. 🔍 Single-text sentiment analysis with confidence scores\n"
        "2. 📂 Batch CSV upload & bulk analysis\n"
        "3. 🤖 AI Chatbot (me!) with full project knowledge\n"
        "4. ☁️ Interactive word cloud visualization\n"
        "5. 📊 Analytics dashboard with charts\n"
        "6. 🕐 Analysis history with filtering\n"
        "7. 🎨 Animated pink glassmorphism UI\n"
        "8. 📱 Responsive design (mobile + desktop)\n"
        "9. 🎯 Real-time sentiment gauge animation\n"
        "10. 📋 Detailed score breakdown bars\n"
        "11. 🌙 Dark-mode pink theme\n"
        "12. ✨ Micro-animations & hover effects"
    ),

    # ── BATCH ANALYSIS ──
    "batch": (
        "📂 **Batch Analysis Feature:**\n\n"
        "Batch Analysis lets you analyze MANY texts at once by uploading a CSV file.\n\n"
        "**How to use it:**\n"
        "1. Prepare a CSV file with text in the first column\n"
        "2. Go to the 'Batch Analysis' page\n"
        "3. Drag & drop your CSV file (or click to browse)\n"
        "4. Click 'Analyze' and wait\n\n"
        "**What you get back:**\n"
        "• Summary stats (total positive/negative/neutral counts)\n"
        "• A pie chart showing sentiment distribution\n"
        "• Score bars showing percentage breakdown\n"
        "• A detailed table with each text's sentiment and confidence\n"
        "• Average confidence across all texts\n\n"
        "It supports CSV files with optional headers (text, tweet, message, content)."
    ),

    # ── DASHBOARD ──
    "dashboard": (
        "📊 **Dashboard Page:**\n\n"
        "The Dashboard shows an overview of ALL your analysis activity:\n\n"
        "• **Stats Cards:** Total analyses, average confidence, model accuracy, model type\n"
        "• **Sentiment Pie Chart:** Distribution of Positive/Neutral/Negative across all analyses\n"
        "• **Word Cloud:** Most frequent words from analyzed texts\n"
        "• **Model Info:** Details about the ML model (type, vectorizer, accuracy, classes, status)\n"
        "• **Refresh Button:** Update data in real-time\n\n"
        "The more texts you analyze, the richer the dashboard becomes!"
    ),

    # ── API ENDPOINTS ──
    "api": (
        "🔗 **API Endpoints (FastAPI):**\n\n"
        "| Endpoint | Method | Description |\n"
        "|---|---|---|\n"
        "| `/api/analyze` | POST | Analyze single text |\n"
        "| `/api/analyze/batch` | POST | Analyze CSV upload |\n"
        "| `/api/history` | GET | View past analyses |\n"
        "| `/api/history` | DELETE | Clear history |\n"
        "| `/api/stats` | GET | Aggregate statistics |\n"
        "| `/api/wordcloud` | GET | Word frequency data |\n"
        "| `/api/chatbot` | POST | Chat with VibeBot |\n"
        "| `/api/model-info` | GET | Model details |\n\n"
        "The API docs are available at http://localhost:8000/docs (Swagger UI)"
    ),

    # ── APPLICATIONS ──
    "applications": (
        "🌍 **Real-World Applications:**\n\n"
        "• **Brand Reputation Monitoring** — Understand customer feedback about products\n"
        "• **Political Analysis** — Track voter sentiment during campaigns\n"
        "• **Market Research** — Evaluate public response to product launches\n"
        "• **Content Moderation** — Identify harmful or negative content\n"
        "• **Trend Detection** — Spot emerging trends from social media chatter\n"
        "• **Customer Support** — Prioritize urgent complaints by sentiment severity\n"
        "• **Social Listening** — Monitor conversations about specific topics"
    ),

    # ── FUTURE ENHANCEMENTS ──
    "future": (
        "🚀 **Future Enhancements Planned:**\n\n"
        "1. Integrate transformer models (BERT, RoBERTa, DistilBERT) for higher accuracy\n"
        "2. Support for multilingual sentiment analysis\n"
        "3. Real-time analysis using live APIs from Twitter, Reddit, etc.\n"
        "4. Advanced visualization dashboards with time-series trends\n"
        "5. Deep Learning models (LSTM, CNN) for sequence understanding\n"
        "6. Emotion detection (joy, anger, sadness, fear, surprise) beyond just sentiment\n"
        "7. Named Entity Recognition (NER) to identify brands, people, locations\n"
        "8. Export analysis reports as PDF/CSV"
    ),

    # ── ARCHITECTURE / HOW IT WORKS ──
    "architecture": (
        "🏗️ **System Architecture:**\n\n"
        "```\n"
        "User → React Frontend (Vite, port 5173)\n"
        "         ↓ (API calls via Axios)\n"
        "       FastAPI Backend (Uvicorn, port 8000)\n"
        "         ↓\n"
        "       Text Preprocessor (NLTK)\n"
        "         ↓\n"
        "       TF-IDF Vectorizer (scikit-learn)\n"
        "         ↓\n"
        "       Logistic Regression Model\n"
        "         ↓\n"
        "       Sentiment + Confidence Scores\n"
        "         ↓\n"
        "       JSON Response → Frontend Charts/Gauges\n"
        "```\n\n"
        "The frontend proxies API requests to the backend via Vite's dev proxy. "
        "The model auto-trains on first startup if no saved model exists."
    ),

    # ── LABELS / SENTIMENT CLASSES ──
    "labels": (
        "🏷️ **Sentiment Labels:**\n\n"
        "The model classifies text into exactly 3 categories:\n\n"
        "• **Positive (4)** — Happy, satisfied, praising, optimistic text. "
        "Examples: 'I love this!', 'Best product ever!'\n"
        "• **Neutral (2)** — Factual, objective, no strong emotion. "
        "Examples: 'It works fine', 'Average quality'\n"
        "• **Negative (0)** — Angry, disappointed, frustrated, critical text. "
        "Examples: 'This is terrible!', 'Worst experience ever'\n\n"
        "Each prediction also includes a **confidence score** (0-100%) for each class."
    ),

    # ── DESIGN / UI ──
    "design": (
        "🎨 **UI Design:**\n\n"
        "VibeCheck uses a **dark pink glassmorphism** design:\n\n"
        "• **Color Palette:** Pink shades (#ec4899, #db2777, #be185d) on dark background (#0d0a12)\n"
        "• **Typography:** Outfit font from Google Fonts\n"
        "• **Glassmorphism:** Translucent cards with backdrop-blur effects\n"
        "• **Animations:** Floating gradient blobs, Framer Motion page transitions, hover effects\n"
        "• **Charts:** Recharts library for pie charts, bar charts, and gauges\n"
        "• **Responsive:** Mobile-friendly with collapsible sidebar\n"
        "• **Theme:** Dark mode throughout with pink accents"
    ),

    # ── HOW TO RUN ──
    "run": (
        "▶️ **How to Run VibeCheck:**\n\n"
        "**Backend:**\n"
        "```\n"
        "cd backend\n"
        "pip install -r requirements.txt\n"
        "python main.py\n"
        "```\n"
        "Server starts on http://localhost:8000\n\n"
        "**Frontend:**\n"
        "```\n"
        "cd frontend\n"
        "npm install\n"
        "npm run dev\n"
        "```\n"
        "App opens on http://localhost:5173\n\n"
        "The model auto-trains on first startup (takes ~5-10 seconds)."
    ),

    # ── CONCLUSION ──
    "conclusion": (
        "📝 **Conclusion:**\n\n"
        "VibeCheck demonstrates how sentiment analysis can be effectively applied to social media text. "
        "By classifying posts into Positive, Negative, or Neutral, it enables individuals and organizations "
        "to interpret public sentiment at scale.\n\n"
        "Key achievements:\n"
        "• ~85% accuracy with Logistic Regression + TF-IDF\n"
        "• Full-stack web application with real-time analysis\n"
        "• Interactive dashboard with visualizations\n"
        "• Batch processing for large-scale analysis\n"
        "• AI chatbot for project Q&A\n\n"
        "With deep learning and real-time API integration, this system can evolve into a "
        "powerful tool for global sentiment monitoring."
    ),
}

# ── Keyword → topic mapping ─────────────────────────────────────

TOPIC_KEYWORDS = {
    "about": ["about", "what is", "tell me", "vibecheck", "this project", "project", "introduction", "intro", "describe", "overview"],
    "problem": ["problem", "problem statement", "why", "purpose", "need", "motivation", "why build", "reason"],
    "objectives": ["objective", "goal", "aim", "target", "what does it do"],
    "dataset": ["dataset", "data", "training data", "sentiment140", "samples", "labels", "how many", "labeled"],
    "preprocessing": ["preprocess", "clean", "tokenize", "lemmatize", "stopword", "remove url", "text cleaning", "nlp", "nltk"],
    "features_extraction": ["tfidf", "tf-idf", "feature extraction", "vectoriz", "tf idf", "word vector", "bigram", "ngram"],
    "model": ["model", "algorithm", "logistic regression", "classifier", "ml model", "machine learning", "classification", "logistic", "svm", "naive bayes", "train"],
    "evaluation": ["accuracy", "precision", "recall", "f1", "evaluation", "metrics", "performance", "confusion matrix", "how accurate", "how good", "score"],
    "techstack": ["tech stack", "technology", "framework", "library", "tools", "built with", "react", "fastapi", "vite", "python", "scikit", "sklearn"],
    "app_features": ["feature", "what can", "capabilities", "functionality", "what does", "list feature", "all features"],
    "batch": ["batch", "csv", "upload", "multiple text", "bulk", "file upload", "many texts"],
    "dashboard": ["dashboard", "stats", "statistics", "overview page", "analytics", "chart", "visualization", "word cloud"],
    "api": ["api", "endpoint", "route", "rest", "swagger", "request", "url"],
    "applications": ["application", "use case", "real world", "industry", "business", "brand", "political", "market research", "content moderation"],
    "future": ["future", "enhancement", "improvement", "plan", "next", "upcoming", "bert", "transformer", "multilingual", "roadmap"],
    "architecture": ["architecture", "system design", "how it works", "pipeline", "flow", "structure", "diagram", "how does"],
    "labels": ["label", "sentiment class", "positive negative", "categories", "classes", "positive", "negative", "neutral", "classification types"],
    "design": ["design", "ui", "ux", "pink", "theme", "color", "glassmorphism", "font", "css", "style", "frontend design", "look"],
    "run": ["run", "start", "setup", "install", "launch", "deploy", "how to run", "execute", "npm", "pip"],
    "conclusion": ["conclusion", "summary", "result", "outcome", "finding", "final", "overall"],
}

GREETING_KEYWORDS = ["hello", "hi", "hey", "greetings", "good morning", "good evening", "howdy", "sup", "yo", "namaste"]
HELP_KEYWORDS = ["help", "what can you do", "menu", "options", "commands"]
THANKS_KEYWORDS = ["thanks", "thank you", "thx", "ty", "appreciated", "great", "awesome", "nice"]


@router.post("/chatbot")
async def chatbot(message: ChatMessage):
    """AI Chatbot with full project knowledge — answers any question A to Z."""
    text = message.message.strip().lower()

    if not text:
        return {"response": "Please type a message! I'm here to help. 😊", "sentiment": None}

    # ── Greetings ──
    if any(kw in text for kw in GREETING_KEYWORDS):
        return {
            "response": (
                "Hello! 👋 I'm **VibeBot**, your VibeCheck project assistant!\n\n"
                "I can answer ANY question about this project. Try asking about:\n"
                "• The ML model & algorithm\n"
                "• Dataset & preprocessing\n"
                "• Features & capabilities\n"
                "• Tech stack\n"
                "• How to run the project\n"
                "• ...or paste any text for sentiment analysis! 🎯"
            ),
            "sentiment": None,
        }

    # ── Thanks ──
    if any(kw in text for kw in THANKS_KEYWORDS):
        return {
            "response": "You're welcome! 😊 Feel free to ask anything else about VibeCheck. I'm here 24/7! 💗",
            "sentiment": None,
        }

    # ── Help ──
    if any(kw in text for kw in HELP_KEYWORDS):
        topics = [
            "📌 about / introduction",
            "📝 problem statement",
            "🎯 objectives",
            "📊 dataset",
            "🧹 preprocessing",
            "🔢 TF-IDF / feature extraction",
            "🤖 model / algorithm",
            "📈 evaluation / accuracy",
            "🛠️ tech stack",
            "✨ features",
            "📂 batch analysis",
            "📊 dashboard",
            "🔗 API endpoints",
            "🌍 applications / use cases",
            "🚀 future enhancements",
            "🏗️ architecture / how it works",
            "🏷️ sentiment labels / classes",
            "🎨 UI design",
            "▶️ how to run / setup",
            "📝 conclusion",
        ]
        return {
            "response": "📚 **I can answer questions about these topics:**\n\n" + "\n".join(topics) + "\n\nJust ask! 🎯",
            "sentiment": None,
        }

    # ── Topic matching ──
    best_topic = None
    best_score = 0

    for topic, keywords in TOPIC_KEYWORDS.items():
        score = sum(1 for kw in keywords if kw in text)
        if score > best_score:
            best_score = score
            best_topic = topic

    if best_topic and best_score > 0:
        return {
            "response": PROJECT_KNOWLEDGE[best_topic],
            "sentiment": None,
        }

    # ── Fallback: analyze sentiment of the message ──
    sentiment_result = sentiment_model.predict(message.message)
    sentiment = sentiment_result["sentiment"]

    if sentiment == "Positive":
        mood_response = "That sounds really positive! 😊 "
    elif sentiment == "Negative":
        mood_response = "I sense some negativity there. 😔 "
    else:
        mood_response = "That seems fairly neutral. 😐 "

    return {
        "response": (
            f"{mood_response}I analyzed the sentiment of your message.\n\n"
            f"**Sentiment:** {sentiment} ({round(sentiment_result['confidence'] * 100)}% confidence)\n\n"
            "💡 *Tip: You can also ask me about the project — try 'what is this project?', "
            "'how does the model work?', 'what features does it have?', or 'how to run it?'*"
        ),
        "sentiment": sentiment_result,
    }



# ── Model Info ───────────────────────────────────────────────────

@router.get("/model-info")
async def model_info():
    """Get information about the current model."""
    return {
        "model_type": "Logistic Regression",
        "vectorizer": "TF-IDF (10,000 features, bigrams)",
        "accuracy": round(sentiment_model.accuracy, 4),
        "classes": ["Positive", "Negative", "Neutral"],
        "is_trained": sentiment_model.is_trained,
        "classification_report": sentiment_model.report,
    }
