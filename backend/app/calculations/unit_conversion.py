"""Pure unit-conversion functions. No FastAPI/Pydantic imports."""

LENGTH_TO_M = {"mm": 0.001, "cm": 0.01, "m": 1.0, "km": 1000.0, "in": 0.0254, "ft": 0.3048}
FORCE_TO_N = {"N": 1.0, "kN": 1000.0, "lbf": 4.4482216153}
PRESSURE_TO_PA = {"Pa": 1.0, "kPa": 1000.0, "MPa": 1e6, "bar": 1e5, "psi": 6894.757293168}
ENERGY_TO_J = {"J": 1.0, "kJ": 1000.0, "BTU": 1055.05585262}
TEMPERATURE_UNITS = ("C", "F", "K")

CATEGORY_TABLES = {
    "length": LENGTH_TO_M,
    "force": FORCE_TO_N,
    "pressure": PRESSURE_TO_PA,
    "energy": ENERGY_TO_J,
}

CATEGORY_UNITS = {
    "length": list(LENGTH_TO_M),
    "force": list(FORCE_TO_N),
    "pressure": list(PRESSURE_TO_PA),
    "energy": list(ENERGY_TO_J),
    "temperature": list(TEMPERATURE_UNITS),
}


def _convert_temperature(value: float, from_unit: str, to_unit: str) -> float:
    if from_unit == "C":
        celsius = value
    elif from_unit == "F":
        celsius = (value - 32) * 5 / 9
    elif from_unit == "K":
        celsius = value - 273.15
    else:
        raise ValueError(f"Unknown temperature unit: {from_unit}")

    if to_unit == "C":
        return celsius
    if to_unit == "F":
        return celsius * 9 / 5 + 32
    if to_unit == "K":
        return celsius + 273.15
    raise ValueError(f"Unknown temperature unit: {to_unit}")


def convert(category: str, value: float, from_unit: str, to_unit: str) -> float:
    if category == "temperature":
        if from_unit not in TEMPERATURE_UNITS or to_unit not in TEMPERATURE_UNITS:
            raise ValueError(f"Unknown temperature unit: {from_unit} or {to_unit}")
        return _convert_temperature(value, from_unit, to_unit)

    table = CATEGORY_TABLES.get(category)
    if table is None:
        raise ValueError(f"Unknown category: {category}")
    if from_unit not in table or to_unit not in table:
        raise ValueError(f"Unknown unit for category {category}: {from_unit} or {to_unit}")

    value_in_base = value * table[from_unit]
    return value_in_base / table[to_unit]
