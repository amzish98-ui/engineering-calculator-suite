from pydantic import BaseModel


class ChartSeriesPoint(BaseModel):
    x: float
    y: float | None


class ReportSection(BaseModel):
    module_name: str
    inputs: dict[str, float | str]
    outputs: dict[str, float | str]
    chart_data: list[ChartSeriesPoint] | None = None
    chart_title: str | None = None


class ReportRequest(BaseModel):
    project_name: str
    sections: list[ReportSection]
