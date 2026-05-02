# 🗳️ Your Election Guide — AI-Powered Civic Education App

> **An interactive, AI-driven desktop application that guides citizens through every step of the electoral process — from voter registration to post-election results.**

---

## 📌 Chosen Vertical

**Civic Education & Electoral Awareness**

Elections are the cornerstone of democracy, yet voter turnout remains low in many regions — often because citizens find the process confusing, intimidating, or inaccessible. This application addresses the **civic education gap** by providing a single, intuitive platform where any citizen can:

- Understand each phase of the election journey.
- Explore an interactive timeline of the voting process.
- Ask an AI assistant any question about voting in plain, conversational language.

The vertical was chosen because access to clear, unbiased electoral information is a fundamental democratic need, and AI can make that information dramatically more accessible.

---

## 🧠 Approach and Logic

The application follows a **data-driven, AI-augmented** architecture with clear separation of concerns:

### Design Philosophy
1. **Simplicity First** — A citizen with zero technical knowledge should be able to open the app and immediately understand how to use it.
2. **AI as a Guide, Not a Gatekeeper** — The AI assistant supplements the structured content; it doesn't replace it. Users can browse phases, timelines, and FAQs without ever touching the chatbot.
3. **Context-Aware Intelligence** — The AI doesn't hallucinate generic answers. It is grounded in a curated knowledge base (`data.json`) that serves as its single source of truth.

### Architecture Pattern
```
┌─────────────┐       ┌──────────────┐       ┌────────────────┐
│   Frontend   │◄─────►│  Flask API   │◄─────►│  Gemini AI     │
│  (HTML/JS)   │       │  (Python)    │       │  (Google)      │
└─────────────┘       └──────┬───────┘       └────────────────┘
                             │
                      ┌──────▼───────┐
                      │  data.json   │
                      │ (Knowledge)  │
                      └──────────────┘
```

- **Frontend** renders all UI and handles user interactions.
- **Flask Backend** serves the app, exposes REST APIs, and orchestrates AI calls.
- **Gemini AI** receives user queries along with the full election data context and generates helpful, grounded responses.
- **data.json** acts as the structured knowledge base containing phases, steps, and FAQs.

---

## ⚙️ How the Solution Works

### 1. Application Startup
When `python app.py` is executed:
- `python-dotenv` loads the `GOOGLE_API_KEY` from the `.env` file.
- Flask initializes with the `web/` directory as both static and template folder.
- The Gemini AI model (`gemini-flash-latest`) is configured and ready for inference.
- `FlaskUI` wraps the Flask server into a native desktop window (1200×800).

### 2. Four Core Sections

| Section | What It Does |
|---------|-------------|
| **🏠 Home** | A hero landing page with quick-stats cards summarizing the app's features. |
| **🛤️ Process** | Displays the 4 key election phases (Registration → Research → Voting → Post-Election) as interactive cards, each with step-by-step checklists. |
| **📅 Timeline** | A vertical, visual timeline showing the election journey in chronological order with glowing dot markers. |
| **💬 Ask Assistant** | A real-time AI chat interface where users can ask any election-related question and receive context-aware answers from Gemini. |

### 3. AI Chat Flow
```
User types a question
        │
        ▼
Frontend sends POST to /api/chat
        │
        ▼
Backend loads data.json as context
        │
        ▼
Constructs a system prompt:
  "You are an Election Guide Assistant.
   Use this data as your source of truth: {data.json}"
        │
        ▼
Sends prompt + user message to Gemini API
        │
        ▼
Returns AI response to frontend
        │
        ▼
Message appears in chat history with animation
```

### 4. Data-Driven Rendering
All content (phases, steps, FAQs) is stored in `data.json` and loaded dynamically via the `/api/data` endpoint. This means:
- **No hardcoded content** in the HTML — everything is rendered by JavaScript.
- **Easy to update** — simply edit `data.json` to change election phases, add steps, or modify FAQs.
- **AI stays in sync** — since the AI reads `data.json` on every query, it always has the latest information.

---

## 📝 Assumptions Made

1. **General Election Context** — The app provides generic, jurisdiction-agnostic election guidance. It does not target a specific country or state's laws. The data can be customized in `data.json` for any region.

2. **API Key Availability** — The user is expected to provide a valid Google Gemini API key. The app gracefully degrades (static content still works) if no key is provided.

3. **Desktop-First Experience** — The app is designed as a desktop application using `FlaskUI`. It opens in a native window rather than requiring a browser, though it also works in any browser at `http://127.0.0.1:5000`.

4. **Internet Connectivity** — Required for two things: loading the Google Fonts stylesheet and making Gemini API calls. The static content and navigation work offline.

5. **Single User** — The app runs as a local, single-user application. There is no authentication, database, or multi-user session management.

6. **Neutral and Unbiased** — The AI is explicitly instructed to be "helpful, neutral, and clear" and to decline questions outside the scope of election guidance.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Python 3, Flask |
| **AI Engine** | Google Gemini API (`gemini-flash-latest`) |
| **Frontend** | HTML5, Vanilla CSS, Vanilla JavaScript |
| **Desktop Wrapper** | FlaskWebGUI |
| **Config** | python-dotenv (`.env` file) |
| **Font** | Google Fonts — Outfit |

---

## 📂 Project Structure

```
Your-Election-Guide/
├── app.py              # Flask backend with API routes and Gemini integration
├── data.json           # Structured election data (phases, steps, FAQs)
├── .env                # Environment variables (API key) — not committed to git
├── README.md           # This file
└── web/
    ├── index.html      # Single-page application shell
    ├── style.css       # Premium glassmorphism design system
    └── main.js         # Frontend logic (navigation, chat, rendering)
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- A Google Gemini API key ([Get one free](https://aistudio.google.com/))

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/Your-Election-Guide.git
cd Your-Election-Guide

# Install dependencies
pip install flask flaskwebgui google-generativeai python-dotenv

# Add your API key
echo GOOGLE_API_KEY=your_key_here > .env

# Run the application
python app.py
```

The app will open in a native desktop window automatically.

### Running in Browser (Alternative)
```bash
# Set the API key and run Flask directly
flask run --port 5000
```
Then open `http://127.0.0.1:5000` in your browser.

---

## 🎨 Design Highlights

- **Glassmorphism UI** — Frosted-glass cards with backdrop blur and subtle borders.
- **Animated Background** — Floating, color-shifting blobs create depth and visual interest.
- **Gradient Accents** — Cyan-to-blue primary gradients and purple secondary highlights.
- **Smooth Transitions** — Section switching uses cubic-bezier easing for a premium feel.
- **Responsive Sidebar** — Collapses to icon-only mode on smaller screens.

---

## 🔒 Security Notes

- The API key is stored in a `.env` file and loaded via `python-dotenv` — it is **never hardcoded** in source code.
- Add `.env` to your `.gitignore` to prevent accidental commits.
- The AI is scoped to election-related queries only via the system prompt.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

<p align="center">
  <b>Built with ❤️ for Democracy</b><br>
  <i>Empowering every citizen to participate in the electoral process.</i>
</p>
