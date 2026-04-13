from pydantic import BaseModel
from typing import List, Dict

class LabTestCreate(BaseModel):
    testName: str
    testCode: str
    description: str
    specimenType: str
    container: str
    volume: str
    method: str
    instrument: str
    orderOfDraw: str
    additive: str
    instruction: str
    price: str
    referenceRange: str
    maxValue: str
    status: str
    sections: List[Dict]
class LabTestResponse(LabTestCreate):
    id: int

    class Config:
        from_attributes = True