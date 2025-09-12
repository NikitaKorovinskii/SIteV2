from pydantic import BaseModel

class ServiceBase(BaseModel):
    name: str
    price: int

class ServiceCreate(ServiceBase):
    pass

class Service(ServiceBase):
    id: int

    class Config:
        orm_mode = True
