from pydantic import BaseModel
from typing import Optional, Dict


# Input model for creating a category
class CategoryCreate(BaseModel):
    name: str


# Input model for creating a food item
class FoodCreate(BaseModel):
    name: str
    price: str
    category: str  # This is category_id


# Response model for categories
class CategoryResponse(BaseModel):
    _id: str
    name: str


# Response model for food items
class FoodResponse(BaseModel):
    _id: str
    name: str
    price: str
    category: Dict[str, str]  # {"_id": str, "name": str}

class FoodCreate(BaseModel):
    name: str
    price: str
    category: str  # category_id
    image: Optional[str] = None  # new field for image URL

class FoodResponse(BaseModel):
    _id: str
    name: str
    price: str
    category: dict
    image: Optional[str] = None
class FoodCreate(BaseModel):
    name: str
    price: str
    category: str  # category_id
    image: Optional[str] = None  # new
