from pydantic import BaseModel, Field


class ProjectileMotionRequest(BaseModel):
    initial_velocity: float = Field(gt=0, description="m/s")
    launch_angle_deg: float = Field(gt=0, lt=90, description="degrees")
    gravity: float = Field(default=9.81, gt=0, description="m/s^2")
    num_points: int = Field(default=100, ge=10, le=1000)


class Point(BaseModel):
    x: float
    y: float


class ProjectileMotionResponse(BaseModel):
    time_of_flight: float
    max_height: float
    range: float
    trajectory: list[Point]
