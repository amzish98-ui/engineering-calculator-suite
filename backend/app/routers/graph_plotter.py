from fastapi import APIRouter, HTTPException

from app.safe_eval import UnsafeExpressionError, evaluate_over_range
from app.schemas.graph_plotter import GraphPlotterRequest, GraphPlotterResponse

router = APIRouter(prefix="/graph-plotter", tags=["graph-plotter"])


@router.post("/evaluate", response_model=GraphPlotterResponse)
def evaluate(payload: GraphPlotterRequest) -> dict:
    if payload.x_max <= payload.x_min:
        raise HTTPException(status_code=400, detail="x_max must be greater than x_min")
    try:
        points = evaluate_over_range(payload.expression, payload.x_min, payload.x_max, payload.num_points)
    except UnsafeExpressionError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e
    return {
        "points": [{"x": x, "y": y} for x, y in points],
        "expression_echo": payload.expression,
    }
