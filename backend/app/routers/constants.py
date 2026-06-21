from fastapi import APIRouter

from app.constants import CONSTANTS

router = APIRouter(prefix="/constants", tags=["constants"])


@router.get("")
def list_constants() -> dict:
    return CONSTANTS
