"""Pure shaft-design (torsion) functions. No FastAPI/Pydantic imports.

Factor of safety uses the Tresca approximation tau_yield ~= 0.5 * yield_strength,
since the material database only stores tensile yield strength, not shear yield.
"""

import math

import numpy as np


def calculate_shaft_design(
    torque: float,
    diameter: float,
    length: float,
    shear_modulus: float,
    yield_strength: float | None = None,
    num_points: int = 50,
) -> dict:
    J = math.pi * diameter**4 / 32
    tau_max = 16 * torque / (math.pi * diameter**3)
    angle_of_twist_rad = torque * length / (shear_modulus * J)
    angle_of_twist_deg = math.degrees(angle_of_twist_rad)

    factor_of_safety = None
    if yield_strength is not None:
        tau_yield = 0.5 * yield_strength
        factor_of_safety = tau_yield / tau_max

    radius = np.linspace(0, diameter / 2, num_points)
    shear_stress = torque * radius / J
    torsion_distribution = [{"radius": float(r), "shear_stress": float(s)} for r, s in zip(radius, shear_stress)]

    return {
        "shear_stress": tau_max,
        "factor_of_safety": factor_of_safety,
        "angle_of_twist": angle_of_twist_deg,
        "torsion_distribution": torsion_distribution,
    }
