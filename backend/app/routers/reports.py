import re

from fastapi import APIRouter
from fastapi.responses import Response

from app.reporting.pdf_builder import build_report_pdf
from app.schemas.reports import ReportRequest

router = APIRouter(prefix="/reports", tags=["reports"])


def _safe_filename(name: str) -> str:
    cleaned = re.sub(r"[^A-Za-z0-9_-]+", "_", name).strip("_")
    return f"{cleaned or 'report'}.pdf"


@router.post("/generate")
def generate(payload: ReportRequest) -> Response:
    sections = [s.model_dump() for s in payload.sections]
    pdf_bytes = build_report_pdf(payload.project_name, sections)
    filename = _safe_filename(payload.project_name)
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )
