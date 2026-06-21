from fastapi import APIRouter, HTTPException

from app.calculations.beam_deflection import calculate_beam_deflection
from app.schemas.beam_deflection import BeamDeflectionRequest, BeamDeflectionResponse

router = APIRouter(prefix="/beam-deflection", tags=["beam-deflection"])


@router.post("/calculate", response_model=BeamDeflectionResponse)
def calculate(payload: BeamDeflectionRequest) -> dict:
    try:
        return calculate_beam_deflection(
            length=payload.length,
            load=payload.load,
            youngs_modulus=payload.youngs_modulus,
            moment_of_inertia=payload.moment_of_inertia,
            support_type=payload.support_type.value,
            load_type=payload.load_type.value,
            section_height=payload.section_height,
            num_points=payload.num_points,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e
