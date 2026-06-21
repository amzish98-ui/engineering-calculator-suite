from pydantic import BaseModel, Field


class IdealGasRequest(BaseModel):
    pressure: float | None = Field(default=None, gt=0, description="Pa")
    volume: float | None = Field(default=None, gt=0, description="m^3")
    moles: float | None = Field(default=None, gt=0, description="mol")
    temperature: float | None = Field(default=None, gt=0, description="K")


class IdealGasResponse(BaseModel):
    solved_for: str
    value: float


class HeatTransferRequest(BaseModel):
    mass: float = Field(gt=0, description="kg")
    specific_heat: float = Field(gt=0, description="J/(kg*K)")
    delta_temperature: float = Field(description="K")


class HeatTransferResponse(BaseModel):
    heat_energy: float
