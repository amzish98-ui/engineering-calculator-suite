def test_constants_endpoint(client):
    resp = client.get("/api/constants")
    assert resp.status_code == 200
    data = resp.json()
    assert data["gravity"]["value"] == 9.81
    assert "gas_constant" in data
