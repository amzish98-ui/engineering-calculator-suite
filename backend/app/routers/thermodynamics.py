from fastapi import APIRouter, HTTPException

from app.calculations.thermodynamics import calculate_heat_transfer, solve_ideal_gas
from app.schemas.thermodynamics import (
    HeatTransferRequest,
    HeatTransferResponse,
    IdealGasRequest,
    IdealGasResponse,
)

router = APIRouter(prefix="/thermodynamics", tags=["thermodynamics"])


@router.post("/ideal-gas", response_model=IdealGasResponse)
def ideal_gas(payload: IdealGasRequest) -> dict:
    try:
        return solve_ideal_gas(
            pressure=payload.pressure,
            volume=payload.volume,
            moles=payload.moles,
            temperature=payload.temperature,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e


@router.post("/heat-transfer", response_model=HeatTransferResponse)
def heat_transfer(payload: HeatTransferRequest) -> dict:
    return calculate_heat_transfer(payload.mass, payload.specific_heat, payload.delta_temperature)
