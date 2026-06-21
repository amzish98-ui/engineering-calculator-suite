"""Static material property database. All values in SI units."""

MATERIALS: dict[str, dict[str, float]] = {
    "Steel": {
        "density": 7850.0,
        "youngs_modulus": 200e9,
        "yield_strength": 250e6,
        "ultimate_strength": 400e6,
        "shear_modulus": 79.3e9,
    },
    "Aluminum": {
        "density": 2700.0,
        "youngs_modulus": 69e9,
        "yield_strength": 95e6,
        "ultimate_strength": 110e6,
        "shear_modulus": 26e9,
    },
    "Copper": {
        "density": 8960.0,
        "youngs_modulus": 110e9,
        "yield_strength": 70e6,
        "ultimate_strength": 220e6,
        "shear_modulus": 44e9,
    },
    "Brass": {
        "density": 8500.0,
        "youngs_modulus": 100e9,
        "yield_strength": 95e6,
        "ultimate_strength": 300e6,
        "shear_modulus": 39e9,
    },
    "Titanium": {
        "density": 4500.0,
        "youngs_modulus": 116e9,
        "yield_strength": 140e6,
        "ultimate_strength": 240e6,
        "shear_modulus": 44e9,
    },
}


def list_materials() -> list[dict]:
    return [{"name": name, **props} for name, props in MATERIALS.items()]


def get_material(name: str) -> dict:
    if name not in MATERIALS:
        raise KeyError(f"Unknown material: {name}")
    return {"name": name, **MATERIALS[name]}
