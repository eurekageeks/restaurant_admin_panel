from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import categories, foods, upload
from fastapi.staticfiles import StaticFiles
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"]
    ,

    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(categories.router)
app.include_router(foods.router)
app.include_router(upload.router)
app.include_router(upload.router)
app.mount("/static", StaticFiles(directory="backend/static"), name="static")
