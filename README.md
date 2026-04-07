# JARVIS AI Assistant ⚡

A futuristic JARVIS-inspired AI assistant built using **React, FastAPI, and Python**, featuring real-time UI, voice interaction, and system automation.

---

## 🔥 Features

- 🎤 Always-listening voice assistant
- ⚡ Real-time frontend + backend sync
- 💻 Open apps (Chrome, VS Code, Camera, etc.)
- 🌐 Browser automation (YouTube, Google, GitHub)
- 🧠 Status modes: ONLINE / LISTENING / OFFLINE
- 🔊 Text-to-speech responses
- 🎛 Interactive UI controls

---

## 🛠 Tech Stack

### Frontend
- React + TypeScript
- Vite
- Tailwind CSS

### Backend
- FastAPI (Python)

### Voice Engine
- SpeechRecognition
- PyAudio
- pyttsx3

---

## 📁 Project Structure
Jarvis/
├── Frontend/
├── Backend/
├── mic_test.py
├── test.py
├── README.md
├── .gitignore


---

## ⚙️ Run Locally

### 1. Start Backend
```bash
cd Backend
uvicorn server:app --reload

2. Start Frontend
cd Frontend
npm install
npm run dev

3. Start Voice Engine
python mic_test.py

🎙 Demo Commands
jarvis wake up
open chrome
open vs code
open youtube
what is the time
jarvis go offline

🚀 Future Improvements
AI conversation (ChatGPT integration)
Wake-word detection
Smarter automation
Memory system
👨‍💻 Author

Aayush Chaudhari

⭐ If you like this project, give it a star!

---

# 🚀 STEP 3 — Initialize Git

In your terminal (you’re already in correct folder):

```bash
git init
git add .
git commit -m "Initial commit: JARVIS AI Assistant"