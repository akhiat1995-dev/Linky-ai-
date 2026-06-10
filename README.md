# Linky AI

AI-powered LinkedIn profile analyzer with ATS matching. Analyse your LinkedIn profile, get scored section by section, and match against job descriptions.

## Tech Stack

- **Backend**: FastAPI (Python), Groq LLM, PyMuPDF, fpdf2
- **Frontend**: React 18, Vite, TailwindCSS 3, Framer Motion

## Local Development

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env  # Add your GROQ_API_KEY
python -m uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev  # starts on :5173, proxies /api to :8000
```

Open http://localhost:5173

## Deployment

### One-click deploy to Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

1. Click the button above or create a new **Web Service** on Render
2. Connect your GitHub repo
3. Set **Runtime** to `Python`
4. **Build Command**:
   ```bash
   cd frontend && npm install && npm run build && cd ../backend && pip install -r requirements.txt
   ```
5. **Start Command**: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add environment variable: `GROQ_API_KEY` (get one at https://console.groq.com)
7. Deploy!

The backend automatically serves the built frontend at the same origin.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GROQ_API_KEY` | Yes | Groq API key for LLM inference |
| `OPENROUTER_API_KEY` | No | Fallback LLM provider |
| `VITE_API_URL` | No | Backend URL (empty = same origin in prod) |

## API Endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/api/analyze/analyze-profile` | Upload PDF + objective → analysis report |
| POST | `/api/analyze/match-profile` | Upload PDF + job description + objective → ATS match |
| GET | `/api/analyze/history` | Get analysis history |
| DELETE | `/api/analyze/history` | Clear history |
| GET | `/api/analyze/download-pdf/{id}/{lang}` | Download PDF report
