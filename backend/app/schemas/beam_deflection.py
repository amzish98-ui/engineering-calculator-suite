from enum import Enum

from pydantic import BaseModel, Field


class SupportType(str, Enum):
    simply_supported = "simply_supported"
    cantilever = "cantilever"
    fixed_fixed = "fixed_fixed"


class LoadType(str, Enum):
    point = "point"
    udl = "udl"


class BeamDeflectionRequest(BaseModel):
    length: float = Field(gt=0, description="Beam length in m")
    load: float = Field(gt=0, description="Point load in N, or distributed load in N/m if load_type=udl")
    youngs_modulus: float = Field(gt=0, description="Young's modulus in Pa")
    moment_of_inertia: float = Field(gt=0, description="Second moment of area in m^4")
    support_type: SupportType
    load_type: LoadType = LoadType.point
    section_height: float | None = Field(default=None, gt=0, description="Optional total section depth in m, used to compute max stress")
    num_points: int = Field(default=100, ge=10, le=1000)


class Point(BaseModel):
    x: float
    y: float


class BeamDeflectionResponse(BaseModel):
    max_deflection: float
    max_bending_moment: float
    max_stress: float | None
    reactions: dict[str, float]
    shear_diagram: list[Point]
    moment_diagram: list[Point]
    deflection_curve: list[Point]
