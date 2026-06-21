from enum import Enum

from pydantic import BaseModel, Field


class ReynoldsRequest(BaseModel):
    density: float = Field(gt=0, description="kg/m^3")
    velocity: float = Field(gt=0, description="m/s")
    diameter: float = Field(gt=0, description="m")
    viscosity: float = Field(gt=0, description="Pa*s (dynamic viscosity)")


class ReynoldsResponse(BaseModel):
    reynolds_number: float
    flow_regime: str


class BernoulliSolveFor(str, Enum):
    p2 = "p2"
    v2 = "v2"
    z2 = "z2"


class BernoulliRequest(BaseModel):
    p1: float = Field(description="Pa")
    v1: float = Field(ge=0, description="m/s")
    z1: float = Field(description="m")
    z2: float = Field(description="m")
    density: float = Field(gt=0, description="kg/m^3")
    gravity: float = Field(default=9.81, gt=0, description="m/s^2")
    solve_for: BernoulliSolveFor
    p2: float | None = Field(default=None, description="Pa, required unless solving for p2")
    v2: float | None = Field(default=None, ge=0, description="m/s, required unless solving for v2")


class BernoulliResponse(BaseModel):
    solved_for: str
    value: float
