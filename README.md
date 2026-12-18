# ✍️ TextGen AI
### AI-Powered Writing Assistant

A full-stack AI writing assistant with a warm editorial-inspired interface, built using React, Flask and the Google Gemini API.

<p align="center">
  <a href="https://textgen-ai.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-Visit%20Application-795548?style=for-the-badge" alt="Live Demo">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask" alt="Flask">
  <img src="https://img.shields.io/badge/Gemini%20API-8E75B2?style=for-the-badge" alt="Gemini API">
</p>

---

## ✨ Features

- ✍️ **AI Writing:** Generate content using natural-language prompts.
- 📝 **Blog Generation:** Create blog articles and paragraphs.
- 📧 **Email Generation:** Generate professional emails.
- 📱 **Social Media Content:** Create engaging social media posts.
- 📄 **Text Summarization:** Convert lengthy content into concise summaries.
- 🎛️ **Tone and Length Controls:** Customize generated content.
- 📋 **Copy and Download:** Save generated content easily.
- 🕘 **Generation History:** Access previous results using browser-local storage.
- 📱 **Responsive Interface:** Clean editorial-inspired user experience.
- 🔐 **Secure API Integration:** API key stored on the backend.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Python, Flask |
| AI Integration | Google Gemini API |
| Storage | Browser localStorage |
| Deployment | Vercel, Render |

## 🌐 Live Application

- **Frontend:** https://textgen-ai.vercel.app
- **Backend API:** https://textgen-ai-backend.onrender.com

## 🏗️ Application Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Flask REST API]
    C --> D[Google Gemini API]
    D --> C
    C --> B
    B --> E[Generated Content]
    B --> F[Browser Local Storage]
```

## 🚀 Installation and Setup

### Prerequisites

- Python 3.10+
- Node.js 20+
- Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone YOUR_TEXTGEN_AI_REPOSITORY_URL
cd textgen-ai
```

### 2. Get a Gemini API Key

1. Visit https://aistudio.google.com/
2. Create an API key.
3. Check the model and quota available to your project.
4. Never expose your API key in frontend code or GitHub.

The default configured model is `gemini-3.5-flash-lite`. Model availability and free-tier quotas may vary. If unavailable, configure a supported model through `GEMINI_MODEL`.

### 3. Backend Setup (Windows PowerShell)

Open a terminal inside the `backend` folder:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Configure `backend/.env`:

```env
GEMINI_API_KEY=your_real_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
FRONTEND_ORIGINS=http://localhost:5173
```

Start the Flask backend:

```powershell
python app.py
```

Backend health check:

`http://localhost:5000/api/health`

### 4. Frontend Setup

Open another terminal inside the `frontend` folder:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

The frontend communicates with the Flask backend at `http://localhost:5000` during local development.

## ☁️ Deployment

### Backend – Render

- Root Directory: `backend`
- Build Command: `pip install -r requirements.txt`
- Start Command: `gunicorn app:app`

Configure these environment variables:

- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `FRONTEND_ORIGINS`

### Frontend – Vercel

- Root Directory: `frontend`
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

Configure:

`VITE_API_BASE_URL=https://YOUR-RENDER-SERVICE.onrender.com`

After deployment, update `FRONTEND_ORIGINS` in Render with your actual Vercel URL.

## 🔌 API Documentation

### GET `/api/health`

Returns backend health status and configured model information.

### POST `/api/generate`

Generate AI-powered content.

**Example Request:**

```json
{
  "prompt": "Write a short LinkedIn post about learning Python",
  "type": "social",
  "tone": "Professional",
  "length": "Short"
}
```

**Example Response:**

```json
{
  "status": "success",
  "generated_text": "Generated content...",
  "model": "gemini-3.5-flash-lite"
}
```

## 🖥️ Application Screenshots

<!-- Add actual application screenshots here -->

## ⚠️ Deployment Notes

- Gemini API usage is subject to model-specific quotas and rate limits.
- Render free services may spin down after inactivity.
- Render free filesystems are ephemeral; generation history is maintained in browser localStorage.
- Keep API keys and environment files out of version control.

## 🔮 Future Enhancements

- Additional writing templates
- More language support
- Advanced content customization
- Improved writing workflows

---

<p align="center">
  <b>Built with React, Flask and Google Gemini ✨</b>
</p>

<p align="center">
  Developed by <b>Vaishnavi S</b>
</p>
