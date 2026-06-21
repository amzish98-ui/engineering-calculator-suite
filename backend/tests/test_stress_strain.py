import pytest

from app.calculations.stress_strain import calculate_stress_strain


def test_stress_strain_with_change_in_length():
    result = calculate_stress_strain(force=1000, area=0.01, original_length=2, change_in_length=0.001)
    assert result["stress"] == pytest.approx(100000.0)
    assert result["strain"] == pytest.approx(0.0005)
    assert result["elongation"] == pytest.approx(0.001)


def test_stress_strain_with_elastic_modulus():
    result = calculate_stress_strain(force=1000, area=0.01, original_length=2, elastic_modulus=200e9)
    expected_elongation = 1000 * 2 / (0.01 * 200e9)
    assert result["elongation"] == pytest.approx(expected_elongation)
    assert result["stress"] == pytest.approx(100000.0)


def test_requires_one_of_change_or_modulus():
    with pytest.raises(ValueError):
        calculate_stress_strain(force=1000, area=0.01, original_length=2)


def test_endpoint(client):
    resp = client.post(
        "/api/stress-strain/calculate",
        json={"force": 1000, "area": 0.01, "original_length": 2, "change_in_length": 0.001},
    )
    assert resp.status_code == 200
    assert resp.json()["stress"] == pytest.approx(100000.0)
