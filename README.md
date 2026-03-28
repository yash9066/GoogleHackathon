# 🌉 INTENTHELPINGBRIDGE

**Turning chaos into clarity** — A Gemini AI-powered universal intent engine that converts messy, unstructured real-world inputs into structured, verified, and life-saving actions.

## 🎯 What It Does

Takes **any combination** of:
- 📝 Text descriptions (accidents, emergencies, disasters)
- 🎤 Voice input (real-time speech recognition)
- 📷 Images (medical reports, accident photos, documents)
- 📍 Location context

And instantly produces:
- ✅ **Structured actions** — step-by-step guidance
- 🚑 **Required services** — ambulance, police, fire brigade
- ⚠️ **Urgency classification** — low, medium, high, critical
- 🔍 **Entity extraction** — people, locations, conditions
- 📞 **Emergency contacts** — region-specific numbers

## 🏗️ Architecture

```
User Input → React Frontend → FastAPI Backend → Gemini AI → Structured Response → Action Engine → UI
```

## 🚀 Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
# Set your Gemini API key in .env
uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## 📁 Project Structure

```
├── backend/
│   ├── main.py                 # FastAPI app + endpoints
│   ├── config.py               # Config + Gemini system prompt
│   ├── models/
│   │   ├── request_model.py    # Pydantic input model
│   │   └── response_model.py   # Pydantic output model
│   └── services/
│       ├── gemini_service.py   # Gemini API wrapper
│       ├── input_processor.py  # Multi-input combiner
│       ├── validation_service.py # Safety-first validation
│       └── action_engine.py    # Service mapping engine
├── frontend/
│   └── src/
│       ├── App.jsx             # Main app shell
│       ├── index.css           # Design system
│       └── components/
│           ├── Header.jsx      # App branding
│           ├── InputForm.jsx   # Text + image input
│           ├── VoiceInput.jsx  # Speech recognition
│           ├── ResultCard.jsx  # Structured results
│           └── LoadingState.jsx # Skeleton loading
```

## 🔑 Tech Stack

- **Frontend**: React + Vite
- **Backend**: Python + FastAPI
- **AI**: Google Gemini 2.0 Flash (multimodal)
- **Voice**: Web Speech API

## 🏆 Built for Google Hackathon

> *"This scales to any real-world messy input system."*

Built to demonstrate how AI can bridge the gap between human intent and complex systems — focused on **social impact** and **saving lives**.
