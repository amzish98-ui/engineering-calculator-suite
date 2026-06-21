"""Pure thermodynamics functions. No FastAPI/Pydantic imports."""

from app.constants import GAS_CONSTANT


def solve_ideal_gas(
    pressure: float | None = None,
    volume: float | None = None,
    moles: float | None = None,
    temperature: float | None = None,
) -> dict:
    values = {"pressure": pressure, "volume": volume, "moles": moles, "temperature": temperature}
    missing = [k for k, v in values.items() if v is None]
    if len(missing) != 1:
        raise ValueError("Exactly one of pressure, volume, moles, temperature must be omitted")

    target = missing[0]
    if target == "pressure":
        value = moles * GAS_CONSTANT * temperature / volume
    elif target == "volume":
        value = moles * GAS_CONSTANT * temperature / pressure
    elif target == "moles":
        value = pressure * volume / (GAS_CONSTANT * temperature)
    else:
        value = pressure * volume / (moles * GAS_CONSTANT)

    return {"solved_for": target, "value": value}


def calculate_heat_transfer(mass: float, specific_heat: float, delta_temperature: float) -> dict:
    return {"heat_energy": mass * specific_heat * delta_temperature}
