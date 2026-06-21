from fastapi import APIRouter

from app.calculations.projectile_motion import calculate_projectile_motion
from app.schemas.projectile_motion import ProjectileMotionRequest, ProjectileMotionResponse

router = APIRouter(prefix="/projectile-motion", tags=["projectile-motion"])


@router.post("/calculate", response_model=ProjectileMotionResponse)
def calculate(payload: ProjectileMotionRequest) -> dict:
    return calculate_projectile_motion(
        payload.initial_velocity, payload.launch_angle_deg, payload.gravity, payload.num_points
    )
