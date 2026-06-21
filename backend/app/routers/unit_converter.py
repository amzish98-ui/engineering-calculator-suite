from fastapi import APIRouter, HTTPException

from app.calculations.unit_conversion import CATEGORY_UNITS, convert
from app.schemas.unit_converter import ConvertRequest, ConvertResponse

router = APIRouter(prefix="/unit-converter", tags=["unit-converter"])


@router.get("/units")
def get_units() -> dict[str, list[str]]:
    return CATEGORY_UNITS


@router.post("/convert", response_model=ConvertResponse)
def convert_units(payload: ConvertRequest) -> ConvertResponse:
    try:
        result = convert(payload.category.value, payload.value, payload.from_unit, payload.to_unit)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e
    return ConvertResponse(result=result, from_unit=payload.from_unit, to_unit=payload.to_unit)
