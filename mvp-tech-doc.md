# MVP Technical Documentation

---

## 1. Tech Stack

Frontend:
- Next.js
- Tailwind CSS

Backend:
- FastAPI
- SQLAlchemy ORM

Database:
- PostgreSQL

Authentication:
- Firebase Auth

Containerization:
- Docker
- Docker Compose

---

## 2. Database Schema

### Users
- id (UUID)
- name
- email
- building_id
- rating
- created_at

### Listings
- id (UUID)
- seller_id (FK)
- dish_name
- description
- quantity
- price
- is_available
- created_at

### Orders
- id (UUID)
- listing_id (FK)
- buyer_id (FK)
- status (pending/completed)
- created_at

### Ratings
- id
- order_id
- rating_value
- review_text

---

## 3. API Endpoints

### Auth
POST /auth/login

### Listings
GET /listings
POST /listings
PATCH /listings/{id}

### Orders
POST /orders
GET /orders/user

### Ratings
POST /ratings

---

## 4. Deployment

Local Development:
docker-compose up --build

Production:
- Backend → Render
- Frontend → Vercel
- DB → Managed Postgres

---

## 5. Logging & Monitoring

- Uvicorn logs
- Basic request logging
- Future: Prometheus + Grafana
