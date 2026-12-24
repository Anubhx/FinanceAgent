<div align="center">
  <img src="frontend/public/logo.svg" alt="" width="80" height="80">
  <h1>Kuber AI</h1>
  <p><strong>Your Ultimate Agentic Personal Finance Assistant 🚀</strong></p>

  <p>
    <a href="https://nextjs.org/"><img alt="Next.js" src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white"></a>
    <a href="https://fastapi.tiangolo.com/"><img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white"></a>
    <a href="https://www.langchain.com/"><img alt="LangGraph" src="https://img.shields.io/badge/LangGraph-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white"></a>
    <a href="https://deepmind.google/technologies/gemini/"><img alt="Gemini" src="https://img.shields.io/badge/Gemini_1.5_Flash-8E75B2?style=for-the-badge&logo=google&logoColor=white"></a>
    <a href="https://clerk.dev/"><img alt="Clerk Auth" src="https://img.shields.io/badge/Clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white"></a>
  </p>
</div>

<br/>

## Launch video

[![Kuber AI launch video. Opens the portfolio page with the player.](docs/brag.jpg)](https://anubhx.runs-on.dev/#/works/kuber)

Watch it on [my portfolio](https://anubhx.runs-on.dev/#/works/kuber) or download [docs/brag.mp4](docs/brag.mp4). About 20 seconds, with sound.

## Demo

<p align="center">
  <em>Recorded with deterministic sample data on the Obsidian UI — every tile shows its live loading and transition motion.</em>
</p>

<table width="100%">
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/media/bento/statement-run.gif" alt="Statement run 4-step pipeline" width="100%" />
      <br />
      <sub><strong>01 · Statement Run</strong> — Upload, Read, Sort &amp; Answer pipeline</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/media/bento/data-flow.gif" alt="Data flow from PDF or CSV into Kuber AI" width="100%" />
      <br />
      <sub><strong>02 · Data Flow</strong> — PDF/CSV routed to Dashboard, Chat &amp; Memory</sub>
    </td>
  </tr>
</table>

<table width="100%">
  <tr>
    <td width="51%" align="center" valign="top">
      <img src="docs/media/bento/category-bars.gif" alt="Monthly spend by category bars" width="100%" />
      <br />
      <sub><strong>03 · Category Breakdown</strong> — Sorted spend bars with live totals</sub>
    </td>
    <td width="49%" align="center" valign="top">
      <img src="docs/media/bento/weekly-spend.gif" alt="Weekly spending comparison bars" width="100%" />
      <br />
      <sub><strong>04 · Weekly Hotspots</strong> — Week-by-week spending comparison</sub>
    </td>
  </tr>
</table>

<table width="100%">
  <tr>
    <td width="58%" align="center" valign="top">
      <img src="docs/media/bento/month-calendar.gif" alt="30-day spending calendar heatmap" width="100%" />
      <br />
      <sub><strong>05 · Monthly Heatmap</strong> — Daily spend intensity &amp; income markers</sub>
    </td>
    <td width="42%" align="center" valign="top">
      <img src="docs/media/bento/fixed-share.gif" alt="Fixed obligations radial ring at 82%" width="100%" />
      <br />
      <sub><strong>06 · Fixed Share</strong> — 82% allocated to rent, bills &amp; SIP</sub>
    </td>
  </tr>
</table>

<table width="100%">
  <tr>
    <td width="46%" align="center" valign="top">
      <img src="docs/media/bento/chat-answer.gif" alt="Agentic chat answering spending question" width="100%" />
      <br />
      <sub><strong>07 · Agentic Chat</strong> — Natural-language anomaly &amp; spend Q&amp;A</sub>
    </td>
    <td width="54%" align="center" valign="top">
      <img src="docs/media/bento/savings-slider.gif" alt="Interactive monthly savings projection slider" width="100%" />
      <br />
      <sub><strong>08 · Savings Projector</strong> — 1-, 3- &amp; 5-year compounding cuts</sub>
    </td>
  </tr>
</table>

<details>
  <summary>Full-page walkthrough recordings (GIF &amp; 4K MP4)</summary>
  <br />
  <ul>
    <li><strong>Landing page, top to bottom:</strong> <a href="docs/media/kuber-home.gif">GIF</a> · <a href="docs/media/kuber-home-4k.mp4">4K MP4</a></li>
    <li><strong>Statement run &amp; savings slider:</strong> <a href="docs/media/kuber-inspect.gif">GIF</a> · <a href="docs/media/kuber-inspect-4k.mp4">4K MP4</a></li>
    <li><strong>Dashboard &amp; chat:</strong> <a href="docs/media/kuber-app.gif">GIF</a> · <a href="docs/media/kuber-app-4k.mp4">4K MP4</a></li>
  </ul>
</details>




**Kuber AI** is a state-of-the-art, multi-agent financial platform that automatically parses locked bank statements and turns them into actionable, persistent insights. Powered by Google's **Gemini 1.5 Flash** and orchestrated dynamically via **LangGraph**, Kuber AI doesn’t just show you charts—it remembers your goals, detects spending anomalies, and chats with you to create personalized savings plans.

***

## 🌟 Key Features

* **Advanced PDF Extraction Engine**: Bypasses context limits via heavily optimized multi-pass LLM chunk extraction. Upload password-protected bank statements and receive perfect line-by-line categorization.
* **Agentic Graph Chat (LangGraph)**: An autonomous AI assistant that fetches your database records dynamically using bound LLM tools to answer specific questions about *your* spending.
* **Persistent Vector Memory (Mem0/Pinecone)**: Remembers your conversations, saving goals, and constraints across sessions to maintain context.
* **Beautiful Dashboard**: Sleek, glass-morphic UI visualizing your income vs. expenses, categorized metrics, and recent statements.
* **Battle-Tested Resilience**: Built-in API key rotation to seamlessly bypass strict free-tier rate limits, plus adaptive JSON parsing recovery algorithms.

***

## 🏗 System Architecture

Kuber AI is split into two strongly isolated layers, built to deploy beautifully on **Vercel** and **Railway**.

### **Frontend** (`/frontend`)
* **Framework**: Next.js 14 (App Router) + React
* **Styling**: Tailwind CSS + Custom CSS Variables
* **Authentication**: Clerk
* **Charts**: Recharts

### **Backend** (`/backend`)
* **Core Framework**: FastAPI + Uvicorn
* **Orchestrator**: LangGraph + LangChain (Google GenAI)
* **Storage**: SQLite3 (`finance.db`)
* **Vector Memory**: Pinecone
* **PDF Engine**: PyMuPDF + Pikepdf

***

## 🚀 Getting Started

### Prerequisites
* Node.js 18+
* Python 3.10+
* Free tier accounts for: Google Gemini Studio, Clerk, and Pinecone.

### 1. Terminal 1: Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Create a `.env` file in the `/backend` directory:
```env
# Automatic Key Rotation handling Gemini Rate Limits
GEMINI_API_KEY_1=your_gemini_key_here
GEMINI_API_KEY_2=your_gemini_key_here
GEMINI_API_KEY_3=your_gemini_key_here

PINECONE_API_KEY=your_pinecone_key_here
PINECONE_ENV=us-east-1
PINECONE_INDEX_NAME=finance-agent-memory

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

FRONTEND_URL=http://localhost:3000
```
Run the FastAPI Server:
```bash
uvicorn api.main:app --reload
```

### 2. Terminal 2: Frontend Setup
```bash
cd frontend
npm install
```

Create a `.env` file in the `/frontend` directory:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```
Run the Next.js Client:
```bash
npm run dev
```

***

## 🌐 Endpoints Overview

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/upload` | Decrypts, parses via Gemini, and stores transactions. |
| `GET` | `/api/summary` | Aggregates user totals and pulls categorized transactions. |
| `POST` | `/api/chat` | Invokes the LangGraph Agent pipeline, injecting DB tools. |
| `GET` | `/health` | Basic application liveliness check. |

***

## 🛠️ Roadmap
- [ ] Add CSV direct-importing for credit cards.
- [ ] Integrate SMS parsing (Android companion app).
- [ ] Multi-currency conversion for cross-border statements.

***

<div align="center">
  <sub>Built with ❤️ for modern finance.</sub>
</div>
