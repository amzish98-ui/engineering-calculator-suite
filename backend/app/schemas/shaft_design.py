from pydantic import BaseModel, Field


class ShaftDesignRequest(BaseModel):
    torque: float = Field(gt=0, description="N*m")
    diameter: float = Field(gt=0, description="m")
    length: float = Field(gt=0, description="m")
    shear_modulus: float = Field(gt=0, description="Pa")
    yield_strength: float | None = Field(default=None, gt=0, description="Tensile yield strength in Pa, used for factor of safety via Tresca approximation")
    num_points: int = Field(default=50, ge=10, le=500)


class TorsionPoint(BaseModel):
    radius: float
    shear_stress: float


class ShaftDesignResponse(BaseModel):
    shear_stress: float
    factor_of_safety: float | None
    angle_of_twist: float
    torsion_distribution: list[TorsionPoint]
