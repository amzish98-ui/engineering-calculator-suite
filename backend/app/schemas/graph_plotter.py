from pydantic import BaseModel, Field


class GraphPlotterRequest(BaseModel):
    expression: str = Field(min_length=1, max_length=200)
    x_min: float
    x_max: float
    num_points: int = Field(default=200, ge=2, le=2000)


class GraphPoint(BaseModel):
    x: float
    y: float | None


class GraphPlotterResponse(BaseModel):
    points: list[GraphPoint]
    expression_echo: str
