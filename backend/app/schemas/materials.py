from pydantic import BaseModel


class Material(BaseModel):
    name: str
    density: float
    youngs_modulus: float
    yield_strength: float
    ultimate_strength: float
    shear_modulus: float
