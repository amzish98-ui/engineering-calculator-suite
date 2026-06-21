import pytest

from app.calculations.thermodynamics import calculate_heat_transfer, solve_ideal_gas


def test_ideal_gas_round_trip():
    solved = solve_ideal_gas(volume=1.0, moles=1.0, temperature=300.0)
    assert solved["solved_for"] == "pressure"
    pressure = solved["value"]

    solved_back = solve_ideal_gas(pressure=pressure, moles=1.0, temperature=300.0)
    assert solved_back["solved_for"] == "volume"
    assert solved_back["value"] == pytest.approx(1.0)


def test_ideal_gas_requires_exactly_one_missing():
    with pytest.raises(ValueError):
        solve_ideal_gas(pressure=1, volume=1, moles=1, temperature=1)
    with pytest.raises(ValueError):
        solve_ideal_gas(pressure=1, volume=1)


def test_heat_transfer():
    result = calculate_heat_transfer(mass=2, specific_heat=4186, delta_temperature=10)
    assert result["heat_energy"] == pytest.approx(2 * 4186 * 10)


def test_ideal_gas_endpoint(client):
    resp = client.post(
        "/api/thermodynamics/ideal-gas",
        json={"volume": 1.0, "moles": 1.0, "temperature": 300.0},
    )
    assert resp.status_code == 200
    assert resp.json()["solved_for"] == "pressure"


def test_heat_transfer_endpoint(client):
    resp = client.post(
        "/api/thermodynamics/heat-transfer",
        json={"mass": 1, "specific_heat": 4186, "delta_temperature": 5},
    )
    assert resp.status_code == 200
    assert resp.json()["heat_energy"] == pytest.approx(4186 * 5)
