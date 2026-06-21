import pytest

from app.calculations.beam_deflection import calculate_beam_deflection

L, P, E, I = 2.0, 1000.0, 200e9, 8.33e-6
W = 500.0  # N/m for UDL cases


def test_simply_supported_point_load():
    result = calculate_beam_deflection(L, P, E, I, "simply_supported", "point", num_points=101)
    assert result["max_deflection"] == pytest.approx(P * L**3 / (48 * E * I))
    assert result["max_bending_moment"] == pytest.approx(P * L / 4)
    assert result["reactions"] == {"R1": pytest.approx(P / 2), "R2": pytest.approx(P / 2)}
    assert result["deflection_curve"][0]["y"] == pytest.approx(0, abs=1e-9)
    assert result["deflection_curve"][-1]["y"] == pytest.approx(0, abs=1e-9)


def test_simply_supported_udl():
    result = calculate_beam_deflection(L, W, E, I, "simply_supported", "udl", num_points=101)
    assert result["max_deflection"] == pytest.approx(5 * W * L**4 / (384 * E * I))
    assert result["max_bending_moment"] == pytest.approx(W * L**2 / 8)


def test_cantilever_point_load():
    result = calculate_beam_deflection(L, P, E, I, "cantilever", "point", num_points=101)
    assert result["max_deflection"] == pytest.approx(P * L**3 / (3 * E * I))
    assert result["max_bending_moment"] == pytest.approx(P * L)
    assert result["deflection_curve"][0]["y"] == pytest.approx(0, abs=1e-9)
    # max deflection occurs at the free end (last point)
    assert result["deflection_curve"][-1]["y"] == pytest.approx(result["max_deflection"])


def test_cantilever_udl():
    result = calculate_beam_deflection(L, W, E, I, "cantilever", "udl", num_points=101)
    assert result["max_deflection"] == pytest.approx(W * L**4 / (8 * E * I))
    assert result["max_bending_moment"] == pytest.approx(W * L**2 / 2)


def test_fixed_fixed_point_load():
    result = calculate_beam_deflection(L, P, E, I, "fixed_fixed", "point", num_points=101)
    assert result["max_deflection"] == pytest.approx(P * L**3 / (192 * E * I))
    assert result["max_bending_moment"] == pytest.approx(P * L / 8)
    assert result["deflection_curve"][0]["y"] == pytest.approx(0, abs=1e-9)
    assert result["deflection_curve"][-1]["y"] == pytest.approx(0, abs=1e-9)


def test_fixed_fixed_udl():
    result = calculate_beam_deflection(L, W, E, I, "fixed_fixed", "udl", num_points=101)
    assert result["max_deflection"] == pytest.approx(W * L**4 / (384 * E * I))
    assert result["max_bending_moment"] == pytest.approx(W * L**2 / 12)


def test_max_stress_requires_section_height():
    without = calculate_beam_deflection(L, P, E, I, "simply_supported", "point")
    assert without["max_stress"] is None

    with_height = calculate_beam_deflection(L, P, E, I, "simply_supported", "point", section_height=0.1)
    expected_stress = (P * L / 4) * 0.05 / I
    assert with_height["max_stress"] == pytest.approx(expected_stress)


def test_unsupported_combination_raises():
    with pytest.raises(ValueError):
        calculate_beam_deflection(L, P, E, I, "bogus_support", "point")


def test_endpoint_returns_expected_shape(client):
    resp = client.post(
        "/api/beam-deflection/calculate",
        json={
            "length": L,
            "load": P,
            "youngs_modulus": E,
            "moment_of_inertia": I,
            "support_type": "simply_supported",
            "load_type": "point",
        },
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["max_deflection"] == pytest.approx(P * L**3 / (48 * E * I))
    assert len(data["shear_diagram"]) == 100


def test_endpoint_rejects_negative_length(client):
    resp = client.post(
        "/api/beam-deflection/calculate",
        json={
            "length": -1,
            "load": P,
            "youngs_modulus": E,
            "moment_of_inertia": I,
            "support_type": "simply_supported",
        },
    )
    assert resp.status_code == 422
