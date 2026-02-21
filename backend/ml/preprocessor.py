"""
Text Preprocessor for Sentiment Analysis
Handles cleaning, tokenization, stopword removal, and lemmatization.
"""

import re
import string
import nltk
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

# Download required NLTK data
nltk.download('punkt', quiet=True)
nltk.download('punkt_tab', quiet=True)
nltk.download('stopwords', quiet=True)
nltk.download('wordnet', quiet=True)
nltk.download('omw-1.4', quiet=True)


class TextPreprocessor:
    """Cleans and preprocesses social media text for ML analysis."""

    def __init__(self):
        self.lemmatizer = WordNetLemmatizer()
        self.stop_words = set(stopwords.words('english'))
        # Keep some sentiment-bearing stopwords
        self.stop_words -= {'not', 'no', 'nor', 'very', 'too', 'most', 'more',
                            'against', 'above', 'below', 'up', 'down', 'out',
                            'off', 'over', 'under', 'again', 'further'}

    def clean_text(self, text: str) -> str:
        """Full preprocessing pipeline for a single text."""
        if not text or not isinstance(text, str):
            return ""

        # Convert to lowercase
        text = text.lower()

        # Remove URLs
        text = re.sub(r'http\S+|www\.\S+', '', text)

        # Remove mentions (@username)
        text = re.sub(r'@\w+', '', text)

        # Remove hashtags (keep the word, remove #)
        text = re.sub(r'#(\w+)', r'\1', text)

        # Remove RT (retweet indicator)
        text = re.sub(r'\brt\b', '', text)

        # Remove emojis and special unicode characters
        text = re.sub(
            r'[\U0001F600-\U0001F64F\U0001F300-\U0001F5FF'
            r'\U0001F680-\U0001F6FF\U0001F1E0-\U0001F1FF'
            r'\U00002702-\U000027B0\U000024C2-\U0001F251'
            r'\U0000200d\U0000fe0f]+',
            '', text
        )

        # Remove special characters and numbers (keep letters and spaces)
        text = re.sub(r'[^a-zA-Z\s]', '', text)

        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text).strip()

        # Tokenize
        try:
            tokens = word_tokenize(text)
        except Exception:
            tokens = text.split()

        # Remove stopwords and lemmatize
        tokens = [
            self.lemmatizer.lemmatize(token)
            for token in tokens
            if token not in self.stop_words and len(token) > 1
        ]

        return ' '.join(tokens)

    def clean_batch(self, texts: list) -> list:
        """Clean a batch of texts."""
        return [self.clean_text(text) for text in texts]


# Singleton instance
preprocessor = TextPreprocessor()
