# AI Assisted Journal System

## Overview

This project is an AI-powered journal system where users write reflections after immersive nature sessions such as **forest, ocean, or mountain**.

The system stores journal entries, analyzes emotions using an LLM, and provides insights into the user's mental state over time.

---

## Features

### 1. Create Journal Entry

Users can submit a journal entry with an ambience.

Endpoint:

```
POST /api/journal
```

Example request:

```json
{
"userId": "123",
"ambience": "forest",
"text": "I felt calm today after listening to the rain."
}
```

---

### 2. Retrieve Journal Entries

Fetch all entries for a user.

```
GET /api/journal/:userId
```

---

### 3. Emotion Analysis using LLM

Analyze the emotional tone of a journal entry using a language model.

```
POST /api/journal/analyze
```

Example response:

```json
{
"emotion": "calm",
"keywords": ["rain","nature"],
"summary": "User experienced relaxation during the forest session"
}
```

---

### 4. User Insights

Generate insights about user mental patterns.

```
GET /api/journal/insights/:userId
```

Example response:

```json
{
"totalEntries": 8,
"topEmotion": "calm",
"mostUsedAmbience": "forest",
"recentKeywords": ["focus","nature","rain"]
}
```

---

## Tech Stack

### Backend

* Node.js
* Express
* SQLite

### Frontend

* React (Vite)
* Axios

### AI

* Groq API
* Llama 3.1 model

---

## Project Structure

```
ai_journal_system
│
├ backend
│ ├ controllers
│ ├ routes
│ ├ services
│ ├ db.js
│ └ server.js
│
├ frontend
│ ├ src
│ ├ App.jsx
│ └ JournalPage.jsx
│
├ README.md
└ ARCHITECTURE.md
```

---

## Setup Instructions

### Clone repository

```
git clone <repo-url>
```

---

### Backend Setup

```
cd backend
npm install
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

### Frontend Setup

```
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## Run with Docker

docker-compose up --build

## Environment Variables

Create `.env` in backend:

```
GROQ_API_KEY=place_api_key
```

## UI Preview

### Journal Entry Page
![Journal Entry](docs/journal-entry.png)

### Emotion Not Analysis
![Not Analysis](docs/not-analysis.png)

### Emotion Analysis
![Analysis](docs/analysis.png)

### Insights Dashboard
![Insights](docs/insights.png)

---

## Future Improvements

* Authentication system
* LLM streaming responses
* Redis caching
* Rate limiting
* Docker deployment
