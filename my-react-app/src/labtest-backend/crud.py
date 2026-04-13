from sqlalchemy.orm import Session
import models, schemas

def get_all(db: Session):
    return db.query(models.LabTest).all()

def create(db: Session, lab: schemas.LabTestCreate):
    new_lab = models.LabTest(**lab.dict())
    db.add(new_lab)
    db.commit()
    db.refresh(new_lab)
    return new_lab

def update(db: Session, id: int, lab: schemas.LabTestCreate):
    item = db.query(models.LabTest).filter(models.LabTest.id == id).first()
    if item:
        item.testName = lab.testName
        item.description = lab.description
        item.status = lab.status
        db.commit()
        db.refresh(item)
    return item

def delete(db: Session, id: int):
    item = db.query(models.LabTest).filter(models.LabTest.id == id).first()
    if item:
        db.delete(item)
        db.commit()
    return item