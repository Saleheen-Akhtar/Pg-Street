from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from uuid import UUID

# User Schemas
class UserBase(BaseModel):
    name: str
    email: str
    building_id: str

class UserCreate(UserBase):
    pass

class UserResponse(UserBase):
    id: UUID
    rating: float
    created_at: datetime

    class Config:
        orm_mode = True

# Listing Schemas
class ListingBase(BaseModel):
    dish_name: str
    description: str
    quantity: int
    price: float
    pickup_time: str
    image_url: Optional[str] = None
    is_available: bool = True

class ListingCreate(ListingBase):
    seller_id: UUID  # In a real app, this would come from Auth token

class ListingResponse(ListingBase):
    id: UUID
    seller_id: UUID
    created_at: datetime
    seller: UserResponse

    class Config:
        orm_mode = True

# Order Schemas
class OrderBase(BaseModel):
    listing_id: UUID
    buyer_id: UUID

class OrderCreate(OrderBase):
    pass

class OrderResponse(OrderBase):
    id: UUID
    status: str
    created_at: datetime
    listing: ListingResponse
    buyer: UserResponse

    class Config:
        orm_mode = True
