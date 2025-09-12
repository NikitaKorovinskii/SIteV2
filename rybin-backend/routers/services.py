from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Service
from schemas import Service, ServiceCreate

router = APIRouter()

@router.post("/", response_model=Service)
def create_service(service: ServiceCreate, db: Session = Depends(get_db)):
    db_service = Service(name=service.name, price=service.price)
    db.add(db_service)
    db.commit()
    db.refresh(db_service)
    return db_service

@router.get("/", response_model=list[Service])
def read_services(db: Session = Depends(get_db)):
    return db.query(Service).all()
