# 🧠 AI-Based Automated UML Diagram Generator

A full-stack MERN application that uses AI (OpenAI GPT) to automatically generate
UML diagrams from natural language descriptions or source code.

## ✨ Features

- **AI-Powered Generation** — Describe your system in plain English → get UML diagrams
- **Code Analysis** — Paste source code → get class diagrams automatically
- **11+ Diagram Types** — Class, Sequence, Use Case, Activity, State, ER, Flowchart, Gantt, Mind Map, Pie Chart, Git Graph
- **Live Preview** — Mermaid.js rendering with zoom/pan controls
- **Refinement** — Chat with AI to iteratively improve diagrams
- **Version History** — Track and revert to previous versions
- **Export** — Download as SVG, PNG, Mermaid code, or Markdown
- **Project Organization** — Group diagrams into projects
- **Dark Theme** — Modern dark UI

## 🛠️ Tech Stack

| Layer      | Technology                             |
|------------|----------------------------------------|
| Frontend   | React 18, React Router 6, Mermaid.js  |
| Backend    | Node.js, Express.js                    |
| Database   | MongoDB with Mongoose                  |
| AI         | OpenAI GPT-3.5/4 API                  |
| Auth       | JWT (JSON Web Tokens)                  |
| Styling    | Custom CSS (dark theme)                |

## 📦 Installation

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- OpenAI API key

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/uml-ai-generator.git
cd uml-ai-generator