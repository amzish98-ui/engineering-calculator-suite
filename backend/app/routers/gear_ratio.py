from fastapi import APIRouter

from app.calculations.gear_ratio import calculate_gear_ratio
from app.schemas.gear_ratio import GearRatioRequest, GearRatioResponse

router = APIRouter(prefix="/gear-ratio", tags=["gear-ratio"])


@router.post("/calculate", response_model=GearRatioResponse)
def calculate(payload: GearRatioRequest) -> dict:
    return calculate_gear_ratio(payload.driver_teeth, payload.driven_teeth, payload.input_rpm)
