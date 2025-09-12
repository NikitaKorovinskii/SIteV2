from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Booking
from schemas import Booking, BookingCreate

router = APIRouter()

@router.post("/", response_model=Booking)
def create_booking(booking: BookingCreate, db: Session = Depends(get_db)):
    db_booking = Booking(
        client_id=booking.client_id,
        service_id=booking.service_id,
        booking_time=booking.booking_time
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

@router.get("/", response_model=list[Booking])
def read_bookings(db: Session = Depends(get_db)):
    return db.query(Booking).all()
