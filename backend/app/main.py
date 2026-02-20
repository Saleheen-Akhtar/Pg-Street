from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import listings, users

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="RoomRoti API")

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For MVP
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(listings.router)
app.include_router(users.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to RoomRoti API"}
