from fastapi import FastAPI, Request, Depends
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session
from database import get_db
from models import Food

app = FastAPI()

# Serve static files (CSS/JS/images)
app.mount("/static", StaticFiles(directory="static"), name="static")

# Templates folder
templates = Jinja2Templates(directory="templates")

# Serve admin page
@app.get("/admin")
def admin_page(request: Request):
    return templates.TemplateResponse("admin.html", {"request": request})


# 🔹 CREATE (Add food)
@app.post("/admin/food")
async def add_food(request: Request, db: Session = Depends(get_db)):
    data = await request.json()

    new_food = Food(
        name=data["name"],
        category_name=data["category_name"],
        price=data["price"]
    )

    db.add(new_food)
    db.commit()
    db.refresh(new_food)

    return JSONResponse({
        "message": "Food added successfully!",
        "id": new_food.id
    })


# 🔹 READ (Get all food)
@app.get("/admin/food")
def get_food(db: Session = Depends(get_db)):
    food_items = db.query(Food).all()
    return food_items


# 🔹 UPDATE food
@app.put("/admin/food/{food_id}")
async def update_food(food_id: int, request: Request, db: Session = Depends(get_db)):
    data = await request.json()

    food = db.query(Food).filter(Food.id == food_id).first()
    if not food:
        return JSONResponse({"message": "Food not found"}, status_code=404)

    food.name = data["name"]
    food.category_name = data["category_name"]
    food.price = data["price"]

    db.commit()
    return {"message": "Food updated successfully"}


# 🔹 DELETE food
@app.delete("/admin/food/{food_id}")
def delete_food(food_id: int, db: Session = Depends(get_db)):
    food = db.query(Food).filter(Food.id == food_id).first()
    if not food:
        return JSONResponse({"message": "Food not found"}, status_code=404)

    db.delete(food)
    db.commit()
    return {"message": "Food deleted successfully"}
