from enum import Enum

from pydantic import BaseModel


class UnitCategory(str, Enum):
    length = "length"
    force = "force"
    pressure = "pressure"
    temperature = "temperature"
    energy = "energy"


class ConvertRequest(BaseModel):
    category: UnitCategory
    value: float
    from_unit: str
    to_unit: str


class ConvertResponse(BaseModel):
    result: float
    from_unit: str
    to_unit: str
