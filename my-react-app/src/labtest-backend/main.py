from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models, schemas
from fastapi.middleware.cors import CORSMiddleware

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/tests", response_model=list[schemas.LabTestResponse])
def get_tests(db: Session = Depends(get_db)):
    return db.query(models.LabTest).all()

@app.post("/tests")
def create_test(test: schemas.LabTestCreate, db: Session = Depends(get_db)):
    new = models.LabTest(**test.dict())
    db.add(new)
    db.commit()
    db.refresh(new)
    return new

@app.put("/tests/{id}")
def update_test(id: int, test: schemas.LabTestCreate, db: Session = Depends(get_db)):
    obj = db.query(models.LabTest).filter(models.LabTest.id == id).first()
    if obj:
        for key, value in test.dict().items():
            setattr(obj, key, value)
        db.commit()
    return obj

@app.delete("/tests/{id}")
def delete_test(id: int, db: Session = Depends(get_db)):
    obj = db.query(models.LabTest).filter(models.LabTest.id == id).first()
    if obj:
        db.delete(obj)
        db.commit()
    return {"message": "Deleted"}