# Multilingual AI Voice Chatbot (Nova)

Nova is an intelligent, voice-activated AI chatbot built with **Django** and powered by **Google's Gemini API**. It utilizes modern native browser APIs for completely free, real-time Speech-to-Text (STT) and Text-to-Speech (TTS), and features a premium, responsive glassmorphic UI.

## 🌟 Features

- **Conversational AI**: Powered by Google's `gemini-2.5-flash` model for fast, accurate, and context-aware responses.
- **Voice Interactions**: Speak to the bot and listen to its replies using native browser Web Speech API (No extra paid TTS/STT APIs required).
- **Multilingual Support**: Supports English, Hindi, and Marathi natively. The prompt logic and voice engines dynamically switch to match your selected language.
- **Context Memory**: Remembers the last 10 messages of your conversation to maintain seamless context.
- **Premium Interface**: A modern dark mode design with vibrant gradient accents, glassmorphic effects, micro-animations, and animated chat bubbles.
- **SQLite Database**: Automatically saves your conversation history locally.

## 🚀 Tech Stack

- **Backend**: Python, Django
- **LLM Engine**: Google Gemini API (`google-generativeai`)
- **Frontend**: HTML5, Vanilla CSS, Vanilla JavaScript
- **Database**: SQLite3

## ⚙️ Setup Instructions

### 1. Prerequisites
- Python 3.8+ installed on your system.
- A free Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/).

### 2. Installation
Clone the repository and navigate into the project directory:
```bash
git clone https://github.com/hetaanshsanghvi/AI-Voice-Chat-Bot.git
cd AI-Voice-Chat-Bot
```

### 3. Environment Variables
Create a file named `.env` in the root directory (alongside `manage.py`) and add your Gemini API key:
```env
GEMINI_API_KEY=your_api_key_here
```

### 4. Setup and Run (Windows)
We have included automated batch scripts for easy setup.

**To initialize the project for the first time:**
Double-click `setup.bat`
*(This will automatically create a virtual environment, install dependencies from `requirements.txt`, and run database migrations).*

**To start the server:**
Double-click `run_server.bat`
*(This will activate the virtual environment and start the Django development server).*

### 5. Usage
Open your web browser and navigate to:
**http://127.0.0.1:8000/**

> **Note:** For the best Voice AI experience, it is highly recommended to use **Google Chrome** or **Microsoft Edge**, as they possess the highest quality native TTS voices and robust Speech Recognition support. Ensure you grant microphone permissions when prompted!
