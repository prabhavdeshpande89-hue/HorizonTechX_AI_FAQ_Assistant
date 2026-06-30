from flask import Flask, request, jsonify
from flask_cors import CORS
from chatbot import get_response
import pandas as pd
import os

app = Flask(__name__)

# Enable CORS
CORS(app)


@app.route("/")
def home():
    return jsonify({
        "message": "AI FAQ Assistant API is Running 🚀"
    })


@app.route("/api/chat", methods=["POST"])
def chat():

    data = request.get_json()

    if not data:
        return jsonify({
            "error": "No data received"
        }), 400

    message = data.get("message", "")

    if message == "":
        return jsonify({
            "error": "Message cannot be empty"
        }), 400

    answer = get_response(message)

    return jsonify({
        "question": message,
        "answer": answer
    })


# -------- NEW FAQ API --------
@app.route("/api/faqs", methods=["GET"])
def get_faqs():

    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    CSV_PATH = os.path.join(BASE_DIR, "faq.csv")

    df = pd.read_csv(CSV_PATH)

    return jsonify(df.to_dict(orient="records"))


if __name__ == "__main__":
    app.run(debug=True)