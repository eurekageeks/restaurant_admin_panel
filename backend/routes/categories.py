from fastapi import APIRouter, HTTPException
from database import category_collection
from models import CategoryCreate
from bson import ObjectId

router = APIRouter(prefix="/api/categories", tags=["Categories"])


@router.get("")
async def get_categories():
    categories = []
    async for cat in category_collection.find():
        categories.append({
            "_id": str(cat["_id"]),
            "name": cat["name"]
        })
    return categories


@router.post("")
async def add_category(category: CategoryCreate):
    result = await category_collection.insert_one(category.dict())
    return {"_id": str(result.inserted_id), "name": category.name}


@router.delete("/{id}")
async def delete_category(id: str):
    try:
        result = await category_collection.delete_one({"_id": ObjectId(id)})
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid ID format")

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Category not found")

    return {"message": "Category deleted successfully"}
