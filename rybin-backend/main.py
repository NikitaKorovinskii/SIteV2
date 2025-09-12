from fastapi import FastAPI
from database import Base, engine
from routers import clients, services, bookings

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Barbershop API")

app.include_router(clients, prefix="/clients", tags=["clients"])
app.include_router(services, prefix="/services", tags=["services"])
app.include_router(bookings, prefix="/bookings", tags=["bookings"])
