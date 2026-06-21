from fastapi import APIRouter, HTTPException

from app.calculations.fluid_mechanics import calculate_reynolds, solve_bernoulli
from app.schemas.fluid_mechanics import (
    BernoulliRequest,
    BernoulliResponse,
    ReynoldsRequest,
    ReynoldsResponse,
)

router = APIRouter(prefix="/fluid-mechanics", tags=["fluid-mechanics"])


@router.post("/reynolds", response_model=ReynoldsResponse)
def reynolds(payload: ReynoldsRequest) -> dict:
    return calculate_reynolds(payload.density, payload.velocity, payload.diameter, payload.viscosity)


@router.post("/bernoulli", response_model=BernoulliResponse)
def bernoulli(payload: BernoulliRequest) -> dict:
    try:
        return solve_bernoulli(
            p1=payload.p1,
            v1=payload.v1,
            z1=payload.z1,
            z2=payload.z2,
            density=payload.density,
            solve_for=payload.solve_for.value,
            gravity=payload.gravity,
            p2=payload.p2,
            v2=payload.v2,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e
