import pytest

from app.calculations.gear_ratio import calculate_gear_ratio


def test_gear_ratio_basic():
    result = calculate_gear_ratio(driver_teeth=20, driven_teeth=40, input_rpm=1000)
    assert result["gear_ratio"] == pytest.approx(2.0)
    assert result["output_rpm"] == pytest.approx(500.0)
    assert result["mechanical_advantage"] == pytest.approx(2.0)


def test_endpoint(client):
    resp = client.post(
        "/api/gear-ratio/calculate",
        json={"driver_teeth": 10, "driven_teeth": 30, "input_rpm": 900},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["gear_ratio"] == pytest.approx(3.0)
    assert data["output_rpm"] == pytest.approx(300.0)
