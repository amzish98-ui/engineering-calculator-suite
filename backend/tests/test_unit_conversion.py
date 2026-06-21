import pytest

from app.calculations.unit_conversion import convert


def test_length_known_value():
    assert convert("length", 1, "in", "m") == pytest.approx(0.0254)


def test_length_round_trip():
    assert convert("length", convert("length", 5, "m", "ft"), "ft", "m") == pytest.approx(5)


def test_pressure_bar_to_pa():
    assert convert("pressure", 1, "bar", "Pa") == pytest.approx(100000.0)


def test_energy_btu_to_joules():
    assert convert("energy", 1, "BTU", "J") == pytest.approx(1055.05585262)


def test_temperature_freezing_and_boiling():
    assert convert("temperature", 0, "C", "F") == pytest.approx(32.0)
    assert convert("temperature", 0, "C", "K") == pytest.approx(273.15)
    assert convert("temperature", 100, "C", "F") == pytest.approx(212.0)


def test_temperature_round_trip():
    assert convert("temperature", convert("temperature", 37, "C", "F"), "F", "C") == pytest.approx(37)


def test_unknown_category_raises():
    with pytest.raises(ValueError):
        convert("bogus", 1, "m", "ft")


def test_unknown_unit_raises():
    with pytest.raises(ValueError):
        convert("length", 1, "m", "lightyear")


def test_convert_endpoint(client):
    resp = client.post(
        "/api/unit-converter/convert",
        json={"category": "pressure", "value": 1, "from_unit": "MPa", "to_unit": "kPa"},
    )
    assert resp.status_code == 200
    assert resp.json()["result"] == pytest.approx(1000.0)
