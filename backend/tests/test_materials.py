import pytest

from app.materials import get_material, list_materials


def test_list_materials_returns_five():
    materials = list_materials()
    assert len(materials) == 5
    names = {m["name"] for m in materials}
    assert names == {"Steel", "Aluminum", "Copper", "Brass", "Titanium"}


def test_get_known_material():
    steel = get_material("Steel")
    assert steel["density"] == 7850.0
    assert steel["youngs_modulus"] == pytest.approx(200e9)


def test_get_unknown_material_raises():
    with pytest.raises(KeyError):
        get_material("Unobtainium")


def test_materials_endpoint(client):
    resp = client.get("/api/materials")
    assert resp.status_code == 200
    assert len(resp.json()) == 5


def test_material_detail_endpoint_404(client):
    resp = client.get("/api/materials/Unobtainium")
    assert resp.status_code == 404
