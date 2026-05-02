import os
import json
from flask import Flask, render_template, jsonify, send_from_directory, request
from flaskwebgui import FlaskUI
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__, static_folder='web', template_folder='web')

# Configure Gemini
api_key = os.environ.get("GOOGLE_API_KEY")
if api_key:
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel('gemini-flash-latest')
else:
    model = None

# Load data
def load_data():
    with open('data.json', 'r') as f:
        return json.load(f)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/data')
def get_data():
    return jsonify(load_data())

@app.route('/api/chat', methods=['POST'])
def chat():
    if not model:
        return jsonify({"error": "AI model not configured. Please set GOOGLE_API_KEY environment variable."}), 500
    
    user_message = request.json.get('message')
    if not user_message:
        return jsonify({"error": "No message provided"}), 400

    data = load_data()
    system_prompt = f"""
    You are an AI Election Guide Assistant. Your goal is to help citizens understand the electoral process.
    Use the following data as your primary source of truth:
    {json.dumps(data, indent=2)}

    Be helpful, neutral, and clear. If a question is outside the scope of election guidance, politely inform the user.
    Keep your responses concise but informative.
    """

    try:
        response = model.generate_content(f"{system_prompt}\n\nUser: {user_message}")
        return jsonify({"response": response.text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/web/<path:filename>')
def serve_web(filename):
    return send_from_directory('web', filename)

if __name__ == "__main__":
    run_mode = os.environ.get("RUN_MODE", "local")

    if run_mode == "server":
        # Cloud Run / production server mode — no desktop window
        port = int(os.environ.get("PORT", 8080))
        app.run(host="0.0.0.0", port=port)
    else:
        # Local desktop mode — opens a native window
        FlaskUI(app=app, server="flask", width=1200, height=800).run()
