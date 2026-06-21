from fastapi import APIRouter, HTTPException

from app.calculations.stress_strain import calculate_stress_strain
from app.schemas.stress_strain import StressStrainRequest, StressStrainResponse

router = APIRouter(prefix="/stress-strain", tags=["stress-strain"])


@router.post("/calculate", response_model=StressStrainResponse)
def calculate(payload: StressStrainRequest) -> dict:
    try:
        return calculate_stress_strain(
            force=payload.force,
            area=payload.area,
            original_length=payload.original_length,
            change_in_length=payload.change_in_length,
            elastic_modulus=payload.elastic_modulus,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e
