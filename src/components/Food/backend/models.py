from sqlalchemy import Column, Integer, String, Float
from database import Base

class Food(Base):
    __tablename__ = "food"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    category_name = Column(String(255), nullable=False)
    price = Column(Float, nullable=False)
