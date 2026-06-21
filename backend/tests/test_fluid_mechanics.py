import pytest

from app.calculations.fluid_mechanics import calculate_reynolds, classify_flow, solve_bernoulli


def test_flow_regime_boundaries():
    assert classify_flow(2299) == "laminar"
    assert classify_flow(2300) == "transitional"
    assert classify_flow(4000) == "transitional"
    assert classify_flow(4001) == "turbulent"


def test_reynolds_calculation():
    result = calculate_reynolds(density=1000, velocity=2, diameter=0.05, viscosity=0.001)
    expected_re = 1000 * 2 * 0.05 / 0.001
    assert result["reynolds_number"] == pytest.approx(expected_re)
    assert result["flow_regime"] == "turbulent"


def test_bernoulli_solve_p2():
    result = solve_bernoulli(p1=100000, v1=2, z1=0, z2=0, density=1000, solve_for="p2", v2=4)
    expected = 100000 + 0.5 * 1000 * 2**2 - 0.5 * 1000 * 4**2
    assert result["value"] == pytest.approx(expected)


def test_bernoulli_solve_v2_round_trip():
    p2_result = solve_bernoulli(p1=100000, v1=2, z1=0, z2=1, density=1000, solve_for="p2", v2=3)
    p2 = p2_result["value"]
    v2_result = solve_bernoulli(p1=100000, v1=2, z1=0, z2=1, density=1000, solve_for="v2", p2=p2)
    assert v2_result["value"] == pytest.approx(3.0)


def test_reynolds_endpoint(client):
    resp = client.post(
        "/api/fluid-mechanics/reynolds",
        json={"density": 1000, "velocity": 1, "diameter": 0.1, "viscosity": 0.001},
    )
    assert resp.status_code == 200
    assert resp.json()["flow_regime"] == "turbulent"


def test_bernoulli_endpoint(client):
    resp = client.post(
        "/api/fluid-mechanics/bernoulli",
        json={"p1": 100000, "v1": 2, "z1": 0, "z2": 0, "density": 1000, "solve_for": "p2", "v2": 4},
    )
    assert resp.status_code == 200
