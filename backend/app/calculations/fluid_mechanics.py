"""Pure fluid-mechanics functions. No FastAPI/Pydantic imports."""


def classify_flow(reynolds_number: float) -> str:
    if reynolds_number < 2300:
        return "laminar"
    if reynolds_number <= 4000:
        return "transitional"
    return "turbulent"


def calculate_reynolds(density: float, velocity: float, diameter: float, viscosity: float) -> dict:
    re = density * velocity * diameter / viscosity
    return {"reynolds_number": re, "flow_regime": classify_flow(re)}


def solve_bernoulli(
    p1: float,
    v1: float,
    z1: float,
    z2: float,
    density: float,
    solve_for: str,
    gravity: float = 9.81,
    p2: float | None = None,
    v2: float | None = None,
) -> dict:
    lhs = p1 + 0.5 * density * v1**2 + density * gravity * z1

    if solve_for == "p2":
        if v2 is None:
            raise ValueError("v2 is required to solve for p2")
        value = lhs - 0.5 * density * v2**2 - density * gravity * z2
    elif solve_for == "v2":
        if p2 is None:
            raise ValueError("p2 is required to solve for v2")
        radicand = (lhs - p2 - density * gravity * z2) * 2 / density
        if radicand < 0:
            raise ValueError("No real solution for v2 with the given inputs")
        value = radicand**0.5
    elif solve_for == "z2":
        if p2 is None or v2 is None:
            raise ValueError("p2 and v2 are required to solve for z2")
        value = (lhs - p2 - 0.5 * density * v2**2) / (density * gravity)
    else:
        raise ValueError(f"Unknown solve_for target: {solve_for}")

    return {"solved_for": solve_for, "value": value}
