"""Pure stress/strain functions. No FastAPI/Pydantic imports."""


def calculate_stress_strain(
    force: float,
    area: float,
    original_length: float,
    change_in_length: float | None = None,
    elastic_modulus: float | None = None,
) -> dict:
    if change_in_length is None and elastic_modulus is None:
        raise ValueError("Provide either change_in_length or elastic_modulus")

    stress = force / area

    if change_in_length is not None:
        strain = change_in_length / original_length
        elongation = change_in_length
    else:
        strain = stress / elastic_modulus
        elongation = force * original_length / (area * elastic_modulus)

    return {
        "stress": stress,
        "strain": strain,
        "elongation": elongation,
        "elastic_modulus_used": elastic_modulus,
    }
