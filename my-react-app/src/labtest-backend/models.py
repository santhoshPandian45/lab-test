from sqlalchemy import Column, Integer, String, JSON
from database import Base

class LabTest(Base):
    __tablename__ = "lab_tests"

    id = Column(Integer, primary_key=True, index=True)
    testName = Column(String)
    testCode = Column(String)
    description = Column(String)
    specimenType = Column(String)
    container = Column(String)
    volume = Column(String)
    method = Column(String)
    instrument = Column(String)
    orderOfDraw = Column(String)
    additive = Column(String)
    instruction = Column(String)
    price = Column(String)
    referenceRange = Column(String)
    maxValue = Column(String)
    status = Column(String)
    sections = Column(JSON)