from fastapi import APIRouter, HTTPException

from app.materials import get_material, list_materials
from app.schemas.materials import Material

router = APIRouter(prefix="/materials", tags=["materials"])


@router.get("", response_model=list[Material])
def list_all() -> list[dict]:
    return list_materials()


@router.get("/{name}", response_model=Material)
def get_one(name: str) -> dict:
    try:
        return get_material(name)
    except KeyError as e:
        raise HTTPException(status_code=404, detail=str(e)) from e
