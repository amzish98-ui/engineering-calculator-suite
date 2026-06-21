from app.reporting.pdf_builder import build_report_pdf


def test_build_report_pdf_returns_valid_pdf_bytes():
    pdf_bytes = build_report_pdf(
        "Test Project",
        [
            {
                "module_name": "Beam Deflection",
                "inputs": {"length": 2, "load": 1000},
                "outputs": {"max_deflection": 0.0001},
                "chart_data": [{"x": 0, "y": 0}, {"x": 1, "y": 0.5}, {"x": 2, "y": 0}],
                "chart_title": "Deflection Curve",
            }
        ],
    )
    assert isinstance(pdf_bytes, bytes)
    assert len(pdf_bytes) > 0
    assert pdf_bytes[:5] == b"%PDF-"


def test_build_report_pdf_without_chart():
    pdf_bytes = build_report_pdf(
        "No Chart",
        [{"module_name": "Gear Ratio", "inputs": {"driver_teeth": 20}, "outputs": {"gear_ratio": 2}}],
    )
    assert pdf_bytes[:5] == b"%PDF-"


def test_generate_endpoint(client):
    resp = client.post(
        "/api/reports/generate",
        json={
            "project_name": "My Report",
            "sections": [
                {
                    "module_name": "Gear Ratio",
                    "inputs": {"driver_teeth": 20, "driven_teeth": 40},
                    "outputs": {"gear_ratio": 2},
                }
            ],
        },
    )
    assert resp.status_code == 200
    assert resp.headers["content-type"] == "application/pdf"
    assert resp.content[:5] == b"%PDF-"


def test_generate_endpoint_sanitizes_filename(client):
    resp = client.post(
        "/api/reports/generate",
        json={"project_name": "../../evil\r\nX-Injected: 1", "sections": []},
    )
    assert resp.status_code == 200
    disposition = resp.headers["content-disposition"]
    assert "\r" not in disposition and "\n" not in disposition
