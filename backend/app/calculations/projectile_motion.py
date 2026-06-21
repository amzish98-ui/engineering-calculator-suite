"""Pure projectile-motion functions. No FastAPI/Pydantic imports."""

import math

import numpy as np


def calculate_projectile_motion(
    initial_velocity: float, launch_angle_deg: float, gravity: float = 9.81, num_points: int = 100
) -> dict:
    theta = math.radians(launch_angle_deg)
    v0 = initial_velocity

    time_of_flight = 2 * v0 * math.sin(theta) / gravity
    max_height = (v0 * math.sin(theta)) ** 2 / (2 * gravity)
    range_ = v0**2 * math.sin(2 * theta) / gravity

    t = np.linspace(0, time_of_flight, num_points)
    x = v0 * math.cos(theta) * t
    y = v0 * math.sin(theta) * t - 0.5 * gravity * t**2

    trajectory = [{"x": float(xi), "y": float(yi)} for xi, yi in zip(x, y)]

    return {
        "time_of_flight": time_of_flight,
        "max_height": max_height,
        "range": range_,
        "trajectory": trajectory,
    }
