from pydantic import BaseModel, Field


class StressStrainRequest(BaseModel):
    force: float = Field(gt=0, description="Applied force in N")
    area: float = Field(gt=0, description="Cross-sectional area in m^2")
    original_length: float = Field(gt=0, description="Original length in m")
    change_in_length: float | None = Field(default=None, description="Measured elongation in m")
    elastic_modulus: float | None = Field(default=None, gt=0, description="Young's modulus in Pa, used to compute elongation if change_in_length is not given")


class StressStrainResponse(BaseModel):
    stress: float
    strain: float
    elongation: float
    elastic_modulus_used: float | None
