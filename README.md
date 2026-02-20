# RoomRoti MVP

RoomRoti is a hyperlocal food-sharing platform for PGs and shared flats where residents can sell extra homemade food to fellow flatmates.

## Getting Started

### Prerequisites

- Docker and Docker Compose
- Node.js (for local frontend dev, optional if using Docker)
- Python 3.9+ (for local backend dev, optional if using Docker)

### Installation

1.  Clone the repository.
2.  Start the services:
    ```bash
    docker-compose up --build
    ```
3.  Access the application:
    - Frontend: http://localhost:3000
    - Backend API Docs: http://localhost:8000/docs

## Documentation

- [Product Requirements (PRD)](PRD.md)
- [Architecture Overview](architecture.md)
- [Technical Documentation](mvp-tech-doc.md)

## Tech Stack

- **Frontend:** Next.js, Tailwind CSS
- **Backend:** FastAPI, SQLAlchemy, PostgreSQL
- **Infrastructure:** Docker, Docker Compose
