# 🚀 CodeSage – AI Coding Practice Mentor

## 🧠 Overview

CodeSage is an AI-powered coding assistant that helps students improve by **learning from their past mistakes**. Unlike traditional platforms, CodeSage uses **Hindsight memory** to remember errors, track progress, and deliver personalized feedback and challenges.

---

## 🎯 Problem Statement

Coding platforms do not remember patterns of mistakes students make.

### ✅ Our Solution

CodeSage acts as a smart mentor that:

- Remembers previous coding mistakes
- Tracks problem-solving behavior
- Provides personalized feedback and challenges
- Shows **before vs after improvement**

---

## 🔥 Key Features

### 🧑‍🏫 AI Mentor Feedback

- Explains what went wrong
- Gives hints (without revealing full solution)
- Encourages learning

### 🧠 Persistent Memory (Hindsight)

- Stores mistake types (logic, syntax, etc.)
- Recalls past mistakes during feedback
- Highlights repeated patterns

### 📈 Growth Tracking

- Generates **personalized growth reports**
- Shows:
  - Strengths
  - Weaknesses
  - Recommendations
  - Before vs After improvement

### 🎯 Personalized Challenges

- Challenges adapt based on weak areas
- Improves targeted learning

### 🏆 Gamification

- XP system
- Progress tracking

---

## 🛠️ Tech Stack

### Frontend

- HTML, CSS, JavaScript

### Backend

- FastAPI (Python)

### AI / LLM

- Groq API (LLMs like LLaMA / Qwen)

### Memory System

- Hindsight (Vectorize)

---

## 🧠 How Hindsight is Used

CodeSage demonstrates full memory loop:

1. **Store** → Mistakes are saved (e.g., logic error)
2. **Recall** → Past mistakes are retrieved
3. **Use** → Feedback references past behavior
4. **Reflect** → Growth reports show improvement over time

---

## 🧪 Example Flow

1. User submits incorrect code
2. AI detects mistake and saves it
3. Next submission:
   - AI says: _“You often make logic errors…”_

4. Report page:
   - Shows _Before vs After improvement_

---

## 🚀 How to Run

### 1. Clone the repo

```bash
git clone https://github.com/your-username/codesage.git
cd codesage
```

### 2. Setup backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Add environment variables

Create `.env` file:

```
GROQ_API_KEY=your_key_here
```

### 4. Run backend

```bash
uvicorn app.main:app --reload
```

### 5. Run frontend

Open:

```
frontend/index.html
```

---

## 📊 Project Structure

```
codesage/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── models/
│   │   ├── config.py
│   │   └── main.py
│
├── frontend/
│   ├── index.html
│   ├── practice.html
│   ├── report.html
│   ├── app.js
│   ├── xp.js
│   └── style.css
```

---

## 🏆 Hackathon Highlights

- ✅ Strong use of Hindsight memory
- ✅ Personalized learning experience
- ✅ Real-time AI feedback
- ✅ Growth tracking & analytics

---

## 🎤 Demo Pitch

> “CodeSage is an AI mentor that doesn’t just detect mistakes — it remembers them, learns from them, and helps users improve over time using persistent memory.”

---

## 👨‍💻 Team

- Your Name(s)

---

## 📌 Future Improvements

- Leaderboard system
- Advanced analytics dashboard
- Multi-language support
- Voice-based mentoring

---

## ⭐ Conclusion

CodeSage transforms coding practice into a **personalized, memory-driven learning experience**, making improvement measurable and intelligent.

---

⭐ If you like this project, give it a star!
