import math

import pytest

from app.calculations.shaft_design import calculate_shaft_design


def test_shaft_design_known_values():
    T, d, L, G = 500.0, 0.02, 1.0, 79.3e9
    result = calculate_shaft_design(torque=T, diameter=d, length=L, shear_modulus=G)

    J = math.pi * d**4 / 32
    expected_tau = 16 * T / (math.pi * d**3)
    expected_theta_rad = T * L / (G * J)

    assert result["shear_stress"] == pytest.approx(expected_tau)
    assert result["angle_of_twist"] == pytest.approx(math.degrees(expected_theta_rad))
    assert result["factor_of_safety"] is None


def test_factor_of_safety_uses_tresca_half_yield():
    result = calculate_shaft_design(torque=500, diameter=0.02, length=1, shear_modulus=79.3e9, yield_strength=250e6)
    tau_max = result["shear_stress"]
    assert result["factor_of_safety"] == pytest.approx((0.5 * 250e6) / tau_max)


def test_torsion_distribution_linear_in_radius():
    result = calculate_shaft_design(torque=500, diameter=0.02, length=1, shear_modulus=79.3e9, num_points=10)
    points = result["torsion_distribution"]
    assert points[0]["radius"] == pytest.approx(0)
    assert points[0]["shear_stress"] == pytest.approx(0)
    assert points[-1]["radius"] == pytest.approx(0.01)


def test_endpoint(client):
    resp = client.post(
        "/api/shaft-design/calculate",
        json={"torque": 500, "diameter": 0.02, "length": 1, "shear_modulus": 79.3e9},
    )
    assert resp.status_code == 200
