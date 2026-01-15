from fastapi import APIRouter, HTTPException
from database import food_collection, category_collection
from models import FoodCreate
from bson import ObjectId

router = APIRouter(prefix="/api/foods", tags=["Foods"])

@router.get("")
async def get_foods():
    foods = []
    async for food in food_collection.find():
        category = await category_collection.find_one({"_id": ObjectId(food["category"])})
        if not category:
            continue
        foods.append({
            "_id": str(food["_id"]),
            "name": food["name"],
            "price": food["price"],
            "category": {"_id": str(category["_id"]), "name": category["name"]},
            "image": food.get("image")  # include image
        })
    return foods

@router.post("")
async def add_food(food: FoodCreate):
    category = await category_collection.find_one({"_id": ObjectId(food.category)})
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")

    result = await food_collection.insert_one(food.dict())
    return {"_id": str(result.inserted_id), "name": food.name, "price": food.price, "category": category["name"], "image": food.image}

@router.delete("/{id}")
async def delete_food(id: str):
    try:
        result = await food_collection.delete_one({"_id": ObjectId(id)})
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid ID format")

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Food not found")
    return {"message": "Food deleted successfully"}
