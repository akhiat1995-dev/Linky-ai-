# Linky AI

AI-powered resume analyzer that evaluates and scores professional profiles.

## Tech Stack

- **Backend**: FastAPI, Python, LangChain, FAISS
- **Frontend**: React, Vite, TailwindCSS

## Setup

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env  # Configure your API keys
python main.py
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Deployment

The app is ready for deployment on platforms like Render, Railway, or Vercel.
