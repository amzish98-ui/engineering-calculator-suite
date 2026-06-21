from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import (
    beam_deflection,
    constants,
    fluid_mechanics,
    gear_ratio,
    graph_plotter,
    materials,
    projectile_motion,
    reports,
    shaft_design,
    stress_strain,
    thermodynamics,
    unit_converter,
)

app = FastAPI(title="Engineering Calculator Suite API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

for r in (
    unit_converter,
    materials,
    beam_deflection,
    stress_strain,
    gear_ratio,
    thermodynamics,
    projectile_motion,
    fluid_mechanics,
    shaft_design,
    graph_plotter,
    reports,
    constants,
):
    app.include_router(r.router, prefix="/api")


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
