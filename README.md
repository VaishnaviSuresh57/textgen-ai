# TextGen AI

A full-stack AI writing assistant with a warm editorial-inspired UI, built with React + Vite, Flask, and the Gemini API.

## Live Demo

**Live Application:** https://textgen-ai.vercel.app

**Backend API:** https://textgen-ai-backend.onrender.com

## Tech Stack

- Frontend: React.js, Vite
- Backend: Python, Flask
- AI Integration: Google Gemini API
- Deployment: Vercel, Render

## Features

- AI-powered general writing
- Blog and email generation
- Social media content generation
- Paragraph generation
- Text summarization
- Copy and download generated content
- Browser-based generation history

## Features

- General writing, blog, email, social media, paragraph, and summarizer templates
- Tone and length controls
- Copy and download generated text
- Browser-local generation history
- Responsive dark UI
- API key stored only on the backend

## Requirements

- Python 3.10+
- Node.js 20+
- A Gemini API key from Google AI Studio
- GitHub account for deployment

## 1. Get a Gemini API key

1. Open https://aistudio.google.com/
2. Create an API key.
3. Check the model and quota available to your project in AI Studio.
4. Never put the key in frontend code or commit it to GitHub.

The default model in this project is `gemini-3.5-flash-lite`. Model availability and free-tier quotas can vary by account and change over time. If this model is unavailable to your project, select an available text-generation model in AI Studio and set `GEMINI_MODEL` accordingly.

## 2. Run the backend locally (Windows PowerShell)

Open a terminal in the `backend` folder:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Open `backend/.env` and paste your key:

```env
GEMINI_API_KEY=your_real_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
FRONTEND_ORIGINS=http://localhost:5173
```

Start Flask:

```powershell
python app.py
```

Backend health check: http://localhost:5000/api/health

## 3. Run the frontend locally

Open a second terminal in the `frontend` folder:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

The frontend calls `http://localhost:5000`. Keep both terminals running while testing.

## 4. Push the project to GitHub

From the project root:

```powershell
git init
git add .
git commit -m "Initial TextGen AI project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/textgen-ai.git
git push -u origin main
```

Make sure `.env` files are not committed. The included `.gitignore` files exclude backend secrets.

## 5. Deploy backend on Render (free tier)

1. Sign in at https://render.com/ and create a **New Web Service**.
2. Connect the GitHub repository.
3. Set **Root Directory** to `backend`.
4. Set **Build Command** to `pip install -r requirements.txt`.
5. Set **Start Command** to `gunicorn app:app`.
6. Select the Free instance.
7. Add environment variables:
   - `GEMINI_API_KEY` = your real Gemini API key
   - `GEMINI_MODEL` = `gemini-3.5-flash-lite` (or a model available to your project)
   - `FRONTEND_ORIGINS` = your Vercel frontend URL, e.g. `https://your-app.vercel.app`
8. Deploy and test `https://YOUR-RENDER-SERVICE.onrender.com/api/health`.

Render free services can spin down after inactivity and have ephemeral filesystems. This app therefore stores history in browser localStorage rather than relying on a server-side SQLite file.

## 6. Deploy frontend on Vercel

1. Sign in at https://vercel.com/.
2. Import the same GitHub repository.
3. Set **Root Directory** to `frontend`.
4. Framework preset: Vite.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Add environment variable:
   - `VITE_API_BASE_URL` = `https://YOUR-RENDER-SERVICE.onrender.com`
8. Deploy.

After the Vercel deployment, go back to Render and update `FRONTEND_ORIGINS` to the exact deployed Vercel URL. Redeploy the backend.

## 7. Final checks

- Open the Vercel URL.
- Select a template and enter a prompt.
- Generate content.
- Test copy, download, and history.
- Open Render `/api/health` if the frontend cannot connect.
- If generation fails, check Render logs and AI Studio model access/quota.

## Important free-tier notes

"Free deployment" does not mean unlimited AI usage. Gemini API has model-specific quotas and eligibility; check the current AI Studio rate-limit page. Render free services may sleep when idle, so the first request can be slow. Vercel Hobby is free for eligible personal projects; check current plan terms and usage limits.

## API

### `GET /api/health`
Returns backend health and configured model.

### `POST /api/generate`

Request JSON:

```json
{
  "prompt": "Write a short LinkedIn post about learning Python",
  "type": "social",
  "tone": "Professional",
  "length": "Short"
}
```

Success response:

```json
{
  "status": "success",
  "generated_text": "Generated content...",
  "model": "gemini-3.5-flash-lite"
}
```
