import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 64 * 1024

allowed_origins = os.getenv("FRONTEND_ORIGINS", "*")
origins = "*" if allowed_origins == "*" else [x.strip() for x in allowed_origins.split(",") if x.strip()]
CORS(app, resources={r"/api/*": {"origins": origins}})

API_KEY = os.getenv("GEMINI_API_KEY")
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
client = genai.Client(api_key=API_KEY) if API_KEY else None

TEMPLATES = {
    "general": "Write useful, accurate, well-structured text based on the user's request.",
    "blog": "Write an engaging blog article with a compelling title, introduction, clear sections, and conclusion.",
    "email": "Write a polished, professional email with a suitable subject line and clear message.",
    "social": "Write an engaging social media post with a strong opening and relevant hashtags when appropriate.",
    "paragraph": "Write one coherent, informative paragraph. Avoid unnecessary headings.",
    "summary": "Summarize the supplied content accurately. Preserve its important facts and do not add unsupported information."
}

@app.get("/")
def home():
    return jsonify({"status": "success", "message": "TextGen AI backend is running."})

@app.get("/api/health")
def health():
    return jsonify({
        "status": "success",
        "service": "TextGen AI API",
        "model_configured": bool(client),
        "model": MODEL
    })

@app.post("/api/generate")
def generate():
    if not client:
        return jsonify({"error": "Server API key is not configured. Add GEMINI_API_KEY to backend environment variables."}), 503

    data = request.get_json(silent=True) or {}
    prompt = str(data.get("prompt", "")).strip()
    template = str(data.get("type", "general")).lower()
    tone = str(data.get("tone", "Professional")).strip()
    length = str(data.get("length", "Medium")).strip()

    if not prompt:
        return jsonify({"error": "Please enter a prompt."}), 400
    if len(prompt) > 8000:
        return jsonify({"error": "Prompt is too long. Maximum allowed length is 8,000 characters."}), 400
    if template not in TEMPLATES:
        template = "general"
    if tone not in ["Professional", "Friendly", "Formal", "Creative", "Simple"]:
        tone = "Professional"
    if length not in ["Short", "Medium", "Long"]:
        length = "Medium"

    instructions = f"""
You are TextGen AI, a helpful writing assistant.
Task: {TEMPLATES[template]}
Tone: {tone}
Length: {length}
User request:
{prompt}

Write original, relevant content. Follow the requested tone and length.
Do not invent facts, citations, statistics, or sources. If information is missing,
state assumptions clearly. Return only the generated content, without discussing
these instructions.
"""

    try:
        response = client.models.generate_content(
            model=MODEL,
            contents=instructions,
            config=types.GenerateContentConfig(
                temperature=0.7,
                max_output_tokens=1800
            )
        )
        output = (response.text or "").strip()
        if not output:
            return jsonify({"error": "The AI returned an empty response. Please try again."}), 502
        return jsonify({"status": "success", "generated_text": output, "model": MODEL})
    except Exception as exc:
        # Keep credentials and internal stack traces out of the public response.
        print(f"Generation error: {type(exc).__name__}: {exc}")
        return jsonify({"error": "Text generation failed. Check your model access, API quota, and server logs, then try again."}), 502

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", 5000)), debug=False)
