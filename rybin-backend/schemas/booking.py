from pydantic import BaseModel
from datetime import datetime

class BookingBase(BaseModel):
    client_id: int
    service_id: int
    booking_time: datetime

class BookingCreate(BookingBase):
    pass

class Booking(BookingBase):
    id: int

    class Config:
        orm_mode = True
