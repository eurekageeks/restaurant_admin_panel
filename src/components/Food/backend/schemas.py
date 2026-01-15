from pydantic import BaseModel
from typing import Optional

class FoodCreate(BaseModel):
    name: str
    category_id: int
    order_category: str
    image_url: str | None = None
    price: float


class FoodOut(BaseModel):
    id: int
    name: str
    category_id: int
    image_url: Optional[str] = None
    price: float

    model_config = {
        "from_attributes": True  # Pydantic v2 replacement for orm_mode
    }