from fastapi import APIRouter

from app.calculations.shaft_design import calculate_shaft_design
from app.schemas.shaft_design import ShaftDesignRequest, ShaftDesignResponse

router = APIRouter(prefix="/shaft-design", tags=["shaft-design"])


@router.post("/calculate", response_model=ShaftDesignResponse)
def calculate(payload: ShaftDesignRequest) -> dict:
    return calculate_shaft_design(
        torque=payload.torque,
        diameter=payload.diameter,
        length=payload.length,
        shear_modulus=payload.shear_modulus,
        yield_strength=payload.yield_strength,
        num_points=payload.num_points,
    )
