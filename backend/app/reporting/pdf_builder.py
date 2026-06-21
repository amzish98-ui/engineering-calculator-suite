import io

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import Image, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

from app.reporting.chart_renderer import render_chart_png

styles = getSampleStyleSheet()


def _kv_table(data: dict[str, float | str]) -> Table:
    rows = [[str(k), str(v)] for k, v in data.items()]
    table = Table(rows, colWidths=[2.5 * inch, 2.5 * inch])
    table.setStyle(
        TableStyle(
            [
                ("FONTSIZE", (0, 0), (-1, -1), 8),
                ("GRID", (0, 0), (-1, -1), 0.5, colors.lightgrey),
                ("BACKGROUND", (0, 0), (0, -1), colors.whitesmoke),
            ]
        )
    )
    return table


def build_report_pdf(project_name: str, sections: list[dict]) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter)
    story = [Paragraph(project_name, styles["Title"]), Spacer(1, 12)]

    for section in sections:
        story.append(Paragraph(section["module_name"], styles["Heading2"]))
        story.append(Spacer(1, 4))

        if section.get("inputs"):
            story.append(Paragraph("Inputs", styles["Heading4"]))
            story.append(_kv_table(section["inputs"]))
            story.append(Spacer(1, 8))

        if section.get("outputs"):
            story.append(Paragraph("Results", styles["Heading4"]))
            story.append(_kv_table(section["outputs"]))
            story.append(Spacer(1, 8))

        chart_data = section.get("chart_data")
        if chart_data:
            png_bytes = render_chart_png(chart_data, title=section.get("chart_title") or section["module_name"])
            story.append(Image(io.BytesIO(png_bytes), width=4 * inch, height=2.4 * inch))

        story.append(Spacer(1, 16))

    doc.build(story)
    return buffer.getvalue()
