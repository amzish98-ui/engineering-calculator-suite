"""Pure beam-deflection functions. No FastAPI/Pydantic imports.

Sign convention: x runs from 0 (left support / fixed end) to L (right support /
free end). Sagging (positive) bending moment is positive.
"""

import numpy as np


def _points(x: np.ndarray, y: np.ndarray) -> list[dict]:
    return [{"x": float(xi), "y": float(yi)} for xi, yi in zip(x, y)]


def _simply_supported_point(x, L, P, E, I):
    half = L / 2
    V = np.where(x < half, P / 2, -P / 2)
    M = np.where(x <= half, (P / 2) * x, (P / 2) * (L - x))
    defl = np.where(
        x <= half,
        (P * x * (3 * L**2 - 4 * x**2)) / (48 * E * I),
        (P * (L - x) * (3 * L**2 - 4 * (L - x) ** 2)) / (48 * E * I),
    )
    max_deflection = (P * L**3) / (48 * E * I)
    max_moment = (P * L) / 4
    reactions = {"R1": P / 2, "R2": P / 2}
    return V, M, defl, max_deflection, max_moment, reactions


def _simply_supported_udl(x, L, w, E, I):
    V = (w * L / 2) - w * x
    M = (w * x / 2) * (L - x)
    defl = (w * x * (L**3 - 2 * L * x**2 + x**3)) / (24 * E * I)
    max_deflection = (5 * w * L**4) / (384 * E * I)
    max_moment = (w * L**2) / 8
    reactions = {"R1": w * L / 2, "R2": w * L / 2}
    return V, M, defl, max_deflection, max_moment, reactions


def _cantilever_point(x, L, P, E, I):
    V = np.full_like(x, -P)
    M = -P * (L - x)
    defl = (P * x**2 * (3 * L - x)) / (6 * E * I)
    max_deflection = (P * L**3) / (3 * E * I)
    max_moment = P * L
    reactions = {"R": P, "M_fixed": -P * L}
    return V, M, defl, max_deflection, max_moment, reactions


def _cantilever_udl(x, L, w, E, I):
    V = -w * (L - x)
    M = -(w * (L - x) ** 2) / 2
    defl = (w * x**2 * (x**2 - 4 * L * x + 6 * L**2)) / (24 * E * I)
    max_deflection = (w * L**4) / (8 * E * I)
    max_moment = (w * L**2) / 2
    reactions = {"R": w * L, "M_fixed": -(w * L**2) / 2}
    return V, M, defl, max_deflection, max_moment, reactions


def _fixed_fixed_point(x, L, P, E, I):
    half = L / 2
    V = np.where(x < half, P / 2, -P / 2)
    M = np.where(x <= half, (P / 8) * (4 * x - L), (P / 8) * (3 * L - 4 * x))
    defl = np.where(
        x <= half,
        (P * x**2 * (3 * L - 4 * x)) / (48 * E * I),
        (P * (L - x) ** 2 * (3 * L - 4 * (L - x))) / (48 * E * I),
    )
    max_deflection = (P * L**3) / (192 * E * I)
    max_moment = (P * L) / 8
    reactions = {"R1": P / 2, "R2": P / 2}
    return V, M, defl, max_deflection, max_moment, reactions


def _fixed_fixed_udl(x, L, w, E, I):
    V = (w * L / 2) - w * x
    M = (w / 12) * (6 * L * x - 6 * x**2 - L**2)
    defl = (w * x**2 * (L - x) ** 2) / (24 * E * I)
    max_deflection = (w * L**4) / (384 * E * I)
    max_moment = (w * L**2) / 12
    reactions = {"R1": w * L / 2, "R2": w * L / 2}
    return V, M, defl, max_deflection, max_moment, reactions


_HANDLERS = {
    ("simply_supported", "point"): _simply_supported_point,
    ("simply_supported", "udl"): _simply_supported_udl,
    ("cantilever", "point"): _cantilever_point,
    ("cantilever", "udl"): _cantilever_udl,
    ("fixed_fixed", "point"): _fixed_fixed_point,
    ("fixed_fixed", "udl"): _fixed_fixed_udl,
}


def calculate_beam_deflection(
    length: float,
    load: float,
    youngs_modulus: float,
    moment_of_inertia: float,
    support_type: str,
    load_type: str = "point",
    section_height: float | None = None,
    num_points: int = 100,
) -> dict:
    handler = _HANDLERS.get((support_type, load_type))
    if handler is None:
        raise ValueError(f"Unsupported combination: {support_type} / {load_type}")

    x = np.linspace(0, length, num_points)
    V, M, defl, max_deflection, max_moment, reactions = handler(
        x, length, load, youngs_modulus, moment_of_inertia
    )

    max_stress = None
    if section_height is not None:
        c = section_height / 2
        max_stress = max_moment * c / moment_of_inertia

    return {
        "max_deflection": float(max_deflection),
        "max_bending_moment": float(max_moment),
        "max_stress": max_stress,
        "reactions": reactions,
        "shear_diagram": _points(x, V),
        "moment_diagram": _points(x, M),
        "deflection_curve": _points(x, defl),
    }
