from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID
import uuid

from .. import models, schemas
from ..database import get_db

router = APIRouter(
    prefix="/listings",
    tags=["listings"]
)

@router.get("/", response_model=List[schemas.ListingResponse])
def get_listings(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    listings = db.query(models.Listing).offset(skip).limit(limit).all()
    return listings

@router.post("/", response_model=schemas.ListingResponse)
def create_listing(listing: schemas.ListingCreate, db: Session = Depends(get_db)):
    # Verify user exists (simplification)
    db_user = db.query(models.User).filter(models.User.id == listing.seller_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="Seller not found")

    db_listing = models.Listing(**listing.dict())
    db.add(db_listing)
    db.commit()
    db.refresh(db_listing)
    return db_listing

@router.get("/{listing_id}", response_model=schemas.ListingResponse)
def get_listing(listing_id: UUID, db: Session = Depends(get_db)):
    db_listing = db.query(models.Listing).filter(models.Listing.id == listing_id).first()
    if not db_listing:
        raise HTTPException(status_code=404, detail="Listing not found")
    return db_listing
