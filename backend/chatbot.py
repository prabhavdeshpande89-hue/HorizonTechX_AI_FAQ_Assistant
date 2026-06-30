import os
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Get the directory where chatbot.py is located
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Create the full path to faq.csv
CSV_PATH = os.path.join(BASE_DIR, "faq.csv")

# Load dataset
df = pd.read_csv(CSV_PATH)

questions = df["Question"]
answers = df["Answer"]

vectorizer = TfidfVectorizer()
faq_vectors = vectorizer.fit_transform(questions)


def get_response(user_query):
    user_vector = vectorizer.transform([user_query])

    similarity = cosine_similarity(user_vector, faq_vectors)

    best_match = similarity.argmax()

    return answers.iloc[best_match]