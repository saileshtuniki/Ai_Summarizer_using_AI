# AI Content Summarizer API

Backend API that uses **Google Gemini 2.5 Flash-Lite** to automatically summarize long-form text and web articles. Built with **FastAPI**, **PostgreSQL**, and modern async patterns.

## Features

- 🔐 User registration & login with JWT authentication
- 📝 Summarize raw text with customizable length (`short`, `medium`, `detailed`)
- 🌐 Summarize articles from a URL (HTML fetched + cleaned on backend)
- 📦 Store all summaries per user in PostgreSQL
- 📃 Paginated retrieval of past summaries (`GET /summarize`)
- 🚦 Per-user daily rate limiting (e.g. 10 summaries/day)
- ❤️ Health check endpoint (`GET /health`)
- 🧱 Clean monolith architecture (router → service → repository → model)

## Tech Stack

- Python 3.10+
- FastAPI
- PostgreSQL
- SQLAlchemy
- Pydantic v2
- Google Generative AI (Gemini API)
- httpx, BeautifulSoup4
- JWT (python-jose)
- passlib[bcrypt]

## Architecture Overview

This project follows a simple, production-style layered architecture:

- **Routers (Controllers)** – Receive HTTP requests and return responses
- **Services** – Business logic, Gemini calls, authentication, rate limiting
- **Repositories** – Raw database operations using SQLAlchemy
- **Models** – Database tables (ORM classes)
- **Schemas** – Request/response validation with Pydantic
- **Core** – Configuration, database setup, security utilities
- **Utils** – Helper functions (URL fetching and HTML parsing)

Folder layout:

```bash
app/
  core/          # config, db, security
  models/        # SQLAlchemy models
  schemas/       # Pydantic models
  repositories/  # DB access layer
  services/      # business logic, Gemini, auth, rate limit
  routers/       # FastAPI routers
  utils/         # URL fetch helper
  main.py        # app entrypoint


## Backend
python -m uvicorn app.main:app --reload

## frontend
npm run dev