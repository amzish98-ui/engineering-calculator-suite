from pydantic import BaseModel, Field


class GearRatioRequest(BaseModel):
    driver_teeth: float = Field(gt=0)
    driven_teeth: float = Field(gt=0)
    input_rpm: float = Field(gt=0)


class GearRatioResponse(BaseModel):
    gear_ratio: float
    output_rpm: float
    mechanical_advantage: float
