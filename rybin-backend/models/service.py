from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from database import Base


class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    price = Column(Integer, nullable=False)

    bookings = relationship("Booking", back_populates="service")
