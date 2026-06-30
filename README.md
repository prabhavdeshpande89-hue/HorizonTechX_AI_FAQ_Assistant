# 🤖 AI FAQ Assistant

An AI-powered FAQ Chatbot developed using **React.js**, **Flask**, and **Natural Language Processing (NLP)**. The chatbot answers frequently asked questions by finding the most similar question from a dataset using **TF-IDF Vectorization** and **Cosine Similarity**.

This project was developed as part of the **Horizon TechX Internship – Task 2 (AI Chatbot for FAQs)**.

---

## 📌 Features

- 🤖 AI-powered FAQ chatbot
- 💬 Interactive chat interface
- 🔍 Search FAQs instantly
- 📚 FAQ Accordion
- 🧠 NLP-based similarity matching
- ⚡ Fast chatbot responses
- 🎨 Modern responsive UI
- 📞 Contact form
- ✨ Smooth animations using Framer Motion
- 📱 Mobile-friendly design

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router DOM
- Bootstrap 5
- Axios
- Framer Motion
- React Icons

### Backend
- Flask
- Flask-CORS
- Pandas
- Scikit-learn

### NLP
- TF-IDF Vectorizer
- Cosine Similarity

---

## 📂 Project Structure

```
HorizonTechX_AI_FAQ_Assistant
│
├── backend
│   ├── app.py
│   ├── chatbot.py
│   ├── faq.csv
│   ├── requirements.txt
│   └── __pycache__
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/HorizonTechX_AI_FAQ_Assistant.git
```

```
cd HorizonTechX_AI_FAQ_Assistant
```

---

## Backend Setup

```
cd backend
```

Create Virtual Environment

```bash
python -m venv venv
```

Activate Environment

### Windows

```bash
venv\Scripts\activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

Run Flask Server

```bash
python app.py
```

Backend runs on

```
http://127.0.0.1:5000
```

---

## Frontend Setup

```
cd frontend
```

Install Packages

```bash
npm install
```

Run React App

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## 🚀 How It Works

1. User enters a question in the chat interface.
2. React sends the question to the Flask backend.
3. Flask preprocesses the text.
4. TF-IDF converts questions into vectors.
5. Cosine Similarity finds the most relevant FAQ.
6. The best matching answer is returned to the user.
7. React displays the response instantly.

---

## 🧠 NLP Workflow

```
User Question
      │
      ▼
React Chat UI
      │
Axios API Request
      │
      ▼
Flask Backend
      │
Preprocess Text
      │
TF-IDF Vectorization
      │
Cosine Similarity
      │
Best Matching FAQ
      │
Return Answer
      ▼
React Chat Interface
```

---

## 📸 Screenshots

### 🏠 Home Page

(Add Screenshot)

---

### 💬 Chat Page

(Add Screenshot)

---

### ❓ FAQ Page

(Add Screenshot)

---

### 📞 Contact Page

(Add Screenshot)

---

## 📌 API Endpoints

### Home

```
GET /
```

Returns API status.

---

### Chatbot

```
POST /api/chat
```

Request

```json
{
  "message": "How do I submit my task?"
}
```

Response

```json
{
  "question": "How do I submit my task?",
  "answer": "Upload your completed project using the submission portal."
}
```

---

### FAQ List

```
GET /api/faqs
```

Returns all FAQ data.

---

## 🎯 Future Enhancements

- User Authentication
- Admin Dashboard
- Database Integration
- Voice Input
- Multi-language Support
- Chat History
- Dark Mode
- OpenAI/Gemini Integration

---

## 👨‍💻 Developed By

**Prabhav Deshpande**

Horizon TechX Internship Project

---

## 📄 License

This project is developed for educational and internship purposes.