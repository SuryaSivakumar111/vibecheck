"""
Sentiment Analysis ML Model
Logistic Regression with TF-IDF vectorization.
Auto-trains on startup if no saved model exists.
"""

import os
import joblib
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score

from ml.preprocessor import preprocessor
from ml.dataset import generate_dataset

MODEL_DIR = os.path.join(os.path.dirname(__file__), '..', 'saved_models')
MODEL_PATH = os.path.join(MODEL_DIR, 'sentiment_model.joblib')
VECTORIZER_PATH = os.path.join(MODEL_DIR, 'tfidf_vectorizer.joblib')

LABEL_MAP = {0: 'Negative', 2: 'Neutral', 4: 'Positive'}
LABEL_TO_INT = {'Negative': 0, 'Neutral': 2, 'Positive': 4}


class SentimentModel:
    """Wraps a Logistic Regression classifier with TF-IDF for sentiment analysis."""

    def __init__(self):
        self.vectorizer = TfidfVectorizer(
            max_features=10000,
            ngram_range=(1, 2),
            min_df=2,
            max_df=0.95,
            sublinear_tf=True,
        )
        self.model = LogisticRegression(
            C=1.0,
            max_iter=1000,
            solver='lbfgs',
            multi_class='multinomial',
            random_state=42,
        )
        self.is_trained = False
        self.accuracy = 0.0
        self.report = ""

    def train(self, dataset=None):
        """Train the model on the synthetic dataset."""
        if dataset is None:
            dataset = generate_dataset(size=6000)

        texts = [item['text'] for item in dataset]
        labels = [item['sentiment'] for item in dataset]

        # Preprocess
        cleaned_texts = preprocessor.clean_batch(texts)

        # Split
        X_train, X_test, y_train, y_test = train_test_split(
            cleaned_texts, labels, test_size=0.2, random_state=42, stratify=labels
        )

        # Vectorize
        X_train_tfidf = self.vectorizer.fit_transform(X_train)
        X_test_tfidf = self.vectorizer.transform(X_test)

        # Train
        self.model.fit(X_train_tfidf, y_train)

        # Evaluate
        y_pred = self.model.predict(X_test_tfidf)
        self.accuracy = accuracy_score(y_test, y_pred)
        target_names = ['Negative', 'Neutral', 'Positive']
        self.report = classification_report(y_test, y_pred, target_names=target_names)

        print(f"\n✅ Model trained with accuracy: {self.accuracy:.4f}")
        print(self.report)

        self.is_trained = True
        self.save()

    def predict(self, text: str) -> dict:
        """Predict sentiment for a single text."""
        if not self.is_trained:
            raise ValueError("Model not trained yet!")

        cleaned = preprocessor.clean_text(text)
        if not cleaned:
            return {
                "original_text": text,
                "cleaned_text": "",
                "sentiment": "Neutral",
                "confidence": 0.5,
                "scores": {"Positive": 0.33, "Negative": 0.33, "Neutral": 0.34},
            }

        X = self.vectorizer.transform([cleaned])
        prediction = self.model.predict(X)[0]
        probabilities = self.model.predict_proba(X)[0]

        # Map class indices to labels
        classes = self.model.classes_
        scores = {}
        for cls, prob in zip(classes, probabilities):
            scores[LABEL_MAP[cls]] = round(float(prob), 4)

        sentiment = LABEL_MAP[prediction]
        confidence = round(float(max(probabilities)), 4)

        return {
            "original_text": text,
            "cleaned_text": cleaned,
            "sentiment": sentiment,
            "confidence": confidence,
            "scores": scores,
        }

    def predict_batch(self, texts: list) -> list:
        """Predict sentiment for multiple texts."""
        return [self.predict(text) for text in texts]

    def save(self):
        """Save model and vectorizer to disk."""
        os.makedirs(MODEL_DIR, exist_ok=True)
        joblib.dump(self.model, MODEL_PATH)
        joblib.dump(self.vectorizer, VECTORIZER_PATH)
        print(f"💾 Model saved to {MODEL_DIR}")

    def load(self):
        """Load model and vectorizer from disk."""
        if os.path.exists(MODEL_PATH) and os.path.exists(VECTORIZER_PATH):
            self.model = joblib.load(MODEL_PATH)
            self.vectorizer = joblib.load(VECTORIZER_PATH)
            self.is_trained = True
            print("📦 Model loaded from disk")
            return True
        return False

    def initialize(self):
        """Load existing model or train a new one."""
        if not self.load():
            print("🔧 No saved model found. Training new model...")
            self.train()
        return self


# Singleton instance
sentiment_model = SentimentModel()
