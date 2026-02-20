# Architecture Overview

## 1. System Architecture

RoomRoti follows a modular microservice-ready architecture.

Frontend (Next.js)
        |
Backend API (FastAPI)
        |
PostgreSQL Database
        |
Optional RAG Service (Future AI Layer)

---

## 2. High-Level Architecture

Client → API Gateway → Backend Service → Database
                                 |
                                 → RAG Service (Optional)

---

## 3. Components

### Frontend
- Next.js
- Hosted on Vercel (Free Tier)
- Authentication via Firebase

### Backend
- FastAPI
- Handles:
  - Listings
  - Orders
  - Ratings
  - User profiles

### Database
- PostgreSQL (Docker container)
- Relational structure

### RAG Microservice (Future)
- SentenceTransformers
- ChromaDB
- Handles semantic search

---

## 4. Containerization

Dockerized services:
- Backend
- PostgreSQL
- RAG Service

Docker Compose orchestrates services.

---

## 5. Scalability Plan

Stage 1: Single backend instance
Stage 2: Managed Postgres
Stage 3: Separate RAG scaling
Stage 4: Kubernetes cluster

---

## 6. Security

- JWT authentication
- Role-based access
- Input validation
- Rate limiting
