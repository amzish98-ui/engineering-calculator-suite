import math

import pytest

from app.calculations.projectile_motion import calculate_projectile_motion


def test_projectile_45_degrees_max_range():
    v0, g = 20.0, 9.81
    result = calculate_projectile_motion(initial_velocity=v0, launch_angle_deg=45, gravity=g)
    assert result["range"] == pytest.approx(v0**2 / g)
    assert result["time_of_flight"] == pytest.approx(2 * v0 * math.sin(math.radians(45)) / g)
    assert result["max_height"] == pytest.approx((v0 * math.sin(math.radians(45))) ** 2 / (2 * g))


def test_trajectory_starts_and_ends_near_ground():
    result = calculate_projectile_motion(initial_velocity=10, launch_angle_deg=30, num_points=50)
    assert result["trajectory"][0]["y"] == pytest.approx(0, abs=1e-9)
    assert result["trajectory"][-1]["y"] == pytest.approx(0, abs=1e-6)


def test_endpoint(client):
    resp = client.post(
        "/api/projectile-motion/calculate",
        json={"initial_velocity": 20, "launch_angle_deg": 45},
    )
    assert resp.status_code == 200
    assert len(resp.json()["trajectory"]) == 100
